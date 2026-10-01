import React from 'react';

export interface PracticeChartData {
  labels: string[];
  values: number[];
  title?: string;
  type?: 'bar' | 'candlestick' | 'line';
  unit?: string;
  candlestickRows?: {
    label: string;
    type: 'bullish' | 'bearish';
    high: number;
    low: number;
    open: number;
    close: number;
  }[];
}

interface PracticeChartRendererProps {
  chartData?: PracticeChartData | null;
  className?: string;
}

export default function PracticeChartRenderer({ chartData, className = '' }: PracticeChartRendererProps) {
  if (!chartData) return null;

  // Candlestick rendering (CAT 2024 Slot 1 format)
  if (chartData.type === 'candlestick' && chartData.candlestickRows && chartData.candlestickRows.length > 0) {
    const allHighs = chartData.candlestickRows.map((r) => r.high);
    const maxVal = Math.max(...allHighs, 2500);

    return (
      <div className={`my-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs ${className}`}>
        {chartData.title && (
          <div className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-4 pb-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span>{chartData.title}</span>
            <span className="text-[11px] font-normal text-slate-500">Unit: {chartData.unit || '₹ (INR)'}</span>
          </div>
        )}

        <div className="overflow-x-auto">
          <div className="min-w-[480px] h-56 flex items-end justify-between gap-4 pt-6 px-4 border-b border-l border-slate-300 dark:border-slate-700">
            {chartData.candlestickRows.map((row) => {
              const isBull = row.type === 'bullish';
              const highPct = (row.high / maxVal) * 100;
              const lowPct = (row.low / maxVal) * 100;
              const openPct = (row.open / maxVal) * 100;
              const closePct = (row.close / maxVal) * 100;

              const bodyTop = Math.max(openPct, closePct);
              const bodyBottom = Math.min(openPct, closePct);
              const bodyHeight = Math.max(4, bodyTop - bodyBottom);

              return (
                <div key={row.label} className="flex-1 flex flex-col items-center h-full justify-end relative group">
                  {/* Candlestick Wick (High to Low) */}
                  <div
                    className="w-0.5 bg-slate-500 dark:bg-slate-400 absolute"
                    style={{
                      bottom: `${lowPct}%`,
                      height: `${Math.max(2, highPct - lowPct)}%`,
                    }}
                  />

                  {/* Candlestick Body (Open to Close) */}
                  <div
                    className={`w-5 sm:w-6 rounded-xs absolute z-10 border transition-transform group-hover:scale-110 ${
                      isBull
                        ? 'bg-blue-600 border-blue-700 text-white'
                        : 'bg-slate-700 border-slate-800 text-white dark:bg-slate-800'
                    }`}
                    style={{
                      bottom: `${bodyBottom}%`,
                      height: `${bodyHeight}%`,
                    }}
                  />

                  {/* Label */}
                  <div className="mt-2 text-center text-xs font-bold text-slate-700 dark:text-slate-300">
                    {row.label}
                  </div>
                  <div className="text-[10px] text-slate-500">
                    {isBull ? 'Bull' : 'Bear'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-xs bg-blue-600 inline-block" />
            <span className="text-slate-700 dark:text-slate-300 font-medium">Bullish (Close &gt; Open)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-xs bg-slate-700 dark:bg-slate-800 inline-block" />
            <span className="text-slate-700 dark:text-slate-300 font-medium">Bearish (Close &lt; Open)</span>
          </div>
        </div>
      </div>
    );
  }

  // Standard Bar / Categorical Chart
  if (!chartData.labels || chartData.labels.length === 0) return null;
  const maxVal = Math.max(...chartData.values, 1);

  return (
    <div className={`my-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs ${className}`}>
      {chartData.title && (
        <div className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
          {chartData.title}
        </div>
      )}
      <div className="space-y-3">
        {chartData.labels.map((lbl, idx) => {
          const val = chartData.values[idx] ?? 0;
          const pct = Math.min(100, Math.max(4, (val / maxVal) * 100));

          return (
            <div key={lbl} className="flex items-center gap-3 text-xs sm:text-sm">
              <span className="w-32 text-slate-700 dark:text-slate-300 font-medium truncate text-right">
                {lbl}
              </span>
              <div className="flex-1 bg-slate-100 dark:bg-slate-800 h-5 rounded-lg overflow-hidden flex items-center p-0.5 border border-slate-200 dark:border-slate-700">
                <div
                  className="bg-blue-600 h-full rounded-md transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="w-14 text-right font-mono font-bold text-slate-900 dark:text-slate-100">
                {val}{chartData.unit ? ` ${chartData.unit}` : ''}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
