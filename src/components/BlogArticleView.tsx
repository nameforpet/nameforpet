'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AuthModal from '@/components/AuthModal';
import { getCurrentUser, setCurrentUser } from '@/lib/userStorage';
import { RegisteredUser } from '@/lib/types';
import { BlogPost, fetchAllBlogs, INITIAL_BLOGS } from '@/lib/blogStorage';
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Tag,
  Sparkles,
  BookOpen,
  Share2,
  Check,
  ArrowRight,
  Info,
} from 'lucide-react';

interface BlogArticleViewProps {
  slug: string;
  initialPost: BlogPost | null;
}

export default function BlogArticleView({ slug, initialPost }: BlogArticleViewProps) {
  const [post, setPost] = useState<BlogPost | null>(initialPost);
  const [loading, setLoading] = useState(!initialPost);
  const [copied, setCopied] = useState(false);
  const [currentUser, setCurrentUserSession] = useState<RegisteredUser | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  useEffect(() => {
    setCurrentUserSession(getCurrentUser());
    if (!initialPost) {
      fetchAllBlogs().then((all) => {
        const found =
          all.find((b) => b.slug === slug) ||
          INITIAL_BLOGS.find((b) => b.slug === slug) ||
          null;
        setPost(found);
        setLoading(false);
      });
    }
  }, [slug, initialPost]);

  const handleShare = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    if (navigator.share && post) {
      try {
        await navigator.share({ title: post.title, text: post.excerpt, url });
        return;
      } catch {}
    }
    if (url && navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-pet-pattern flex flex-col">
        <Navbar />
        <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-16 text-center">
          <div className="w-10 h-10 border-4 border-brand-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-stone-500 font-medium">Loading article...</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-pet-pattern flex flex-col">
        <Navbar />
        <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-20 text-center">
          <BookOpen className="w-12 h-12 text-stone-300 mx-auto mb-4" />
          <h1 className="text-2xl font-black text-stone-900">Article Not Found</h1>
          <p className="text-sm text-stone-600 mt-2">
            We couldn&apos;t find the blog article you&apos;re looking for.
          </p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-full bg-brand-500 text-white text-sm font-bold hover:bg-brand-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Pet Blog
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-pet-pattern flex flex-col selection:bg-brand-100 selection:text-brand-900">
      <Navbar
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        onSignOut={() => {
          setCurrentUser(null);
          setCurrentUserSession(null);
        }}
      />

      <main id="main-content" className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-stone-500 mb-6">
          <Link href="/" className="hover:text-brand-600 font-medium">
            Home
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-brand-600 font-medium">
            Pet Blog
          </Link>
          <span>/</span>
          <span className="text-stone-800 font-semibold truncate">{post.category}</span>
        </nav>

        <article className="bg-white rounded-3xl border border-stone-200/90 shadow-sm overflow-hidden">
          {/* Cover Image */}
          <div className="relative w-full h-64 sm:h-[400px] bg-stone-100">
            <img
              src={post.coverImage}
              alt={post.coverImageAlt || post.title}
              className="w-full h-full object-cover"
            />
            <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-white/95 backdrop-blur-xs text-brand-700 text-xs font-black uppercase tracking-wider shadow-sm">
              {post.category}
            </span>
          </div>

          <div className="p-6 sm:p-10">
            {/* Meta row */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-stone-500 font-medium mb-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-stone-400" />
                  {post.author}
                </span>
                <span>·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-brand-500" />
                  {post.publishedAt}
                </span>
                <span>·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-500" />
                  {post.readTime}
                </span>
              </div>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" /> Link Copied
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" /> Share
                  </>
                )}
              </button>
            </div>

            {/* Article Title */}
            <h1 className="text-2xl sm:text-4xl font-black text-stone-900 tracking-tight leading-tight">
              {post.title}
            </h1>

            {/* Intro */}
            <p className="mt-5 text-base sm:text-lg text-stone-700 leading-relaxed">
              {post.intro}
            </p>

            {/* Quick Section Jump Navigation */}
            {post.sections.length > 2 && (
              <div className="mt-8 p-5 rounded-2xl bg-[#FAF6F0] border border-[#E8DFD4]">
                <p className="text-xs font-black uppercase tracking-wider text-stone-500 mb-3">
                  In This Article ({post.sections.length} Sections)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {post.sections.map((sec, idx) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-stone-700 hover:text-brand-600 font-semibold py-1 transition-colors"
                    >
                      <span className="w-5 h-5 rounded-full bg-white border border-stone-200 text-brand-600 text-[11px] font-black flex items-center justify-center shrink-0">
                        {sec.number ?? idx + 1}
                      </span>
                      <span className="truncate">{sec.heading}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Optional Group Heading */}
            {post.sectionGroupTitle && (
              <h2 className="mt-10 text-xl sm:text-2xl font-black text-stone-900 border-b border-stone-200 pb-3">
                {post.sectionGroupTitle}
              </h2>
            )}

            {/* Section-wise Content */}
            <div className="mt-8 space-y-10">
              {post.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <div className="flex items-start gap-3">
                    {section.number && (
                      <span className="w-8 h-8 rounded-2xl bg-brand-500 text-white font-black text-sm flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                        {section.number}
                      </span>
                    )}
                    <div className="flex-1">
                      <h2 className="text-lg sm:text-xl font-black text-stone-900 leading-snug">
                        {section.heading}
                      </h2>
                      <div className="mt-2.5 space-y-3 text-sm sm:text-base text-stone-700 leading-relaxed">
                        {section.content.split('\n\n').map((para, i) => (
                          <p key={i} className="whitespace-pre-line">{para}</p>
                        ))}
                      </div>
                    </div>
                  </div>

                  {section.image && (
                    <figure className="mt-5 rounded-2xl overflow-hidden border border-stone-200/80 bg-stone-50 shadow-2xs">
                      <img
                        src={section.image}
                        alt={section.imageAlt || section.heading}
                        className="w-full max-h-[420px] object-cover"
                      />
                      {section.imageCaption && (
                        <figcaption className="px-4 py-2.5 text-xs text-stone-500 italic bg-stone-50 border-t border-stone-100">
                          {section.imageCaption}
                        </figcaption>
                      )}
                    </figure>
                  )}
                </section>
              ))}
            </div>

            {/* Takeaway Box */}
            {post.takeaway && (
              <div className="mt-10 p-6 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200/80">
                <h2 className="text-base sm:text-lg font-black text-stone-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-brand-500" />
                  The Takeaway
                </h2>
                <p className="mt-2 text-sm sm:text-base text-stone-700 leading-relaxed">
                  {post.takeaway}
                </p>
              </div>
            )}

            {/* Source Note */}
            {post.sourceNote && (
              <div className="mt-6 p-4 rounded-xl bg-stone-50 border border-stone-200/80 flex items-start gap-2.5 text-xs text-stone-500">
                <Info className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
                <p>
                  <strong className="text-stone-700">Source note:</strong> {post.sourceNote}
                </p>
              </div>
            )}

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="mt-8 pt-6 border-t border-stone-100 flex flex-wrap items-center gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-stone-100 text-stone-600 text-xs font-semibold"
                  >
                    <Tag className="w-3 h-3" />
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </article>

        {/* Bottom Navigation + CTA */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-stone-200 text-stone-700 hover:border-brand-400 hover:text-brand-600 text-xs sm:text-sm font-bold shadow-2xs transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Back to All Blogs
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-brand-500 hover:bg-brand-600 text-white text-xs sm:text-sm font-bold shadow-md transition-all"
          >
            Find Your Pet&apos;s Name with AI <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onAuthSuccess={(user) => setCurrentUserSession(user)}
      />

      <Footer />
    </div>
  );
}
