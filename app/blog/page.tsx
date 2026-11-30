'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  Search,
  Sparkles,
} from 'lucide-react';
import { Footer, Navbar } from '@/components/layout/Navbar';
import {
  BLOG_POSTS,
  BlogCategory,
  TOPIC_CLUSTERS,
  getPublishedCategories,
} from '@/lib/blog-data';

type FilterOption = 'ALL' | BlogCategory;

const POPULAR_TOPICS: { label: string; filter: FilterOption; query?: string }[] = [
  { label: 'Technical SEO', filter: 'SEO' },
  { label: 'AEO', filter: 'AEO' },
  { label: 'ChatGPT Search', filter: 'ALL', query: 'ChatGPT' },
  { label: 'GEO', filter: 'GEO' },
  { label: 'AI Citations', filter: 'ALL', query: 'citations' },
];

export default function BlogIndexPage() {
  const [activeCategory, setActiveCategory] = useState<FilterOption>('ALL');
  const [searchInput, setSearchInput] = useState('');

  const categories = useMemo(() => getPublishedCategories(), []);
  const featuredPost = useMemo(
    () => BLOG_POSTS.find((p) => p.isFeatured) || BLOG_POSTS[0],
    []
  );

  const filteredPosts = useMemo(() => {
    const q = searchInput.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCat =
        activeCategory === 'ALL' || post.category === activeCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.subtitle.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.quickAnswer.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchInput]);

  const showFeatured =
    activeCategory === 'ALL' && searchInput.trim().length === 0;

  const listPosts = showFeatured
    ? filteredPosts.filter((p) => p.slug !== featuredPost.slug)
    : filteredPosts;

  const selectTopicCluster = (category: BlogCategory) => {
    setSearchInput('');
    setActiveCategory(category);
    const el = document.getElementById('articles-grid');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <Navbar />

      {/* 01. Editorial Hero & Search */}
      <section className="border-b border-[#EAE4DE] bg-[#FAF7F5] pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            Clearflow Insights
          </span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl text-[#192235] leading-[1.1]">
            Master the Future of Search.
          </h1>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5F6B7C] max-w-2xl mx-auto">
            Expert guides, practical strategies, and insights on SEO, Answer Engine Optimization, Generative Engine Optimization, and AI-powered search discovery.
          </p>

          {/* Article Search Bar */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-8 mx-auto max-w-xl flex items-center gap-2 rounded-2xl border border-[#DFD9D2] bg-white p-1.5 shadow-sm focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/15"
          >
            <Search size={18} className="ml-3 text-[#8E98A8] shrink-0" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search articles, guides, and topics..."
              className="w-full bg-transparent px-2 py-2 text-sm text-[#192235] placeholder:text-[#8E98A8] focus:outline-none"
            />
            {searchInput ? (
              <button
                type="button"
                onClick={() => setSearchInput('')}
                className="rounded-xl px-3 py-2 text-xs font-semibold text-[#5F6B7C] hover:text-[#192235]"
              >
                Clear
              </button>
            ) : null}
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 transition-colors shrink-0"
            >
              Search
            </button>
          </form>

          {/* Popular Topics */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#8E98A8] mr-1">
              Popular topics:
            </span>
            {POPULAR_TOPICS.map((topic) => (
              <button
                key={topic.label}
                type="button"
                onClick={() => {
                  setActiveCategory(topic.filter);
                  setSearchInput(topic.query || '');
                }}
                className="rounded-full border border-[#EAE4DE] bg-white px-3 py-1 text-xs font-medium text-[#5F6B7C] hover:border-blue-300 hover:text-blue-600 transition-colors"
              >
                {topic.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 02. Compact Horizontal Category Navigation */}
      <section className="border-b border-[#EAE4DE] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveCategory('ALL')}
            className={`whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
              activeCategory === 'ALL'
                ? 'bg-[#192235] text-white'
                : 'text-[#5F6B7C] hover:bg-[#FAF7F5] hover:text-[#192235]'
            }`}
          >
            All Articles
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                activeCategory === cat
                  ? 'bg-[#192235] text-white'
                  : 'text-[#5F6B7C] hover:bg-[#FAF7F5] hover:text-[#192235]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 03. Featured Article Section */}
      {showFeatured && featuredPost && (
        <section className="bg-white pt-14 pb-6">
          <div className="mx-auto max-w-7xl px-6">
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="group grid lg:grid-cols-[1.15fr_1fr] overflow-hidden rounded-3xl border border-[#EAE4DE] bg-[#FAF7F5] hover:border-blue-300 transition-all"
            >
              <div className="aspect-video w-full overflow-hidden bg-white border-b lg:border-b-0 lg:border-r border-[#EAE4DE]">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="rounded-full bg-blue-600 px-3 py-0.5 text-[11px] font-bold text-white">
                      Featured guide
                    </span>
                    <span className="font-bold text-blue-600">
                      {featuredPost.category}
                    </span>
                    <span className="text-[#8E98A8]">·</span>
                    <span className="text-[#5F6B7C] inline-flex items-center gap-1">
                      <Clock size={12} />
                      {featuredPost.readTime}
                    </span>
                  </div>

                  <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#192235] group-hover:text-blue-600 transition-colors leading-snug">
                    {featuredPost.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[#5F6B7C]">
                    {featuredPost.subtitle}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-[#EAE4DE] flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="text-[#5F6B7C]">
                    <span className="font-bold text-[#192235]">
                      {featuredPost.author}
                    </span>
                    <span className="mx-2 text-[#8E98A8]">·</span>
                    <span>{featuredPost.publishedAt}</span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-bold text-blue-600 group-hover:gap-2.5 transition-all">
                    Read the complete guide
                    <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* 04. Latest Articles Grid (3-Column Desktop, 1-Column Mobile) */}
      <section id="articles-grid" className="bg-white py-14 border-b border-[#EAE4DE]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#192235]">
              {activeCategory === 'ALL' && !searchInput
                ? 'Latest Insights'
                : `Showing ${listPosts.length} ${listPosts.length === 1 ? 'article' : 'articles'}`}
            </h2>
            <span className="text-xs font-medium text-[#8E98A8]">
              Newest first
            </span>
          </div>

          {listPosts.length === 0 ? (
            <div className="rounded-2xl border border-[#EAE4DE] bg-[#FAF7F5] p-10 text-center">
              <p className="text-sm font-semibold text-[#192235]">
                No articles match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('ALL');
                  setSearchInput('');
                }}
                className="mt-3 text-xs font-bold text-blue-600 hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-3">
              {listPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-video w-full overflow-hidden rounded-2xl border border-[#EAE4DE] bg-[#FAF7F5]">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="mt-4 flex items-center gap-2 text-xs text-[#8E98A8]">
                      <span className="font-bold text-blue-600">
                        {post.category}
                      </span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={12} />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-bold text-[#192235] group-hover:text-blue-600 transition-colors leading-snug">
                      {post.title}
                    </h3>

                    <p className="mt-2 text-xs sm:text-sm text-[#5F6B7C] leading-relaxed line-clamp-3">
                      {post.subtitle}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#EAE4DE] flex items-center justify-between text-xs">
                    <span className="text-[#8E98A8]">{post.publishedAt}</span>
                    <span className="inline-flex items-center gap-1 font-bold text-blue-600">
                      Read article <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 05. Explore by Topic — Content Clusters */}
      <section className="border-b border-[#EAE4DE] bg-[#FAF7F5] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Build Your Knowledge
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#192235]">
              Explore the World of Search.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5F6B7C]">
              From technical foundations to advanced AI search strategies, find practical guides for every stage of your optimization journey.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {TOPIC_CLUSTERS.map((cluster) => (
              <div
                key={cluster.title}
                className="border-t-2 border-[#EAE4DE] pt-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-bold text-[#192235]">
                    {cluster.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#5F6B7C]">
                    {cluster.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => selectTopicCluster(cluster.category)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline w-fit"
                >
                  <span>Explore guides</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06. Free Learning Resources */}
      <section className="border-b border-[#EAE4DE] bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.4fr] lg:items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Free Learning Resources
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#192235]">
                Checklists &amp; Practical Frameworks
              </h2>
              <p className="mt-2.5 text-sm text-[#5F6B7C]">
                Reference guides you can share directly with engineering, product, and content teams.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  icon: CheckCircle2,
                  title: 'Technical SEO Audit Checklist',
                  href: '/blog/technical-seo-for-google-and-ai-crawlers',
                  tag: 'Checklist',
                },
                {
                  icon: BookOpen,
                  title: 'AEO Pillar Guide',
                  href: '/blog/what-is-answer-engine-optimization-aeo',
                  tag: 'Framework',
                },
                {
                  icon: FileText,
                  title: 'ChatGPT Search Playbook',
                  href: '/blog/chatgpt-search-geo-optimization-playbook',
                  tag: 'Playbook',
                },
              ].map((res) => {
                const Icon = res.icon;
                return (
                  <Link
                    key={res.title}
                    href={res.href}
                    className="rounded-2xl border border-[#EAE4DE] bg-[#FAF7F5] p-5 hover:border-blue-300 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <Icon size={18} className="text-blue-600" />
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">
                          {res.tag}
                        </span>
                      </div>
                      <h3 className="mt-3 text-sm font-bold text-[#192235]">
                        {res.title}
                      </h3>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-blue-600">
                      Open guide <ArrowRight size={12} />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 07. Product CTA (Clean Light UI) */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#EAE4DE] bg-[#FAF7F5] px-3.5 py-1 text-xs font-semibold text-[#5F6B7C]">
            <Sparkles size={14} className="text-blue-600" />
            <span>Turn Knowledge Into Action</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-[#192235]">
            You&apos;ve Learned the Strategy. Now Audit Your Website.
          </h2>
          <p className="mt-4 text-[#5F6B7C] text-sm sm:text-base max-w-xl mx-auto">
            Discover technical SEO issues, unanswered customer questions, and research-backed opportunities to improve your website&apos;s search readiness.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-sm shadow-blue-500/25 hover:bg-blue-700 transition-colors"
            >
              <span>Start Free Audit</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/how-it-works"
              className="rounded-xl border border-[#DFD9D2] bg-[#FAF7F5] px-7 py-3.5 text-sm font-semibold text-[#192235] hover:border-blue-300 transition-colors"
            >
              See How It Works
            </Link>
          </div>
          <p className="mt-4 text-xs text-[#8E98A8]">
            No credit card required
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
