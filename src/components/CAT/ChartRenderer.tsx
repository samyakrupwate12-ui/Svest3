import React from 'react';

interface ChartData {
  labels: string[];
  values: number[];
  title?: string;
}

interface ChartRendererProps {
  chartData?: ChartData | null;
  className?: string;
}

export default function ChartRenderer({ chartData, className = '' }: ChartRendererProps) {
  if (!chartData || !chartData.labels || chartData.labels.length === 0) return null;

  const maxVal = Math.max(...chartData.values, 1);

  return (
    <div className={`my-4 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-xs ${className}`}>
      {chartData.title && (
        <div className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">
          {chartData.title}
        </div>
      )}
      <div className="space-y-2.5">
        {chartData.labels.map((lbl, idx) => {
          const val = chartData.values[idx] ?? 0;
          const pct = Math.min(100, Math.max(5, (val / maxVal) * 100));

          return (
            <div key={lbl} className="flex items-center gap-3 text-xs">
              <span className="w-28 text-slate-600 dark:text-slate-400 font-medium truncate text-right">
                {lbl}
              </span>
              <div className="flex-1 bg-slate-200 dark:bg-slate-800 h-4 rounded-full overflow-hidden flex items-center">
                <div
                  className="bg-blue-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="w-12 text-right font-mono font-bold text-slate-800 dark:text-slate-200">
                {val}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
