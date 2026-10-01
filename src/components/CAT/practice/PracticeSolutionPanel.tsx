import React from 'react';
import MathRenderer from '../../MathRenderer';
import { ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';

interface PracticeSolutionPanelProps {
  correctAnswer: string;
  explanation: string;
  isRevealed: boolean;
  onToggleReveal?: () => void;
  className?: string;
}

export default function PracticeSolutionPanel({
  correctAnswer,
  explanation,
  isRevealed,
  onToggleReveal,
  className = '',
}: PracticeSolutionPanelProps) {
  return (
    <div className={`mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 ${className}`}>
      {/* Toggle Button */}
      {onToggleReveal && (
        <button
          type="button"
          onClick={onToggleReveal}
          className={`w-full flex items-center justify-between px-5 py-3.5 rounded-xl border text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-xs ${
            isRevealed
              ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700'
              : 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-900/60 hover:bg-blue-50/50 dark:hover:bg-blue-950/20'
          }`}
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className={isRevealed ? 'text-blue-600 dark:text-blue-400' : 'text-blue-500'} />
            <span>{isRevealed ? 'Hide Solution & Explanation' : 'Check Solution & Explanation'}</span>
          </div>
          {isRevealed ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      )}

      {/* Expanded Solution Drawer */}
      {isRevealed && (
        <div className="mt-4 p-6 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-2xl space-y-4 animate-fadeIn">
          {/* Correct Answer Pill */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Correct Answer:
            </span>
            <span className="bg-blue-600 text-white font-mono font-bold text-sm px-3 py-1 rounded-lg uppercase tracking-wide">
              {correctAnswer}
            </span>
          </div>

          {/* Explanation Statement - strictly text-justify per requirements */}
          <div className="pt-2">
            <div className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
              Step-by-Step Logic & Explanation:
            </div>
            <div className="text-sm sm:text-base leading-relaxed text-slate-800 dark:text-slate-200 text-justify space-y-3 font-normal">
              <MathRenderer text={explanation} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
