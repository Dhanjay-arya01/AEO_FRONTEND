import Link from 'next/link';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  Layers,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  XCircle,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { ScoreTrendChart } from '@/components/charts/ScoreTrendChart';
import { BLOG_POSTS } from '@/lib/blog-data';

const HOMEPAGE_FAQS = [
  {
    q: 'What is Answer Engine Optimization (AEO)?',
    a: 'AEO is the process of improving website content so that answer engines can more easily understand, extract, and reference relevant information when responding to user questions.',
  },
  {
    q: 'Is AEO a replacement for SEO?',
    a: 'No. Technical SEO ensures search engines can discover, crawl, and index your pages cleanly. AEO builds on top of that foundation so conversational AI platforms can accurately interpret and synthesize your answers. Clearflow helps you strengthen both together.',
  },
  {
    q: 'Can Clearflow guarantee that ChatGPT will cite my website?',
    a: 'No tool can ethically guarantee rankings or third-party AI citations because search engines and LLMs constantly evolve. Clearflow improves your readiness by eliminating technical friction, closing content gaps, and structuring direct answers that AI systems prefer.',
  },
  {
    q: 'Do I need technical SEO knowledge to use Clearflow?',
    a: 'Not at all. Every finding includes plain-English explanations of what was detected, why it matters for your business, and specific recommended improvements you can copy or hand straight to your team.',
  },
  {
    q: 'Does Clearflow automatically change my website?',
    a: 'No. Clearflow analyzes your publicly accessible pages in read-only mode and gives you prioritized recommendations to review and publish safely on your own terms.',
  },
  {
    q: 'What types of websites can I analyze?',
    a: 'You can audit SaaS marketing sites, e-commerce storefronts, agency portfolios, B2B landing pages, blogs, and content hubs—any publicly reachable website.',
  },
  {
    q: 'Can I get started for free?',
    a: 'Yes. Our Starter plan lets you run a free initial website audit with no credit card required so you can inspect your SEO and AEO readiness before upgrading.',
  },
];

export default function LandingPage() {
  const featuredArticles = BLOG_POSTS.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <Navbar />

      {/* 01. Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_1.12fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-700 shadow-xs">
                <Sparkles size={13} className="text-blue-600" />
                <span>Next-Gen Search Engine &amp; Answer Engine Optimization</span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[#192235] leading-[1.08]">
                AI-Powered SEO + AEO <span className="text-blue-600">Intelligence.</span>
              </h1>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#5F6B7C] max-w-xl">
                Understand how your website performs across traditional search and modern AI answer engines. Uncover technical issues, discover content gaps, and build a stronger presence wherever your customers search.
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
                  href="/how-it-works"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#DFD9D2] bg-white px-6 py-3.5 text-sm font-semibold text-[#192235] hover:border-blue-300 hover:bg-[#FAF7F5] transition-all"
                >
                  <span>See How It Works</span>
                  <ArrowUpRight size={16} className="text-[#8E98A8]" />
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-[#5F6B7C]">
                <span className="flex items-center gap-1.5 font-medium">
                  <CheckCircle2 size={15} className="text-emerald-600" /> No credit card required
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <CheckCircle2 size={15} className="text-emerald-600" /> Automated website audit
                </span>
              </div>
            </div>

            {/* Hero Dashboard Preview Card */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden border border-[#EAE4DE] bg-white p-5 sm:p-6 shadow-xl shadow-stone-300/35">
                <div className="mb-5 flex items-center justify-between border-b border-[#EAE4DE] pb-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">
                      Illustrative audit preview
                    </span>
                    <h2 className="text-base font-bold text-[#192235]">acme.ai</h2>
                  </div>
                  <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                    Audit completed
                  </span>
                </div>

                {/* Score indicators */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-xl border border-[#EAE4DE] bg-[#FAF7F5] p-3 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">SEO Score</p>
                    <p className="mt-1 text-2xl font-extrabold text-blue-600">78</p>
                    <span className="text-[10px] font-medium text-[#5F6B7C]">Technical health</span>
                  </div>
                  <div className="rounded-xl border border-[#EAE4DE] bg-[#FAF7F5] p-3 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">AEO Score</p>
                    <p className="mt-1 text-2xl font-extrabold text-purple-600">72</p>
                    <span className="text-[10px] font-medium text-[#5F6B7C]">Answer readiness</span>
                  </div>
                  <div className="rounded-xl border border-[#EAE4DE] bg-[#FAF7F5] p-3 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">Issues</p>
                    <p className="mt-1 text-2xl font-extrabold text-amber-600">14</p>
                    <span className="text-[10px] font-medium text-[#5F6B7C]">2 critical</span>
                  </div>
                  <div className="rounded-xl border border-[#EAE4DE] bg-[#FAF7F5] p-3 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">Pages</p>
                    <p className="mt-1 text-2xl font-extrabold text-[#192235]">32</p>
                    <span className="text-[10px] font-medium text-[#5F6B7C]">Pages analyzed</span>
                  </div>
                </div>

                {/* Embedded Score Chart */}
                <div className="mt-5 rounded-xl border border-[#EAE4DE] bg-white p-3.5">
                  <div className="mb-2 flex items-center justify-between text-[11px]">
                    <div>
                      <span className="font-bold text-[#192235]">Website optimization progress</span>
                      <span className="ml-2 text-[#8E98A8]">Last 30 days</span>
                    </div>
                    <div className="flex items-center gap-3 font-semibold">
                      <span className="inline-flex items-center gap-1 text-blue-600">
                        <span className="h-2 w-2 rounded-full bg-blue-600" /> SEO Score
                      </span>
                      <span className="inline-flex items-center gap-1 text-purple-600">
                        <span className="h-2 w-2 rounded-full bg-purple-600" /> AEO Score
                      </span>
                    </div>
                  </div>
                  <ScoreTrendChart height={145} />
                </div>

                <div className="mt-4 flex items-center justify-between rounded-xl bg-blue-50/70 border border-blue-200/60 p-3 text-xs text-blue-950">
                  <div className="flex items-center gap-2">
                    <Sparkles size={15} className="text-blue-600 shrink-0" />
                    <span>AI analysis identified 4 unanswered customer questions.</span>
                  </div>
                  <Link href="/onboarding" className="font-bold underline hover:text-blue-700 shrink-0 ml-2">
                    Try yours
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02. The Search Landscape Is Changing */}
      <section className="border-t border-[#EAE4DE] bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                The Evolution of Search
              </span>
              <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight sm:text-4xl text-[#192235] leading-tight">
                Your Customers Aren&apos;t Just Searching Google Anymore.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5F6B7C]">
                Search is evolving from lists of links to direct, conversational answers. Your customers discover products, compare alternatives, and make purchasing decisions through both traditional search engines and AI-powered platforms.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#192235]">
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                Your website needs to be ready for both.
              </p>
            </div>

            <div className="divide-y divide-[#EAE4DE] border-y border-[#EAE4DE]">
              <div className="py-6 flex items-start gap-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600">
                  <Search size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#192235]">Traditional Search</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5F6B7C]">
                    Users search for keywords, explore ranked websites, and visit pages to find information.
                  </p>
                </div>
              </div>

              <div className="py-6 flex items-start gap-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-purple-50 text-purple-600">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#192235]">AI-Powered Search</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5F6B7C]">
                    Users ask complete questions and receive synthesized answers, comparisons, and recommendations.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Monochrome Platform Logo Strip */}
          <div className="mt-14 pt-10 border-t border-[#EAE4DE] text-center">
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-5 text-[#8E98A8]">
              {[
                'Google',
                'ChatGPT',
                'Perplexity',
                'Gemini',
                'Claude',
              ].map((platform) => (
                <span
                  key={platform}
                  className="text-lg sm:text-xl font-bold tracking-tight text-[#5F6B7C]/80 hover:text-[#192235] transition-colors select-none"
                >
                  {platform}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs font-medium text-[#8E98A8]">
              Optimize your content for an evolving search ecosystem.
            </p>
          </div>
        </div>
      </section>

      {/* 03. Traditional Search vs. AI Search (Side-by-Side Search UI Mockups) */}
      <section id="features" className="border-t border-[#EAE4DE] bg-[#FAF7F5] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              One Question. Two Search Experiences.
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl text-[#192235]">
              Ranking Is Important. Being Part of the Answer Matters Too.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5F6B7C]">
              Traditional SEO helps customers discover your website. AEO helps your content become easier for AI-powered search systems to understand and reference.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Traditional Search Interface Mockup */}
            <div className="flex flex-col justify-between rounded-3xl border border-[#EAE4DE] bg-white p-6 sm:p-8 shadow-sm">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    Traditional Search
                  </span>
                  <span className="text-[11px] font-medium text-[#8E98A8]">Keyword SERP</span>
                </div>

                {/* Fake Search Bar */}
                <div className="flex items-center gap-2.5 rounded-full border border-[#DFD9D2] bg-[#FAF7F5] px-4 py-2.5 text-sm font-medium text-[#192235]">
                  <Search size={15} className="text-blue-600 shrink-0" />
                  <span>Best CRM for small businesses</span>
                </div>

                {/* Ranked Results */}
                <div className="mt-5 space-y-3.5">
                  <div className="rounded-xl border border-[#EAE4DE] p-3.5">
                    <span className="text-[11px] text-[#8E98A8]">example-crm.com</span>
                    <p className="text-sm font-bold text-blue-700">10 Best CRM Tools for Small Businesses</p>
                  </div>

                  <div className="rounded-xl border border-[#EAE4DE] p-3.5">
                    <span className="text-[11px] text-[#8E98A8]">software-guide.com</span>
                    <p className="text-sm font-bold text-blue-700">Compare the Best CRM Software</p>
                  </div>

                  <div className="rounded-xl border-2 border-blue-500 bg-blue-50/40 p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-blue-700">yourbrand.com</span>
                      <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                        Your Website
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm font-bold text-blue-800">
                      CRM Software Built for Growing Teams
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-6 pt-4 border-t border-[#EAE4DE] text-xs font-bold text-[#192235] flex items-center gap-2">
                <CheckCircle2 size={15} className="text-blue-600 shrink-0" />
                SEO helps your website get discovered.
              </p>
            </div>

            {/* AI Answer Engine Interface Mockup */}
            <div className="flex flex-col justify-between rounded-3xl bg-[#192235] text-white p-6 sm:p-8 shadow-lg">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-purple-300">
                    AI Answer Engine
                  </span>
                  <span className="text-[11px] font-medium text-slate-400">Conversational Synthesis</span>
                </div>

                {/* User Prompt Bubble */}
                <div className="rounded-2xl bg-slate-800/90 border border-slate-700 px-4 py-3 text-xs sm:text-sm text-slate-100">
                  &ldquo;What&apos;s the best CRM for a small business with a limited budget?&rdquo;
                </div>

                {/* Synthesized AI Answer */}
                <div className="mt-4 rounded-2xl bg-slate-900/70 border border-slate-800 p-4 sm:p-5 space-y-3 text-xs sm:text-sm">
                  <p className="text-slate-300">
                    Here are three CRM options worth considering based on affordability and ease of use:
                  </p>
                  <div className="space-y-2 text-slate-200">
                    <p>
                      <span className="font-bold text-white">1. Example CRM</span> — Best for automation.
                    </p>
                    <p>
                      <span className="font-bold text-white">2. Demo CRM</span> — Best for integrations.
                    </p>
                    <div className="rounded-xl border border-purple-500/40 bg-purple-500/10 p-3">
                      <p className="text-white">
                        <span className="font-bold">3. YourBrand</span> — Designed for growing teams with flexible pricing.
                      </p>
                      <span className="mt-1.5 inline-block rounded-md bg-purple-500/20 px-2 py-0.5 font-mono text-[11px] text-purple-200">
                        yourbrand.com
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-6 pt-4 border-t border-slate-700/70 text-xs font-bold text-white flex items-center gap-2">
                <Sparkles size={15} className="text-purple-400 shrink-0" />
                AEO helps your content become answer-ready.
              </p>
            </div>
          </div>

          <p className="mt-6 text-center text-[11px] text-[#8E98A8]">
            Illustrative search experiences, not actual rankings or AI-generated citations.
          </p>
        </div>
      </section>

      {/* 04. The Cost of Being Invisible & Visual Growth Flow */}
      <section className="border-t border-[#EAE4DE] bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.3fr] lg:items-start">
            <div className="lg:sticky lg:top-24">
              <span className="text-xs font-bold uppercase tracking-widest text-rose-600">
                The Cost of Invisibility
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#192235] leading-tight">
                What Happens When Search Engines Can&apos;t Understand Your Website?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5F6B7C]">
                You may have a great product, valuable content, and a beautiful website. But if search systems struggle to discover or understand your content, potential customers may never find it.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {[
                {
                  title: 'Missed Organic Traffic',
                  desc: 'Technical issues and weak page structure can limit your discoverability in traditional search.',
                  icon: AlertTriangle,
                  tone: 'text-amber-600 bg-amber-50',
                },
                {
                  title: 'Unanswered Customer Questions',
                  desc: 'Missing answers create gaps between what your customers search for and what your website provides.',
                  icon: AlertCircle,
                  tone: 'text-rose-600 bg-rose-50',
                },
                {
                  title: 'Lost Competitive Opportunities',
                  desc: 'Competitors with clearer, more comprehensive content may be easier for search systems to surface.',
                  icon: Layers,
                  tone: 'text-purple-600 bg-purple-50',
                },
                {
                  title: 'Missed Conversion Opportunities',
                  desc: 'When potential buyers cannot discover the right information, opportunities for qualified visits and conversions can be lost.',
                  icon: TrendingUp,
                  tone: 'text-blue-600 bg-blue-50',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="border-t border-[#EAE4DE] pt-5">
                    <div className={`grid h-9 w-9 place-items-center rounded-xl ${item.tone}`}>
                      <Icon size={17} />
                    </div>
                    <h3 className="mt-3.5 text-base font-bold text-[#192235]">{item.title}</h3>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#5F6B7C]">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Visual Flow Diagram: The Opportunity */}
          <div className="mt-16 rounded-3xl bg-[#FAF7F5] border border-[#EAE4DE] p-6 sm:p-10">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-blue-600">
                  The opportunity
                </span>
                <h3 className="mt-1 text-xl font-bold text-[#192235]">
                  From Search Visibility to Business Growth
                </h3>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-4">
              {[
                {
                  step: '01',
                  title: 'Better Website Discoverability',
                  sub: 'SEO + technical optimization',
                  color: 'border-blue-600',
                },
                {
                  step: '02',
                  title: 'Stronger Content Understanding',
                  sub: 'AEO + answer-focused content',
                  color: 'border-purple-600',
                },
                {
                  step: '03',
                  title: 'More Qualified Discovery Opportunities',
                  sub: 'Relevant searches and AI answers',
                  color: 'border-indigo-600',
                },
                {
                  step: '04',
                  title: 'Business Growth Opportunities',
                  sub: 'Traffic, leads and conversions',
                  color: 'border-emerald-600',
                },
              ].map((node, idx) => (
                <div key={node.step} className="relative flex items-stretch">
                  <div className={`w-full rounded-2xl bg-white border border-[#EAE4DE] border-t-2 ${node.color} p-5`}>
                    <span className="font-mono text-xs font-bold text-[#8E98A8]">{node.step}</span>
                    <h4 className="mt-2 text-sm font-bold text-[#192235]">{node.title}</h4>
                    <p className="mt-1 text-xs text-[#5F6B7C]">{node.sub}</p>
                  </div>
                  {idx < 3 && (
                    <span className="hidden md:flex items-center px-1.5 text-[#8E98A8] font-bold">
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05. One Platform. Two Search Strategies. (Alternating Text & Product UI Previews) */}
      <section className="border-t border-[#EAE4DE] bg-[#FAF7F5] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Meet Clearflow
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl text-[#192235]">
              Optimize for Search Engines. Prepare for Answer Engines.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5F6B7C]">
              Everything you need to understand your website&apos;s technical health, improve content discoverability, and identify opportunities across traditional and AI-powered search.
            </p>
          </div>

          <div className="space-y-20">
            {/* Row 1: Get Found in Search */}
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-[11px] font-bold text-blue-700">
                  <ShieldCheck size={13} /> Technical SEO
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#192235]">
                  Get Found in Search.
                </h3>
                <p className="text-sm sm:text-base text-[#5F6B7C] leading-relaxed">
                  Discover technical issues that prevent your website from reaching its organic search potential.
                </p>
                <ul className="space-y-2.5 pt-2">
                  {[
                    'Discover indexing and crawlability issues',
                    'Improve on-page SEO',
                    'Strengthen website architecture',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-[#192235]">
                      <CheckCircle2 size={16} className="text-blue-600 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Product UI Preview 1 */}
              <div className="rounded-2xl border border-[#EAE4DE] bg-white p-6 shadow-md">
                <div className="flex items-center justify-between pb-4 border-b border-[#EAE4DE]">
                  <span className="text-sm font-bold text-[#192235]">Technical SEO audit</span>
                  <span className="rounded-lg bg-blue-50 px-3 py-1 text-sm font-extrabold text-blue-700">
                    82/100
                  </span>
                </div>
                <div className="mt-5 space-y-4">
                  {[
                    { label: 'Crawlability', val: 95, color: 'bg-emerald-500' },
                    { label: 'Metadata', val: 76, color: 'bg-blue-600' },
                    { label: 'Page structure', val: 88, color: 'bg-blue-600' },
                    { label: 'Internal links', val: 69, color: 'bg-amber-500' },
                  ].map((metric) => (
                    <div key={metric.label}>
                      <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                        <span className="text-[#192235]">{metric.label}</span>
                        <span className="text-[#5F6B7C]">{metric.val}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-stone-100 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${metric.color}`}
                          style={{ width: `${metric.val}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Row 2: Become Answer-Ready */}
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              {/* Product UI Preview 2 */}
              <div className="order-2 lg:order-1 rounded-2xl border border-[#EAE4DE] bg-white p-6 shadow-md">
                <div className="flex items-center justify-between pb-4 border-b border-[#EAE4DE]">
                  <span className="text-sm font-bold text-[#192235]">Answer readiness</span>
                  <span className="rounded-lg bg-purple-50 px-3 py-1 text-sm font-extrabold text-purple-700">
                    68/100
                  </span>
                </div>
                <div className="mt-4 divide-y divide-[#EAE4DE]">
                  {[
                    { label: 'Clear product definition', ok: true },
                    { label: 'Missing pricing answers', ok: false },
                    { label: 'Incomplete FAQ content', ok: false },
                    { label: 'Relevant page topic', ok: true },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between py-3 text-xs sm:text-sm">
                      <span className="font-medium text-[#192235]">{row.label}</span>
                      {row.ok ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                          <CheckCircle2 size={15} /> Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600">
                          <AlertTriangle size={15} /> Gap found
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="order-1 lg:order-2 space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 border border-purple-200 px-3 py-1 text-[11px] font-bold text-purple-700">
                  <Target size={13} /> Answer Engine Optimization
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#192235]">
                  Become Answer-Ready.
                </h3>
                <p className="text-sm sm:text-base text-[#5F6B7C] leading-relaxed">
                  Understand how well your content answers real customer questions and supports AI-powered discovery.
                </p>
                <ul className="space-y-2.5 pt-2">
                  {[
                    'Discover unanswered questions',
                    'Identify meaningful content gaps',
                    'Improve answer clarity and completeness',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-[#192235]">
                      <CheckCircle2 size={16} className="text-purple-600 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Row 3: Know Exactly What to Improve */}
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[11px] font-bold text-emerald-700">
                  <Sparkles size={13} /> Prioritized Action Plan
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#192235]">
                  Know Exactly What to Improve.
                </h3>
                <p className="text-sm sm:text-base text-[#5F6B7C] leading-relaxed">
                  Get research-backed recommendations tailored to your actual website, not generic optimization advice.
                </p>
                <ul className="space-y-2.5 pt-2">
                  {[
                    'Page-specific recommendations',
                    'Prioritized technical fixes',
                    'Actionable content improvements',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-[#192235]">
                      <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Product UI Preview 3 */}
              <div className="rounded-2xl bg-[#192235] text-white p-6 shadow-xl">
                <div className="flex items-center justify-between pb-4 border-b border-slate-700/70">
                  <span className="text-sm font-bold text-white">Recommended actions</span>
                  <span className="rounded-full bg-rose-500/20 border border-rose-500/40 px-2.5 py-0.5 text-[11px] font-bold text-rose-300">
                    High priority
                  </span>
                </div>
                <div className="mt-5 rounded-xl bg-slate-900/80 border border-slate-800 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-bold text-white">Improve pricing page</h4>
                    <span className="font-mono text-[11px] text-slate-400">/pricing</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Add answers about refunds, cancellation and subscription limits.
                  </p>
                  <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-slate-400">Expected benefit</span>
                    <span className="font-semibold text-emerald-400">
                      Improved answer completeness
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-10 text-center text-[11px] text-[#8E98A8]">
            Illustrative product previews
          </p>
        </div>
      </section>

      {/* 06. Turn Insights Into Action (Before & After Impact) */}
      <section className="border-t border-[#EAE4DE] bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              From Content Gaps to Clear Answers
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl text-[#192235]">
              Small Improvements. Meaningful Opportunities.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5F6B7C]">
              See how Clearflow turns overlooked website issues into specific, actionable improvements that make your content easier to discover and understand.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Before Optimization */}
            <div className="rounded-3xl border border-[#EAE4DE] bg-[#FAF7F5] p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#EAE4DE]">
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
                    Before Optimization
                  </span>
                  <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-700">
                    Illustrative AEO readiness 42/100
                  </span>
                </div>

                <div className="mt-5 rounded-2xl bg-white border border-[#EAE4DE] p-5 space-y-2">
                  <h3 className="text-base font-bold text-[#192235]">Our Pricing Plans</h3>
                  <p className="text-xs text-[#5F6B7C] leading-relaxed">
                    Choose the perfect plan for your business. We offer flexible solutions for teams of all sizes.
                  </p>
                  <p className="text-xs text-[#8E98A8] italic">
                    Contact us for more information.
                  </p>
                </div>

                <div className="mt-5 space-y-2.5">
                  {[
                    'No direct pricing answers',
                    'Missing plan details',
                    'Unanswered customer questions',
                  ].map((issue) => (
                    <div key={issue} className="flex items-center gap-2 text-xs font-medium text-rose-700">
                      <XCircle size={15} className="shrink-0" />
                      <span>{issue}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* After Optimization */}
            <div className="rounded-3xl border-2 border-emerald-500/60 bg-emerald-50/25 p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-emerald-200/70">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    After Optimization
                  </span>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                    Illustrative AEO readiness 86/100
                  </span>
                </div>

                <div className="mt-5 rounded-2xl bg-white border border-emerald-200 p-5 space-y-3">
                  <h3 className="text-base font-bold text-[#192235]">
                    CRM Pricing for Small Businesses
                  </h3>
                  <p className="text-xs text-[#5F6B7C]">
                    Plans start at $19/month with monthly billing.
                  </p>
                  <div className="border-t border-[#EAE4DE] pt-2.5 space-y-2 text-xs">
                    <div>
                      <p className="font-bold text-[#192235]">Can I cancel anytime?</p>
                      <p className="text-[#5F6B7C]">Yes, monthly subscriptions can be cancelled before renewal.</p>
                    </div>
                    <div>
                      <p className="font-bold text-[#192235]">Is there a free trial?</p>
                      <p className="text-[#5F6B7C]">A 14-day free trial is available.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 space-y-2.5">
                  {[
                    'Direct, structured answers',
                    'Clear commercial information',
                    'Improved answer completeness',
                  ].map((win) => (
                    <div key={win} className="flex items-center gap-2 text-xs font-medium text-emerald-800">
                      <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                      <span>{win}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <p className="mt-6 text-center text-[11px] text-[#8E98A8]">
            Hypothetical example. Scores and business policies are illustrative, not measured results.
          </p>
        </div>
      </section>

      {/* 07. Built for Continuous Growth (Observer Mode Live Feed) */}
      <section className="border-t border-[#EAE4DE] bg-[#FAF7F5] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center">
            {/* Left Live Activity Feed UI */}
            <div className="rounded-3xl bg-[#192235] text-white p-6 sm:p-8 shadow-xl">
              <div className="flex items-center justify-between pb-4 border-b border-slate-700/70">
                <div className="flex items-center gap-2.5">
                  <Activity size={18} className="text-purple-400" />
                  <span className="text-sm font-bold">Observer Mode</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Monitoring
                </span>
              </div>

              <div className="mt-5 divide-y divide-slate-800">
                {[
                  {
                    text: 'New blog page discovered',
                    time: 'Today, 09:42 AM',
                    dot: 'bg-blue-400',
                  },
                  {
                    text: 'Meta description removed from /pricing',
                    time: 'Today, 08:15 AM',
                    dot: 'bg-amber-400',
                  },
                  {
                    text: 'Canonical issue resolved on /features',
                    time: 'Yesterday',
                    dot: 'bg-emerald-400',
                  },
                  {
                    text: 'New FAQ opportunity identified',
                    time: 'Yesterday',
                    dot: 'bg-purple-400',
                  },
                ].map((event) => (
                  <div key={event.text} className="py-3.5 flex items-center justify-between gap-4 text-xs sm:text-sm">
                    <div className="flex items-center gap-3">
                      <span className={`h-2 w-2 rounded-full shrink-0 ${event.dot}`} />
                      <span className="text-slate-100 font-medium">{event.text}</span>
                    </div>
                    <span className="text-[11px] text-slate-400 shrink-0">{event.time}</span>
                  </div>
                ))}
              </div>

              <p className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400">
                Illustrative monitoring activity
              </p>
            </div>

            {/* Right Benefit Copy */}
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-purple-600">
                Beyond One-Time Audits
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#192235]">
                Your Website Evolves. Your Optimization Should Too.
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5F6B7C]">
                New pages, content updates, and website releases can introduce new issues. Clearflow helps you stay informed as your website changes.
              </p>

              <div className="mt-8 space-y-5 border-t border-[#EAE4DE] pt-6">
                {[
                  {
                    title: 'Detect Changes',
                    desc: 'Know when important pages or content change.',
                  },
                  {
                    title: 'Prevent Regressions',
                    desc: 'Discover newly introduced optimization issues.',
                  },
                  {
                    title: 'Track Progress',
                    desc: 'Understand how your website improves over time.',
                  },
                ].map((b) => (
                  <div key={b.title} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-purple-600 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-[#192235]">{b.title}</h3>
                      <p className="text-xs sm:text-sm text-[#5F6B7C]">{b.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href="/how-it-works"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:underline"
                >
                  <span>Explore how Observer Mode works</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 08. Who Is Clearflow For? */}
      <section className="border-t border-[#EAE4DE] bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Who Is Clearflow For?
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#192235]">
              Built for Modern Teams Driving Search Growth
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Building2,
                title: 'SaaS & Startups',
                desc: 'Improve product discoverability, identify unanswered buyer questions, and optimize high-value landing pages.',
                tone: 'bg-blue-50 text-blue-600',
              },
              {
                icon: Briefcase,
                title: 'SEO & Marketing Agencies',
                desc: 'Discover optimization opportunities across client websites and deliver actionable audit insights.',
                tone: 'bg-purple-50 text-purple-600',
              },
              {
                icon: ShoppingBag,
                title: 'E-commerce Businesses',
                desc: 'Improve product content, discover commercial question gaps, and strengthen category page visibility.',
                tone: 'bg-emerald-50 text-emerald-600',
              },
              {
                icon: Users,
                title: 'Content & Growth Teams',
                desc: 'Discover relevant topics, create more comprehensive content, and align your website with customer search intent.',
                tone: 'bg-amber-50 text-amber-600',
              },
            ].map((seg) => {
              const Icon = seg.icon;
              return (
                <div key={seg.title} className="border-t-2 border-[#EAE4DE] pt-6">
                  <div className={`grid h-10 w-10 place-items-center rounded-xl ${seg.tone}`}>
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#192235]">{seg.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#5F6B7C]">
                    {seg.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 09. Compact How It Works Section (3 Steps) */}
      <section id="how" className="border-t border-[#EAE4DE] bg-[#FAF7F5] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Simple to Start. Powerful Under the Hood.
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#192235]">
              From Website URL to Actionable Insights.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5F6B7C]">
              No complex setup. No manual spreadsheets. Just enter your website and discover what needs improvement.
            </p>
          </div>

          <div className="relative grid gap-8 md:grid-cols-3">
            {[
              {
                step: 'STEP 01',
                title: 'Enter Your Website',
                desc: 'Provide your domain and basic business information.',
              },
              {
                step: 'STEP 02',
                title: 'Let Clearflow Analyze',
                desc: 'We crawl your website, evaluate SEO and AEO signals, and research relevant opportunities.',
              },
              {
                step: 'STEP 03',
                title: 'Get Your Action Plan',
                desc: 'Receive prioritized recommendations tailored to your website.',
              },
            ].map((item) => (
              <div key={item.step} className="rounded-2xl bg-white border border-[#EAE4DE] p-7">
                <span className="font-mono text-xs font-extrabold tracking-wider text-blue-600">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#192235]">{item.title}</h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#5F6B7C]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:underline"
            >
              <span>Explore our complete eight-stage intelligence pipeline</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Insights & Resources (3 Featured Blog Articles) */}
      <section id="blog" className="border-t border-[#EAE4DE] bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Insights &amp; Resources
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#192235]">
                Stay Ahead of the Future of Search.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#5F6B7C]">
                Practical guides on SEO, Answer Engine Optimization, and building visibility in an AI-powered search landscape.
              </p>
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-600 hover:underline shrink-0"
            >
              <span>View all articles</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {featuredArticles.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col"
              >
                <div className="h-48 w-full overflow-hidden rounded-2xl border border-[#EAE4DE] bg-[#FAF7F5]">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="pt-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] text-[#8E98A8]">
                      <span className="font-bold text-blue-600">{post.category}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={11} />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-[#192235] group-hover:text-blue-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#5F6B7C] line-clamp-2">
                      {post.subtitle}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-blue-600">
                    Read article <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Pricing Section */}
      <section id="pricing" className="border-t border-[#EAE4DE] bg-[#FAF7F5] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Pricing
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#192235]">
              Simple Plans for Every Growth Stage
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5F6B7C]">
              Start free with an automated website audit and upgrade as your search strategy scales.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Starter */}
            <div className="rounded-3xl p-8 bg-white border border-[#EAE4DE] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#5F6B7C]">Starter</span>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-[#192235]">$0</span>
                </div>
                <p className="mt-2 text-sm font-bold text-[#192235]">
                  Discover your website&apos;s potential
                </p>
                <p className="mt-1 text-xs text-[#5F6B7C]">
                  For individuals and small websites
                </p>
                <div className="mt-6 space-y-3 border-t border-[#EAE4DE] pt-6">
                  {[
                    '1 website domain audit',
                    'Technical SEO health scan',
                    'Initial AEO answer-readiness check',
                    'Prioritized action checklist',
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

            {/* Growth */}
            <div className="rounded-3xl p-8 bg-white border-2 border-blue-600 shadow-lg flex flex-col justify-between relative">
              <span className="absolute -top-3 right-6 rounded-full bg-blue-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                Most Popular
              </span>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Growth</span>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-[#192235]">$49</span>
                  <span className="text-xs text-[#8E98A8]">/mo</span>
                </div>
                <p className="mt-2 text-sm font-bold text-[#192235]">
                  Continuously improve your visibility
                </p>
                <p className="mt-1 text-xs text-[#5F6B7C]">
                  For SaaS and growing businesses
                </p>
                <div className="mt-6 space-y-3 border-t border-[#EAE4DE] pt-6">
                  {[
                    'Up to 5 website domains',
                    'Full SEO + AEO + live research audits',
                    'Page-specific FAQ & metadata recommendations',
                    'Observer Mode change monitoring',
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
                <span>Get Started</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* Scale */}
            <div className="rounded-3xl p-8 bg-white border border-[#EAE4DE] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-purple-600">Scale</span>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-[#192235]">$149</span>
                  <span className="text-xs text-[#8E98A8]">/mo</span>
                </div>
                <p className="mt-2 text-sm font-bold text-[#192235]">
                  Scale optimization across clients
                </p>
                <p className="mt-1 text-xs text-[#5F6B7C]">
                  For agencies and multi-brand teams
                </p>
                <div className="mt-6 space-y-3 border-t border-[#EAE4DE] pt-6">
                  {[
                    'Up to 25 client domains',
                    'Complete Audits & Observer Mode across projects',
                    'Scheduled monitoring (Upcoming)',
                    'Exportable & white-label reports (Upcoming)',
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

      {/* 12. Customer-Focused Homepage FAQ */}
      <section className="border-t border-[#EAE4DE] bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:items-start">
            <div className="lg:sticky lg:top-24">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Frequently Asked Questions
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#192235]">
                Common Questions Before You Start
              </h2>
              <p className="mt-3 text-sm text-[#5F6B7C] leading-relaxed">
                Want deeper technical details on crawling, deterministic rules, and RAG? Visit our{' '}
                <Link href="/how-it-works" className="font-semibold text-blue-600 hover:underline">
                  How It Works
                </Link>{' '}
                page.
              </p>
            </div>

            <div className="divide-y divide-[#EAE4DE] border-y border-[#EAE4DE]">
              {HOMEPAGE_FAQS.map((faq, idx) => (
                <details key={faq.q} open={idx === 0} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm sm:text-base font-bold text-[#192235] hover:text-blue-600 transition-colors">
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      className="shrink-0 text-[#8E98A8] transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#5F6B7C] pr-6">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 13. Final CTA */}
      <section className="relative overflow-hidden bg-[#0F172A] py-20 text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px] opacity-30" />
        <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-56 w-96 rounded-full bg-blue-600/25 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-300">
            The Future of Search Is Already Here
          </span>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl tracking-tight">
            Be Discoverable. Be Understandable. Be Answer-Ready.
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Discover what&apos;s holding your website back and uncover new opportunities across traditional search and AI-powered discovery.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/30 hover:bg-blue-500 transition-colors"
            >
              <span>Start Your Free Website Audit</span>
              <ArrowRight size={16} />
            </Link>
          </div>
          <p className="mt-4 text-xs text-slate-400">
            No credit card required · Actionable SEO &amp; AEO insights
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#EAE4DE] bg-[#FAF7F5] py-10 text-xs text-[#8E98A8]">
        <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#192235]">Clearflow AI</span>
            <span>· Built for modern search &amp; answer engine intelligence.</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/how-it-works" className="hover:text-blue-600">How It Works</Link>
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
