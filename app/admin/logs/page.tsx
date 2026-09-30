'use client';

import React, { useState, useEffect } from 'react';
import {
  Terminal,
  Search,
  Filter,
  AlertCircle,
  AlertTriangle,
  Info,
  ChevronRight,
  Download,
  X,
} from 'lucide-react';
import { AdminSidebar } from '@/components/layout/AdminSidebar';
import { AdminTopbar } from '@/components/layout/AdminTopbar';
import { Modal } from '@/components/ui/Modal';
import { getSystemLogs, SystemLog } from '@/lib/mock-api';

export default function AdminLogsPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logs, setLogs] = useState<SystemLog[]>([]);
  const [levelFilter, setLevelFilter] = useState<string>('ALL');
  const [serviceFilter, setServiceFilter] = useState<string>('ALL');
  const [search, setSearch] = useState<string>('');
  const [selectedLog, setSelectedLog] = useState<SystemLog | null>(null);

  useEffect(() => {
    async function load() {
      const data = await getSystemLogs(levelFilter, serviceFilter, search);
      setLogs(data);
    }
    load();
  }, [levelFilter, serviceFilter, search]);

  const uniqueServices = Array.from(
    new Set(logs.map((l) => l.service).filter(Boolean))
  );

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <AdminSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="md:pl-64 flex flex-col min-h-screen">
        <AdminTopbar onOpenMobile={() => setMobileOpen(true)} title="System Logs" />

        <main className="flex-1 p-6 sm:p-8 max-w-[1400px] w-full mx-auto space-y-6">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#192235]">
                Platform Structured Logs
              </h1>
              <p className="mt-1 text-sm text-[#5F6B7C]">
                Search, filter, and inspect structured telemetry events emitted by services, workers, and gateways.
              </p>
            </div>

            <button
              onClick={() => alert('Mock: Downloading system logs')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD9D2] bg-white px-4 py-2.5 text-xs font-semibold text-[#192235] hover:bg-[#FAF7F5] transition-colors"
            >
              <Download size={14} />
              <span>Export Logs</span>
            </button>
          </div>

          {/* Filters Bar */}
          <div className="saas-card bg-white p-4 border border-[#EAE4DE] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {/* Level Filter */}
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                className="saas-input text-xs py-1.5"
              >
                <option value="ALL">All Levels</option>
                <option value="INFO">INFO</option>
                <option value="WARN">WARN</option>
                <option value="ERROR">ERROR</option>
                <option value="DEBUG">DEBUG</option>
              </select>

              {/* Service Filter */}
              <select
                value={serviceFilter}
                onChange={(e) => setServiceFilter(e.target.value)}
                className="saas-input text-xs py-1.5"
              >
                <option value="ALL">All Microservices</option>
                <option value="audit-orchestrator">audit-orchestrator</option>
                <option value="crawler-worker">crawler-worker</option>
                <option value="seo-analyzer">seo-analyzer</option>
                <option value="aeo-analyzer">aeo-analyzer</option>
                <option value="ai-generator">ai-generator</option>
                <option value="rag-indexer">rag-indexer</option>
                <option value="api-gateway">api-gateway</option>
              </select>
            </div>

            {/* Search */}
            <div className="flex items-center gap-2 rounded-xl border border-[#DFD9D2] bg-[#FAF7F5] px-3 py-1.5 focus-within:border-blue-600 focus-within:bg-white transition-all">
              <Search size={14} className="text-[#8E98A8]" />
              <input
                type="text"
                placeholder="Search message, audit ID, job..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-56 text-xs text-[#192235] outline-none placeholder:text-[#8E98A8] bg-transparent"
              />
            </div>
          </div>

          {/* Logs Table */}
          <div className="saas-card bg-white border border-[#EAE4DE] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-[#FAF7F5] text-[10px] font-bold uppercase tracking-wider text-[#8E98A8] font-sans">
                  <tr>
                    <th className="px-5 py-3.5">Timestamp</th>
                    <th className="px-5 py-3.5">Level</th>
                    <th className="px-5 py-3.5">Service</th>
                    <th className="px-5 py-3.5">Audit ID</th>
                    <th className="px-5 py-3.5">Job ID</th>
                    <th className="px-5 py-3.5">Message</th>
                    <th className="px-5 py-3.5">Duration</th>
                    <th className="px-5 py-3.5 text-right font-sans">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE4DE]">
                  {logs.map((log) => {
                    const levelBadge =
                      log.level === 'ERROR'
                        ? 'bg-rose-100 text-rose-800'
                        : log.level === 'WARN'
                        ? 'bg-amber-100 text-amber-800'
                        : log.level === 'DEBUG'
                        ? 'bg-stone-100 text-stone-700'
                        : 'bg-blue-100 text-blue-800';

                    return (
                      <tr
                        key={log.id}
                        onClick={() => setSelectedLog(log)}
                        className="hover:bg-[#FAF7F5] transition-colors cursor-pointer"
                      >
                        <td className="px-5 py-3.5 text-[#8E98A8] whitespace-nowrap">
                          {log.timestamp}
                        </td>
                        <td className="px-5 py-3.5">
                          <span
                            className={`rounded px-2 py-0.5 text-[10px] font-bold tracking-wider ${levelBadge}`}
                          >
                            {log.level}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 font-bold text-[#192235] whitespace-nowrap">
                          {log.service}
                        </td>
                        <td className="px-5 py-3.5 text-purple-700">{log.auditId || '—'}</td>
                        <td className="px-5 py-3.5 text-blue-600">{log.jobId || '—'}</td>
                        <td className="px-5 py-3.5 text-[#192235] font-sans text-xs truncate max-w-md">
                          {log.message}
                        </td>
                        <td className="px-5 py-3.5 text-[#8E98A8]">
                          {log.durationMs ? `${log.durationMs}ms` : '—'}
                        </td>
                        <td className="px-5 py-3.5 text-right font-sans text-blue-600 font-bold">
                          Inspect →
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* Log Detail Modal */}
      {selectedLog && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedLog(null)}
          title={`Log Detail: ${selectedLog.id}`}
          description={`Timestamp: ${selectedLog.timestamp} · Service: ${selectedLog.service}`}
          maxWidth="lg"
          footer={
            <button
              onClick={() => setSelectedLog(null)}
              className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white"
            >
              Close
            </button>
          }
        >
          <div className="space-y-4 text-xs font-mono">
            <div className="p-3 rounded-xl bg-[#FAF7F5] border border-[#EAE4DE] font-sans">
              <p className="font-bold text-[#192235] text-sm">{selectedLog.message}</p>
              <div className="mt-2 flex flex-wrap gap-4 text-xs text-[#5F6B7C]">
                <span>Level: <b className="uppercase font-mono">{selectedLog.level}</b></span>
                <span>Audit ID: <b className="font-mono">{selectedLog.auditId || 'None'}</b></span>
                <span>Job ID: <b className="font-mono">{selectedLog.jobId || 'None'}</b></span>
                {selectedLog.durationMs && (
                  <span>Duration: <b className="font-mono">{selectedLog.durationMs}ms</b></span>
                )}
              </div>
            </div>

            {selectedLog.details && (
              <div>
                <span className="font-bold font-sans text-[#192235]">Payload Metadata:</span>
                <pre className="mt-1.5 p-3 rounded-xl bg-stone-900 text-emerald-300 overflow-x-auto text-[11px] leading-relaxed">
                  {JSON.stringify(selectedLog.details, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
}
