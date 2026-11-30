'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Clock,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { Footer, Navbar } from '@/components/layout/Navbar';
import { BLOG_PILLARS, BLOG_POSTS, BlogCategory } from '@/lib/blog-data';

type FilterOption = 'ALL' | BlogCategory;

export default function BlogIndexPage() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('ALL');

  const filteredPosts =
    activeFilter === 'ALL'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeFilter);

  const categoryBadgeStyle = (category: BlogCategory) => {
    if (category === 'SEO') {
      return 'bg-blue-50 text-blue-700 border-blue-200';
    }
    if (category === 'AEO & GEO') {
      return 'bg-purple-50 text-purple-700 border-purple-200';
    }
    return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  };

  const pillarIcon = (category: BlogCategory) => {
    if (category === 'SEO') return <ShieldCheck size={22} className="text-blue-600" />;
    if (category === 'AEO & GEO') return <Target size={22} className="text-purple-600" />;
    return <TrendingUp size={22} className="text-emerald-600" />;
  };

  const pillarIconBg = (category: BlogCategory) => {
    if (category === 'SEO') return 'bg-blue-100';
    if (category === 'AEO & GEO') return 'bg-purple-100';
    return 'bg-emerald-100';
  };

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <Navbar />

      {/* Header Banner */}
      <section className="border-b border-[#EAE4DE] bg-[#FAF7F5] pt-14 pb-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white px-3.5 py-1.5 text-xs font-semibold text-blue-700 shadow-xs">
              <BookOpen size={14} className="text-blue-600" />
              <span>SiteUp SEO, AEO &amp; GEO Editorial</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl text-[#192235] leading-[1.1]">
              Master <span className="text-blue-600">SEO, AEO &amp; AI Search</span> Visibility.
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#5F6B7C] max-w-2xl">
              Practical deep-dives into technical SEO, Generative Engine Optimization (GEO), ChatGPT &amp; Perplexity citations, and how dual search visibility turns organic intent into qualified leads.
            </p>
          </div>

          {/* 3 Strategy Cards: SEO, AEO, How We Get Leads */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {BLOG_PILLARS.map((pillar) => {
              const isSelected = activeFilter === pillar.category;
              return (
                <button
                  key={pillar.category}
                  type="button"
                  onClick={() =>
                    setActiveFilter(isSelected ? 'ALL' : pillar.category)
                  }
                  className={`saas-card saas-card-hover p-6 text-left flex flex-col justify-between transition-all ${
                    isSelected ? 'ring-2 ring-blue-600 border-blue-400' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className={`grid h-11 w-11 place-items-center rounded-xl ${pillarIconBg(
                          pillar.category
                        )}`}
                      >
                        {pillarIcon(pillar.category)}
                      </div>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${categoryBadgeStyle(
                          pillar.category
                        )}`}
                      >
                        {pillar.badge}
                      </span>
                    </div>

                    <h2 className="mt-5 text-lg font-bold text-[#192235]">
                      {pillar.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-[#5F6B7C]">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#EAE4DE] flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#192235]">
                      {pillar.leadAngle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filter Bar + Articles Grid */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Latest Playbooks
              </span>
              <h2 className="mt-1 text-2xl font-bold text-[#192235]">
                Why, How &amp; Lead Generation Guides
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(['ALL', 'SEO', 'AEO & GEO', 'Lead Generation'] as FilterOption[]).map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveFilter(tab)}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                      activeFilter === tab
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'border border-[#EAE4DE] bg-[#FAF7F5] text-[#5F6B7C] hover:text-[#192235]'
                    }`}
                  >
                    {tab === 'ALL' ? 'All Articles' : tab}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {filteredPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="saas-card saas-card-hover overflow-hidden flex flex-col bg-white border border-[#EAE4DE] group"
              >
                <div className="relative h-56 w-full overflow-hidden bg-[#FAF7F5] border-b border-[#EAE4DE]">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span
                    className={`absolute top-4 left-4 rounded-full border px-3 py-1 text-[11px] font-bold backdrop-blur-xs ${categoryBadgeStyle(
                      post.category
                    )}`}
                  >
                    {post.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-[11px] font-medium text-[#8E98A8]">
                      <span>{post.publishedAt}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={12} />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-bold text-[#192235] group-hover:text-blue-600 transition-colors leading-snug">
                      {post.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-[#5F6B7C] leading-relaxed">
                      {post.subtitle}
                    </p>

                    <div className="mt-4 rounded-xl border border-[#EAE4DE] bg-[#FAF7F5] p-3 text-xs text-[#5F6B7C]">
                      <span className="font-bold text-[#192235]">Lead Impact: </span>
                      {post.leadImpact}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EAE4DE] flex items-center justify-between">
                    <div className="text-xs">
                      <span className="font-bold text-[#192235]">{post.author.name}</span>
                      <span className="text-[#8E98A8]"> · {post.author.role}</span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 group-hover:gap-2.5 transition-all">
                      Read Article
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Lead Capture CTA */}
      <section className="border-t border-[#EAE4DE] bg-[#FAF7F5] py-16">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#EAE4DE] bg-white px-3.5 py-1 text-xs font-semibold text-[#5F6B7C]">
            <Sparkles size={14} className="text-blue-600" />
            <span>Put These Playbooks Into Action</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#192235]">
            See how your website scores on Google &amp; AI Search right now.
          </h2>
          <p className="mt-3 text-[#5F6B7C] text-sm max-w-xl mx-auto">
            Run an automated technical SEO + AEO audit and uncover the exact fixes improving search discovery and answer readiness.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-sm shadow-blue-500/25 hover:bg-blue-700 transition-colors"
            >
              <span>Start Free Audit</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/#pricing"
              className="rounded-xl border border-[#DFD9D2] bg-white px-6 py-3 text-sm font-semibold text-[#192235] hover:border-blue-300 transition-colors"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
