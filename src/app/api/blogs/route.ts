import { NextRequest, NextResponse } from 'next/server';
import { supabase, isSupabaseConfigured } from '@/lib/supabaseClient';
import { BlogPost, INITIAL_BLOGS } from '@/lib/blogStorage';

export async function GET() {
  try {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .order('published_at', { ascending: false });

      if (!error && data && data.length > 0) {
        const remoteBlogs: BlogPost[] = data.map((row) => ({
          id: row.id,
          slug: row.slug,
          title: row.title,
          excerpt: row.excerpt,
          category: row.category,
          author: row.author || 'NameForPet Editorial',
          publishedAt: row.published_at || new Date().toISOString().split('T')[0],
          readTime: row.read_time || '4 min read',
          coverImage: row.cover_image || '/blog/dog-greeting-hero.jpg',
          coverImageAlt: row.cover_image_alt || row.title,
          intro: row.intro || '',
          sectionGroupTitle: row.section_group_title || undefined,
          sections: Array.isArray(row.sections) ? row.sections : [],
          takeaway: row.takeaway || undefined,
          sourceNote: row.source_note || undefined,
          tags: Array.isArray(row.tags) ? row.tags : [],
          featured: Boolean(row.featured),
          isUserAdded: true,
        }));

        const map = new Map<string, BlogPost>();
        for (const b of remoteBlogs) map.set(b.slug, b);
        for (const b of INITIAL_BLOGS) {
          if (!map.has(b.slug)) map.set(b.slug, b);
        }

        return NextResponse.json({
          success: true,
          blogs: Array.from(map.values()),
          source: 'supabase',
        });
      }
    }

    return NextResponse.json({
      success: true,
      blogs: INITIAL_BLOGS,
      source: 'built-in',
    });
  } catch {
    return NextResponse.json({
      success: true,
      blogs: INITIAL_BLOGS,
      source: 'built-in',
    });
  }
}

export async function POST(req: NextRequest) {
  try {
    const post = (await req.json()) as BlogPost;
    if (!post?.title || !post?.slug || !Array.isArray(post.sections)) {
      return NextResponse.json(
        { success: false, error: 'Missing required blog fields (title, slug, sections).' },
        { status: 400 }
      );
    }

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('blogs').upsert(
        {
          id: post.id,
          slug: post.slug,
          title: post.title,
          excerpt: post.excerpt,
          category: post.category,
          author: post.author,
          published_at: post.publishedAt,
          read_time: post.readTime,
          cover_image: post.coverImage,
          cover_image_alt: post.coverImageAlt,
          intro: post.intro,
          section_group_title: post.sectionGroupTitle || null,
          sections: post.sections,
          takeaway: post.takeaway || null,
          source_note: post.sourceNote || null,
          tags: post.tags,
          featured: Boolean(post.featured),
        },
        { onConflict: 'slug' }
      );

      if (!error) {
        return NextResponse.json({ success: true, stored: 'supabase', post });
      }
      // If table doesn't exist yet, still succeed gracefully so client localStorage saves it
      return NextResponse.json({
        success: true,
        stored: 'local',
        warning: error.message,
        post,
      });
    }

    return NextResponse.json({ success: true, stored: 'local', post });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to save blog';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, error: 'Missing id' }, { status: 400 });
    }

    if (isSupabaseConfigured && supabase) {
      await supabase.from('blogs').delete().or(`id.eq.${id},slug.eq.${id}`);
    }

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to delete blog';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
