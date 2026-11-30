import Link from 'next/link';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Target,
  CheckCircle2,
  TrendingUp,
  ArrowUpRight,
  BookOpen,
  Clock,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { ScoreTrendChart } from '@/components/charts/ScoreTrendChart';
import { BLOG_PILLARS, BLOG_POSTS } from '@/lib/blog-data';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1.1fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white px-3.5 py-1.5 text-xs font-semibold text-blue-700 shadow-xs">
                <Sparkles size={14} className="text-blue-600" />
                <span>Next-Gen Search Engine & Answer Engine Optimization</span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[#192235] leading-[1.08]">
                AI-Powered SEO + AEO <span className="text-blue-600">Intelligence.</span>
              </h1>

              <p className="mt-6 text-lg leading-relaxed text-[#5F6B7C] max-w-xl">
                Understand how your website performs across both traditional Google search and conversational answer engines like ChatGPT, Perplexity, and Claude. Audit technical health, fix content gaps, and turn search intent into measurable visibility.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/onboarding"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm shadow-blue-500/25 hover:bg-blue-700 transition-all hover:gap-3"
                >
                  <span>Start Free Audit</span>
                  <ArrowRight size={16} />
                </Link>

                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#DFD9D2] bg-white px-6 py-3.5 text-sm font-semibold text-[#192235] hover:border-blue-300 hover:bg-[#FAF7F5] transition-all"
                >
                  <span>Explore Platform</span>
                  <ArrowUpRight size={16} className="text-[#8E98A8]" />
                </Link>
              </div>

              <div className="mt-8 flex items-center gap-6 text-xs text-[#5F6B7C]">
                <span className="flex items-center gap-1.5 font-medium">
                  <CheckCircle2 size={15} className="text-emerald-600" /> No credit card required
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <CheckCircle2 size={15} className="text-emerald-600" /> 5-minute automated crawl
                </span>
              </div>
            </div>

            {/* Hero Dashboard Preview Card */}
            <div className="relative">
              <div className="saas-card overflow-hidden border border-[#EAE4DE] bg-white p-5 shadow-lg shadow-stone-200/50">
                {/* Header preview bar */}
                <div className="mb-5 flex items-center justify-between border-b border-[#EAE4DE] pb-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                      Live Audit Preview
                    </span>
                    <h2 className="text-base font-bold text-[#192235]">acme.ai</h2>
                  </div>
                  <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                    Audit Completed
                  </span>
                </div>

                {/* Score indicators */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-xl border border-[#EAE4DE] bg-[#FAF7F5] p-3 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">SEO Score</p>
                    <p className="mt-1 text-2xl font-extrabold text-blue-600">78</p>
                    <span className="text-[10px] font-semibold text-emerald-600">+6.4% gain</span>
                  </div>
                  <div className="rounded-xl border border-[#EAE4DE] bg-[#FAF7F5] p-3 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">AEO Score</p>
                    <p className="mt-1 text-2xl font-extrabold text-purple-600">72</p>
                    <span className="text-[10px] font-semibold text-emerald-600">+9.1% gain</span>
                  </div>
                  <div className="rounded-xl border border-[#EAE4DE] bg-[#FAF7F5] p-3 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">Issues</p>
                    <p className="mt-1 text-2xl font-extrabold text-amber-600">14</p>
                    <span className="text-[10px] font-semibold text-stone-500">2 Critical</span>
                  </div>
                  <div className="rounded-xl border border-[#EAE4DE] bg-[#FAF7F5] p-3 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">Pages</p>
                    <p className="mt-1 text-2xl font-extrabold text-[#192235]">32</p>
                    <span className="text-[10px] font-semibold text-emerald-600">100% parsed</span>
                  </div>
                </div>

                {/* Embedded Score Chart */}
                <div className="mt-5 rounded-xl border border-[#EAE4DE] bg-white p-3.5">
                  <ScoreTrendChart height={150} />
                </div>

                {/* Floating highlight badge */}
                <div className="mt-4 flex items-center justify-between rounded-xl bg-blue-50/70 border border-blue-200/60 p-3 text-xs text-blue-900">
                  <div className="flex items-center gap-2">
                    <Sparkles size={16} className="text-blue-600 shrink-0" />
                    <span>Perplexity visibility benchmark identified 4 unanswered questions</span>
                  </div>
                  <Link href="/login" className="font-bold underline hover:text-blue-700 shrink-0 ml-2">
                    Inspect
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how" className="border-t border-[#EAE4DE] bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Methodology
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl text-[#192235]">
              How Clearflow Optimizes Your Search Footprint
            </h2>
            <p className="mt-3 text-sm text-[#5F6B7C]">
              A continuous, automated intelligence loop designed for modern search engines and LLMs.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-4">
            {[
              {
                step: '01',
                title: 'Enter Website',
                desc: 'Provide your domain, target audience, and primary commercial keywords to kick off a headless crawl.',
              },
              {
                step: '02',
                title: 'AI + Technical Analysis',
                desc: 'We crawl DOM nodes, verify canonicals, schemas, Core Web Vitals, and evaluate semantic structure.',
              },
              {
                step: '03',
                title: 'Research + RAG',
                desc: 'Cross-reference live web intelligence and answer engines to locate high-intent content gaps.',
              },
              {
                step: '04',
                title: 'Get Recommendations',
                desc: 'Receive prioritized, AI-generated code fixes, FAQ schemas, and content additions with estimated visibility impact.',
              },
            ].map((item) => (
              <div key={item.step} className="saas-card saas-card-hover p-6 relative">
                <span className="text-2xl font-black text-blue-600/30">{item.step}</span>
                <h3 className="mt-4 text-base font-bold text-[#192235]">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5F6B7C]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO + AEO Comparison Feature Cards */}
      <section id="features" className="py-20 bg-[#FAF7F5]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Dual Search Intelligence
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#192235]">
              Built for Traditional Search & AI Answer Engines
            </h2>
            <p className="mt-3 text-sm text-[#5F6B7C]">
              Rank at the top of Google results while ensuring ChatGPT, Perplexity, and Claude quote your site as the primary authoritative answer.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* SEO Feature Card */}
            <div className="saas-card saas-card-hover p-8 bg-white border border-[#EAE4DE]">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-100 text-blue-600">
                <ShieldCheck size={26} />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-[#192235]">Technical & On-Page SEO</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5F6B7C]">
                Eliminate the technical friction preventing search crawlers from correctly indexing your highest value revenue pages.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  'Technical SEO (Status codes, robots.txt, sitemaps)',
                  'On-page analysis (H1-H3 hierarchy, title tag length)',
                  'Metadata & OpenGraph hygiene',
                  'JSON-LD Structured data validation',
                  'Internal linking graph & orphaned page detection',
                ].map((feature) => (
                  <div key={feature} className="flex items-center gap-2.5 text-xs text-[#192235]">
                    <CheckCircle2 size={16} className="text-blue-600 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* AEO Feature Card */}
            <div className="saas-card saas-card-hover p-8 bg-white border border-[#EAE4DE]">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-purple-100 text-purple-600">
                <Target size={26} />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-[#192235]">Answer Engine Optimization (AEO)</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5F6B7C]">
                Optimize for conversational query synthesis where LLMs select only 1 to 3 authoritative sources per response.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  'Conversational question analysis & search intent clustering',
                  'Answer completeness & authoritative citation checks',
                  'Content gap discovery vs. high-ranking alternatives',
                  'High-intent FAQ opportunity generation',
                  'Perplexity, ChatGPT & Claude visibility benchmark',
                ].map((feature) => (
                  <div key={feature} className="flex items-center gap-2.5 text-xs text-[#192235]">
                    <CheckCircle2 size={16} className="text-purple-600 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section: SEO, AEO & How We Get Leads */}
      <section id="blog" className="border-t border-[#EAE4DE] bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                SEO, AEO &amp; GEO Playbooks
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#192235]">
                Learn Why, How &amp; How We Get Leads
              </h2>
              <p className="mt-3 text-sm text-[#5F6B7C]">
                Actionable guides on AI search visibility, ChatGPT search optimization, technical SEO, and turning search citations into qualified customer pipeline.
              </p>
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD9D2] bg-[#FAF7F5] px-4 py-2.5 text-xs font-bold text-[#192235] hover:border-blue-400 hover:text-blue-600 transition-colors shrink-0"
            >
              <BookOpen size={14} />
              <span>View All Articles</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* 3 Strategy Pillar Cards: SEO, AEO, How We Get Leads */}
          <div className="grid gap-6 md:grid-cols-3 mb-12">
            {BLOG_PILLARS.map((pillar) => {
              const isSeo = pillar.category === 'SEO';
              const isAeo = pillar.category === 'AEO & GEO';
              return (
                <Link
                  key={pillar.category}
                  href="/blog"
                  className="saas-card saas-card-hover p-6 bg-[#FAF7F5] border border-[#EAE4DE] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`grid h-10 w-10 place-items-center rounded-xl ${
                          isSeo
                            ? 'bg-blue-100 text-blue-600'
                            : isAeo
                            ? 'bg-purple-100 text-purple-600'
                            : 'bg-emerald-100 text-emerald-600'
                        }`}
                      >
                        {isSeo ? (
                          <ShieldCheck size={20} />
                        ) : isAeo ? (
                          <Target size={20} />
                        ) : (
                          <TrendingUp size={20} />
                        )}
                      </span>
                      <span className="text-[11px] font-bold text-[#8E98A8] uppercase tracking-wider">
                        {pillar.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#192235]">{pillar.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#5F6B7C]">
                      {pillar.description}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-[#EAE4DE] text-xs font-semibold text-[#192235]">
                    {pillar.leadAngle}
                  </p>
                </Link>
              );
            })}
          </div>

          {/* Featured Blog Articles Grid with Cover Images */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="saas-card saas-card-hover overflow-hidden bg-white border border-[#EAE4DE] flex flex-col group"
              >
                <div className="h-40 w-full overflow-hidden border-b border-[#EAE4DE] bg-[#FAF7F5]">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-[#8E98A8]">
                      <span className="font-bold text-blue-600">{post.category}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={11} />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="mt-2 text-sm font-bold text-[#192235] group-hover:text-blue-600 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#5F6B7C] line-clamp-2">
                      {post.subtitle}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-blue-600">
                    Read article <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="border-t border-[#EAE4DE] bg-[#FAF7F5] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Pricing
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#192235]">
              Simple, Transparent Plans for Every Growth Stage
            </h2>
            <p className="mt-3 text-sm text-[#5F6B7C]">
              Start with a free site audit and upgrade as you scale SEO &amp; AI search visibility across domains.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Starter Plan */}
            <div className="saas-card p-8 bg-white border border-[#EAE4DE] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#5F6B7C]">Starter</span>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-[#192235]">$0</span>
                  <span className="text-xs text-[#8E98A8]">/ forever</span>
                </div>
                <p className="mt-3 text-xs text-[#5F6B7C]">
                  Ideal for testing technical SEO and AEO readiness on your primary website.
                </p>
                <div className="mt-6 space-y-3 border-t border-[#EAE4DE] pt-6">
                  {[
                    '1 active project domain',
                    'Full SEO + AEO initial crawl',
                    'Up to 25 audited pages',
                    'Actionable issue checklist',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-[#192235]">
                      <CheckCircle2 size={15} className="text-blue-600 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <Link
                href="/onboarding"
                className="mt-8 w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#DFD9D2] bg-[#FAF7F5] py-3 text-xs font-bold text-[#192235] hover:border-blue-400 hover:text-blue-600 transition-colors"
              >
                Start Free Audit
              </Link>
            </div>

            {/* Growth Plan (Highlighted) */}
            <div className="saas-card p-8 bg-white border-2 border-blue-600 shadow-lg flex flex-col justify-between relative">
              <span className="absolute -top-3 right-6 rounded-full bg-blue-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                Most Popular
              </span>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Growth</span>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-[#192235]">$49</span>
                  <span className="text-xs text-[#8E98A8]">/ month</span>
                </div>
                <p className="mt-3 text-xs text-[#5F6B7C]">
                  Built for SaaS teams actively capturing organic Google &amp; ChatGPT Search leads.
                </p>
                <div className="mt-6 space-y-3 border-t border-[#EAE4DE] pt-6">
                  {[
                    'Up to 5 project domains',
                    'Unlimited SEO + AEO + Observer audits',
                    'ChatGPT, Perplexity & Claude citation tracking',
                    'AI FAQ & JSON-LD schema generator',
                    'Competitor content gap benchmarks',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-[#192235]">
                      <CheckCircle2 size={15} className="text-blue-600 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <Link
                href="/signup"
                className="mt-8 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-xs font-bold text-white shadow-sm shadow-blue-500/20 hover:bg-blue-700 transition-colors"
              >
                <span>Get Started with Growth</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* Agency / Scale Plan */}
            <div className="saas-card p-8 bg-white border border-[#EAE4DE] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-purple-600">Scale &amp; Agencies</span>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-[#192235]">$149</span>
                  <span className="text-xs text-[#8E98A8]">/ month</span>
                </div>
                <p className="mt-3 text-xs text-[#5F6B7C]">
                  For marketing agencies and multi-brand teams managing high-volume client pipelines.
                </p>
                <div className="mt-6 space-y-3 border-t border-[#EAE4DE] pt-6">
                  {[
                    '25+ client domains',
                    'Dedicated priority worker queue',
                    'Continuous Observer Mode monitoring',
                    'White-label audit & lead reports',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-[#192235]">
                      <CheckCircle2 size={15} className="text-purple-600 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <Link
                href="/signup"
                className="mt-8 w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#DFD9D2] bg-[#FAF7F5] py-3 text-xs font-bold text-[#192235] hover:border-purple-400 hover:text-purple-600 transition-colors"
              >
                Choose Scale Plan
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="bg-gradient-to-br from-[#192235] to-[#0F172A] py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-extrabold sm:text-4xl tracking-tight">
            Analyze your website and discover what to improve.
          </h2>
          <p className="mt-4 text-slate-300 text-base max-w-xl mx-auto">
            Get instant visibility into technical SEO errors, answer engine citation gaps, and high-impact content opportunities.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/30 hover:bg-blue-500 transition-colors"
            >
              <span>Start Free Audit</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/login"
              className="rounded-xl border border-slate-700 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Sign In to Workspace
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#EAE4DE] bg-[#FAF7F5] py-10 text-xs text-[#8E98A8]">
        <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#192235]">Clearflow AI</span>
            <span>· Built for modern search & answer engine intelligence.</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/blog" className="hover:text-blue-600">Blog</Link>
            <Link href="/#pricing" className="hover:text-blue-600">Pricing</Link>
            <Link href="/login" className="hover:text-blue-600">Sign In</Link>
            <span>© 2026 Clearflow Inc.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
