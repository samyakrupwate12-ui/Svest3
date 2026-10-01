import React from 'react';
import MathRenderer from '../MathRenderer';
import { Strikethrough } from 'lucide-react';

export interface OptionItem {
  id: string;
  text: string;
}

interface MCQOptionsProps {
  options: OptionItem[];
  selectedOptionId?: string;
  onSelectOption: (optionId: string) => void;
  eliminatedOptionIds?: string[];
  onToggleEliminate?: (optionId: string) => void;
  reviewMode?: boolean;
  correctOptionId?: string;
  isRevealed?: boolean;
  className?: string;
}

export default function MCQOptions({
  options,
  selectedOptionId,
  onSelectOption,
  eliminatedOptionIds = [],
  onToggleEliminate,
  reviewMode = false,
  correctOptionId,
  isRevealed = false,
  className = '',
}: MCQOptionsProps) {
  return (
    <div className={`space-y-3 my-5 ${className}`}>
      {options.map((opt) => {
        const isSelected = selectedOptionId === opt.id;
        const isEliminated = eliminatedOptionIds.includes(opt.id);
        const isCorrect = correctOptionId && opt.id.toLowerCase() === correctOptionId.toLowerCase();

        let btnStyle =
          'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-blue-300 dark:hover:border-blue-700';

        if (isSelected) {
          btnStyle =
            'bg-blue-50 dark:bg-blue-950/60 border-blue-600 text-blue-900 dark:text-blue-100 font-semibold shadow-xs';
        }

        if (reviewMode || isRevealed) {
          if (isCorrect) {
            btnStyle =
              'bg-blue-100/70 dark:bg-blue-950/80 border-blue-600 text-blue-950 dark:text-blue-100 font-bold';
          } else if (isSelected && !isCorrect) {
            btnStyle =
              'bg-slate-100 dark:bg-slate-800/80 border-slate-400 dark:border-slate-600 text-slate-700 dark:text-slate-300';
          }
        }

        return (
          <div key={opt.id} className="relative group">
            <button
              onClick={() => !reviewMode && !isEliminated && onSelectOption(opt.id)}
              disabled={reviewMode || isEliminated}
              className={`w-full text-left border rounded-xl p-4 transition-all flex items-start gap-3.5 cursor-pointer disabled:cursor-default ${btnStyle} ${
                isEliminated ? 'opacity-40 line-through' : ''
              }`}
            >
              <span
                className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${
                  isSelected
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {opt.id}
              </span>
              <span className="text-xs sm:text-sm text-left pt-0.5 leading-relaxed flex-1 font-normal">
                <MathRenderer text={opt.text} />
              </span>
            </button>

            {/* Eliminate option button if handler provided */}
            {onToggleEliminate && !reviewMode && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleEliminate(opt.id);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-opacity cursor-pointer"
                title="Strike-through / Eliminate Option"
              >
                <Strikethrough size={14} />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
