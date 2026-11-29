'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  BlogPost,
  BlogCategory,
  BlogSection,
  BLOG_CATEGORIES,
  fetchAllBlogs,
  saveBlogLocally,
  deleteBlogLocally,
  slugifyBlogTitle,
} from '@/lib/blogStorage';
import {
  BookOpen,
  Plus,
  Trash2,
  Upload,
  ExternalLink,
  CheckCircle2,
  Image as ImageIcon,
  Sparkles,
  Loader2,
} from 'lucide-react';

export default function BlogManagerPanel() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<BlogCategory>('Dog Behavior');
  const [author, setAuthor] = useState('NameForPet Editorial');
  const [readTime, setReadTime] = useState('5 min read');
  const [coverImage, setCoverImage] = useState('/blog/dog-greeting-hero.jpg');
  const [coverImageAlt, setCoverImageAlt] = useState('');
  const [intro, setIntro] = useState('');
  const [sectionGroupTitle, setSectionGroupTitle] = useState('');
  const [sections, setSections] = useState<BlogSection[]>([
    {
      id: 'sec-1',
      number: 1,
      heading: '',
      content: '',
      image: '',
      imageAlt: '',
      imageCaption: '',
    },
  ]);
  const [takeaway, setTakeaway] = useState('');
  const [sourceNote, setSourceNote] = useState('');
  const [tagsInput, setTagsInput] = useState('Dog Behavior, Pet Care');
  const [isPublishing, setIsPublishing] = useState(false);
  const [uploadingTarget, setUploadingTarget] = useState<string | null>(null);
  const [publishResult, setPublishResult] = useState<{ slug: string; title: string } | null>(null);

  useEffect(() => {
    fetchAllBlogs().then(setBlogs);
  }, []);

  const uploadFileToStorage = async (file: File, targetKey: string, onUrl: (url: string) => void) => {
    setUploadingTarget(targetKey);
    try {
      const reader = new FileReader();
      const dataUrl: string = await new Promise((resolve, reject) => {
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: dataUrl, prefix: 'blog' }),
      });
      const json = await res.json();
      if (json?.success && json.url) {
        onUrl(json.url);
      } else {
        onUrl(dataUrl);
      }
    } catch {
      alert('Failed to process image. Please try another file or paste an image URL.');
    } finally {
      setUploadingTarget(null);
    }
  };

  const handleAddSection = () => {
    const nextNum = sections.length + 1;
    setSections((prev) => [
      ...prev,
      {
        id: `sec-${Date.now()}-${nextNum}`,
        number: nextNum,
        heading: '',
        content: '',
        image: '',
        imageAlt: '',
        imageCaption: '',
      },
    ]);
  };

  const handleRemoveSection = (id: string) => {
    if (sections.length <= 1) return;
    setSections((prev) => prev.filter((s) => s.id !== id));
  };

  const updateSection = (id: string, patch: Partial<BlogSection>) => {
    setSections((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !intro.trim()) {
      alert('Please enter at least a Title and Intro paragraph.');
      return;
    }

    const cleanSections = sections
      .filter((s) => s.heading.trim() || s.content.trim())
      .map((s, idx) => ({
        ...s,
        id: `sec-${idx + 1}`,
        image: s.image?.trim() || undefined,
        imageAlt: s.imageAlt?.trim() || s.heading.trim(),
        imageCaption: s.imageCaption?.trim() || undefined,
      }));

    if (cleanSections.length === 0) {
      alert('Please add at least one section with a heading or content.');
      return;
    }

    setIsPublishing(true);
    setPublishResult(null);

    const slug = slugifyBlogTitle(title);
    const newPost: BlogPost = {
      id: `blog-${Date.now()}`,
      slug,
      title: title.trim(),
      excerpt: intro.trim().slice(0, 180) + (intro.trim().length > 180 ? '...' : ''),
      category,
      author: author.trim() || 'NameForPet Editorial',
      publishedAt: new Date().toISOString().split('T')[0],
      readTime: readTime.trim() || '4 min read',
      coverImage: coverImage.trim() || '/blog/dog-greeting-hero.jpg',
      coverImageAlt: coverImageAlt.trim() || title.trim(),
      intro: intro.trim(),
      sectionGroupTitle: sectionGroupTitle.trim() || undefined,
      sections: cleanSections,
      takeaway: takeaway.trim() || undefined,
      sourceNote: sourceNote.trim() || undefined,
      tags: tagsInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      featured: true,
      isUserAdded: true,
    };

    try {
      await fetch('/api/blogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPost),
      });
    } catch {
      // localStorage fallback still saves it
    }

    const updated = saveBlogLocally(newPost);
    setBlogs(updated);
    setPublishResult({ slug: newPost.slug, title: newPost.title });
    setIsPublishing(false);

    // Reset form
    setTitle('');
    setIntro('');
    setSectionGroupTitle('');
    setTakeaway('');
    setSourceNote('');
    setCoverImageAlt('');
    setSections([
      { id: 'sec-1', number: 1, heading: '', content: '', image: '', imageAlt: '', imageCaption: '' },
    ]);
  };

  const handleDeleteBlog = async (post: BlogPost) => {
    if (!window.confirm(`Delete blog "${post.title}"?`)) return;
    try {
      await fetch(`/api/blogs?id=${encodeURIComponent(post.id)}`, { method: 'DELETE' });
    } catch {}
    const updated = deleteBlogLocally(post.id);
    setBlogs(updated);
  };

  return (
    <div className="space-y-6">
      {/* Published Blogs List */}
      <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-amber-400" />
            <h2 className="text-sm font-black text-white">Published Blog Articles ({blogs.length})</h2>
          </div>
          <Link
            href="/blog"
            target="_blank"
            className="text-xs font-bold text-amber-400 hover:text-amber-300 inline-flex items-center gap-1"
          >
            Open Public /blog Page <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {blogs.map((post) => (
            <div
              key={post.id}
              className="flex items-center gap-3 p-3 rounded-xl bg-stone-950 border border-stone-800"
            >
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-16 h-16 rounded-lg object-cover shrink-0 bg-stone-800"
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-white truncate">{post.title}</p>
                <p className="text-[11px] text-stone-400 mt-0.5">
                  {post.category} · {post.sections.length} sections · {post.publishedAt}
                </p>
                <div className="flex items-center gap-3 mt-1.5">
                  <Link
                    href={`/blog/${post.slug}`}
                    target="_blank"
                    className="text-[11px] font-bold text-amber-400 hover:underline inline-flex items-center gap-1"
                  >
                    View Article <ExternalLink className="w-3 h-3" />
                  </Link>
                  {post.isUserAdded && (
                    <button
                      type="button"
                      onClick={() => handleDeleteBlog(post)}
                      className="text-[11px] font-bold text-rose-400 hover:text-rose-300 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" /> Delete
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upload New Blog Form */}
      <form
        onSubmit={handlePublish}
        className="bg-stone-900 border border-stone-800 rounded-2xl p-6 space-y-5"
      >
        <div className="flex items-center justify-between border-b border-stone-800 pb-4">
          <div>
            <h2 className="text-base font-black text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Upload New Blog Article (Section-Wise)
            </h2>
            <p className="text-xs text-stone-400 mt-0.5">
              Add structured sections and relevant images for each topic. Clicking an article on /blog opens it as a full web page.
            </p>
          </div>
        </div>

        {publishResult && (
          <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Published &ldquo;{publishResult.title}&rdquo;!</span>
            </div>
            <Link
              href={`/blog/${publishResult.slug}`}
              target="_blank"
              className="text-xs font-black text-emerald-200 underline inline-flex items-center gap-1"
            >
              View Live Article <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-stone-300 mb-1.5">
              Article Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder='e.g. Loves You, or Just Your Snacks? 8 Ways Your Dog Says "You&apos;re My Person"'
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-white text-sm focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-300 mb-1.5">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as BlogCategory)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-white text-sm focus:outline-none focus:border-amber-500"
            >
              {BLOG_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-stone-300 mb-1.5">Author</label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-300 mb-1.5">Read Time</label>
              <input
                type="text"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
                placeholder="5 min read"
                className="w-full px-3 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-white text-sm"
              />
            </div>
          </div>

          {/* Cover Image */}
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-stone-950 border border-stone-800">
            <div>
              <label className="block text-xs font-bold text-stone-300 mb-1.5">
                Cover Image URL or Upload
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder="https://... or /blog/..."
                  className="flex-1 px-3 py-2 rounded-lg bg-stone-900 border border-stone-700 text-white text-xs"
                />
                <label className="px-3 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold cursor-pointer inline-flex items-center gap-1 shrink-0">
                  {uploadingTarget === 'cover' ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Upload className="w-3.5 h-3.5" />
                  )}
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) uploadFileToStorage(f, 'cover', setCoverImage);
                    }}
                  />
                </label>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-300 mb-1.5">
                Cover Image Alt Description
              </label>
              <input
                type="text"
                value={coverImageAlt}
                onChange={(e) => setCoverImageAlt(e.target.value)}
                placeholder="Describe what's in the cover photo for SEO"
                className="w-full px-3 py-2 rounded-lg bg-stone-900 border border-stone-700 text-white text-xs"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-stone-300 mb-1.5">
              Intro Paragraph *
            </label>
            <textarea
              required
              rows={3}
              value={intro}
              onChange={(e) => setIntro(e.target.value)}
              placeholder="Opening hook introducing the article..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-white text-sm focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-stone-300 mb-1.5">
              Section Group Heading (Optional)
            </label>
            <input
              type="text"
              value={sectionGroupTitle}
              onChange={(e) => setSectionGroupTitle(e.target.value)}
              placeholder='e.g. 8 signs your dog is devoted to you'
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-white text-sm"
            />
          </div>
        </div>

        {/* Dynamic Sections */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-amber-400">
              Article Sections ({sections.length})
            </h3>
            <button
              type="button"
              onClick={handleAddSection}
              className="px-3.5 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Section
            </button>
          </div>

          {sections.map((sec, idx) => (
            <div
              key={sec.id}
              className="p-4 rounded-2xl bg-stone-950 border border-stone-800 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-stone-300">Section #{idx + 1}</span>
                {sections.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveSection(sec.id)}
                    className="text-xs text-rose-400 hover:text-rose-300 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Remove
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-6 gap-3">
                <div className="sm:col-span-1">
                  <label className="block text-[11px] font-bold text-stone-400 mb-1">Number</label>
                  <input
                    type="number"
                    value={sec.number ?? ''}
                    onChange={(e) =>
                      updateSection(sec.id, {
                        number: e.target.value ? Number(e.target.value) : undefined,
                      })
                    }
                    placeholder="Optional"
                    className="w-full px-2.5 py-2 rounded-lg bg-stone-900 border border-stone-700 text-white text-xs"
                  />
                </div>
                <div className="sm:col-span-5">
                  <label className="block text-[11px] font-bold text-stone-400 mb-1">
                    Section Heading *
                  </label>
                  <input
                    type="text"
                    value={sec.heading}
                    onChange={(e) => updateSection(sec.id, { heading: e.target.value })}
                    placeholder="e.g. Your arrival is the highlight of their day"
                    className="w-full px-3 py-2 rounded-lg bg-stone-900 border border-stone-700 text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-400 mb-1">
                  Section Content *
                </label>
                <textarea
                  rows={3}
                  value={sec.content}
                  onChange={(e) => updateSection(sec.id, { content: e.target.value })}
                  placeholder="Write this section's details..."
                  className="w-full px-3 py-2 rounded-lg bg-stone-900 border border-stone-700 text-white text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <div className="sm:col-span-2 flex gap-2">
                  <div className="flex-1">
                    <label className="block text-[11px] font-bold text-stone-400 mb-1">
                      Section Image (Optional)
                    </label>
                    <input
                      type="text"
                      value={sec.image || ''}
                      onChange={(e) => updateSection(sec.id, { image: e.target.value })}
                      placeholder="Image URL or upload →"
                      className="w-full px-3 py-2 rounded-lg bg-stone-900 border border-stone-700 text-white text-xs"
                    />
                  </div>
                  <label className="self-end px-3 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-bold cursor-pointer inline-flex items-center gap-1 shrink-0">
                    {uploadingTarget === sec.id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <ImageIcon className="w-3.5 h-3.5 text-amber-400" />
                    )}
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          uploadFileToStorage(f, sec.id, (url) =>
                            updateSection(sec.id, { image: url })
                          );
                        }
                      }}
                    />
                  </label>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-stone-400 mb-1">
                    Image Caption (Optional)
                  </label>
                  <input
                    type="text"
                    value={sec.imageCaption || ''}
                    onChange={(e) => updateSection(sec.id, { imageCaption: e.target.value })}
                    placeholder="Caption under image"
                    className="w-full px-3 py-2 rounded-lg bg-stone-900 border border-stone-700 text-white text-xs"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Takeaway & Source Note */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-stone-300 mb-1.5">
              The Takeaway (Optional)
            </label>
            <textarea
              rows={2}
              value={takeaway}
              onChange={(e) => setTakeaway(e.target.value)}
              placeholder="Summary takeaway for the reader..."
              className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-stone-300 mb-1.5">
              Source Note &amp; Tags
            </label>
            <input
              type="text"
              value={sourceNote}
              onChange={(e) => setSourceNote(e.target.value)}
              placeholder="Source / medical review credit (optional)"
              className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs mb-2"
            />
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="Comma-separated tags"
              className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isPublishing}
          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-sm transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
        >
          {isPublishing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Publishing...
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" /> Publish Blog Article
            </>
          )}
        </button>
      </form>
    </div>
  );
}
