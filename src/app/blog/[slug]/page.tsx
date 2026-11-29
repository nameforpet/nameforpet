import type { Metadata } from 'next';
import { INITIAL_BLOGS, BlogPost } from '@/lib/blogStorage';
import { supabase, isSupabaseConfigured } from '@/lib/supabaseClient';
import BlogArticleView from '@/components/BlogArticleView';

async function getServerBlogBySlug(slug: string): Promise<BlogPost | null> {
  const builtIn = INITIAL_BLOGS.find((b) => b.slug === slug);
  if (builtIn) return builtIn;

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .eq('slug', slug)
        .single();

      if (!error && data) {
        return {
          id: data.id,
          slug: data.slug,
          title: data.title,
          excerpt: data.excerpt,
          category: data.category,
          author: data.author || 'NameForPet Editorial',
          publishedAt: data.published_at || new Date().toISOString().split('T')[0],
          readTime: data.read_time || '4 min read',
          coverImage: data.cover_image || '/blog/dog-greeting-hero.jpg',
          coverImageAlt: data.cover_image_alt || data.title,
          intro: data.intro || '',
          sectionGroupTitle: data.section_group_title || undefined,
          sections: Array.isArray(data.sections) ? data.sections : [],
          takeaway: data.takeaway || undefined,
          sourceNote: data.source_note || undefined,
          tags: Array.isArray(data.tags) ? data.tags : [],
          featured: Boolean(data.featured),
          isUserAdded: true,
        };
      }
    } catch {
      // ignore fallback
    }
  }

  return null;
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getServerBlogBySlug(params.slug);

  if (!post) {
    return {
      title: 'Pet Blog Article | NameForPet',
      description: 'Read pet behavior, care, and naming guides on NameForPet.',
    };
  }

  const canonical = `https://www.nameforpet.com/blog/${post.slug}`;
  const ogImage = post.coverImage.startsWith('http')
    ? post.coverImage
    : `https://www.nameforpet.com${post.coverImage}`;

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    alternates: { canonical },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: canonical,
      siteName: 'NameForPet',
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: post.coverImageAlt || post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [ogImage],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getServerBlogBySlug(params.slug);

  const articleJsonLd = post
    ? {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        description: post.excerpt,
        image: post.coverImage.startsWith('http')
          ? post.coverImage
          : `https://www.nameforpet.com${post.coverImage}`,
        datePublished: post.publishedAt,
        author: {
          '@type': 'Organization',
          name: post.author,
          url: 'https://www.nameforpet.com',
        },
        publisher: {
          '@type': 'Organization',
          name: 'NameForPet',
          logo: {
            '@type': 'ImageObject',
            url: 'https://www.nameforpet.com/icon.svg',
          },
        },
        mainEntityOfPage: `https://www.nameforpet.com/blog/${post.slug}`,
      }
    : null;

  return (
    <>
      {articleJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
      )}
      <BlogArticleView slug={params.slug} initialPost={post} />
    </>
  );
}
