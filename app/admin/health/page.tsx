'use client';

import React, { useState, useEffect } from 'react';
import {
  Activity,
  CheckCircle2,
  AlertTriangle,
  Cpu,
  HardDrive,
  Clock,
  Server,
  Database,
  RefreshCw,
} from 'lucide-react';
import { AdminSidebar } from '@/components/layout/AdminSidebar';
import { AdminTopbar } from '@/components/layout/AdminTopbar';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { getWorkers, getServices, WorkerHealth, ServiceHealth } from '@/lib/mock-api';

export default function AdminHealthPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [workers, setWorkers] = useState<WorkerHealth[]>([]);
  const [services, setServices] = useState<ServiceHealth[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  async function loadData() {
    const [wData, sData] = await Promise.all([getWorkers(), getServices()]);
    setWorkers(wData);
    setServices(sData);
  }

  useEffect(() => {
    loadData();
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setTimeout(() => setRefreshing(false), 500);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <AdminSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="md:pl-64 flex flex-col min-h-screen">
        <AdminTopbar onOpenMobile={() => setMobileOpen(true)} title="System Health" />

        <main className="flex-1 p-6 sm:p-8 max-w-[1400px] w-full mx-auto space-y-8">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 mb-2">
                <CheckCircle2 size={13} />
                <span>All 6 Cluster Nodes Operational</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#192235]">
                Infrastructure & Worker Health
              </h1>
              <p className="mt-1 text-sm text-[#5F6B7C]">
                Real-time node status, CPU utilization, memory pressure, and API roundtrip latency.
              </p>
            </div>

            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD9D2] bg-white px-4 py-2.5 text-xs font-semibold text-[#192235] hover:bg-[#FAF7F5] transition-colors"
            >
              <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
              <span>{refreshing ? 'Probing...' : 'Run Diagnostics'}</span>
            </button>
          </div>

          {/* Core Services Grid */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#8E98A8]">
              Critical Platform Services
            </h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((srv) => (
                <div
                  key={srv.name}
                  className="saas-card p-5 bg-white border border-[#EAE4DE] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[#192235]">{srv.name}</span>
                    <span className="rounded-full bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[10px] font-bold">
                      {srv.status}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between text-xs">
                    <span className="text-[#8E98A8]">Response Latency:</span>
                    <span className="font-mono font-bold text-[#192235]">{srv.latencyMs}ms</span>
                  </div>

                  <div className="flex items-baseline justify-between text-xs">
                    <span className="text-[#8E98A8]">Uptime (30d):</span>
                    <span className="font-bold text-emerald-600">{srv.uptimePercent}%</span>
                  </div>

                  <p className="text-[11px] text-[#5F6B7C] truncate pt-1 border-t border-[#EAE4DE]">
                    {srv.notes || 'Normal operational threshold'}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Worker Nodes Pool */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#8E98A8]">
              Background Worker Cluster
            </h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {workers.map((w) => (
                <div
                  key={w.id}
                  className="saas-card p-6 bg-white border border-[#EAE4DE] space-y-4"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="font-mono text-[11px] text-blue-600 font-bold">{w.id}</span>
                      <h3 className="text-sm font-bold text-[#192235]">{w.name}</h3>
                      <span className="text-[11px] text-[#8E98A8]">{w.type.replace(/_/g, ' ')}</span>
                    </div>

                    <StatusBadge status={w.status} />
                  </div>

                  {/* Resource Gauges */}
                  <div className="space-y-2.5 pt-2 border-t border-[#EAE4DE]">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-[#5F6B7C] flex items-center gap-1">
                          <Cpu size={13} /> CPU Load
                        </span>
                        <b className="text-[#192235]">{w.cpuUsage}%</b>
                      </div>
                      <ProgressBar
                        value={w.cpuUsage}
                        size="sm"
                        color={w.cpuUsage > 75 ? 'bg-amber-500' : 'bg-blue-600'}
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-[#5F6B7C] flex items-center gap-1">
                          <HardDrive size={13} /> Memory Usage
                        </span>
                        <b className="text-[#192235]">{w.memoryUsage}%</b>
                      </div>
                      <ProgressBar
                        value={w.memoryUsage}
                        size="sm"
                        color={w.memoryUsage > 80 ? 'bg-amber-500' : 'bg-purple-600'}
                      />
                    </div>
                  </div>

                  {/* Worker Stats */}
                  <div className="grid grid-cols-2 gap-2 text-xs bg-[#FAF7F5] rounded-xl p-3 border border-[#EAE4DE]">
                    <div>
                      <span className="text-[#8E98A8] text-[10px] uppercase font-bold">Throughput</span>
                      <p className="font-bold text-[#192235]">{w.jobsPerMinute} jobs/min</p>
                    </div>
                    <div>
                      <span className="text-[#8E98A8] text-[10px] uppercase font-bold">Active Jobs</span>
                      <p className="font-bold text-blue-600">{w.activeJobs}</p>
                    </div>
                    <div className="mt-1">
                      <span className="text-[#8E98A8] text-[10px] uppercase font-bold">Completed</span>
                      <p className="font-bold text-emerald-600">{w.completedJobs}</p>
                    </div>
                    <div className="mt-1">
                      <span className="text-[#8E98A8] text-[10px] uppercase font-bold">Failed</span>
                      <p className="font-bold text-rose-600">{w.failedJobs}</p>
                    </div>
                  </div>

                  <div className="text-[11px] text-[#8E98A8] flex items-center justify-between">
                    <span>Uptime: {w.uptime}</span>
                    <span className="font-mono">{w.latencyMs}ms latency</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
