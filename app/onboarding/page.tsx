'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Logo } from '@/components/layout/Navbar';
import { api } from '@/lib/api';
import {
  Globe,
  Check,
  Plus,
  X,
  ArrowRight,
  ShieldCheck,
  Target,
  Sparkles,
  Building2,
  ShoppingCart,
  Briefcase,
  BookOpen,
  Palette,
  Layers,
} from 'lucide-react';

const WEBSITE_TYPES = [
  { id: 'SaaS', label: 'SaaS', icon: Layers, desc: 'Software & cloud platforms' },
  { id: 'E-commerce', label: 'E-commerce', icon: ShoppingCart, desc: 'Online store & catalog' },
  { id: 'Agency', label: 'Agency', icon: Briefcase, desc: 'Client services & consultancies' },
  { id: 'Blog', label: 'Blog', icon: BookOpen, desc: 'Publishing & content sites' },
  { id: 'Portfolio', label: 'Portfolio', icon: Palette, desc: 'Design & creative showcase' },
  { id: 'Other', label: 'Other', icon: Building2, desc: 'Custom enterprise websites' },
] as const;

const COUNTRIES = [
  'United States',
  'United Kingdom',
  'Canada',
  'Germany',
  'France',
  'Australia',
  'Global / Multi-region',
];

export default function OnboardingPage() {
  const router = useRouter();

  const [url, setUrl] = useState('https://acme.ai');
  const [selectedType, setSelectedType] = useState<string>('SaaS');
  const [targetAudience, setTargetAudience] = useState('Engineering leaders, AI engineers, CTOs');
  const [targetLocation, setTargetLocation] = useState('United States');

  // Keywords tag input
  const [keywords, setKeywords] = useState<string[]>([
    'AI code assistant',
    'developer productivity',
    'code intelligence platform',
  ]);
  const [keywordInput, setKeywordInput] = useState('');

  // Competitor inputs
  const [competitors, setCompetitors] = useState<string[]>([
    'https://cursor.com',
    'https://github.com/features/copilot',
  ]);
  const [competitorInput, setCompetitorInput] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const addKeyword = () => {
    if (keywordInput.trim() && !keywords.includes(keywordInput.trim())) {
      setKeywords([...keywords, keywordInput.trim()]);
      setKeywordInput('');
    }
  };

  const removeKeyword = (kw: string) => {
    setKeywords(keywords.filter((k) => k !== kw));
  };

  const addCompetitor = () => {
    if (competitorInput.trim() && !competitors.includes(competitorInput.trim())) {
      setCompetitors([...competitors, competitorInput.trim()]);
      setCompetitorInput('');
    }
  };

  const removeCompetitor = (comp: string) => {
    setCompetitors(competitors.filter((c) => c !== comp));
  };

  const handleStartAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      let domain = url;
      try {
        domain = new URL(url).hostname.replace('www.', '');
      } catch {
        domain = url.replace(/https?:\/\//, '').split('/')[0];
      }
      const projectName = domain
        ? `${domain.charAt(0).toUpperCase() + domain.slice(1)} Platform`
        : 'New Project';

      await api.createProject({
        name: projectName,
        websiteUrl: url.trim(),
        websiteType: selectedType,
        targetAudience,
        targetLocation,
        keywords,
        competitors,
        jobType: 'FULL_AUDIT',
      });

      router.push('/dashboard/pipeline');
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Failed to launch audit. Please check your website URL.';
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F5] flex flex-col justify-between pb-12">
      <header className="px-8 py-6 border-b border-[#EAE4DE] bg-white/70 backdrop-blur-md">
        <div className="mx-auto max-w-6xl flex items-center justify-between">
          <Logo />
          <span className="text-xs font-semibold text-[#8E98A8]">
            Step 1 of 1 · Project Setup
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 mb-3">
            <Sparkles size={13} />
            <span>Autonomous Audit Initializer</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#192235] sm:text-4xl">
            Let&apos;s analyze your website
          </h1>
          <p className="mt-2 text-sm text-[#5F6B7C]">
            Configure your domain and strategic context to train the SEO and AEO analysis models.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-8 items-start">
          {/* Main Form */}
          <form onSubmit={handleStartAudit} className="saas-card p-6 sm:p-8 bg-white border border-[#EAE4DE] space-y-6 shadow-sm">
            {/* Website URL */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#192235] mb-2">
                Website URL <span className="text-rose-500">*</span>
              </label>
              <div className="relative flex items-center">
                <Globe size={16} className="absolute left-3.5 text-[#8E98A8]" />
                <input
                  type="url"
                  required
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://example.com"
                  className="saas-input w-full pl-10 text-sm font-medium"
                />
              </div>
            </div>

            {/* Website Type Cards */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#192235] mb-2">
                Website Type
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {WEBSITE_TYPES.map((type) => {
                  const Icon = type.icon;
                  const isSelected = selectedType === type.id;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setSelectedType(type.id)}
                      className={`flex flex-col text-left p-3.5 rounded-xl border transition-all ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50/60 ring-2 ring-blue-600/20 shadow-xs'
                          : 'border-[#EAE4DE] bg-white hover:border-blue-300 hover:bg-[#FAF7F5]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <Icon size={18} className={isSelected ? 'text-blue-600' : 'text-[#8E98A8]'} />
                        {isSelected && <Check size={15} className="text-blue-600" />}
                      </div>
                      <span className="mt-3 text-xs font-bold text-[#192235]">{type.label}</span>
                      <span className="text-[10px] text-[#8E98A8] truncate">{type.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Target Audience & Location */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#192235] mb-1.5">
                  Main Target Audience
                </label>
                <input
                  type="text"
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  placeholder="e.g. B2B SaaS Founders, DevOps"
                  className="saas-input w-full text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#192235] mb-1.5">
                  Main Target Location
                </label>
                <select
                  value={targetLocation}
                  onChange={(e) => setTargetLocation(e.target.value)}
                  className="saas-input w-full text-xs"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Keywords Tag Input */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#192235] mb-1.5">
                Main Target Keywords
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={keywordInput}
                  onChange={(e) => setKeywordInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addKeyword())}
                  placeholder="Type a keyword & press Add..."
                  className="saas-input flex-1 text-xs"
                />
                <button
                  type="button"
                  onClick={addKeyword}
                  className="rounded-xl border border-[#DFD9D2] bg-[#FAF7F5] px-3.5 py-2 text-xs font-semibold text-[#192235] hover:bg-[#F5F1ED]"
                >
                  <Plus size={14} />
                </button>
              </div>

              <div className="mt-2.5 flex flex-wrap gap-2">
                {keywords.map((kw) => (
                  <span
                    key={kw}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-800"
                  >
                    <span>{kw}</span>
                    <button type="button" onClick={() => removeKeyword(kw)} className="text-blue-600 hover:text-blue-900">
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Competitors (Optional) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#192235] mb-1.5">
                Competitors (Optional)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="url"
                  value={competitorInput}
                  onChange={(e) => setCompetitorInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCompetitor())}
                  placeholder="https://competitor.com"
                  className="saas-input flex-1 text-xs"
                />
                <button
                  type="button"
                  onClick={addCompetitor}
                  className="rounded-xl border border-[#DFD9D2] bg-[#FAF7F5] px-3.5 py-2 text-xs font-semibold text-[#192235] hover:bg-[#F5F1ED]"
                >
                  <Plus size={14} />
                </button>
              </div>

              <div className="mt-2.5 flex flex-wrap gap-2">
                {competitors.map((comp) => (
                  <span
                    key={comp}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs font-medium text-stone-700"
                  >
                    <span>{comp}</span>
                    <button type="button" onClick={() => removeCompetitor(comp)} className="text-stone-500 hover:text-stone-800">
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {error && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs font-medium text-rose-700">
                {error}
              </div>
            )}

            {/* Submit CTA */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-sm shadow-blue-500/20 hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <span>{submitting ? 'Dispatching Crawler...' : 'Start Website Audit'}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </form>

          {/* Information Checklist Panel */}
          <div className="saas-card p-6 bg-white border border-[#EAE4DE] space-y-6">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                Audit Scope
              </span>
              <h3 className="mt-1 text-lg font-bold text-[#192235]">What we&apos;ll analyze</h3>
              <p className="mt-1 text-xs text-[#5F6B7C]">
                Our headless crawler extracts deep signals across all search paradigms.
              </p>
            </div>

            <div className="space-y-3.5 border-t border-[#EAE4DE] pt-4">
              {[
                { title: 'Technical SEO', desc: 'Sitemaps, canonical tags, HTTP statuses, and Core Web Vitals' },
                { title: 'On-page SEO', desc: 'Title lengths, meta descriptions, H1-H3 heading hierarchies' },
                { title: 'Content quality', desc: 'Word count benchmarks, readability, and duplicate text' },
                { title: 'AEO opportunities', desc: 'Conversational answer engine completeness (ChatGPT, Perplexity)' },
                { title: 'Search intent', desc: 'Clustering transactional, commercial, and informational queries' },
                { title: 'Content gaps', desc: 'Unanswered questions where competitor websites rank ahead' },
                { title: 'Competitor insights', desc: 'Side-by-side keyword overlap and authority metrics' },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3 text-xs">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-100 text-emerald-700 shrink-0 mt-0.5">
                    <Check size={13} />
                  </span>
                  <div>
                    <span className="font-bold text-[#192235]">{item.title}</span>
                    <p className="text-[11px] text-[#5F6B7C]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-[#FAF7F5] border border-[#EAE4DE] p-4 text-[11px] text-[#5F6B7C] leading-relaxed">
              <span className="font-semibold text-[#192235]">Privacy Guarantee:</span> Clearflow audits public web documents only. No private analytics access or server credentials required.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
