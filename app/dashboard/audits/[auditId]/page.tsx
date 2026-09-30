'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import {
  ChevronLeft,
  ShieldCheck,
  Target,
  Sparkles,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Code2,
  FileText,
  Link2,
  Cpu,
  Layers,
  Search,
} from 'lucide-react';
import { UserSidebar } from '@/components/layout/UserSidebar';
import { UserTopbar } from '@/components/layout/UserTopbar';
import { ScoreRing } from '@/components/ui/ScoreRing';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { getAudit, Audit } from '@/lib/mock-api';

interface PageProps {
  params: Promise<{ auditId: string }>;
}

export default function AuditDetailPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const auditId = resolvedParams.auditId;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [audit, setAudit] = useState<Audit | null>(null);
  const [loading, setLoading] = useState(true);
  const [issueFilter, setIssueFilter] = useState<'ALL' | 'CRITICAL' | 'WARNING'>('ALL');
  const [pageSearch, setPageSearch] = useState('');

  useEffect(() => {
    async function load() {
      // Default to audit_3821 if not found
      const data = await getAudit(auditId);
      if (data) {
        setAudit(data);
      } else {
        const fallback = await getAudit('audit_3821');
        setAudit(fallback);
      }
      setLoading(false);
    }
    load();
  }, [auditId]);

  if (loading || !audit) {
    return (
      <div className="min-h-screen bg-[#FAF7F5] flex items-center justify-center text-xs text-[#8E98A8]">
        Generating audit report diagnostics...
      </div>
    );
  }

  const issues = audit.issues || [];
  const filteredIssues = issues.filter((iss) => {
    if (issueFilter === 'ALL') return true;
    return iss.severity === issueFilter;
  });

  const aeoAnalysis = audit.aeoAnalysis || [];
  const recommendations = audit.recommendations || [];
  const pages = audit.pages || [];

  const filteredPages = pages.filter((p) =>
    p.path.toLowerCase().includes(pageSearch.toLowerCase()) ||
    p.title.toLowerCase().includes(pageSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <UserSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="md:pl-64 flex flex-col min-h-screen">
        <UserTopbar onOpenMobile={() => setMobileOpen(true)} title={`Audit Report · ${audit.id}`} />

        <main className="flex-1 p-6 sm:p-8 max-w-[1400px] w-full mx-auto space-y-8">
          {/* Back link */}
          <Link
            href="/dashboard/audits"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F6B7C] hover:text-[#192235]"
          >
            <ChevronLeft size={14} />
            <span>Back to Audits Directory</span>
          </Link>

          {/* Header Card */}
          <div className="saas-card bg-white p-6 sm:p-8 border border-[#EAE4DE]">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  Website Audit Report
                </span>
                <div className="mt-1 flex items-center gap-3">
                  <h1 className="text-3xl font-extrabold text-[#192235]">{audit.domain}</h1>
                  <StatusBadge status={audit.status} />
                </div>
                <p className="mt-2 text-xs text-[#5F6B7C]">
                  Project: <b className="text-[#192235]">{audit.projectName}</b> · Audit ID: <span className="font-mono">{audit.id}</span> · Completed in {audit.durationSeconds || 366} seconds
                </p>
              </div>

              {/* Top Score summary */}
              <div className="flex items-center gap-6">
                <ScoreRing score={audit.seoScore} label="SEO" size="lg" type="SEO" />
                <ScoreRing score={audit.aeoScore} label="AEO" size="lg" type="AEO" />
              </div>
            </div>

            {/* Score Stats Grid */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-[#EAE4DE] pt-6">
              <div className="rounded-xl border border-[#EAE4DE] bg-[#FAF7F5] p-4 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">Platform SEO Score</p>
                <p className="mt-1 text-2xl font-extrabold text-blue-600">{audit.seoScore}/100</p>
                <span className="text-[10px] text-emerald-600 font-semibold">Strong technical foundation</span>
              </div>

              <div className="rounded-xl border border-[#EAE4DE] bg-[#FAF7F5] p-4 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">Platform AEO Score</p>
                <p className="mt-1 text-2xl font-extrabold text-purple-600">{audit.aeoScore}/100</p>
                <span className="text-[10px] text-purple-700 font-semibold">Answer engine ready</span>
              </div>

              <div className="rounded-xl border border-[#EAE4DE] bg-[#FAF7F5] p-4 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">Pages Crawled</p>
                <p className="mt-1 text-2xl font-extrabold text-[#192235]">{audit.pagesCount}</p>
                <span className="text-[10px] text-stone-500">100% crawl completeness</span>
              </div>

              <div className="rounded-xl border border-[#EAE4DE] bg-[#FAF7F5] p-4 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">Detected Issues</p>
                <p className="mt-1 text-2xl font-extrabold text-amber-600">
                  {audit.criticalIssuesCount + audit.warningIssuesCount}
                </p>
                <span className="text-[10px] text-amber-700 font-semibold">{audit.criticalIssuesCount} Critical · {audit.warningIssuesCount} Warnings</span>
              </div>
            </div>
          </div>

          {/* SECTION 1: Technical Overview */}
          {audit.technicalOverview && (
            <div className="saas-card bg-white p-6 border border-[#EAE4DE] space-y-4">
              <div className="flex items-center gap-2">
                <Cpu size={18} className="text-blue-600" />
                <h2 className="text-base font-bold text-[#192235]">Technical SEO Signals Overview</h2>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 pt-2">
                <div className="p-3.5 rounded-xl border border-[#EAE4DE] bg-[#FAF7F5]">
                  <span className="text-[10px] font-bold uppercase text-[#8E98A8]">Metadata</span>
                  <p className="mt-1 text-sm font-bold text-[#192235]">{audit.technicalOverview.metadataStatus}</p>
                  <span className="text-[11px] text-[#5F6B7C]">Title tags & descriptions</span>
                </div>

                <div className="p-3.5 rounded-xl border border-[#EAE4DE] bg-[#FAF7F5]">
                  <span className="text-[10px] font-bold uppercase text-[#8E98A8]">Heading Hierarchy</span>
                  <p className="mt-1 text-sm font-bold text-emerald-700">{audit.technicalOverview.headingsStructure}</p>
                  <span className="text-[11px] text-[#5F6B7C]">Sequential H1-H3 layout</span>
                </div>

                <div className="p-3.5 rounded-xl border border-[#EAE4DE] bg-[#FAF7F5]">
                  <span className="text-[10px] font-bold uppercase text-[#8E98A8]">Canonical Tags</span>
                  <p className="mt-1 text-sm font-bold text-blue-700">{audit.technicalOverview.canonicalTags}</p>
                  <span className="text-[11px] text-[#5F6B7C]">Self-referencing verified</span>
                </div>

                <div className="p-3.5 rounded-xl border border-[#EAE4DE] bg-[#FAF7F5]">
                  <span className="text-[10px] font-bold uppercase text-[#8E98A8]">Internal Link Graph</span>
                  <p className="mt-1 text-sm font-bold text-[#192235]">{audit.technicalOverview.internalLinksCount} links</p>
                  <span className="text-[11px] text-amber-700 font-semibold">{audit.technicalOverview.brokenLinksCount} broken links detected</span>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 2: SEO Issues (Critical / Warning / Passed) */}
          <div className="saas-card bg-white border border-[#EAE4DE] overflow-hidden">
            <div className="p-6 border-b border-[#EAE4DE] flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-[#192235]">Prioritized Technical Issues</h2>
                <p className="text-xs text-[#5F6B7C]">Heuristics flagged during deep DOM parsing</p>
              </div>

              <div className="flex gap-2">
                {(['ALL', 'CRITICAL', 'WARNING'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setIssueFilter(lvl)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                      issueFilter === lvl
                        ? 'bg-blue-600 text-white'
                        : 'bg-[#FAF7F5] text-[#5F6B7C] hover:bg-[#F5F1ED]'
                    }`}
                  >
                    {lvl === 'ALL' ? 'All Issues' : lvl.charAt(0) + lvl.slice(1).toLowerCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-[#EAE4DE]">
              {filteredIssues.map((iss) => {
                const isCrit = iss.severity === 'CRITICAL';
                return (
                  <div key={iss.id} className="p-6 hover:bg-[#FAF7F5] transition-colors space-y-2.5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-2.5">
                        {isCrit ? (
                          <AlertCircle size={18} className="text-rose-600 shrink-0" />
                        ) : (
                          <AlertTriangle size={18} className="text-amber-600 shrink-0" />
                        )}
                        <span className="text-sm font-bold text-[#192235]">{iss.title}</span>
                      </div>

                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider ${
                          isCrit ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {iss.severity}
                      </span>
                    </div>

                    <p className="text-xs leading-relaxed text-[#5F6B7C]">{iss.description}</p>

                    <div className="rounded-xl bg-[#FAF7F5] p-3 border border-[#EAE4DE] text-xs space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-[#192235]">Affected URL:</span>
                        <code className="text-[11px] text-blue-700 bg-white px-2 py-0.5 rounded border border-[#DFD9D2]">
                          {iss.affectedUrl}
                        </code>
                      </div>
                      <div className="flex items-start gap-2 pt-1">
                        <span className="font-semibold text-emerald-800 shrink-0">Action:</span>
                        <span className="text-[#192235]">{iss.recommendation}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 3: AEO Analysis (Answer Engine Optimization) */}
          <div className="saas-card bg-white p-6 border border-[#EAE4DE] space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-purple-700">
                Answer Engine Optimization
              </span>
              <h2 className="mt-1 text-lg font-bold text-[#192235]">Conversational Intent & Answer Synthesis</h2>
              <p className="text-xs text-[#5F6B7C]">
                Analysis of high-intent search queries tested across simulated Perplexity, ChatGPT, and Claude engines.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {aeoAnalysis.map((item) => (
                <div key={item.id} className="rounded-2xl border border-[#EAE4DE] p-5 bg-[#FAF7F5] flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="rounded-md bg-purple-100 px-2 py-0.5 text-[10px] font-bold text-purple-800">
                        {item.category} Intent
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          item.status === 'ANSWERED'
                            ? 'bg-emerald-100 text-emerald-800'
                            : item.status === 'POOR_COVERAGE'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {item.status.replace(/_/g, ' ')}
                      </span>
                    </div>

                    <h3 className="mt-3 text-sm font-bold text-[#192235]">&quot;{item.question}&quot;</h3>
                    <p className="mt-2 text-xs text-[#5F6B7C] leading-relaxed">{item.summary}</p>
                  </div>

                  {item.suggestedAnswer && (
                    <div className="mt-4 rounded-xl bg-white p-3 border border-[#EAE4DE] text-xs">
                      <span className="font-bold text-purple-700 text-[11px] uppercase tracking-wider">
                        Suggested Content Ingestion:
                      </span>
                      <p className="mt-1 text-[#192235] italic">&ldquo;{item.suggestedAnswer}&rdquo;</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 4: AI Recommendations (Current vs Suggested) */}
          <div className="saas-card bg-white p-6 border border-[#EAE4DE] space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Optimization Recommendations
              </span>
              <h2 className="mt-1 text-lg font-bold text-[#192235]">AI-Generated Content & Structure Diff</h2>
              <p className="text-xs text-[#5F6B7C]">
                Calculated potential visibility improvements based on semantic clustering benchmarks.
              </p>
            </div>

            <div className="space-y-6">
              {recommendations.map((rec) => (
                <div key={rec.id} className="rounded-2xl border border-[#EAE4DE] p-6 bg-[#FAF7F5] space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-base font-bold text-[#192235]">{rec.title}</h3>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-blue-100 text-blue-800 font-bold px-2.5 py-0.5 text-xs">
                        Estimated: {rec.estimatedVisibility}
                      </span>
                      <span className="rounded-full bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.5 text-xs">
                        Confidence: {rec.confidence}%
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-[#5F6B7C]">{rec.rationale}</p>

                  {/* Diff Cards: Current vs Suggested */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-rose-800">
                        Current Snippet / Structure
                      </span>
                      <p className="mt-2 text-xs text-rose-950 font-mono bg-white p-2.5 rounded border border-rose-200">
                        {rec.currentSnippet}
                      </p>
                    </div>

                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                        Suggested AI Optimization
                      </span>
                      <p className="mt-2 text-xs text-emerald-950 font-mono bg-white p-2.5 rounded border border-emerald-200">
                        {rec.suggestedSnippet}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 5: Page List (All Analyzed Pages) */}
          <div className="saas-card bg-white border border-[#EAE4DE] overflow-hidden">
            <div className="p-6 border-b border-[#EAE4DE] flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-[#192235]">Analyzed Page Inventory</h2>
                <p className="text-xs text-[#5F6B7C]">Individual performance and issue count across all scraped URLs</p>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-[#DFD9D2] bg-[#FAF7F5] px-3 py-1.5 focus-within:border-blue-600 focus-within:bg-white transition-all">
                <Search size={14} className="text-[#8E98A8]" />
                <input
                  type="text"
                  placeholder="Filter pages by path..."
                  value={pageSearch}
                  onChange={(e) => setPageSearch(e.target.value)}
                  className="w-44 text-xs text-[#192235] outline-none placeholder:text-[#8E98A8] bg-transparent"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF7F5] text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">
                  <tr>
                    <th className="px-5 py-3">Path & Title</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">SEO Score</th>
                    <th className="px-5 py-3">AEO Score</th>
                    <th className="px-5 py-3">Word Count</th>
                    <th className="px-5 py-3">Issues</th>
                    <th className="px-5 py-3">Load Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE4DE]">
                  {filteredPages.map((page) => (
                    <tr key={page.id} className="hover:bg-[#FAF7F5] transition-colors">
                      <td className="px-5 py-4">
                        <p className="font-bold text-[#192235]">{page.path}</p>
                        <p className="text-[11px] text-[#8E98A8] truncate max-w-sm">{page.title}</p>
                      </td>
                      <td className="px-5 py-4">
                        <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          {page.statusCode} OK
                        </span>
                      </td>
                      <td className="px-5 py-4 font-bold text-blue-600">{page.seoScore}</td>
                      <td className="px-5 py-4 font-bold text-purple-600">{page.aeoScore}</td>
                      <td className="px-5 py-4 text-[#5F6B7C]">{page.wordCount} words</td>
                      <td className="px-5 py-4">
                        {page.issuesCount.critical > 0 ? (
                          <span className="text-rose-700 bg-rose-50 px-2 py-0.5 rounded font-semibold border border-rose-200">
                            {page.issuesCount.critical} Critical
                          </span>
                        ) : page.issuesCount.warning > 0 ? (
                          <span className="text-amber-700 bg-amber-50 px-2 py-0.5 rounded font-semibold border border-amber-200">
                            {page.issuesCount.warning} Warnings
                          </span>
                        ) : (
                          <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-semibold border border-emerald-200">
                            Clean
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-4 text-[#8E98A8] font-mono">{page.loadTimeMs}ms</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
