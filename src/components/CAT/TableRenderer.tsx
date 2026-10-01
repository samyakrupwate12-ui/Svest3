import React from 'react';
import MathRenderer from '../MathRenderer';

interface TableRendererProps {
  tableData?: string[][] | Record<string, string | number>[] | null;
  title?: string;
  className?: string;
}

export default function TableRenderer({ tableData, title, className = '' }: TableRendererProps) {
  if (!tableData || tableData.length === 0) return null;

  // Normalize tableData to string[][]
  let rows: string[][] = [];
  if (Array.isArray(tableData[0])) {
    rows = tableData as string[][];
  } else {
    const rawObjs = tableData as Record<string, string | number>[];
    const keys = Object.keys(rawObjs[0]);
    rows = [keys, ...rawObjs.map((obj) => keys.map((k) => String(obj[k] ?? '')))];
  }

  if (rows.length === 0) return null;

  const headerRow = rows[0];
  const bodyRows = rows.slice(1);

  return (
    <div className={`my-4 overflow-hidden border border-slate-200 dark:border-slate-800 rounded-xl shadow-xs ${className}`}>
      {title && (
        <div className="bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
          {title}
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="bg-slate-100 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 font-bold border-b border-slate-200 dark:border-slate-700">
              {headerRow.map((cell, idx) => (
                <th
                  key={idx}
                  className="px-3.5 py-2.5 border-r last:border-r-0 border-slate-200 dark:border-slate-700 font-semibold tracking-wide text-slate-800 dark:text-slate-200"
                >
                  <MathRenderer text={cell} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 bg-white dark:bg-slate-950">
            {bodyRows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="hover:bg-slate-50/80 dark:hover:bg-slate-900/50 transition-colors"
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className="px-3.5 py-2.5 border-r last:border-r-0 border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-normal"
                  >
                    <MathRenderer text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
