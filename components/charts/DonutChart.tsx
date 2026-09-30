import React from 'react';

interface DonutSlice {
  label: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  data: DonutSlice[];
  totalLabel?: string;
}

export function DonutChart({ data, totalLabel = 'Total' }: DonutChartProps) {
  const total = data.reduce((acc, curr) => acc + curr.value, 0);

  // Compute conic gradient string
  let currentAngle = 0;
  const gradientParts = data.map((slice) => {
    const sliceAngle = total > 0 ? (slice.value / total) * 360 : 0;
    const start = currentAngle;
    currentAngle += sliceAngle;
    return `${slice.color} ${start}deg ${currentAngle}deg`;
  });

  const backgroundString =
    gradientParts.length > 0 ? `conic-gradient(${gradientParts.join(', ')})` : '#EAE4DE';

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <div
        className="relative grid h-32 w-32 shrink-0 place-items-center rounded-full shadow-xs"
        style={{ background: backgroundString }}
      >
        <div className="grid h-20 w-20 place-items-center rounded-full bg-white text-center shadow-xs">
          <span className="text-xl font-bold text-[#192235]">{total}</span>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8E98A8]">{totalLabel}</span>
        </div>
      </div>

      <div className="flex-1 space-y-2.5 w-full">
        {data.map((item) => (
          <div key={item.label} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="font-medium text-[#5F6B7C]">{item.label}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#192235]">{item.value}</span>
              <span className="text-[10px] text-[#8E98A8]">
                ({total > 0 ? Math.round((item.value / total) * 100) : 0}%)
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
