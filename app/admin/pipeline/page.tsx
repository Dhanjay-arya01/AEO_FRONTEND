'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Zap,
  CheckCircle2,
  AlertCircle,
  Play,
  RotateCcw,
  Search,
  ExternalLink,
  ChevronDown,
  Layers,
  Terminal as TerminalIcon,
  ShieldCheck,
  Pause,
} from 'lucide-react';
import { AdminSidebar } from '@/components/layout/AdminSidebar';
import { AdminTopbar } from '@/components/layout/AdminTopbar';
import { LiveTerminal } from '@/components/pipeline/LiveTerminal';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { StatusBadge } from '@/components/ui/StatusBadge';
import {
  getPipeline,
  getPipelineLogs,
  getProjects,
  PipelineJob,
  PipelineLog,
  Project,
} from '@/lib/mock-api';

const STAGES = [
  'ALL',
  'CRAWL',
  'SEO',
  'AEO',
  'RESEARCH',
  'RAG',
  'GENERATE',
  'VALIDATE',
] as const;

export default function AdminPipelinePage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [jobs, setJobs] = useState<PipelineJob[]>([]);
  const [logs, setLogs] = useState<PipelineLog[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  
  // Default to "All Projects"
  const [selectedProjectId, setSelectedProjectId] = useState<string>('ALL');
  const [selectedStage, setSelectedStage] = useState<string>('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [jData, lData, pData] = await Promise.all([
        getPipeline(),
        getPipelineLogs(),
        getProjects(),
      ]);
      setJobs(jData);
      setLogs(lData);
      setProjects(pData);
      setLoading(false);
    }
    load();
  }, []);

  // If a project is selected, find its associated job
  const selectedProject =
    selectedProjectId !== 'ALL' ? projects.find((p) => p.id === selectedProjectId) : null;
  const selectedJob =
    selectedProject ? jobs.find((j) => j.projectId === selectedProject.id) || jobs[0] : null;

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <AdminSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="md:pl-64 flex flex-col min-h-screen">
        <AdminTopbar onOpenMobile={() => setMobileOpen(true)} title="Live Pipeline Console" />

        <main className="flex-1 p-6 sm:p-8 max-w-[1400px] w-full mx-auto space-y-8">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700 mb-2">
                <TerminalIcon size={13} />
                <span>Distributed Pipeline Telemetry</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#192235]">
                Live Processing Pipeline
              </h1>
              <p className="mt-1 text-sm text-[#5F6B7C]">
                Monitor real-time headless crawls, vector generation, and LLM reasoning steps across active customer jobs.
              </p>
            </div>
          </div>

          {/* Top Controls: Project Selector & Stage Filter */}
          <div className="saas-card bg-white p-6 border border-[#EAE4DE] space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              {/* Project Selector */}
              <div className="flex items-center gap-3">
                <label className="text-xs font-bold uppercase tracking-wider text-[#192235]">
                  Project Focus:
                </label>
                <select
                  value={selectedProjectId}
                  onChange={(e) => setSelectedProjectId(e.target.value)}
                  className="saas-input text-xs font-semibold py-2 px-3.5 pr-8 min-w-[220px]"
                >
                  <option value="ALL">All Projects (Global Stream)</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.domain})
                    </option>
                  ))}
                </select>
              </div>

              {selectedProject && (
                <button
                  onClick={() => setSelectedProjectId('ALL')}
                  className="text-xs font-bold text-blue-600 hover:underline"
                >
                  Reset to All Projects
                </button>
              )}
            </div>

            {/* Stage Filters */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#8E98A8] mb-2">
                Filter by Pipeline Stage:
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {STAGES.map((stg) => (
                  <button
                    key={stg}
                    onClick={() => setSelectedStage(stg)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                      selectedStage === stg
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'bg-[#FAF7F5] text-[#5F6B7C] hover:bg-[#F5F1ED] hover:text-[#192235]'
                    }`}
                  >
                    [ {stg === 'ALL' ? 'All Stages' : stg} ]
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* If a Project IS Selected: Show Dedicated Project Pipeline Card */}
          {selectedProject && selectedJob && (
            <div className="saas-card bg-white p-6 border border-[#EAE4DE] space-y-6 animate-in fade-in duration-200">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700">
                    Project Deep-Dive
                  </span>
                  <h2 className="text-xl font-bold text-[#192235]">{selectedProject.name}</h2>
                  <p className="text-xs text-[#5F6B7C]">
                    Domain: <b className="text-[#192235]">{selectedProject.domain}</b> · Audit ID: <span className="font-mono">{selectedJob.auditId}</span>
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-[#8E98A8]">Current Stage</span>
                    <p className="font-bold text-blue-600 text-sm">{selectedJob.currentStage}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-[#8E98A8]">Progress</span>
                    <p className="font-extrabold text-2xl text-[#192235]">{selectedJob.overallProgress}%</p>
                  </div>
                </div>
              </div>

              {/* Progress bar */}
              <ProgressBar value={selectedJob.overallProgress} size="md" color="bg-blue-600" />

              {/* Detailed stages layout */}
              <div className="grid gap-3 sm:grid-cols-4 lg:grid-cols-7 pt-2">
                {selectedJob.stages.slice(1, 8).map((stg) => {
                  const isDone = stg.status === 'COMPLETED';
                  const isRun = stg.status === 'RUNNING';

                  return (
                    <div
                      key={stg.stage}
                      className={`rounded-xl p-3 border text-center transition-all ${
                        isRun
                          ? 'border-blue-500 bg-blue-50/70 ring-1 ring-blue-400'
                          : isDone
                          ? 'border-emerald-200 bg-emerald-50/40 text-emerald-900'
                          : 'border-[#EAE4DE] bg-[#FAF7F5] text-[#8E98A8]'
                      }`}
                    >
                      <div className="flex justify-center mb-1.5">
                        {isDone ? (
                          <CheckCircle2 size={16} className="text-emerald-600" />
                        ) : isRun ? (
                          <span className="h-2.5 w-2.5 rounded-full bg-blue-600 animate-ping" />
                        ) : (
                          <span className="h-2 w-2 rounded-full bg-[#D9D2CA]" />
                        )}
                      </div>
                      <p className="text-xs font-bold truncate">{stg.label}</p>
                      <span className="text-[10px] block mt-0.5">
                        {isDone ? '✓ Done' : isRun ? '● Active' : '○ Queued'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Live Monospace Terminal Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#192235]">
                {selectedProject
                  ? `Telemetry Logs: ${selectedProject.name}`
                  : 'Live Platform Telemetry Stream'}
              </h2>
              <span className="text-xs text-[#8E98A8]">Streaming from Node Worker Pool Alpha</span>
            </div>

            <LiveTerminal
              initialLogs={logs}
              selectedAuditId={selectedJob ? selectedJob.auditId : 'ALL'}
              selectedStage={selectedStage}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
