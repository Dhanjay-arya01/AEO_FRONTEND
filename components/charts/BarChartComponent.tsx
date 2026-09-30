'use client';

import React from 'react';

interface BarData {
  label: string;
  value: number;
  secondaryValue?: number;
}

interface BarChartComponentProps {
  data: BarData[];
  height?: number;
  valueSuffix?: string;
}

export function BarChartComponent({
  data,
  height = 160,
  valueSuffix = '',
}: BarChartComponentProps) {
  const maxValue = Math.max(...data.map((d) => Math.max(d.value, d.secondaryValue || 0)), 10);

  return (
    <div className="w-full">
      <div className="flex items-end justify-between gap-2 pt-6" style={{ height: `${height}px` }}>
        {data.map((item) => {
          const heightPercent = Math.round((item.value / maxValue) * 100);
          const secHeightPercent = item.secondaryValue
            ? Math.round((item.secondaryValue / maxValue) * 100)
            : 0;

          return (
            <div key={item.label} className="group relative flex flex-1 flex-col items-center gap-1.5 h-full justify-end">
              {/* Tooltip on hover */}
              <div className="absolute -top-7 hidden rounded-md bg-[#192235] px-2 py-1 text-[10px] font-semibold text-white group-hover:block z-10 whitespace-nowrap shadow-md">
                {item.label}: {item.value}
                {valueSuffix}
                {item.secondaryValue !== undefined && ` / ${item.secondaryValue}${valueSuffix}`}
              </div>

              <div className="flex items-end gap-1 w-full justify-center h-full">
                <div
                  className="w-full max-w-[24px] rounded-t-md bg-blue-600 group-hover:bg-blue-700 transition-all duration-300"
                  style={{ height: `${heightPercent}%` }}
                />
                {item.secondaryValue !== undefined && (
                  <div
                    className="w-full max-w-[24px] rounded-t-md bg-purple-400 group-hover:bg-purple-500 transition-all duration-300"
                    style={{ height: `${secHeightPercent}%` }}
                  />
                )}
              </div>

              <span className="text-[10px] font-medium text-[#8E98A8] truncate max-w-full">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
