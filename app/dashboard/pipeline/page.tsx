'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Zap,
  CheckCircle2,
  Clock,
  AlertCircle,
  Play,
  RotateCcw,
  ArrowRight,
  Sparkles,
  Search,
  ExternalLink,
} from 'lucide-react';
import { UserSidebar } from '@/components/layout/UserSidebar';
import { UserTopbar } from '@/components/layout/UserTopbar';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { getPipeline, PipelineJob } from '@/lib/mock-api';

export default function UserPipelinePage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [jobs, setJobs] = useState<PipelineJob[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPipeline() {
      const data = await getPipeline();
      setJobs(data);
      setLoading(false);
    }
    loadPipeline();
  }, []);

  // Mock visually advancing progress for running jobs
  useEffect(() => {
    const interval = setInterval(() => {
      setJobs((prev) =>
        prev.map((job) => {
          if (job.overallProgress < 100 && job.currentStage !== 'COMPLETED') {
            const nextProgress = Math.min(job.overallProgress + 2, 98);
            return {
              ...job,
              overallProgress: nextProgress,
            };
          }
          return job;
        })
      );
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#192235]">
      <UserSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="md:pl-64 flex flex-col min-h-screen">
        <UserTopbar onOpenMobile={() => setMobileOpen(true)} title="Processing Pipeline" />

        <main className="flex-1 p-6 sm:p-8 max-w-[1400px] w-full mx-auto space-y-8">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 mb-2">
                <Zap size={13} className="text-blue-600" />
                <span>Automated Execution Engine</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#192235]">
                Active Pipeline Jobs
              </h1>
              <p className="mt-1 text-sm text-[#5F6B7C]">
                Track each project&apos;s audit as it advances through crawl, heuristics, answer engine modeling, and validation.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/onboarding"
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-blue-700 transition-colors"
              >
                <span>Trigger New Audit</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Pipeline Stage Key / Legend */}
          <div className="saas-card bg-white p-4 border border-[#EAE4DE] overflow-x-auto">
            <div className="flex items-center justify-between min-w-[720px] text-xs text-[#5F6B7C]">
              <span className="font-bold text-[#192235]">Pipeline Stages:</span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500" /> Completed
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" /> Active / In-Progress
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#D9D2CA]" /> Queued
              </span>
              <span className="text-[11px] text-[#8E98A8]">· Auto-refreshing via worker telemetry</span>
            </div>
          </div>

          {/* Pipeline Cards Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            {jobs.map((job) => {
              const isDone = job.overallProgress >= 100 || job.currentStage === 'COMPLETED';

              return (
                <div
                  key={job.id}
                  className="saas-card saas-card-hover p-6 bg-white border border-[#EAE4DE] flex flex-col justify-between"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="text-lg font-bold text-[#192235]">{job.projectName}</h2>
                          <StatusBadge status={job.currentStage} />
                        </div>
                        <p className="text-xs text-[#8E98A8] mt-0.5">{job.domain} · Job ID: {job.id}</p>
                      </div>

                      <span className="text-sm font-extrabold text-blue-600">
                        {job.overallProgress}%
                      </span>
                    </div>

                    {/* Overall Progress Bar */}
                    <div className="mt-4">
                      <ProgressBar
                        value={job.overallProgress}
                        color={isDone ? 'bg-emerald-500' : 'bg-blue-600'}
                        size="md"
                      />
                    </div>

                    {/* Stages Timeline */}
                    <div className="mt-6 space-y-2.5">
                      {job.stages.map((stg) => {
                        const isStgDone = stg.status === 'COMPLETED';
                        const isStgRunning = stg.status === 'RUNNING';

                        return (
                          <div
                            key={stg.stage}
                            className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs transition-colors ${
                              isStgRunning
                                ? 'bg-blue-50/70 border border-blue-200/80 font-bold text-blue-900'
                                : isStgDone
                                ? 'bg-[#FAF7F5] text-[#192235]'
                                : 'text-[#8E98A8]'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              {isStgDone ? (
                                <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                              ) : isStgRunning ? (
                                <span className="h-3 w-3 rounded-full bg-blue-600 animate-ping shrink-0" />
                              ) : (
                                <span className="h-2 w-2 rounded-full bg-[#D9D2CA] shrink-0 ml-0.5" />
                              )}
                              <span>{stg.label}</span>
                            </div>

                            <div className="flex items-center gap-2 text-[11px]">
                              {stg.message && (
                                <span className="hidden sm:inline text-[#5F6B7C] truncate max-w-[200px]">
                                  {stg.message}
                                </span>
                              )}
                              <span
                                className={`font-semibold ${
                                  isStgDone
                                    ? 'text-emerald-700'
                                    : isStgRunning
                                    ? 'text-blue-700'
                                    : 'text-[#8E98A8]'
                                }`}
                              >
                                {isStgDone ? '✓ Done' : isStgRunning ? '● Active' : '○ Queued'}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-6 border-t border-[#EAE4DE] pt-4 flex items-center justify-between">
                    <span className="text-xs text-[#8E98A8]">
                      Worker: <b className="font-mono text-[#5F6B7C]">{job.workerId}</b>
                    </span>

                    {isDone ? (
                      <Link
                        href={`/dashboard/audits/${job.auditId}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700"
                      >
                        <span>View Audit Report</span>
                        <ExternalLink size={13} />
                      </Link>
                    ) : (
                      <span className="text-xs font-semibold text-blue-600 animate-pulse">
                        Analyzing in background...
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}
