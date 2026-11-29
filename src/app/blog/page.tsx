'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AuthModal from '@/components/AuthModal';
import { getCurrentUser, setCurrentUser } from '@/lib/userStorage';
import { RegisteredUser } from '@/lib/types';
import {
  BlogPost,
  BLOG_CATEGORIES,
  INITIAL_BLOGS,
  fetchAllBlogs,
} from '@/lib/blogStorage';
import {
  BookOpen,
  Search,
  Clock,
  Calendar,
  ArrowRight,
  Sparkles,
  Tag,
  Layers,
} from 'lucide-react';

export default function BlogIndexPage() {
  const [blogs, setBlogs] = useState<BlogPost[]>(INITIAL_BLOGS);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentUser, setCurrentUserSession] = useState<RegisteredUser | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  useEffect(() => {
    setCurrentUserSession(getCurrentUser());
    fetchAllBlogs().then((loaded) => {
      if (loaded.length > 0) setBlogs(loaded);
    });
  }, []);

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return blogs.filter((post) => {
      const matchesCat =
        selectedCategory === 'All' || post.category === selectedCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q)) ||
        post.sections.some((s) => s.heading.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [blogs, selectedCategory, searchQuery]);

  const featuredPost = filteredBlogs[0] || null;
  const remainingPosts = filteredBlogs.slice(1);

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

      <main id="main-content" className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-stone-200 shadow-2xs text-xs font-bold text-brand-600 mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>NameForPet Journal</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-stone-900 tracking-tight leading-tight">
            Pet Behavior, Science &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-amber-500">
              Bonding Guides
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
            Discover heartwarming, research-backed articles about how dogs and cats communicate, bond with their humans, and inspire unforgettable names.
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {['All', ...BLOG_CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-stone-900 text-white border-stone-900 shadow-xs'
                    : 'bg-white text-stone-600 border-stone-200 hover:border-brand-300 hover:text-stone-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles or topics..."
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-white border border-stone-200 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 text-stone-800 placeholder:text-stone-400 shadow-2xs"
            />
          </div>
        </div>

        {/* Empty State */}
        {filteredBlogs.length === 0 && (
          <div className="bg-white rounded-3xl border border-stone-200 p-12 text-center shadow-sm">
            <BookOpen className="w-10 h-10 text-stone-300 mx-auto mb-3" />
            <h2 className="text-lg font-bold text-stone-800">No matching articles found</h2>
            <p className="text-sm text-stone-500 mt-1">
              Try clearing your search or switching back to All categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 px-5 py-2 rounded-full bg-brand-500 text-white text-xs font-bold hover:bg-brand-600 transition-colors cursor-pointer"
            >
              Show All Articles
            </button>
          </div>
        )}

        {/* Featured Article Card (Section-wise Showcase) */}
        {featuredPost && (
          <Link
            href={`/blog/${featuredPost.slug}`}
            className="group block bg-white rounded-3xl border border-stone-200/90 shadow-sm hover:shadow-xl hover:border-brand-300 transition-all overflow-hidden mb-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] bg-stone-100 overflow-hidden">
                <img
                  src={featuredPost.coverImage}
                  alt={featuredPost.coverImageAlt}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs text-brand-700 text-[11px] font-black uppercase tracking-wider shadow-sm">
                  {featuredPost.category}
                </span>
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500 font-medium mb-3">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-brand-500" />
                      {featuredPost.publishedAt}
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      {featuredPost.readTime}
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5 text-emerald-600" />
                      {featuredPost.sections.length} Sections
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-black text-stone-900 group-hover:text-brand-600 transition-colors leading-snug">
                    {featuredPost.title}
                  </h2>

                  <p className="mt-3 text-sm text-stone-600 leading-relaxed line-clamp-3">
                    {featuredPost.excerpt}
                  </p>

                  {/* Section-wise Preview Pills */}
                  {featuredPost.sections.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-stone-100">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-stone-400 mb-2">
                        Inside This Article:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {featuredPost.sections.slice(0, 4).map((sec, idx) => (
                          <div
                            key={sec.id}
                            className="flex items-center gap-2 text-xs text-stone-700 bg-stone-50 px-2.5 py-1.5 rounded-lg border border-stone-100"
                          >
                            <span className="w-4 h-4 rounded-full bg-brand-100 text-brand-700 text-[10px] font-black flex items-center justify-center shrink-0">
                              {sec.number ?? idx + 1}
                            </span>
                            <span className="truncate font-medium">{sec.heading}</span>
                          </div>
                        ))}
                      </div>
                      {featuredPost.sections.length > 4 && (
                        <p className="text-[11px] text-stone-400 mt-1.5 font-medium">
                          +{featuredPost.sections.length - 4} more sections &amp; research insights
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {featuredPost.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-600 text-[11px] font-semibold"
                      >
                        <Tag className="w-2.5 h-2.5" />
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 group-hover:translate-x-1 transition-transform">
                    Read Article <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        )}

        {/* Grid of Additional Blog Posts */}
        {remainingPosts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {remainingPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group bg-white rounded-3xl border border-stone-200/90 shadow-sm hover:shadow-lg hover:border-brand-300 transition-all overflow-hidden flex flex-col"
              >
                <div className="relative h-52 bg-stone-100 overflow-hidden">
                  <img
                    src={post.coverImage}
                    alt={post.coverImageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-brand-700 text-[10px] font-black uppercase tracking-wider shadow-2xs">
                    {post.category}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] text-stone-400 font-medium mb-2">
                      <span>{post.publishedAt}</span>
                      <span>·</span>
                      <span>{post.readTime}</span>
                      <span>·</span>
                      <span>{post.sections.length} sections</span>
                    </div>
                    <h2 className="text-lg font-black text-stone-900 group-hover:text-brand-600 transition-colors leading-snug line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-xs sm:text-sm text-stone-600 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-brand-600">
                    <span>Read Full Story</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Bottom CTA to AI Pet Name Generator */}
        <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 rounded-3xl p-7 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Free Vision AI Tool
            </span>
            <h2 className="text-xl sm:text-2xl font-black mt-1">
              Still Looking for the Perfect Name for Your Pet?
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 mt-1.5 max-w-xl">
              Upload or snap a photo of your dog, cat, rabbit, or bird and get personalized name ideas from 17,900+ names across 22 languages.
            </p>
          </div>
          <Link
            href="/"
            className="shrink-0 px-6 py-3 rounded-full bg-brand-500 hover:bg-brand-600 text-white text-sm font-bold shadow-lg transition-all flex items-center gap-2"
          >
            Try AI Name Finder <ArrowRight className="w-4 h-4" />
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
