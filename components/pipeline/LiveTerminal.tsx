'use client';

import React, { useState, useEffect, useRef } from 'react';
import { PipelineLog, PipelineStage } from '@/types/pipeline';
import { Play, Pause, Trash2, Filter, Terminal, ArrowDown } from 'lucide-react';

interface LiveTerminalProps {
  initialLogs: PipelineLog[];
  selectedAuditId?: string;
  selectedStage?: string;
  autoScroll?: boolean;
}

const STREAM_TEMPLATES = [
  { stage: 'CRAWLING', level: 'INFO', msg: '[CRAWLING] Discovered internal anchor /case-studies/enterprise (status 200)' },
  { stage: 'SEO_ANALYSIS', level: 'INFO', msg: '[SEO] Verifying OpenGraph metadata on /case-studies/enterprise' },
  { stage: 'SEO_ANALYSIS', level: 'WARN', msg: '[SEO] Image alt text missing on hero asset #case-banner-2' },
  { stage: 'AEO_ANALYSIS', level: 'INFO', msg: '[AEO] Scoring query intent: "best self-hosted AI code review tool"' },
  { stage: 'RESEARCHING', level: 'INFO', msg: '[RESEARCH] Tavily SERP returned 10 authoritative references for pricing benchmark' },
  { stage: 'INDEXING', level: 'INFO', msg: '[INDEXING] Embedding vector node generated in 18ms (cosine similarity 0.89)' },
  { stage: 'GENERATING', level: 'INFO', msg: '[GENERATING] Claude 3.5 Sonnet streaming markdown comparison matrix' },
  { stage: 'VALIDATING', level: 'INFO', msg: '[VALIDATING] Sanity check passed for 6 suggested action items' },
];

export function LiveTerminal({
  initialLogs,
  selectedAuditId = 'ALL',
  selectedStage = 'ALL',
}: LiveTerminalProps) {
  const [logs, setLogs] = useState<PipelineLog[]>(initialLogs);
  const [isLive, setIsLive] = useState(true);
  const [stageFilter, setStageFilter] = useState<string>(selectedStage);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Sync when selectedStage or initialLogs change
  useEffect(() => {
    setStageFilter(selectedStage);
  }, [selectedStage]);

  // Mock live streaming interval
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      const randomTemplate =
        STREAM_TEMPLATES[Math.floor(Math.random() * STREAM_TEMPLATES.length)];

      const now = new Date();
      const timeString = now.toTimeString().split(' ')[0];

      const newLog: PipelineLog = {
        id: `stream_${Date.now()}`,
        auditId: selectedAuditId !== 'ALL' ? selectedAuditId : `audit_${3820 + Math.floor(Math.random() * 4)}`,
        jobId: `job_${8820 + Math.floor(Math.random() * 5)}`,
        timestamp: timeString,
        stage: randomTemplate.stage as PipelineStage,
        level: randomTemplate.level as 'INFO' | 'WARN' | 'ERROR',
        message: randomTemplate.msg,
      };

      setLogs((prev) => [...prev.slice(-80), newLog]);
    }, 3500);

    return () => clearInterval(interval);
  }, [isLive, selectedAuditId]);

  // Scroll to bottom on new logs if live
  useEffect(() => {
    if (isLive && terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, isLive]);

  // Filter logs according to project & stage
  const filteredLogs = logs.filter((log) => {
    if (selectedAuditId !== 'ALL' && log.auditId !== selectedAuditId) {
      return false;
    }
    if (stageFilter !== 'ALL') {
      const normLogStage = log.stage.toUpperCase().replace(/\s+/g, '_');
      const normFilter = stageFilter.toUpperCase().replace(/\s+/g, '_');
      if (!normLogStage.includes(normFilter) && !normFilter.includes(normLogStage)) {
        return false;
      }
    }
    return true;
  });

  return (
    <div className="terminal-window overflow-hidden rounded-2xl border border-slate-800 bg-[#0B0F19] text-slate-200 shadow-xl">
      {/* Terminal Header */}
      <div className="flex flex-wrap items-center justify-between border-b border-slate-800 bg-[#0F172A] px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-rose-500/80" />
            <span className="h-3 w-3 rounded-full bg-amber-500/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
          </div>
          <div className="flex items-center gap-2 pl-2">
            <Terminal size={15} className="text-blue-400" />
            <span className="text-xs font-bold tracking-wider uppercase text-slate-300">
              Live Pipeline Stream
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Live Status Indicator & Toggle */}
          <button
            onClick={() => setIsLive(!isLive)}
            className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
              isLive
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                : 'border-slate-700 bg-slate-800 text-slate-400'
            }`}
          >
            {isLive ? (
              <>
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                <span>LIVE STREAMING</span>
                <Pause size={12} className="ml-1" />
              </>
            ) : (
              <>
                <span className="h-2 w-2 rounded-full bg-slate-500" />
                <span>PAUSED</span>
                <Play size={12} className="ml-1" />
              </>
            )}
          </button>

          {/* Clear Button */}
          <button
            onClick={() => setLogs([])}
            className="rounded-lg border border-slate-800 p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
            title="Clear logs"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Terminal Body */}
      <div className="h-80 overflow-y-auto p-4 text-xs font-mono leading-relaxed space-y-2 select-text">
        {filteredLogs.length === 0 ? (
          <div className="flex h-full items-center justify-center text-slate-500">
            No pipeline events matching current filter criteria.
          </div>
        ) : (
          filteredLogs.map((log) => {
            const levelColor =
              log.level === 'ERROR'
                ? 'text-rose-400 bg-rose-950/40 border border-rose-900/60'
                : log.level === 'WARN'
                ? 'text-amber-300 bg-amber-950/40 border border-amber-900/60'
                : 'text-blue-300 bg-blue-950/30 border border-blue-900/50';

            return (
              <div key={log.id} className="flex items-start gap-2 hover:bg-white/[0.02] p-1 rounded transition-colors">
                <span className="text-slate-500 shrink-0">[{log.timestamp}]</span>
                <span className="text-purple-400 font-semibold shrink-0">{log.auditId}</span>
                <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold tracking-wider shrink-0 ${levelColor}`}>
                  {log.stage}
                </span>
                <span className={`break-all ${log.level === 'ERROR' ? 'text-rose-300' : log.level === 'WARN' ? 'text-amber-200' : 'text-slate-300'}`}>
                  {log.message}
                </span>
              </div>
            );
          })
        )}
        <div ref={terminalEndRef} />
      </div>

      {/* Terminal Footer */}
      <div className="flex items-center justify-between border-t border-slate-800 bg-[#0B0F19] px-4 py-2 text-[11px] text-slate-500">
        <div>
          Showing {filteredLogs.length} events · Buffer: {logs.length}/80
        </div>
        <div className="flex items-center gap-2">
          <span>Worker: cluster-node-02</span>
          <span>·</span>
          <span>Protocol: Mock-WS (Active)</span>
        </div>
      </div>
    </div>
  );
}
