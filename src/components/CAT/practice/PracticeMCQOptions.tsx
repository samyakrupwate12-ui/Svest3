import React from 'react';
import MathRenderer from '../../MathRenderer';
import { EyeOff, Eye } from 'lucide-react';

export interface PracticeOptionItem {
  id: string;
  text: string;
}

interface PracticeMCQOptionsProps {
  options: PracticeOptionItem[];
  selectedOptionId: string;
  onSelectOption: (id: string) => void;
  eliminatedOptionIds?: string[];
  onToggleEliminate?: (id: string) => void;
  correctOptionId?: string;
  isRevealed?: boolean;
  className?: string;
}

export default function PracticeMCQOptions({
  options,
  selectedOptionId,
  onSelectOption,
  eliminatedOptionIds = [],
  onToggleEliminate,
  correctOptionId,
  isRevealed = false,
  className = '',
}: PracticeMCQOptionsProps) {
  if (!options || options.length === 0) return null;

  return (
    <div className={`space-y-3.5 my-6 ${className}`}>
      {options.map((opt) => {
        const isSelected = selectedOptionId.toLowerCase() === opt.id.toLowerCase();
        const isEliminated = eliminatedOptionIds.includes(opt.id);

        let borderClass = 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900';
        let badgeClass = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700';

        if (isSelected) {
          borderClass = 'border-blue-600 bg-blue-50/40 dark:bg-blue-950/20 ring-1 ring-blue-600';
          badgeClass = 'bg-blue-600 text-white border-blue-600';
        }

        // When solution is revealed
        if (isRevealed && correctOptionId) {
          const isCorrect = correctOptionId.toLowerCase() === opt.id.toLowerCase();
          if (isCorrect) {
            borderClass = 'border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/40 ring-1 ring-emerald-600';
            badgeClass = 'bg-emerald-600 text-white border-emerald-600 font-bold';
          } else if (isSelected && !isCorrect) {
            borderClass = 'border-rose-400 bg-rose-50/70 dark:bg-rose-950/40';
            badgeClass = 'bg-rose-500 text-white border-rose-500 line-through';
          }
        }

        return (
          <div
            key={opt.id}
            className={`group relative flex items-start justify-between rounded-xl border p-4 transition-all duration-150 ${borderClass} ${
              isEliminated ? 'opacity-40' : 'opacity-100'
            }`}
          >
            {/* Clickable Option Content: ALWAYS LEFT-ALIGNED */}
            <button
              type="button"
              onClick={() => !isEliminated && onSelectOption(opt.id)}
              disabled={isEliminated}
              className="flex items-start gap-3.5 text-left flex-1 cursor-pointer w-full"
            >
              {/* Option Letter Pill */}
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs uppercase shrink-0 border mt-0.5 transition-colors ${badgeClass}`}
              >
                {opt.id}
              </div>

              {/* Option Text: STRICTLY text-left, NEVER justified */}
              <div
                className={`text-sm sm:text-base leading-relaxed text-slate-800 dark:text-slate-200 text-left flex-1 font-normal ${
                  isEliminated ? 'line-through text-slate-400' : ''
                }`}
              >
                <MathRenderer text={opt.text} />
              </div>
            </button>

            {/* Eliminate Option Icon Toggle */}
            {onToggleEliminate && !isRevealed && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleEliminate(opt.id);
                }}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 ml-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
                title={isEliminated ? 'Restore option' : 'Eliminate option'}
              >
                {isEliminated ? <Eye size={14} /> : <EyeOff size={14} />}
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
