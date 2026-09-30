'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  FileSearch,
  Search,
  Download,
  Filter,
  ArrowUpRight,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';
import { AdminSidebar } from '@/components/layout/AdminSidebar';
import { AdminTopbar } from '@/components/layout/AdminTopbar';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { getAudits, Audit } from '@/lib/mock-api';

export default function AdminAuditsPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [audits, setAudits] = useState<Audit[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [search, setSearch] = useState<string>('');

  useEffect(() => {
    async function load() {
      const data = await getAudits();
      setAudits(data);
    }
    load();
  }, []);

  const filtered = audits.filter((a) => {
    if (statusFilter !== 'ALL' && a.status !== statusFilter) return false;
    if (search.trim() !== '') {
      const q = search.toLowerCase();
      return (
        a.id.toLowerCase().includes(q) ||
        a.domain.toLowerCase().includes(q) ||
        a.userName.toLowerCase().includes(q) ||
        a.userEmail.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <AdminSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="md:pl-64 flex flex-col min-h-screen">
        <AdminTopbar onOpenMobile={() => setMobileOpen(true)} title="Global Audits" />

        <main className="flex-1 p-6 sm:p-8 max-w-[1400px] w-full mx-auto space-y-6">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#192235]">
                Global Audit Inventory
              </h1>
              <p className="mt-1 text-sm text-[#5F6B7C]">
                Inspect, export, and review audit runs executed across all customer workspaces.
              </p>
            </div>

            <button
              onClick={() => alert('Mock: Exporting global audits CSV')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD9D2] bg-white px-4 py-2.5 text-xs font-semibold text-[#192235] hover:bg-[#FAF7F5] transition-colors"
            >
              <Download size={14} />
              <span>Export CSV</span>
            </button>
          </div>

          {/* Filters Bar */}
          <div className="saas-card bg-white p-4 border border-[#EAE4DE] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="saas-input text-xs py-1.5"
              >
                <option value="ALL">All Statuses</option>
                <option value="COMPLETED">Completed</option>
                <option value="NEEDS_REVIEW">Needs Review</option>
                <option value="FAILED">Failed</option>
              </select>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-[#DFD9D2] bg-[#FAF7F5] px-3 py-1.5 focus-within:border-blue-600 focus-within:bg-white transition-all">
              <Search size={14} className="text-[#8E98A8]" />
              <input
                type="text"
                placeholder="Search audit ID, domain, user..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-56 text-xs text-[#192235] outline-none placeholder:text-[#8E98A8] bg-transparent"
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
                    <th className="px-5 py-3.5">User</th>
                    <th className="px-5 py-3.5">Project / Domain</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">SEO Score</th>
                    <th className="px-5 py-3.5">AEO Score</th>
                    <th className="px-5 py-3.5">Started</th>
                    <th className="px-5 py-3.5">Duration</th>
                    <th className="px-5 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE4DE]">
                  {filtered.map((a) => (
                    <tr key={a.id} className="hover:bg-[#FAF7F5] transition-colors">
                      <td className="px-5 py-4 font-mono font-bold text-blue-600">{a.id}</td>
                      <td className="px-5 py-4">
                        <p className="font-bold text-[#192235]">{a.userName}</p>
                        <p className="text-[11px] text-[#8E98A8]">{a.userEmail}</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-bold text-[#192235]">{a.projectName}</p>
                        <p className="text-[11px] text-[#8E98A8]">{a.domain}</p>
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={a.status} />
                      </td>
                      <td className="px-5 py-4 font-bold text-blue-600">{a.seoScore}/100</td>
                      <td className="px-5 py-4 font-bold text-purple-600">{a.aeoScore}/100</td>
                      <td className="px-5 py-4 text-[#5F6B7C]">
                        {new Date(a.startedAt).toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                      <td className="px-5 py-4 text-[#5F6B7C] font-mono">
                        {a.durationSeconds ? `${a.durationSeconds}s` : '—'}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <Link
                          href={`/dashboard/audits/${a.id}`}
                          className="font-bold text-blue-600 hover:underline"
                        >
                          Inspect →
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
