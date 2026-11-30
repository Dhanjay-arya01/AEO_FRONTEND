import Link from 'next/link';
import { ArrowRight, CheckCircle2, ChevronDown, Sparkles } from 'lucide-react';
import { Footer, Navbar } from '@/components/layout/Navbar';

const PLANS = [
  {
    name: 'Starter',
    price: '$0',
    period: 'Free forever',
    headline: "Discover your website's potential",
    audience: 'For individuals and small websites',
    accent: 'text-[#5F6B7C]',
    highlighted: false,
    features: [
      '1 active website domain',
      'Initial Complete Audit (SEO + AEO)',
      'Deterministic technical SEO checks',
      'Prioritized issue checklist',
    ],
    ctaLabel: 'Start Free Audit',
    ctaHref: '/onboarding',
  },
  {
    name: 'Growth',
    price: '$49',
    period: '/month',
    headline: 'Continuously improve your visibility',
    audience: 'For SaaS and growing businesses',
    accent: 'text-blue-600',
    highlighted: true,
    features: [
      'Up to 5 active website domains',
      'Full SEO + AEO + live external research audits',
      'Page-specific FAQ, heading & metadata improvements',
      'Observer Mode change & regression checks',
      'RAG-grounded recommendation prioritization',
    ],
    ctaLabel: 'Get Started',
    ctaHref: '/signup',
  },
  {
    name: 'Scale',
    price: '$149',
    period: '/month',
    headline: 'Scale optimization across clients',
    audience: 'For agencies and multi-brand teams',
    accent: 'text-purple-600',
    highlighted: false,
    features: [
      'Up to 25 client domains',
      'Complete Audits & Observer Mode across projects',
      'Dedicated team workspace access',
      'Scheduled recurring monitoring (Upcoming)',
      'Exportable & white-label reports (Upcoming)',
    ],
    ctaLabel: 'Choose Scale Plan',
    ctaHref: '/signup',
  },
];

const PRICING_FAQS = [
  {
    q: 'Do I need a credit card to start with the Starter plan?',
    a: 'No. You can run an initial SEO + AEO website audit on Starter for free without entering any payment information.',
  },
  {
    q: 'What is the difference between Complete Audit and Observer Mode?',
    a: 'Complete Audit performs an in-depth crawl, deterministic SEO analysis, AEO evaluation, live external research, and RAG-grounded recommendation generation. Observer Mode revisits your website to detect content changes and newly introduced SEO issues.',
  },
  {
    q: 'Can I upgrade, downgrade, or cancel my plan anytime?',
    a: 'Yes. You can switch between plans or cancel your subscription at any time before your next billing renewal.',
  },
  {
    q: 'Are upcoming Scale features included automatically when released?',
    a: 'Yes. Upcoming capabilities such as scheduled recurring checks and exportable client reports will roll out directly to eligible Growth and Scale workspaces as they become available.',
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <Navbar />

      {/* Header */}
      <section className="pt-14 pb-12 md:pt-20 md:pb-16 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-blue-700 shadow-xs">
            <Sparkles size={13} className="text-blue-600" />
            Pricing
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl text-[#192235]">
            Simple Plans for Every Growth Stage
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#5F6B7C] leading-relaxed">
            Start free with an automated website audit and upgrade as your search strategy scales across traditional search and AI answer engines.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-3">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-3xl p-8 bg-white flex flex-col justify-between ${
                  plan.highlighted
                    ? 'border-2 border-blue-600 shadow-xl shadow-blue-900/5'
                    : 'border border-[#EAE4DE] shadow-xs'
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 right-6 rounded-full bg-blue-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    Most Popular
                  </span>
                )}

                <div>
                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${plan.accent}`}
                  >
                    {plan.name}
                  </span>

                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span className="text-4xl font-extrabold text-[#192235]">
                      {plan.price}
                    </span>
                    <span className="text-xs font-medium text-[#8E98A8]">
                      {plan.period}
                    </span>
                  </div>

                  <p className="mt-3 text-sm font-bold text-[#192235]">
                    {plan.headline}
                  </p>
                  <p className="mt-1 text-xs text-[#5F6B7C]">{plan.audience}</p>

                  <div className="mt-6 space-y-3 border-t border-[#EAE4DE] pt-6">
                    {plan.features.map((feat) => (
                      <div
                        key={feat}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#192235]"
                      >
                        <CheckCircle2
                          size={16}
                          className={`shrink-0 mt-0.5 ${
                            plan.name === 'Scale'
                              ? 'text-purple-600'
                              : 'text-blue-600'
                          }`}
                        />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={plan.ctaHref}
                  className={`mt-8 w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-xs sm:text-sm font-bold transition-colors ${
                    plan.highlighted
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/20 hover:bg-blue-700'
                      : 'border border-[#DFD9D2] bg-[#FAF7F5] text-[#192235] hover:border-blue-400 hover:text-blue-600'
                  }`}
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="border-t border-[#EAE4DE] bg-white py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Pricing FAQ
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#192235]">
              Questions About Plans &amp; Audits
            </h2>
          </div>

          <div className="divide-y divide-[#EAE4DE] border-y border-[#EAE4DE]">
            {PRICING_FAQS.map((faq, idx) => (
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

      {/* Clean Light CTA */}
      <section className="border-t border-[#EAE4DE] bg-white py-16">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#192235]">
            Start with a free SEO + AEO website audit.
          </h2>
          <p className="mt-3 text-sm text-[#5F6B7C] max-w-xl mx-auto">
            See your technical issues, unanswered customer questions, and prioritized recommendations before choosing a paid plan.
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
