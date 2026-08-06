import { ChevronLeft, ChevronRight } from 'lucide-react';
import QAPlayer from './QAPlayer';
import type { CatQuestion, DilrSet } from '../../../types/cat';

interface ChartData {
  labels: string[];
  values: number[];
}

export interface DilrSetWithChart extends DilrSet {
  chartData?: ChartData | null;
}

interface DILRPlayerProps {
  setLabel: string; // e.g. "DILR SET 5"
  dilrSet: DilrSetWithChart;
  questions: CatQuestion[]; // every question belonging to this set, in order
  activeQuestionId: string;
  onJumpToQuestion: (questionId: string) => void; // move within this set only
  selectedOptionId?: string;
  onSelectOption: (optionId: string) => void;
  reviewMode: boolean;
  timeSpentSeconds?: number;
}

// Renders a simple bar/chart from chartData values.
function ChartView({ chartData }: { chartData: ChartData }) {
  const maxVal = Math.max(...chartData.values, 1);
  return (
    <div className="overflow-x-auto">
      <div className="flex items-end gap-3 px-2 py-4" style={{ minHeight: 180 }}>
        {chartData.labels.map((label, i) => {
          const pct = (chartData.values[i] / maxVal) * 100;
          return (
            <div key={label} className="flex flex-col items-center flex-1 min-w-[40px]">
              <span className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                {chartData.values[i]}
              </span>
              <div
                className="w-full rounded-t-md bg-gradient-to-t from-blue-500 to-blue-400 dark:from-blue-600 dark:to-blue-400 transition-all duration-300"
                style={{ height: `${Math.max(pct, 4)}%`, minHeight: 4 }}
              />
              <span className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 font-medium">
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Renders whichever caselet shape this set uses (text caselet, table, chart,
// arrangement, game, venn, selection, scheduling, matrix). The data comes
// from real DILR sets now — tables are rendered as grids, charts as bar
// visualisations, and everything else as the text caselet view.
function CaseletBody({ dilrSet }: { dilrSet: DilrSetWithChart }) {
  const hasTable = dilrSet.tableData && dilrSet.tableData.length > 0;
  const hasChart = dilrSet.chartData && dilrSet.chartData.labels.length > 0;

  return (
    <div>
      {/* Text caselet (always shown when present) */}
      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
        {dilrSet.caselet}
      </p>

      {/* Table rendering — header row bold, data rows normal */}
      {hasTable && dilrSet.tableData && (
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {dilrSet.tableData.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className={`border border-gray-200 dark:border-gray-700 px-3 py-2 ${
                        ri === 0
                          ? 'font-semibold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800'
                          : 'text-gray-600 dark:text-gray-400'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Chart rendering */}
      {hasChart && dilrSet.chartData && (
        <div className="mt-4">
          <ChartView chartData={dilrSet.chartData} />
        </div>
      )}

      {/* Image rendering */}
      {dilrSet.image && (
        <div className="mt-4 flex justify-center">
          <img
            src={dilrSet.image}
            alt="DILR diagram"
            className="max-w-full rounded-lg border border-gray-200 dark:border-gray-700"
          />
        </div>
      )}
    </div>
  );
}

// Renders the DILR set player — caselet/table/chart area + questions.
// Uses real data from the 30-set DILR question bank.
export default function DILRPlayer({
  setLabel,
  dilrSet,
  questions,
  activeQuestionId,
  onJumpToQuestion,
  selectedOptionId,
  onSelectOption,
  reviewMode,
  timeSpentSeconds,
}: DILRPlayerProps) {
  const activeIndex = questions.findIndex((q) => q.id === activeQuestionId);
  const activeQuestion = questions[activeIndex] ?? questions[0];

  const goLocal = (delta: number) => {
    const next = questions[activeIndex + delta];
    if (next) onJumpToQuestion(next.id);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide">{setLabel}</span>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          Question {activeIndex + 1} of {questions.length}
        </span>
      </div>

      {/* Caselet/table/chart — stays mounted and visible; only the question below changes. */}
      <div className="bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800 rounded-xl p-4 mb-5 max-h-72 overflow-y-auto">
        <CaseletBody dilrSet={dilrSet} />
      </div>

      <QAPlayer
        question={activeQuestion}
        selectedOptionId={selectedOptionId}
        onSelectOption={onSelectOption}
        reviewMode={reviewMode}
        timeSpentSeconds={timeSpentSeconds}
      />

      {/* In-set navigation — jumps between this set's own questions only. */}
      <div className="flex items-center justify-between mt-6 pt-5 border-t border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-2">
          {questions.map((q, i) => (
            <button
              key={q.id}
              onClick={() => onJumpToQuestion(q.id)}
              className={`w-8 h-8 rounded-lg border text-xs font-semibold transition-colors ${
                q.id === activeQuestionId
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => goLocal(-1)}
            disabled={activeIndex === 0}
            className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white disabled:opacity-30 disabled:cursor-not-allowed px-2 py-1.5"
          >
            <ChevronLeft size={15} /> Previous
          </button>
          <button
            onClick={() => goLocal(1)}
            disabled={activeIndex === questions.length - 1}
            className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white disabled:opacity-30 disabled:cursor-not-allowed px-2 py-1.5"
          >
            Next <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
