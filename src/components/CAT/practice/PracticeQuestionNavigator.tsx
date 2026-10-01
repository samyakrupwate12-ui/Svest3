import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PracticeQuestionNavigatorProps {
  currentIndex: number;
  totalQuestions: number;
  userAnswers: Record<string, string>;
  questionIds: string[];
  onSelectIndex: (idx: number) => void;
  className?: string;
}

export default function PracticeQuestionNavigator({
  currentIndex,
  totalQuestions,
  userAnswers,
  questionIds,
  onSelectIndex,
  className = '',
}: PracticeQuestionNavigatorProps) {
  return (
    <div
      className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-xs flex items-center justify-between gap-3 ${className}`}
    >
      {/* Previous Button */}
      <button
        type="button"
        onClick={() => onSelectIndex(Math.max(0, currentIndex - 1))}
        disabled={currentIndex === 0}
        className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-slate-800 dark:text-slate-200 font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors cursor-pointer shrink-0"
      >
        <ChevronLeft size={16} />
        <span className="hidden sm:inline">Previous</span>
      </button>

      {/* Number Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto max-w-[65%] no-scrollbar px-1 py-0.5">
        {Array.from({ length: totalQuestions }).map((_, idx) => {
          const qId = questionIds[idx] || `q-${idx}`;
          const isAnswered = Boolean(userAnswers[qId]);
          const isCurrent = idx === currentIndex;

          let btnClass = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700';

          if (isCurrent) {
            btnClass = 'bg-blue-600 text-white font-bold ring-2 ring-blue-600 ring-offset-1 dark:ring-offset-slate-900';
          } else if (isAnswered) {
            btnClass = 'bg-blue-50 text-blue-900 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800/80 font-bold';
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectIndex(idx)}
              className={`w-8 h-8 rounded-lg text-xs font-semibold transition-all flex items-center justify-center shrink-0 cursor-pointer ${btnClass}`}
              title={`Question ${idx + 1}${isAnswered ? ' (Answered)' : ''}`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Next Button */}
      <button
        type="button"
        onClick={() => onSelectIndex(Math.min(totalQuestions - 1, currentIndex + 1))}
        disabled={currentIndex === totalQuestions - 1}
        className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors cursor-pointer shrink-0 shadow-xs"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
