'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import {
  Globe2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Target,
  FileSearch,
  LineChart,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Play,
  ArrowUpRight,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { UserSidebar } from '@/components/layout/UserSidebar';
import { UserTopbar } from '@/components/layout/UserTopbar';
import { ScoreRing } from '@/components/ui/ScoreRing';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ScoreTrendChart } from '@/components/charts/ScoreTrendChart';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { getProjectById, getAudits, Project, Audit } from '@/lib/mock-api';

interface PageProps {
  params: Promise<{ projectId: string }>;
}

export default function ProjectDetailPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const projectId = resolvedParams.projectId;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [project, setProject] = useState<Project | null>(null);
  const [audits, setAudits] = useState<Audit[]>([]);
  const [activeTab, setActiveTab] = useState<
    'Overview' | 'SEO' | 'AEO' | 'Content' | 'Research' | 'Rankings' | 'Audits' | 'Activity'
  >('Overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const p = await getProjectById(projectId);
      const a = await getAudits(projectId);
      setProject(p);
      setAudits(a);
      setLoading(false);
    }
    load();
  }, [projectId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF7F5] flex items-center justify-center text-xs text-[#8E98A8]">
        Loading project diagnostics...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-[#FAF7F5] p-10 text-center">
        <h2 className="text-xl font-bold">Project Not Found</h2>
        <Link href="/dashboard/projects" className="mt-4 text-xs font-semibold text-blue-600 underline">
          ← Return to projects list
        </Link>
      </div>
    );
  }

  const TABS = ['Overview', 'SEO', 'AEO', 'Content', 'Research', 'Rankings', 'Audits', 'Activity'] as const;

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <UserSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="md:pl-64 flex flex-col min-h-screen">
        <UserTopbar onOpenMobile={() => setMobileOpen(true)} title={project.name} />

        <main className="flex-1 p-6 sm:p-8 max-w-[1400px] w-full mx-auto space-y-6">
          {/* Back link */}
          <Link
            href="/dashboard/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F6B7C] hover:text-[#192235]"
          >
            <ChevronLeft size={14} />
            <span>Back to Projects</span>
          </Link>

          {/* Project Header Banner */}
          <div className="saas-card bg-white p-6 sm:p-8 border border-[#EAE4DE]">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div className="flex items-center gap-4">
                <div
                  className="grid h-14 w-14 place-items-center rounded-2xl text-white font-extrabold text-xl shadow-xs"
                  style={{ backgroundColor: project.brandColor || '#2563EB' }}
                >
                  <Globe2 size={26} />
                </div>
                <div>
                  <div className="flex items-center gap-2.5">
                    <h1 className="text-2xl font-extrabold text-[#192235]">{project.name}</h1>
                    <StatusBadge status={project.status} />
                  </div>
                  <div className="mt-1 flex items-center gap-3 text-xs text-[#5F6B7C]">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 hover:text-blue-600 underline"
                    >
                      <span>{project.domain}</span>
                      <ExternalLink size={12} />
                    </a>
                    <span>·</span>
                    <span>{project.websiteType}</span>
                    <span>·</span>
                    <span>Target: {project.targetLocation}</span>
                  </div>
                </div>
              </div>

              {/* Action buttons & score badges */}
              <div className="flex flex-wrap items-center gap-6">
                <ScoreRing score={project.seoScore} label="SEO" size="md" type="SEO" />
                <ScoreRing score={project.aeoScore} label="AEO" size="md" type="AEO" />

                <Link
                  href="/onboarding"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-blue-700 transition-colors"
                >
                  <Play size={13} fill="currentColor" />
                  <span>Run Audit</span>
                </Link>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="mt-8 flex gap-1 border-b border-[#EAE4DE] overflow-x-auto">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`border-b-2 px-4 py-2.5 text-xs font-bold transition-all whitespace-nowrap ${
                    activeTab === tab
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-[#5F6B7C] hover:text-[#192235]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content Panels */}
          {activeTab === 'Overview' && (
            <div className="space-y-6">
              {/* Key diagnostics overview */}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <div className="saas-card p-5 bg-white border border-[#EAE4DE]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8E98A8]">Analyzed Pages</p>
                  <p className="mt-2 text-2xl font-bold text-[#192235]">{project.pagesCount}</p>
                  <p className="mt-1 text-xs text-emerald-600">Full site crawl completed</p>
                </div>
                <div className="saas-card p-5 bg-white border border-[#EAE4DE]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8E98A8]">Open Issues</p>
                  <p className="mt-2 text-2xl font-bold text-amber-600">{project.issuesCount}</p>
                  <p className="mt-1 text-xs text-[#5F6B7C]">2 critical · 12 warnings</p>
                </div>
                <div className="saas-card p-5 bg-white border border-[#EAE4DE]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8E98A8]">AEO Visibility</p>
                  <p className="mt-2 text-2xl font-bold text-purple-600">{project.aeoScore}%</p>
                  <p className="mt-1 text-xs text-[#5F6B7C]">Answer synthesis readiness</p>
                </div>
                <div className="saas-card p-5 bg-white border border-[#EAE4DE]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8E98A8]">Target Keywords</p>
                  <p className="mt-2 text-2xl font-bold text-blue-600">{project.keywords.length}</p>
                  <p className="mt-1 text-xs text-[#5F6B7C]">High commercial intent</p>
                </div>
              </div>

              {/* Chart & Highlights */}
              <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
                <div className="saas-card p-6 bg-white border border-[#EAE4DE]">
                  <h3 className="text-sm font-bold text-[#192235] mb-2">Historical Score Progression</h3>
                  <ScoreTrendChart height={200} />
                </div>

                <div className="saas-card p-6 bg-white border border-[#EAE4DE] space-y-4">
                  <h3 className="text-sm font-bold text-[#192235]">Strategic Context</h3>
                  <div className="space-y-2.5 text-xs text-[#5F6B7C]">
                    <div>
                      <span className="font-semibold text-[#192235]">Audience:</span>
                      <p className="mt-0.5">{project.targetAudience}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-[#192235]">Competitor Benchmarks:</span>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {project.competitors.map((c) => (
                          <span key={c} className="rounded bg-[#FAF7F5] border border-[#EAE4DE] px-2 py-0.5 text-[11px] text-[#192235]">
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="font-semibold text-[#192235]">Primary Keywords:</span>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {project.keywords.map((kw) => (
                          <span key={kw} className="rounded bg-blue-50 border border-blue-200 px-2 py-0.5 text-[11px] font-medium text-blue-800">
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'SEO' && (
            <div className="saas-card p-6 bg-white border border-[#EAE4DE] space-y-4">
              <h3 className="text-base font-bold text-[#192235]">Technical & On-Page SEO Checks</h3>
              <p className="text-xs text-[#5F6B7C]">Audit diagnostics evaluating indexing, Core Web Vitals, and metadata hygiene.</p>
              <div className="divide-y divide-[#EAE4DE]">
                <div className="py-3 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-rose-700">CRITICAL: Missing canonical tag on duplicate parameter URLs</span>
                    <p className="text-[11px] text-[#5F6B7C]">Affects /features?view=grid dynamic variations</p>
                  </div>
                  <span className="text-rose-600 font-semibold bg-rose-50 px-2.5 py-1 rounded">Action required</span>
                </div>
                <div className="py-3 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-amber-700">WARNING: Meta description exceeds 160 characters</span>
                    <p className="text-[11px] text-[#5F6B7C]">Affects /pricing landing page</p>
                  </div>
                  <span className="text-amber-600 font-semibold bg-amber-50 px-2.5 py-1 rounded">Review</span>
                </div>
                <div className="py-3 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-emerald-700">PASSED: Clean H1-H3 Heading hierarchy across 30 pages</span>
                    <p className="text-[11px] text-[#5F6B7C]">Single descriptive H1 tag detected on all top landing pages</p>
                  </div>
                  <span className="text-emerald-600 font-semibold bg-emerald-50 px-2.5 py-1 rounded">Passed</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'AEO' && (
            <div className="saas-card p-6 bg-white border border-[#EAE4DE] space-y-4">
              <h3 className="text-base font-bold text-[#192235]">Answer Engine Optimization Analysis</h3>
              <p className="text-xs text-[#5F6B7C]">Evaluation of conversational search questions in Perplexity, ChatGPT, and Claude.</p>
              <div className="space-y-3">
                <div className="rounded-xl border border-[#EAE4DE] p-4 bg-[#FAF7F5]">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#192235]">&quot;How does Acme AI compare to GitHub Copilot for enterprise?&quot;</span>
                    <span className="rounded bg-amber-100 text-amber-800 px-2 py-0.5 text-[10px] font-bold">POOR COVERAGE</span>
                  </div>
                  <p className="mt-2 text-xs text-[#5F6B7C]">
                    Recommendation: Publish a dedicated side-by-side comparison matrix with verified speed and zero-retention privacy specs.
                  </p>
                </div>
                <div className="rounded-xl border border-[#EAE4DE] p-4 bg-[#FAF7F5]">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#192235]">&quot;What compliance certifications does Acme AI hold?&quot;</span>
                    <span className="rounded bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[10px] font-bold">ANSWERED</span>
                  </div>
                  <p className="mt-2 text-xs text-[#5F6B7C]">
                    SOC2 Type II and GDPR details on /security are properly cited across all AI models.
                  </p>
                </div>
              </div>
            </div>
          )}

          {['Content', 'Research', 'Rankings', 'Audits', 'Activity'].includes(activeTab) && (
            <div className="saas-card p-6 bg-white border border-[#EAE4DE] text-center py-12">
              <Sparkles size={24} className="mx-auto text-blue-600 mb-2" />
              <h3 className="text-sm font-bold text-[#192235]">{activeTab} Diagnostics</h3>
              <p className="text-xs text-[#5F6B7C] mt-1 max-w-md mx-auto">
                Detailed telemetry and real-time insights for {activeTab.toLowerCase()} configured for {project.domain}.
              </p>
              <Link
                href="/dashboard/audits/audit_3821"
                className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline"
              >
                <span>View Full Audit Report</span>
                <ChevronRight size={14} />
              </Link>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
