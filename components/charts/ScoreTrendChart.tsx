'use client';

import React, { useState } from 'react';

interface ScoreTrendChartProps {
  data?: { date: string; seo: number; aeo: number }[];
  height?: number;
}

const DEFAULT_DATA = [
  { date: 'Apr 01', seo: 64, aeo: 58 },
  { date: 'Apr 05', seo: 68, aeo: 61 },
  { date: 'Apr 09', seo: 71, aeo: 66 },
  { date: 'Apr 13', seo: 70, aeo: 67 },
  { date: 'Apr 17', seo: 75, aeo: 70 },
  { date: 'Apr 21', seo: 78, aeo: 72 },
];

export function ScoreTrendChart({ data = DEFAULT_DATA, height = 200 }: ScoreTrendChartProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const width = 580;
  const paddingX = 40;
  const paddingY = 25;
  const graphWidth = width - paddingX * 2;
  const graphHeight = height - paddingY * 2;

  const minScore = 40;
  const maxScore = 100;

  const getY = (val: number) => {
    return height - paddingY - ((val - minScore) / (maxScore - minScore)) * graphHeight;
  };

  const getX = (idx: number) => {
    return paddingX + (idx / (data.length - 1)) * graphWidth;
  };

  // Generate SVG path strings
  const seoPoints = data.map((d, i) => `${getX(i)},${getY(d.seo)}`).join(' ');
  const aeoPoints = data.map((d, i) => `${getX(i)},${getY(d.aeo)}`).join(' ');

  const seoArea = `M ${getX(0)},${getY(data[0].seo)} ${data
    .map((d, i) => `L ${getX(i)},${getY(d.seo)}`)
    .join(' ')} L ${getX(data.length - 1)},${height - paddingY} L ${getX(0)},${height - paddingY} Z`;

  return (
    <div className="relative w-full overflow-hidden">
      <div className="mb-2 flex items-center justify-between text-xs text-[#5F6B7C]">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 font-medium">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-600" /> Platform SEO Score
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <span className="h-2.5 w-2.5 rounded-full bg-purple-600" /> Platform AEO Score
          </span>
        </div>
        <span className="text-[11px] text-[#8E98A8]">Last 30 days</span>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full overflow-visible">
        <defs>
          <linearGradient id="seoGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Horizontal grid lines */}
        {[100, 80, 60, 40].map((level) => {
          const y = getY(level);
          return (
            <g key={level}>
              <line x1={paddingX} y1={y} x2={width - paddingX} y2={y} stroke="#EAE4DE" strokeDasharray="3 3" />
              <text x={paddingX - 8} y={y + 3} textAnchor="end" fontSize="10" fill="#8E98A8">
                {level}
              </text>
            </g>
          );
        })}

        {/* SEO Area Fill */}
        <path d={seoArea} fill="url(#seoGrad)" />

        {/* AEO Line */}
        <polyline fill="none" stroke="#8B5CF6" strokeWidth="2.5" points={aeoPoints} strokeLinecap="round" />

        {/* SEO Line */}
        <polyline fill="none" stroke="#2563EB" strokeWidth="2.5" points={seoPoints} strokeLinecap="round" />

        {/* Points & Interactive Tooltip triggers */}
        {data.map((d, i) => {
          const x = getX(i);
          const ySeo = getY(d.seo);
          const isHovered = activeIdx === i;

          return (
            <g key={d.date} onMouseEnter={() => setActiveIdx(i)} onMouseLeave={() => setActiveIdx(null)} className="cursor-pointer">
              <circle cx={x} cy={ySeo} r={isHovered ? 5 : 3.5} fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx={x} cy={getY(d.aeo)} r={isHovered ? 5 : 3.5} fill="#8B5CF6" stroke="#FFFFFF" strokeWidth="2" />

              {/* X Axis label */}
              <text x={x} y={height - 6} textAnchor="middle" fontSize="10" fill="#8E98A8">
                {d.date}
              </text>

              {/* Hover tooltip */}
              {isHovered && (
                <g>
                  <rect x={x - 45} y={ySeo - 38} width="90" height="30" rx="6" fill="#192235" />
                  <text x={x} y={ySeo - 20} textAnchor="middle" fontSize="10" fill="#FFFFFF" fontWeight="600">
                    SEO: {d.seo} | AEO: {d.aeo}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
