import React from 'react';

interface ScoreRingProps {
  score: number;
  label: string;
  size?: 'sm' | 'md' | 'lg';
  type?: 'SEO' | 'AEO';
}

export function ScoreRing({ score, label, size = 'md', type = 'SEO' }: ScoreRingProps) {
  // Determine color according to score range
  const color =
    score >= 80 ? '#10B981' : score >= 65 ? (type === 'SEO' ? '#2563EB' : '#8B5CF6') : '#F59E0B';

  const sizeClasses = {
    sm: { container: 'h-10 w-10', inner: 'h-7 w-7 text-xs' },
    md: { container: 'h-14 w-14', inner: 'h-10 w-10 text-sm font-semibold' },
    lg: { container: 'h-20 w-20', inner: 'h-14 w-14 text-xl font-bold' },
  }[size];

  const degree = Math.min(Math.max(score * 3.6, 0), 360);

  return (
    <div className="flex items-center gap-3">
      <div
        className={`relative grid place-items-center rounded-full transition-all duration-500 ${sizeClasses.container}`}
        style={{
          background: `conic-gradient(${color} ${degree}deg, #EAE4DE 0deg)`,
        }}
      >
        <div className={`grid place-items-center rounded-full bg-white text-[#192235] shadow-xs ${sizeClasses.inner}`}>
          {score}
        </div>
      </div>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#8E98A8]">{label}</p>
        <p className="text-xs text-[#5F6B7C]">Platform score</p>
      </div>
    </div>
  );
}
