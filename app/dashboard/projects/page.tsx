'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Globe2,
  Plus,
  Search,
  Filter,
  ArrowUpRight,
  ChevronRight,
  ExternalLink,
  Layers,
} from 'lucide-react';
import { UserSidebar } from '@/components/layout/UserSidebar';
import { UserTopbar } from '@/components/layout/UserTopbar';
import { ScoreRing } from '@/components/ui/ScoreRing';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { getProjects, Project } from '@/lib/mock-api';

export default function ProjectsPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState<string>('ALL');
  const [search, setSearch] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  useEffect(() => {
    async function load() {
      const data = await getProjects();
      setProjects(data);
    }
    load();
  }, []);

  const filteredProjects = projects.filter((p) => {
    if (filter !== 'ALL') {
      if (filter === 'ACTIVE' && p.status !== 'ACTIVE' && p.status !== 'ANALYZING') return false;
      if (filter === 'COMPLETED' && p.status !== 'COMPLETED') return false;
      if (filter === 'FAILED' && p.status !== 'FAILED' && p.status !== 'NEEDS_ATTENTION') return false;
    }
    if (search.trim() !== '') {
      const q = search.toLowerCase();
      return p.name.toLowerCase().includes(q) || p.domain.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <UserSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="md:pl-64 flex flex-col min-h-screen">
        <UserTopbar onOpenMobile={() => setMobileOpen(true)} title="Projects" />

        <main className="flex-1 p-6 sm:p-8 max-w-[1400px] w-full mx-auto space-y-6">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#192235]">
                Projects Directory
              </h1>
              <p className="mt-1 text-sm text-[#5F6B7C]">
                Manage website workspaces, crawl frequencies, and target keyword configurations.
              </p>
            </div>

            <Link
              href="/onboarding"
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-blue-700 transition-colors"
            >
              <Plus size={15} />
              <span>New Project</span>
            </Link>
          </div>

          {/* Filter Bar */}
          <div className="saas-card bg-white p-4 border border-[#EAE4DE] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {['ALL', 'ACTIVE', 'COMPLETED', 'FAILED'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    filter === f
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-[#FAF7F5] text-[#5F6B7C] hover:bg-[#F5F1ED] hover:text-[#192235]'
                  }`}
                >
                  {f === 'ALL' ? 'All Projects' : f.charAt(0) + f.slice(1).toLowerCase()}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 rounded-xl border border-[#DFD9D2] bg-[#FAF7F5] px-3 py-1.5 focus-within:border-blue-600 focus-within:bg-white transition-all">
                <Search size={14} className="text-[#8E98A8]" />
                <input
                  type="text"
                  placeholder="Filter by name or domain..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-48 text-xs text-[#192235] outline-none placeholder:text-[#8E98A8] bg-transparent"
                />
              </div>

              <div className="flex rounded-xl border border-[#DFD9D2] p-0.5 bg-[#FAF7F5]">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                    viewMode === 'grid' ? 'bg-white text-[#192235] shadow-xs' : 'text-[#8E98A8]'
                  }`}
                >
                  Grid
                </button>
                <button
                  onClick={() => setViewMode('table')}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                    viewMode === 'table' ? 'bg-white text-[#192235] shadow-xs' : 'text-[#8E98A8]'
                  }`}
                >
                  Table
                </button>
              </div>
            </div>
          </div>

          {/* View Mode: Grid */}
          {viewMode === 'grid' ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((p) => (
                <div
                  key={p.id}
                  className="saas-card saas-card-hover p-6 bg-white border border-[#EAE4DE] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className="grid h-11 w-11 place-items-center rounded-xl text-white font-bold shadow-xs"
                          style={{ backgroundColor: p.brandColor || '#2563EB' }}
                        >
                          <Globe2 size={20} />
                        </div>
                        <div>
                          <Link
                            href={`/dashboard/projects/${p.id}`}
                            className="text-base font-bold text-[#192235] hover:text-blue-600 transition-colors"
                          >
                            {p.name}
                          </Link>
                          <p className="text-xs text-[#8E98A8]">{p.domain}</p>
                        </div>
                      </div>

                      <StatusBadge status={p.status} />
                    </div>

                    {/* Scores row */}
                    <div className="mt-6 grid grid-cols-2 gap-3 border-y border-[#EAE4DE] py-4">
                      <ScoreRing score={p.seoScore} label="SEO" size="sm" type="SEO" />
                      <ScoreRing score={p.aeoScore} label="AEO" size="sm" type="AEO" />
                    </div>

                    {/* Metadata specs */}
                    <div className="mt-4 space-y-2 text-xs text-[#5F6B7C]">
                      <div className="flex justify-between">
                        <span>Analyzed Pages:</span>
                        <b className="text-[#192235]">{p.pagesCount}</b>
                      </div>
                      <div className="flex justify-between">
                        <span>Open Issues:</span>
                        <b className="text-amber-700">{p.issuesCount} flagged</b>
                      </div>
                      <div className="flex justify-between">
                        <span>Last Audit:</span>
                        <span>{p.lastAuditDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EAE4DE] flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#8E98A8] uppercase tracking-wider">
                      {p.websiteType}
                    </span>
                    <Link
                      href={`/dashboard/projects/${p.id}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700"
                    >
                      <span>Project Console</span>
                      <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* View Mode: Table */
            <div className="saas-card bg-white border border-[#EAE4DE] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#FAF7F5] text-[10px] font-bold uppercase tracking-wider text-[#8E98A8]">
                    <tr>
                      <th className="px-5 py-3">Project Name</th>
                      <th className="px-5 py-3">Domain</th>
                      <th className="px-5 py-3">Type</th>
                      <th className="px-5 py-3">SEO Score</th>
                      <th className="px-5 py-3">AEO Score</th>
                      <th className="px-5 py-3">Pages</th>
                      <th className="px-5 py-3">Status</th>
                      <th className="px-5 py-3">Last Audit</th>
                      <th className="px-5 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAE4DE]">
                    {filteredProjects.map((p) => (
                      <tr key={p.id} className="hover:bg-[#FAF7F5] transition-colors">
                        <td className="px-5 py-4 font-bold text-[#192235]">
                          <Link href={`/dashboard/projects/${p.id}`} className="hover:text-blue-600">
                            {p.name}
                          </Link>
                        </td>
                        <td className="px-5 py-4 text-[#5F6B7C]">{p.domain}</td>
                        <td className="px-5 py-4 text-[#8E98A8]">{p.websiteType}</td>
                        <td className="px-5 py-4 font-bold text-blue-600">{p.seoScore}</td>
                        <td className="px-5 py-4 font-bold text-purple-600">{p.aeoScore}</td>
                        <td className="px-5 py-4 text-[#5F6B7C]">{p.pagesCount}</td>
                        <td className="px-5 py-4">
                          <StatusBadge status={p.status} />
                        </td>
                        <td className="px-5 py-4 text-[#8E98A8]">{p.lastAuditDate}</td>
                        <td className="px-5 py-4 text-right">
                          <Link
                            href={`/dashboard/projects/${p.id}`}
                            className="font-bold text-blue-600 hover:underline"
                          >
                            Open →
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
