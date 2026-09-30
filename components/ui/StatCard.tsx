import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon?: LucideIcon;
  subtext?: string;
}

export function StatCard({
  label,
  value,
  change,
  changeType = 'positive',
  icon: Icon,
  subtext,
}: StatCardProps) {
  const changeColor =
    changeType === 'positive'
      ? 'text-emerald-600 bg-emerald-50 border-emerald-200/50'
      : changeType === 'negative'
      ? 'text-rose-600 bg-rose-50 border-rose-200/50'
      : 'text-stone-600 bg-stone-50 border-stone-200/50';

  return (
    <div className="saas-card saas-card-hover p-5">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#8E98A8]">{label}</p>
        {Icon && (
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-blue-50 text-blue-600">
            <Icon size={18} />
          </div>
        )}
      </div>
      <div className="mt-4 flex items-baseline gap-2.5">
        <p className="text-3xl font-bold tracking-tight text-[#192235]">{value}</p>
        {change && (
          <span className={`inline-flex items-center rounded-md border px-1.5 py-0.5 text-xs font-semibold ${changeColor}`}>
            {change}
          </span>
        )}
      </div>
      {subtext && <p className="mt-2 text-xs text-[#5F6B7C]">{subtext}</p>}
    </div>
  );
}
