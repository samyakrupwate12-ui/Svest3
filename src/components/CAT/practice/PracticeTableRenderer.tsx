import MathRenderer from '../../MathRenderer';
import { parseMarkdownTable } from '../../../utils/markdownTable';
export { parseMarkdownTable };

export default function PracticeTableRenderer({
  tableData,
  markdownTable,
  title,
  className = '',
}: PracticeTableRendererProps) {
  let rows: string[][] = [];

  if (markdownTable) {
    const parsed = parseMarkdownTable(markdownTable);
    if (parsed) rows = parsed;
  }

  if (rows.length === 0 && tableData && tableData.length > 0) {
    if (Array.isArray(tableData[0])) {
      rows = tableData as string[][];
    } else {
      const rawObjs = tableData as Record<string, string | number>[];
      const keys = Object.keys(rawObjs[0]);
      rows = [keys, ...rawObjs.map((obj) => keys.map((k) => String(obj[k] ?? '')))];
    }
  }

  if (rows.length === 0) return null;

  const headerRow = rows[0];
  const bodyRows = rows.slice(1);

  return (
    <div className={`my-4 overflow-hidden border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 shadow-xs ${className}`}>
      {title && (
        <div className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 px-4 py-2.5 text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
          {title}
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-xs sm:text-sm text-left border-collapse">
          <thead>
            <tr className="bg-slate-100/90 dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-semibold border-b border-slate-200 dark:border-slate-700">
              {headerRow.map((cell, idx) => (
                <th
                  key={idx}
                  className="px-4 py-3 border-r last:border-r-0 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-bold whitespace-nowrap text-left"
                >
                  <MathRenderer text={cell} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
            {bodyRows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className={rIdx % 2 === 1 ? 'bg-slate-50/50 dark:bg-slate-800/30' : 'bg-white dark:bg-slate-900'}
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className="px-4 py-3 border-r last:border-r-0 border-slate-100 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-normal text-left"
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
