import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Sparkles,
} from 'lucide-react';
import { Footer, Navbar } from '@/components/layout/Navbar';
import { BLOG_POSTS, getBlogPostBySlug } from '@/lib/blog-data';

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return { title: 'Article Not Found | Clearflow Insights' };
  }
  return {
    title: `${post.title} | Clearflow Insights`,
    description: post.subtitle,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.subtitle,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author],
      images: [{ url: post.image }],
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = post.relatedSlugs
    .map((s) => getBlogPostBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.subtitle,
    image: post.image,
    author: {
      '@type': 'Organization',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Clearflow',
    },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    mainEntity: post.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-6">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#5F6B7C]"
          >
            <Link href="/" className="hover:text-blue-600 transition-colors">
              Home
            </Link>
            <ChevronRight size={13} className="text-[#8E98A8]" />
            <Link href="/blog" className="hover:text-blue-600 transition-colors">
              Blog
            </Link>
            <ChevronRight size={13} className="text-[#8E98A8]" />
            <span className="text-[#192235] font-semibold">
              {post.categoryLabel}
            </span>
          </nav>

          {/* Editorial Header */}
          <header className="mt-6 max-w-4xl">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-700">
              {post.category} · Complete Guide
            </span>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl text-[#192235] leading-[1.12]">
              {post.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#5F6B7C] leading-relaxed">
              {post.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-y border-[#EAE4DE] py-3.5 text-xs text-[#5F6B7C]">
              <span className="font-bold text-[#192235]">{post.author}</span>
              <span className="text-[#8E98A8]">·</span>
              <span>Published {post.publishedAt}</span>
              <span className="text-[#8E98A8]">·</span>
              <span>Updated {post.updatedAt}</span>
              <span className="text-[#8E98A8]">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock size={13} />
                {post.readTime}
              </span>
            </div>
          </header>

          {/* 16:9 Cover Image */}
          <div className="mt-8 aspect-video max-w-4xl overflow-hidden rounded-2xl border border-[#EAE4DE] bg-white shadow-xs">
            <img
              src={post.image}
              alt={post.title}
              className="h-full w-full object-cover"
            />
          </div>

          {/* 2-Column Layout: Sticky TOC Left + Narrow Reading Column Right */}
          <div className="mt-12 grid gap-12 lg:grid-cols-[260px_minmax(0,740px)] lg:items-start">
            {/* Sticky Left Table of Contents + Free Audit Card */}
            <aside className="lg:sticky lg:top-24 space-y-6">
              <div className="border-l-2 border-[#EAE4DE] pl-4 space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#8E98A8]">
                  Table of contents
                </p>
                <ul className="space-y-2 text-xs font-medium text-[#5F6B7C]">
                  {post.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="hover:text-blue-600 transition-colors block leading-snug"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#article-faqs"
                      className="hover:text-blue-600 transition-colors block"
                    >
                      Frequently asked questions
                    </a>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[#EAE4DE] bg-white p-5 space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                  Free website audit
                </span>
                <p className="text-xs font-bold text-[#192235] leading-snug">
                  Discover your SEO and AEO opportunities.
                </p>
                <Link
                  href="/onboarding"
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-700 transition-colors"
                >
                  <span>Start Free Audit</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </aside>

            {/* Narrow Reading Column */}
            <div className="space-y-10">
              {/* Quick Answer / TL;DR */}
              <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-6">
                <span className="text-[11px] font-bold uppercase tracking-widest text-blue-700">
                  Quick answer
                </span>
                <p className="mt-2 text-sm sm:text-base font-medium leading-relaxed text-[#192235]">
                  {post.quickAnswer}
                </p>
              </div>

              {/* Article Sections */}
              <div className="rounded-3xl border border-[#EAE4DE] bg-white p-6 sm:p-10 space-y-10">
                {post.sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="space-y-4 scroll-mt-24"
                  >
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
                              size={16}
                              className="text-blue-600 shrink-0 mt-0.5"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.comparisonTable && (
                      <div className="overflow-x-auto rounded-xl border border-[#EAE4DE] mt-2">
                        <table className="w-full text-left text-xs sm:text-sm">
                          <thead className="bg-[#FAF7F5] border-b border-[#EAE4DE] text-[#192235]">
                            <tr>
                              <th className="px-4 py-3 font-bold">Dimension</th>
                              <th className="px-4 py-3 font-bold">Traditional SEO</th>
                              <th className="px-4 py-3 font-bold">AEO &amp; GEO</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#EAE4DE] text-[#5F6B7C]">
                            {section.comparisonTable.map((row) => (
                              <tr key={row.dimension}>
                                <td className="px-4 py-3 font-semibold text-[#192235]">
                                  {row.dimension}
                                </td>
                                <td className="px-4 py-3">{row.traditionalSeo}</td>
                                <td className="px-4 py-3">{row.aeoAndGeo}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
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

                {/* Article FAQs */}
                {post.faqs.length > 0 && (
                  <section
                    id="article-faqs"
                    className="pt-8 border-t border-[#EAE4DE] space-y-5 scroll-mt-24"
                  >
                    <h2 className="text-2xl font-bold text-[#192235] tracking-tight">
                      Frequently asked questions
                    </h2>
                    <div className="divide-y divide-[#EAE4DE] border-y border-[#EAE4DE]">
                      {post.faqs.map((faq) => (
                        <div key={faq.question} className="py-4">
                          <h3 className="text-sm sm:text-base font-bold text-[#192235]">
                            {faq.question}
                          </h3>
                          <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#5F6B7C]">
                            {faq.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              {/* Related Articles */}
              {relatedPosts.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="text-xl font-bold text-[#192235]">
                      Related Guides
                    </h2>
                    <Link
                      href="/blog"
                      className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline"
                    >
                      <ArrowLeft size={13} />
                      <span>All articles</span>
                    </Link>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    {relatedPosts.map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/blog/${rel.slug}`}
                        className="group rounded-2xl border border-[#EAE4DE] bg-white overflow-hidden hover:border-blue-300 transition-colors flex flex-col"
                      >
                        <div className="aspect-video w-full overflow-hidden border-b border-[#EAE4DE] bg-[#FAF7F5]">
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
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </article>

      {/* Clean Light Bottom CTA */}
      <section className="border-t border-[#EAE4DE] bg-white py-16">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#EAE4DE] bg-[#FAF7F5] px-3.5 py-1 text-xs font-semibold text-[#5F6B7C]">
            <Sparkles size={14} className="text-blue-600" />
            <span>Turn Knowledge Into Action</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#192235]">
            You&apos;ve Learned the Strategy. Now Audit Your Website.
          </h2>
          <p className="mt-3 text-sm text-[#5F6B7C] max-w-xl mx-auto">
            Discover technical SEO issues, unanswered customer questions, and research-backed opportunities to improve your website&apos;s search readiness.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-sm shadow-blue-500/20 hover:bg-blue-700 transition-colors"
            >
              <span>Start Free Audit</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/how-it-works"
              className="rounded-xl border border-[#DFD9D2] bg-[#FAF7F5] px-6 py-3 text-sm font-semibold text-[#192235] hover:border-blue-300 transition-colors"
            >
              See How It Works
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
