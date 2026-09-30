import Link from 'next/link';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Target,
  Bot,
  Zap,
  CheckCircle2,
  TrendingUp,
  BarChart3,
  Search,
  ChevronRight,
  Database,
  Layers,
  ArrowUpRight,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { ScoreRing } from '@/components/ui/ScoreRing';
import { ScoreTrendChart } from '@/components/charts/ScoreTrendChart';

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

      {/* Pipeline Visualization Section */}
      <section id="pipeline" className="border-t border-[#EAE4DE] bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Audit Pipeline
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#192235]">
              Real-Time End-to-End Processing Workflow
            </h2>
            <p className="mt-3 text-sm text-[#5F6B7C]">
              Every audit transitions through automated stages monitored live via worker queues.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {[
              { name: 'Crawl', icon: Search },
              { name: 'SEO', icon: ShieldCheck },
              { name: 'AEO', icon: Target },
              { name: 'Research', icon: Database },
              { name: 'RAG', icon: Layers },
              { name: 'Generate', icon: Sparkles },
              { name: 'Validate', icon: CheckCircle2 },
            ].map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <div key={stage.name} className="flex items-center">
                  <div className="flex items-center gap-2 rounded-xl border border-[#EAE4DE] bg-[#FAF7F5] px-4 py-3 text-xs font-bold text-[#192235] shadow-xs">
                    <Icon size={16} className="text-blue-600" />
                    <span>{stage.name}</span>
                  </div>
                  {idx < 6 && (
                    <span className="mx-2 text-[#8E98A8] font-bold">→</span>
                  )}
                </div>
              );
            })}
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
            <Link href="/login" className="hover:text-blue-600">User Login</Link>
            <Link href="/login" className="hover:text-blue-600">Admin Console</Link>
            <span>© 2026 Clearflow Inc.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
