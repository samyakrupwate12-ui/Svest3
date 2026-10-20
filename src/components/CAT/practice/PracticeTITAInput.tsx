import React from 'react';
import { isAnswerCorrect } from '../../../utils/answerChecker';

interface PracticeTITAInputProps {
  value: string;
  onChange: (val: string) => void;
  correctAnswer?: string;
  isRevealed?: boolean;
  className?: string;
}

export default function PracticeTITAInput({
  value,
  onChange,
  correctAnswer,
  isRevealed = false,
  className = '',
}: PracticeTITAInputProps) {
  const isCorrect = isRevealed && correctAnswer && value ? isAnswerCorrect({ type: 'tita', correctAnswer }, value) : false;

  return (
    <div className={`my-8 space-y-4 ${className}`}>
      {/* Required Label per Section 12 */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
          TYPE YOUR NUMERICAL ANSWER
        </span>
        <span className="text-[11px] text-slate-400 font-normal">
          (Key in your answer using the keyboard)
        </span>
      </div>

      {/* Input Field: Comfortable Width & Padding */}
      <div className="max-w-md">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter numerical answer"
          disabled={isRevealed}
          className="w-full px-5 py-3.5 text-base sm:text-lg font-mono font-bold bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:border-blue-600 focus:ring-3 focus:ring-blue-100 dark:focus:ring-blue-950/50 transition-all shadow-xs"
        />
      </div>

      {/* Solution state feedback */}
      {isRevealed && correctAnswer && (
        <div className={`max-w-md p-3.5 border rounded-xl text-xs space-y-1.5 ${
          value && isCorrect
            ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800'
            : value
              ? 'bg-rose-50/80 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800'
              : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700'
        }`}>
          <div className="flex items-center justify-between">
            <span className="text-slate-500 dark:text-slate-400 font-medium">Official Correct Answer:</span>
            {value && (
              <span className={`font-bold ${
                isCorrect
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}>
                {isCorrect ? '✓ Correct' : '✗ Incorrect'}
              </span>
            )}
          </div>
          <div className="text-base font-mono font-extrabold text-blue-600 dark:text-blue-400">
            {correctAnswer}
          </div>
        </div>
      )}
    </div>
  );
}

