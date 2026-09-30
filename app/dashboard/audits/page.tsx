'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  FileSearch,
  Search,
  Filter,
  ArrowUpRight,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  Target,
  Sparkles,
  Play,
} from 'lucide-react';
import { UserSidebar } from '@/components/layout/UserSidebar';
import { UserTopbar } from '@/components/layout/UserTopbar';
import { ScoreRing } from '@/components/ui/ScoreRing';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { getAudits, getProjects, Audit, Project } from '@/lib/mock-api';

export default function AuditsPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [audits, setAudits] = useState<Audit[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectFilter, setProjectFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [search, setSearch] = useState<string>('');

  useEffect(() => {
    async function load() {
      const [aData, pData] = await Promise.all([getAudits(), getProjects()]);
      setAudits(aData);
      setProjects(pData);
    }
    load();
  }, []);

  const filteredAudits = audits.filter((a) => {
    if (projectFilter !== 'ALL' && a.projectId !== projectFilter) return false;
    if (statusFilter !== 'ALL' && a.status !== statusFilter) return false;
    if (search.trim() !== '') {
      const q = search.toLowerCase();
      return (
        a.id.toLowerCase().includes(q) ||
        a.domain.toLowerCase().includes(q) ||
        a.projectName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <UserSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="md:pl-64 flex flex-col min-h-screen">
        <UserTopbar onOpenMobile={() => setMobileOpen(true)} title="Website Audits" />

        <main className="flex-1 p-6 sm:p-8 max-w-[1400px] w-full mx-auto space-y-6">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#192235]">
                Audit Reports
              </h1>
              <p className="mt-1 text-sm text-[#5F6B7C]">
                Explore comprehensive technical SEO breakdowns, Core Web Vitals, and AEO answer engine visibility reports.
              </p>
            </div>

            <Link
              href="/onboarding"
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-blue-700 transition-colors"
            >
              <Play size={13} fill="currentColor" />
              <span>Run New Audit</span>
            </Link>
          </div>

          {/* Filters Bar */}
          <div className="saas-card bg-white p-4 border border-[#EAE4DE] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {/* Project Filter */}
              <select
                value={projectFilter}
                onChange={(e) => setProjectFilter(e.target.value)}
                className="saas-input text-xs py-1.5"
              >
                <option value="ALL">All Projects</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.domain})
                  </option>
                ))}
              </select>

              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="saas-input text-xs py-1.5"
              >
                <option value="ALL">All Statuses</option>
                <option value="COMPLETED">Completed</option>
                <option value="RUNNING">Running</option>
                <option value="NEEDS_REVIEW">Needs Review</option>
                <option value="FAILED">Failed</option>
              </select>
            </div>

            {/* Search */}
            <div className="flex items-center gap-2 rounded-xl border border-[#DFD9D2] bg-[#FAF7F5] px-3 py-1.5 focus-within:border-blue-600 focus-within:bg-white transition-all">
              <Search size={14} className="text-[#8E98A8]" />
              <input
                type="text"
                placeholder="Search audit ID or domain..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-52 text-xs text-[#192235] outline-none placeholder:text-[#8E98A8] bg-transparent"
              />
            </div>
          </div>

          {/* Audits Table */}
          <div className="saas-card bg-white border border-[#EAE4DE] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF7F5] text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">
                  <tr>
                    <th className="px-5 py-3.5">Audit ID</th>
                    <th className="px-5 py-3.5">Project / Domain</th>
                    <th className="px-5 py-3.5">Date</th>
                    <th className="px-5 py-3.5">SEO Score</th>
                    <th className="px-5 py-3.5">AEO Score</th>
                    <th className="px-5 py-3.5">Pages</th>
                    <th className="px-5 py-3.5">Issues</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE4DE]">
                  {filteredAudits.map((a) => (
                    <tr key={a.id} className="hover:bg-[#FAF7F5] transition-colors">
                      <td className="px-5 py-4 font-mono font-bold text-blue-600">{a.id}</td>
                      <td className="px-5 py-4">
                        <p className="font-bold text-[#192235]">{a.projectName}</p>
                        <p className="text-[11px] text-[#8E98A8]">{a.domain}</p>
                      </td>
                      <td className="px-5 py-4 text-[#5F6B7C]">
                        {new Date(a.startedAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                      <td className="px-5 py-4">
                        <span className="font-extrabold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                          {a.seoScore}/100
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="font-extrabold text-purple-600 bg-purple-50 px-2 py-0.5 rounded">
                          {a.aeoScore}/100
                        </span>
                      </td>
                      <td className="px-5 py-4 text-[#5F6B7C] font-semibold">{a.pagesCount}</td>
                      <td className="px-5 py-4">
                        <span className="text-amber-700 bg-amber-50 px-2 py-0.5 rounded font-semibold border border-amber-200">
                          {a.criticalIssuesCount + a.warningIssuesCount} flagged
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={a.status} />
                      </td>
                      <td className="px-5 py-4 text-right">
                        <Link
                          href={`/dashboard/audits/${a.id}`}
                          className="inline-flex items-center gap-1 font-bold text-blue-600 hover:text-blue-800"
                        >
                          <span>Report</span>
                          <ChevronRight size={14} />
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
