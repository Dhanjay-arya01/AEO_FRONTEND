import React from 'react';

interface ProgressBarProps {
  value: number; // 0 - 100
  color?: string;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export function ProgressBar({ value, color = 'bg-blue-600', size = 'md', showLabel = false }: ProgressBarProps) {
  const heightClass = size === 'sm' ? 'h-1.5' : size === 'lg' ? 'h-3' : 'h-2';
  const clamped = Math.min(Math.max(value, 0), 100);

  return (
    <div className="w-full">
      {showLabel && (
        <div className="mb-1.5 flex justify-between text-xs font-semibold text-[#5F6B7C]">
          <span>Progress</span>
          <span>{clamped}%</span>
        </div>
      )}
      <div className={`w-full overflow-hidden rounded-full bg-[#EAE4DE] ${heightClass}`}>
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${color}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
