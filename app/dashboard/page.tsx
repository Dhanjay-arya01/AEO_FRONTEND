'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Globe2,
  FileSearch,
  BarChart3,
  Sparkles,
  ArrowUpRight,
  TrendingUp,
  Plus,
  ChevronRight,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';
import { UserSidebar } from '@/components/layout/UserSidebar';
import { UserTopbar } from '@/components/layout/UserTopbar';
import { StatCard } from '@/components/ui/StatCard';
import { ScoreRing } from '@/components/ui/ScoreRing';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ScoreTrendChart } from '@/components/charts/ScoreTrendChart';
import { DonutChart } from '@/components/charts/DonutChart';
import { getProjects, getAudits, Project, Audit } from '@/lib/mock-api';

export default function DashboardOverviewPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [audits, setAudits] = useState<Audit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const [projData, auditData] = await Promise.all([getProjects(), getAudits()]);
      setProjects(projData);
      setAudits(auditData);
      setLoading(false);
    }
    loadData();
  }, []);

  const auditStatusData = [
    { label: 'Completed', value: 10, color: '#10B981' },
    { label: 'Analyzing / Running', value: 4, color: '#2563EB' },
    { label: 'Queued', value: 4, color: '#D9D2CA' },
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <UserSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="md:pl-64 flex flex-col min-h-screen">
        <UserTopbar onOpenMobile={() => setMobileOpen(true)} title="Workspace Overview" />

        <main className="flex-1 p-6 sm:p-8 max-w-[1400px] w-full mx-auto space-y-8">
          {/* Welcome Banner */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8E98A8]">
                Tuesday, April 22, 2026
              </p>
              <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#192235]">
                Welcome back, Alex
              </h1>
              <p className="mt-1 text-sm text-[#5F6B7C]">
                Your websites are being analyzed and optimized across search and answer engines.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/dashboard/pipeline"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD9D2] bg-white px-4 py-2.5 text-xs font-semibold text-[#192235] hover:bg-[#FAF7F5] transition-colors"
              >
                <span>View Live Pipeline</span>
                <ChevronRight size={14} />
              </Link>

              <Link
                href="/onboarding"
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-blue-700 transition-colors"
              >
                <Plus size={15} />
                <span>New Project Audit</span>
              </Link>
            </div>
          </div>

          {/* Key Stats Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label="Active Projects"
              value="4"
              change="+2 this month"
              changeType="positive"
              icon={Globe2}
              subtext="Monitored daily"
            />
            <StatCard
              label="Total Audits"
              value="18"
              change="+24.5%"
              changeType="positive"
              icon={FileSearch}
              subtext="Crawl & AEO runs"
            />
            <StatCard
              label="Average SEO Score"
              value="76"
              change="+6.4%"
              changeType="positive"
              icon={BarChart3}
              subtext="Platform SEO benchmark"
            />
            <StatCard
              label="Average AEO Score"
              value="71"
              change="+9.1%"
              changeType="positive"
              icon={Sparkles}
              subtext="Answer engine readiness"
            />
          </div>

          {/* Charts Row */}
          <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            {/* Score Trend Line Chart */}
            <div className="saas-card p-6 bg-white border border-[#EAE4DE]">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold text-[#192235]">SEO & AEO Score Trend</h2>
                  <p className="text-xs text-[#5F6B7C]">Historical 30-day performance aggregated across all projects</p>
                </div>
                <span className="rounded-lg border border-[#EAE4DE] bg-[#FAF7F5] px-2.5 py-1 text-xs text-[#5F6B7C]">
                  Platform SEO Score
                </span>
              </div>
              <ScoreTrendChart height={220} />
            </div>

            {/* Audit Status Donut */}
            <div className="saas-card p-6 bg-white border border-[#EAE4DE] flex flex-col justify-between">
              <div>
                <h2 className="text-sm font-bold text-[#192235]">Audit Status Breakdown</h2>
                <p className="text-xs text-[#5F6B7C] mb-6">Distribution of current and scheduled audit jobs</p>
                <DonutChart data={auditStatusData} totalLabel="Audits" />
              </div>
              <div className="mt-6 border-t border-[#EAE4DE] pt-4 flex items-center justify-between text-xs text-[#5F6B7C]">
                <span>Queue Health: Nominal</span>
                <Link href="/dashboard/pipeline" className="font-semibold text-blue-600 hover:underline">
                  Inspect pipeline →
                </Link>
              </div>
            </div>
          </div>

          {/* Recent Projects Table */}
          <div className="saas-card bg-white border border-[#EAE4DE] overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#EAE4DE] p-5">
              <div>
                <h2 className="text-sm font-bold text-[#192235]">Recent Projects</h2>
                <p className="text-xs text-[#5F6B7C]">Your active website workspaces</p>
              </div>
              <Link
                href="/dashboard/projects"
                className="inline-flex items-center text-xs font-bold text-blue-600 hover:text-blue-700"
              >
                <span>View all projects</span>
                <ArrowUpRight size={14} className="ml-1" />
              </Link>
            </div>

            <div className="divide-y divide-[#EAE4DE]">
              {projects.slice(0, 3).map((p) => (
                <div
                  key={p.id}
                  className="flex flex-wrap items-center justify-between gap-4 p-5 hover:bg-[#FAF7F5] transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-[200px]">
                    <div
                      className="grid h-10 w-10 place-items-center rounded-xl text-white font-bold"
                      style={{ backgroundColor: p.brandColor || '#2563EB' }}
                    >
                      <Globe2 size={18} />
                    </div>
                    <div>
                      <Link
                        href={`/dashboard/projects/${p.id}`}
                        className="text-sm font-bold text-[#192235] hover:text-blue-600 transition-colors"
                      >
                        {p.name}
                      </Link>
                      <p className="text-xs text-[#8E98A8]">{p.domain} · {p.pagesCount} pages</p>
                    </div>
                  </div>

                  <ScoreRing score={p.seoScore} label="SEO" size="sm" type="SEO" />
                  <ScoreRing score={p.aeoScore} label="AEO" size="sm" type="AEO" />

                  <StatusBadge status={p.status} />

                  <Link
                    href={`/dashboard/projects/${p.id}`}
                    className="rounded-lg border border-[#EAE4DE] p-2 text-[#8E98A8] hover:border-blue-300 hover:text-blue-600 transition-colors"
                  >
                    <ChevronRight size={16} />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Audits Table */}
          <div className="saas-card bg-white border border-[#EAE4DE] overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#EAE4DE] p-5">
              <div>
                <h2 className="text-sm font-bold text-[#192235]">Recent Audits</h2>
                <p className="text-xs text-[#5F6B7C]">Latest automated crawl & optimization reports</p>
              </div>
              <Link
                href="/dashboard/audits"
                className="inline-flex items-center text-xs font-bold text-blue-600 hover:text-blue-700"
              >
                <span>View all audits</span>
                <ArrowUpRight size={14} className="ml-1" />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF7F5] text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">
                  <tr>
                    <th className="px-5 py-3">Audit ID</th>
                    <th className="px-5 py-3">Project / Domain</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">SEO Score</th>
                    <th className="px-5 py-3">AEO Score</th>
                    <th className="px-5 py-3">Pages</th>
                    <th className="px-5 py-3">Issues</th>
                    <th className="px-5 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE4DE]">
                  {audits.slice(0, 4).map((a) => (
                    <tr key={a.id} className="hover:bg-[#FAF7F5] transition-colors">
                      <td className="px-5 py-4 font-mono font-semibold text-blue-600">{a.id}</td>
                      <td className="px-5 py-4">
                        <p className="font-bold text-[#192235]">{a.projectName}</p>
                        <p className="text-[11px] text-[#8E98A8]">{a.domain}</p>
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={a.status} />
                      </td>
                      <td className="px-5 py-4 font-bold text-blue-600">{a.seoScore}/100</td>
                      <td className="px-5 py-4 font-bold text-purple-600">{a.aeoScore}/100</td>
                      <td className="px-5 py-4 text-[#5F6B7C]">{a.pagesCount}</td>
                      <td className="px-5 py-4">
                        <span className="font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                          {a.criticalIssuesCount + a.warningIssuesCount} issues
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <Link
                          href={`/dashboard/audits/${a.id}`}
                          className="font-bold text-blue-600 hover:underline"
                        >
                          Open Report →
                        </Link>
                      </td>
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
