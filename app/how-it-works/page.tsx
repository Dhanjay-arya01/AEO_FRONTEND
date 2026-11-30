import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  Database,
  Eye,
  FileSearch,
  Globe,
  Layers,
  Link2,
  ListChecks,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { BLOG_POSTS } from '@/lib/blog-data';

const PIPELINE_STAGES = [
  {
    step: '01',
    title: 'Website Discovery & Crawling',
    description:
      "Clearflow discovers your website's pages, follows internal links, and extracts structured information from each accessible page.",
    label: 'DATA COLLECTED',
    pills: [
      'Page URLs & status codes',
      'HTML & rendered content',
      'Titles & meta descriptions',
      'Heading hierarchy',
      'Internal & external links',
      'Image alt attributes',
      'Canonical URLs',
      'Structured data',
      'Robots directives',
      'Sitemap URLs',
    ],
    accent: 'blue',
  },
  {
    step: '02',
    title: 'Deterministic SEO Analysis',
    description:
      'Every crawled page is evaluated against structured SEO rules to identify technical issues without relying on AI guesses.',
    label: 'EXAMPLE FINDINGS',
    findings: [
      { title: 'Missing meta description', severity: 'Medium' },
      { title: 'Invalid canonical URL', severity: 'High' },
      { title: 'Missing H1 heading', severity: 'Medium' },
      { title: 'Missing image alt text', severity: 'Low' },
    ],
    accent: 'blue',
  },
  {
    step: '03',
    title: 'AI-Powered AEO Analysis',
    description:
      'Our AI engine evaluates what your content communicates, which questions it answers, and whether it provides clear, relevant information for modern answer engines.',
    label: 'SIGNALS EVALUATED',
    pills: [
      'Page topic & audience',
      'Search intent',
      'Answer completeness',
      'Unanswered questions',
      'FAQ opportunities',
      'Semantic content gaps',
      'Content clarity',
      'Citation readiness',
    ],
    accent: 'purple',
  },
  {
    step: '04',
    title: 'Live Web & Competitor Research',
    description:
      'Clearflow researches relevant search queries, competitor content, industry topics, and common user questions to discover opportunities beyond your existing website.',
    label: 'ILLUSTRATIVE RESEARCH QUERIES',
    queries: [
      'What questions do customers ask about this product?',
      'What topics are competitors covering?',
      'Which important questions remain unanswered?',
    ],
    accent: 'blue',
  },
  {
    step: '05',
    title: 'Knowledge Indexing & RAG',
    description:
      'Crawled content and relevant research are organized into a searchable knowledge layer. Relevant context is retrieved before generating recommendations.',
    label: 'RETRIEVAL ARCHITECTURE',
    ragFlow: [
      'Document processing',
      'Chunking',
      'Embeddings',
      'Vector search',
      'Relevant context',
    ],
    accent: 'purple',
  },
  {
    step: '06',
    title: 'Intelligent Recommendation Generation',
    description:
      'Using technical findings, semantic analysis, and retrieved research, Clearflow generates page-specific improvements instead of generic SEO advice.',
    label: 'GENERATED OUTPUTS',
    pills: [
      'Optimized titles',
      'Meta descriptions',
      'Improved headings',
      'FAQ content',
      'Missing content sections',
      'Internal link suggestions',
      'Structured data suggestions',
      'Technical issue fixes',
    ],
    accent: 'blue',
  },
  {
    step: '07',
    title: 'Validation & Prioritization',
    description:
      'Recommendations are checked for relevance, technical constraints, factual consistency, and duplication before being organized by priority.',
    label: 'VALIDATION GATES',
    pills: [
      'Technical rule validation',
      'Research-backed content checks',
      'Page-specific relevance',
      'Issue severity and prioritization',
    ],
    accent: 'emerald',
  },
  {
    step: '08',
    title: 'Continuous Observation',
    description:
      'Observer Mode periodically revisits your website, detects changes, identifies newly introduced issues, and tracks optimization progress over time.',
    label: 'OBSERVER CAPABILITIES',
    pills: [
      'Scheduled monitoring',
      'Change detection',
      'Historical comparison',
      'New opportunities',
    ],
    accent: 'purple',
  },
];

const FAQS = [
  {
    q: 'Why separate deterministic SEO checks from AI-powered AEO analysis?',
    a: 'Technical SEO rules—like missing canonical tags, broken HTTP statuses, or missing H1 headings—have objective pass/fail criteria. Evaluating them deterministically avoids LLM guesswork, while AI analysis focuses on semantic understanding, intent alignment, and answer completeness.',
  },
  {
    q: 'How does Clearflow ensure recommendations fit my actual website?',
    a: 'Instead of generating generic prompts, Stage 5 indexes your crawled pages and live external research into a RAG knowledge layer. Every recommendation retrieves specific context from the target page before generating edits.',
  },
  {
    q: 'Should AI-generated recommendations be reviewed before publishing?',
    a: 'Yes. While recommendations are grounded in research and validated against technical rules, business details—such as pricing, refund policies, and SLA terms—should always be verified against your actual company policies.',
  },
  {
    q: 'What is the difference between Complete Audit and Observer Mode?',
    a: 'Complete Audit runs all stages deeply from scratch—full crawl, deterministic SEO, AEO, live research, RAG indexing, and prioritized recommendations. Observer Mode runs lightweight scheduled checks to spot content changes, newly introduced SEO regressions, and new pages over time.',
  },
];

export default function HowItWorksPage() {
  const featuredArticles = BLOG_POSTS.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <Navbar />

      {/* 01. Compact Editorial Header + Open Crawling Rail */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF7F5] via-white to-white pt-12 pb-16 md:pt-16 md:pb-20 border-b border-[#EAE4DE]">
        {/* Subtle ambient accent */}
        <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-blue-100/40 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end pb-12 border-b border-[#EAE4DE]">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Beyond the Homepage
              </span>
              <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight sm:text-5xl text-[#192235] leading-[1.08]">
                From Website Crawl to <span className="text-blue-600">Search Intelligence.</span>
              </h1>
            </div>

            <div className="lg:pb-1">
              <p className="text-base font-semibold text-[#192235]">
                We Don&apos;t Just Scan Your Website. We Understand It.
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5F6B7C]">
                Clearflow discovers accessible pages across your domain and builds a structured understanding of your website&apos;s content, architecture, and technical health.
              </p>
            </div>
          </div>

          {/* Open 4-Step Crawling Flow (No heavy boxes) */}
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Compass,
                num: '01',
                title: 'URL Discovery',
                desc: 'Discover pages through sitemaps and internal links.',
                tone: 'bg-blue-50 text-blue-600 ring-blue-100',
              },
              {
                icon: FileSearch,
                num: '02',
                title: 'Content Extraction',
                desc: 'Extract page content, metadata, headings, and structured data.',
                tone: 'bg-purple-50 text-purple-600 ring-purple-100',
              },
              {
                icon: Link2,
                num: '03',
                title: 'Link Mapping',
                desc: 'Understand relationships between pages and identify linking opportunities.',
                tone: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
              },
              {
                icon: ShieldCheck,
                num: '04',
                title: 'Controlled Crawling',
                desc: 'Apply crawl limits, URL deduplication, timeouts, and crawl policies.',
                tone: 'bg-amber-50 text-amber-600 ring-amber-100',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="group relative pl-1">
                  <div className="flex items-center gap-3">
                    <div
                      className={`grid h-10 w-10 place-items-center rounded-xl ring-4 ${item.tone}`}
                    >
                      <Icon size={18} />
                    </div>
                    <span className="text-xs font-black tracking-wider text-[#8E98A8]">
                      {item.num}
                    </span>
                  </div>
                  <h2 className="mt-4 text-base font-bold text-[#192235]">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5F6B7C]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 02. Eight-Stage Intelligence Pipeline (Sticky Split Vertical Timeline) */}
      <section id="pipeline-stages" className="py-20 bg-[#FAF7F5] border-b border-[#EAE4DE]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.45fr] lg:items-start">
            {/* Sticky Left Rail */}
            <div className="lg:sticky lg:top-24 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                  Inside the Intelligence Engine
                </span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl text-[#192235] leading-tight">
                  Eight Stages. One Intelligent Optimization Pipeline.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5F6B7C]">
                  Every audit follows a structured intelligence pipeline, combining deterministic technical checks, AI-powered content understanding, and real-world search research to deliver actionable recommendations.
                </p>
              </div>

              {/* Quick Stage Index */}
              <div className="hidden lg:block border-l-2 border-[#EAE4DE] pl-4 space-y-2.5">
                {PIPELINE_STAGES.map((stage) => (
                  <a
                    key={stage.step}
                    href={`#stage-${stage.step}`}
                    className="flex items-center gap-3 text-xs font-semibold text-[#5F6B7C] hover:text-blue-600 transition-colors"
                  >
                    <span className="font-mono text-[11px] font-bold text-[#8E98A8]">
                      {stage.step}
                    </span>
                    <span>{stage.title}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Right Flowing Vertical Timeline */}
            <div className="relative pl-6 sm:pl-10 space-y-10 before:absolute before:left-[11px] sm:before:left-[15px] before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-blue-500 before:via-purple-400 before:to-emerald-500">
              {PIPELINE_STAGES.map((stage) => {
                const dotColor =
                  stage.accent === 'purple'
                    ? 'bg-purple-600 ring-purple-100'
                    : stage.accent === 'emerald'
                    ? 'bg-emerald-600 ring-emerald-100'
                    : 'bg-blue-600 ring-blue-100';

                return (
                  <div
                    key={stage.step}
                    id={`stage-${stage.step}`}
                    className="relative pb-10 border-b border-[#EAE4DE] last:border-b-0 last:pb-0 scroll-mt-24"
                  >
                    {/* Timeline Node Dot */}
                    <span
                      className={`absolute -left-6 sm:-left-10 top-1.5 flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full text-[10px] sm:text-xs font-extrabold text-white ring-4 ${dotColor}`}
                    >
                      {stage.step}
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl font-bold text-[#192235]">
                        {stage.title}
                      </h3>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#8E98A8]">
                        {stage.label}
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-[#5F6B7C]">
                      {stage.description}
                    </p>

                    <div className="mt-4">
                      {stage.pills && (
                        <div className="flex flex-wrap gap-2">
                          {stage.pills.map((pill) => (
                            <span
                              key={pill}
                              className="rounded-full bg-white border border-[#EAE4DE] px-3 py-1 text-xs font-medium text-[#192235] shadow-2xs"
                            >
                              {pill}
                            </span>
                          ))}
                        </div>
                      )}

                      {stage.findings && (
                        <div className="rounded-xl bg-white border border-[#EAE4DE] divide-y divide-[#EAE4DE] overflow-hidden">
                          {stage.findings.map((f) => (
                            <div
                              key={f.title}
                              className="flex items-center justify-between px-4 py-2.5 text-xs"
                            >
                              <span className="font-semibold text-[#192235]">{f.title}</span>
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                                  f.severity === 'High'
                                    ? 'bg-rose-100 text-rose-700'
                                    : f.severity === 'Medium'
                                    ? 'bg-amber-100 text-amber-700'
                                    : 'bg-stone-100 text-stone-700'
                                }`}
                              >
                                {f.severity}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      {stage.queries && (
                        <div className="space-y-2">
                          {stage.queries.map((q) => (
                            <div
                              key={q}
                              className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#192235]"
                            >
                              <Search size={14} className="text-blue-600 shrink-0" />
                              <span className="italic text-[#5F6B7C]">&ldquo;{q}&rdquo;</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {stage.ragFlow && (
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          {stage.ragFlow.map((node, idx) => (
                            <div key={node} className="flex items-center gap-2">
                              <span className="rounded-lg bg-purple-100/80 px-3 py-1.5 text-xs font-semibold text-purple-900">
                                {node}
                              </span>
                              {idx < stage.ragFlow!.length - 1 && (
                                <span className="text-xs font-bold text-[#8E98A8]">→</span>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 03. Dual Search Intelligence: Unified Split Comparison */}
      <section className="py-20 bg-white border-b border-[#EAE4DE]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Dual Search Intelligence
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#192235]">
              Traditional SEO vs. AI-Powered AEO
            </h2>
            <p className="mt-3 text-sm text-[#5F6B7C]">
              Clearflow pairs deterministic technical hygiene with semantic content readiness so your pages perform across both traditional search engines and AI answer synthesis.
            </p>
          </div>

          <div className="rounded-3xl border border-[#EAE4DE] overflow-hidden grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#EAE4DE] shadow-sm">
            {/* Left Side: SEO */}
            <div className="p-8 sm:p-10 bg-gradient-to-br from-blue-50/40 via-white to-white">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-600 text-white">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                    Deterministic Rules
                  </span>
                  <h3 className="text-xl font-bold text-[#192235]">Traditional Technical SEO</h3>
                </div>
              </div>
              <p className="mt-4 text-sm text-[#5F6B7C] leading-relaxed">
                Improve your organic search visibility by removing crawl barriers, metadata errors, and structural bottlenecks using objective rule checks.
              </p>
              <div className="mt-6 space-y-3">
                {[
                  'HTTP status codes, robots.txt & sitemap validation',
                  'Title tags, meta descriptions & canonical hygiene',
                  'Heading structure (H1–H3) & image alt checks',
                  'Structured JSON-LD detection & internal link mapping',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#192235]">
                    <CheckCircle2 size={16} className="text-blue-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side: AEO */}
            <div className="p-8 sm:p-10 bg-gradient-to-br from-purple-50/40 via-white to-white">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-purple-600 text-white">
                  <Target size={22} />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-purple-600">
                    Semantic Evaluation
                  </span>
                  <h3 className="text-xl font-bold text-[#192235]">AI-Powered AEO</h3>
                </div>
              </div>
              <p className="mt-4 text-sm text-[#5F6B7C] leading-relaxed">
                Improve your content&apos;s readiness for AI citations where AI answer engines synthesize information from relevant sources across the web.
              </p>
              <div className="mt-6 space-y-3">
                {[
                  'Audience & search intent classification per page',
                  'Answer completeness & clarity scoring',
                  'Detection of unanswered commercial & FAQ questions',
                  'Opportunities for brand discovery in synthesized answers',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#192235]">
                    <CheckCircle2 size={16} className="text-purple-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. Recommendation Preview (Product Inspector Window) */}
      <section className="py-20 bg-[#FAF7F5] border-b border-[#EAE4DE]">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              From Insights to Action
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#192235]">
              Real Problems. Specific Solutions.
            </h2>
            <p className="mt-3 text-sm text-[#5F6B7C]">
              Know what needs fixing, why it matters, and exactly how to improve it.
            </p>
          </div>

          <div className="rounded-2xl border border-[#DFD9D2] bg-white shadow-xl shadow-stone-300/30 overflow-hidden">
            {/* Browser / Inspector Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE4DE] bg-[#F5F1ED] px-5 py-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="rounded-md bg-white px-3 py-1 font-mono text-xs font-medium text-[#5F6B7C] border border-[#EAE4DE]">
                  example.com/pricing
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">
                  Example Recommendation
                </span>
                <span className="rounded-full bg-rose-100 border border-rose-200 px-2.5 py-0.5 text-[11px] font-bold text-rose-700">
                  High priority
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#EAE4DE]">
                <h3 className="text-xl sm:text-2xl font-bold text-[#192235]">
                  Missing answer-focused content
                </h3>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-stone-100 px-3 py-1 text-[11px] font-semibold text-[#192235]">
                    Content gap
                  </span>
                  <span className="rounded-full bg-purple-100 px-3 py-1 text-[11px] font-semibold text-purple-800">
                    AEO
                  </span>
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-[11px] font-semibold text-blue-800">
                    Commercial intent
                  </span>
                </div>
              </div>

              <div className="mt-6 grid gap-8 md:grid-cols-2">
                <div className="space-y-5">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#8E98A8]">
                      Issue detected
                    </span>
                    <p className="mt-1.5 text-sm text-[#192235] leading-relaxed">
                      Your pricing page lists subscription plans but does not directly answer common customer questions about cancellations, refunds, and plan limitations.
                    </p>
                  </div>

                  <div className="border-t border-[#EAE4DE] pt-5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#8E98A8]">
                      Why it matters
                    </span>
                    <p className="mt-1.5 text-sm text-[#5F6B7C] leading-relaxed">
                      Search and answer engines may have difficulty extracting direct answers to these customer questions.
                    </p>
                  </div>
                </div>

                <div className="border-l-2 border-emerald-500 pl-5 py-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    Recommended improvement
                  </span>
                  <h4 className="mt-1 text-base font-bold text-[#192235]">
                    Add an FAQ section
                  </h4>
                  <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-[#192235]">
                    {[
                      'Can I cancel my subscription at any time?',
                      'What happens when I exceed my plan limits?',
                      'Is there a free trial available?',
                      'Can I upgrade or downgrade my plan?',
                    ].map((q) => (
                      <li key={q} className="flex items-start gap-2.5">
                        <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                        <span>{q}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-7 border-t border-[#EAE4DE] pt-4 text-[11px] font-medium text-[#8E98A8]">
                Research-backed recommendation · Answers must be verified against actual business policies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 05. Complete Audit vs Observer Mode (Light vs Dark Contrast Panels) */}
      <section className="py-20 bg-white border-b border-[#EAE4DE]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Operating Modes
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#192235]">
              Complete Audit vs. Observer Mode
            </h2>
            <p className="mt-3 text-sm text-[#5F6B7C]">
              Run an exhaustive deep-dive pipeline for major launches, or keep Observer Mode watching your domain as pages evolve.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Complete Audit - Light */}
            <div className="rounded-3xl p-8 sm:p-10 bg-[#FAF7F5] border border-[#EAE4DE] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-500/25">
                    <Layers size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#192235]">Complete Audit</h3>
                    <span className="text-xs font-semibold text-blue-600">
                      Deep website intelligence
                    </span>
                  </div>
                </div>
                <p className="mt-4 text-sm text-[#5F6B7C] leading-relaxed">
                  A comprehensive analysis of your website&apos;s technical health, content quality, and AI search readiness.
                </p>

                <div className="mt-6 grid sm:grid-cols-2 gap-3">
                  {[
                    'Full website crawl',
                    'Technical SEO analysis',
                    'AI-powered AEO analysis',
                    'Live external research',
                    'RAG-based recommendations',
                    'Prioritized action plan',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs font-medium text-[#192235]">
                      <CheckCircle2 size={15} className="text-blue-600 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#EAE4DE] text-xs font-semibold text-[#5F6B7C]">
                Best for initial analysis and major website updates.
              </div>
            </div>

            {/* Observer Mode - Rich Dark */}
            <div className="relative overflow-hidden rounded-3xl p-8 sm:p-10 bg-[#192235] text-white flex flex-col justify-between shadow-lg">
              <div className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-purple-600/25 blur-2xl" />
              <div className="relative">
                <div className="flex items-center gap-3.5">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-purple-600 text-white shadow-sm shadow-purple-500/30">
                    <Eye size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Observer Mode</h3>
                    <span className="text-xs font-semibold text-purple-300">
                      Continuous website intelligence
                    </span>
                  </div>
                </div>
                <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                  Keep track of your website&apos;s evolving technical health and optimization opportunities.
                </p>

                <div className="mt-6 grid sm:grid-cols-2 gap-3">
                  {[
                    'Scheduled website checks',
                    'New page discovery',
                    'Content change detection',
                    'SEO regression detection',
                    'Historical issue tracking',
                    'Optimization progress monitoring',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs font-medium text-slate-100">
                      <CheckCircle2 size={15} className="text-purple-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative mt-8 pt-4 border-t border-slate-700/70 text-xs font-semibold text-slate-300">
                Best for ongoing website maintenance and growth.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06. What Makes Clearflow Different (Open Editorial Columns) */}
      <section className="py-20 bg-[#FAF7F5] border-b border-[#EAE4DE]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Architectural Difference
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#192235]">
              Built for Accuracy, Not Generic AI Prompts
            </h2>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            {[
              {
                icon: ListChecks,
                title: 'Deterministic Technical Rules',
                desc: 'Canonical tags, status codes, heading structure, and metadata completeness are checked with strict deterministic logic rather than probabilistic guesses.',
                border: 'border-blue-600',
              },
              {
                icon: Globe,
                title: 'Live External Research',
                desc: 'Audits look beyond your HTML by querying real customer questions and competitor topic coverage to pinpoint true unanswered demand.',
                border: 'border-purple-600',
              },
              {
                icon: Database,
                title: 'Page-Grounded RAG Layer',
                desc: 'Crawled page chunks and research snippets are indexed and retrieved before generating recommendations so every fix matches your real content.',
                border: 'border-emerald-600',
              },
            ].map((diff) => {
              const Icon = diff.icon;
              return (
                <div key={diff.title} className={`border-t-2 ${diff.border} pt-6`}>
                  <div className="flex items-center gap-2.5 text-[#192235]">
                    <Icon size={18} className="text-blue-600" />
                    <h3 className="text-base font-bold">{diff.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#5F6B7C]">
                    {diff.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 07. Frequently Asked Questions (Clean Hairline Accordion) */}
      <section className="py-20 bg-white border-b border-[#EAE4DE]">
        <div className="mx-auto max-w-3xl px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              FAQ
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#192235]">
              Questions About the Intelligence Pipeline
            </h2>
          </div>

          <div className="divide-y divide-[#EAE4DE] border-y border-[#EAE4DE]">
            {FAQS.map((faq, idx) => (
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
      </section>

      {/* 08. Learn & Explore (3 Featured Blog Articles) */}
      <section className="py-20 bg-[#FAF7F5] border-b border-[#EAE4DE]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Learn &amp; Explore
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#192235]">
                Guides on SEO, AEO &amp; AI Search Optimization
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline"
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
                <div className="h-48 w-full overflow-hidden rounded-2xl border border-[#EAE4DE] bg-white">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="pt-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-[#8E98A8]">
                      <span className="font-bold text-blue-600">{post.category}</span>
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
                    Read guide <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 09. Compact Pricing CTA & Final CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#192235] to-[#0F172A] py-20 text-white">
        <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-56 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold text-blue-300">
            <Bot size={14} />
            <span>Free Initial Audit · Plans Starting at $0</span>
          </div>
          <h2 className="text-3xl font-extrabold sm:text-4xl tracking-tight">
            Ready to put the eight-stage intelligence pipeline to work?
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Get automated website insights across deterministic technical SEO checks, semantic AEO gaps, and research-backed prioritization.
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
              href="/#pricing"
              className="rounded-xl border border-slate-700 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Compare Plans
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
