import React from 'react';

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const normalized = status.toUpperCase().replace(/\s+/g, '_');

  let style = 'bg-stone-100 text-stone-700 border-stone-200';

  if (['COMPLETED', 'ACTIVE', 'HEALTHY', 'SUCCESS', 'OPERATIONAL', 'PASSED'].includes(normalized)) {
    style = 'bg-emerald-50 text-emerald-700 border-emerald-200/80';
  } else if (['ANALYZING', 'RUNNING', 'CRAWLING', 'INFO', 'IN_PROGRESS'].includes(normalized)) {
    style = 'bg-blue-50 text-blue-700 border-blue-200/80 animate-pulse';
  } else if (['NEEDS_ATTENTION', 'NEEDS_REVIEW', 'WARNING', 'DEGRADED', 'DELAYED', 'QUEUED'].includes(normalized)) {
    style = 'bg-amber-50 text-amber-700 border-amber-200/80';
  } else if (['FAILED', 'CRITICAL', 'ERROR', 'DOWN', 'OFFLINE', 'SUSPENDED'].includes(normalized)) {
    style = 'bg-rose-50 text-rose-700 border-rose-200/80';
  }

  // Format label nicely: e.g. NEEDS_ATTENTION -> Needs Attention
  const label = status
    .replace(/_/g, ' ')
    .toLowerCase()
    .replace(/\b\w/g, c => c.toUpperCase());

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide ${style} ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
      {label}
    </span>
  );
}
