'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Users,
  Globe2,
  FileSearch,
  Activity,
  AlertTriangle,
  Zap,
  CheckCircle2,
  Layers,
  TrendingUp,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';
import { AdminSidebar } from '@/components/layout/AdminSidebar';
import { AdminTopbar } from '@/components/layout/AdminTopbar';
import { StatCard } from '@/components/ui/StatCard';
import { BarChartComponent } from '@/components/charts/BarChartComponent';
import { DonutChart } from '@/components/charts/DonutChart';
import {
  getAdminOverviewStats,
  getServices,
  getWorkers,
  getQueues,
  AdminOverviewStats,
  ServiceHealth,
  WorkerHealth,
  QueueStats,
} from '@/lib/mock-api';

export default function AdminOverviewPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [stats, setStats] = useState<AdminOverviewStats | null>(null);
  const [services, setServices] = useState<ServiceHealth[]>([]);
  const [workers, setWorkers] = useState<WorkerHealth[]>([]);
  const [queues, setQueues] = useState<QueueStats[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [st, sv, wk, qu] = await Promise.all([
        getAdminOverviewStats(),
        getServices(),
        getWorkers(),
        getQueues(),
      ]);
      setStats(st);
      setServices(sv);
      setWorkers(wk);
      setQueues(qu);
      setLoading(false);
    }
    load();
  }, []);

  const queueDistributionData = [
    { label: 'Crawl', value: 28, color: '#2563EB' },
    { label: 'Embedding', value: 15, color: '#8B5CF6' },
    { label: 'Audit', value: 12, color: '#10B981' },
    { label: 'AEO', value: 9, color: '#F59E0B' },
    { label: 'Generation', value: 7, color: '#EC4899' },
  ];

  const dailyAuditsData = [
    { label: 'Mon', value: 84, secondaryValue: 2 },
    { label: 'Tue', value: 128, secondaryValue: 1 },
    { label: 'Wed', value: 114, secondaryValue: 3 },
    { label: 'Thu', value: 96, secondaryValue: 0 },
    { label: 'Fri', value: 142, secondaryValue: 4 },
    { label: 'Sat', value: 68, secondaryValue: 1 },
    { label: 'Sun', value: 74, secondaryValue: 1 },
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <AdminSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="md:pl-64 flex flex-col min-h-screen">
        <AdminTopbar onOpenMobile={() => setMobileOpen(true)} title="Operations Console" />

        <main className="flex-1 p-6 sm:p-8 max-w-[1400px] w-full mx-auto space-y-8">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700 mb-2">
                <ShieldCheck size={13} />
                <span>Superadmin Control Plane</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#192235]">
                System & Operations Overview
              </h1>
              <p className="mt-1 text-sm text-[#5F6B7C]">
                Platform-wide real-time observability across all user workspaces, worker nodes, and BullMQ queues.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/admin/pipeline"
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-blue-700 transition-colors"
              >
                <Zap size={14} />
                <span>Live Pipeline Monitor</span>
              </Link>
            </div>
          </div>

          {/* Key Metric Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <StatCard
              label="Total Users"
              value={stats?.totalUsers.toLocaleString() || '1,284'}
              change="+18 today"
              changeType="positive"
              icon={Users}
              subtext="Platform accounts"
            />
            <StatCard
              label="Active Projects"
              value={stats?.activeProjects.toLocaleString() || '326'}
              change="+6 this week"
              changeType="positive"
              icon={Globe2}
              subtext="Customer domains"
            />
            <StatCard
              label="Running Audits"
              value={stats?.runningAudits || '18'}
              change="In progress"
              changeType="neutral"
              icon={Activity}
              subtext="Active crawls"
            />
            <StatCard
              label="Completed Audits"
              value={stats?.completedAudits.toLocaleString() || '4,920'}
              change="+98.2% pass"
              changeType="positive"
              icon={CheckCircle2}
              subtext="All-time reports"
            />
            <StatCard
              label="Failed Jobs"
              value={stats?.failedJobs || '12'}
              change="3 in DLQ"
              changeType="negative"
              icon={AlertTriangle}
              subtext="Needs inspection"
            />
          </div>

          {/* Charts Row */}
          <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            {/* Daily Throughput Bar Chart */}
            <div className="saas-card p-6 bg-white border border-[#EAE4DE]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-sm font-bold text-[#192235]">Audits Throughput (7 Days)</h2>
                  <p className="text-xs text-[#5F6B7C]">Daily completed jobs (Blue) vs. failed retry attempts (Purple)</p>
                </div>
                <span className="rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  99.1% Success Rate
                </span>
              </div>
              <BarChartComponent data={dailyAuditsData} height={180} valueSuffix=" audits" />
            </div>

            {/* Queue Depth Donut */}
            <div className="saas-card p-6 bg-white border border-[#EAE4DE] flex flex-col justify-between">
              <div>
                <h2 className="text-sm font-bold text-[#192235]">Pending Queue Distribution</h2>
                <p className="text-xs text-[#5F6B7C] mb-4">Jobs waiting across worker clusters</p>
                <DonutChart data={queueDistributionData} totalLabel="Waiting" />
              </div>
              <div className="mt-4 border-t border-[#EAE4DE] pt-3 flex items-center justify-between text-xs">
                <span className="text-[#8E98A8]">BullMQ Redis Memory: 2.1 GB</span>
                <Link href="/admin/queues" className="font-bold text-blue-600 hover:underline">
                  Manage queues →
                </Link>
              </div>
            </div>
          </div>

          {/* Infrastructure Health Quick Summary */}
          <div className="saas-card bg-white border border-[#EAE4DE] overflow-hidden">
            <div className="p-5 border-b border-[#EAE4DE] flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[#192235]">Core Microservices Status</h2>
                <p className="text-xs text-[#5F6B7C]">Real-time latency and health across distributed infrastructure</p>
              </div>
              <Link href="/admin/health" className="text-xs font-bold text-blue-600 hover:underline">
                Open full health dashboard →
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#EAE4DE]">
              {services.slice(0, 3).map((srv) => (
                <div key={srv.name} className="p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#192235]">{srv.name}</span>
                    <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                      {srv.status}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-[#8E98A8]">Avg Latency:</span>
                    <span className="font-mono text-sm font-extrabold text-[#192235]">{srv.latencyMs}ms</span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-[#8E98A8]">Uptime:</span>
                    <span className="text-xs font-bold text-emerald-600">{srv.uptimePercent}%</span>
                  </div>
                  <p className="text-[11px] text-[#5F6B7C] truncate">{srv.notes}</p>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
