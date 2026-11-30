import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Lightbulb,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { Footer, Navbar } from '@/components/layout/Navbar';
import { BLOG_POSTS, getBlogPostBySlug } from '@/lib/blog-data';

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <Navbar />

      <article className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-6">
          {/* Back link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F6B7C] hover:text-blue-600 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to all SEO &amp; AEO articles</span>
          </Link>

          {/* Title & Meta */}
          <div className="mt-6">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
              {post.category}
            </span>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl text-[#192235] leading-[1.15]">
              {post.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#5F6B7C] leading-relaxed">
              {post.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-y border-[#EAE4DE] py-4 text-xs text-[#5F6B7C]">
              <div>
                <span className="font-bold text-[#192235]">{post.author.name}</span>
                <span className="text-[#8E98A8]"> · {post.author.role}</span>
              </div>
              <span>·</span>
              <span>{post.publishedAt}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Clock size={13} />
                {post.readTime}
              </span>
            </div>
          </div>

          {/* Hero Image */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-[#EAE4DE] bg-white shadow-sm">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-64 sm:h-96 object-cover"
            />
          </div>

          {/* Why / How / Lead Impact Cards */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="saas-card p-5 bg-white">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600">
                <Lightbulb size={15} />
                <span>Why It Matters</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#5F6B7C]">
                {post.whyItMatters}
              </p>
            </div>

            <div className="saas-card p-5 bg-white">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-600">
                <Target size={15} />
                <span>How To Apply</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#5F6B7C]">
                {post.howToApply}
              </p>
            </div>

            <div className="saas-card p-5 bg-white">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600">
                <TrendingUp size={15} />
                <span>How You Get Leads</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#5F6B7C]">
                {post.leadImpact}
              </p>
            </div>
          </div>

          {/* Article Body */}
          <div className="mt-10 saas-card bg-white p-6 sm:p-10 space-y-8 border border-[#EAE4DE]">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl font-bold text-[#192235] tracking-tight">
                  {section.heading}
                </h2>

                {section.body.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-base leading-relaxed text-[#5F6B7C]"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="space-y-2.5 pt-1">
                    {section.bullets.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#192235]"
                      >
                        <CheckCircle2
                          size={17}
                          className="text-blue-600 shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.callout && (
                  <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-xs sm:text-sm text-blue-950">
                    <span className="font-bold uppercase tracking-wider text-blue-700 block mb-1 text-[11px]">
                      {section.callout.label}
                    </span>
                    {section.callout.text}
                  </div>
                )}
              </section>
            ))}

            {/* In-article Conversion Card */}
            <div className="mt-8 rounded-2xl border border-[#EAE4DE] bg-[#FAF7F5] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 mb-1.5">
                  <Sparkles size={14} />
                  <span>Free Automated Website Audit</span>
                </div>
                <h3 className="text-xl font-bold text-[#192235]">
                  Want to check if your site passes these SEO + AEO checks?
                </h3>
                <p className="mt-1 text-xs text-[#5F6B7C]">
                  Audit technical SEO, schema markup, and AI answer engine readiness automatically.
                </p>
              </div>
              <Link
                href="/onboarding"
                className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-sm shadow-blue-500/20 hover:bg-blue-700 transition-colors"
              >
                <span>Start Free Audit</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* Related Articles */}
          <div className="mt-14">
            <h2 className="text-xl font-bold text-[#192235] mb-5">
              Continue Reading
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="saas-card saas-card-hover overflow-hidden bg-white flex flex-col group"
                >
                  <div className="h-40 w-full overflow-hidden border-b border-[#EAE4DE] bg-[#FAF7F5]">
                    <img
                      src={rel.image}
                      alt={rel.title}
                      className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">
                      {rel.category}
                    </span>
                    <h3 className="mt-1.5 text-base font-bold text-[#192235] group-hover:text-blue-600 transition-colors">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-xs text-[#5F6B7C] line-clamp-2">
                      {rel.subtitle}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}
