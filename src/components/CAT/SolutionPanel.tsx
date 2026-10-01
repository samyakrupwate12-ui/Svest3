import React, { useState } from 'react';
import MathRenderer from '../MathRenderer';
import { Eye, EyeOff, CheckCircle2 } from 'lucide-react';

interface SolutionPanelProps {
  correctAnswer: string;
  explanation: string;
  isRevealed?: boolean;
  onToggleReveal?: () => void;
  className?: string;
}

export default function SolutionPanel({
  correctAnswer,
  explanation,
  isRevealed: externalRevealed,
  onToggleReveal,
  className = '',
}: SolutionPanelProps) {
  const [internalRevealed, setInternalRevealed] = useState(false);

  const isExpanded = externalRevealed !== undefined ? externalRevealed : internalRevealed;

  const handleToggle = () => {
    if (onToggleReveal) {
      onToggleReveal();
    } else {
      setInternalRevealed((prev) => !prev);
    }
  };

  return (
    <div className={`mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 ${className}`}>
      <button
        onClick={handleToggle}
        className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors cursor-pointer"
      >
        {isExpanded ? <EyeOff size={15} /> : <Eye size={15} />}
        <span>{isExpanded ? 'Hide Solution & Explanation' : 'Check Solution & Explanation'}</span>
      </button>

      {isExpanded && (
        <div className="mt-4 bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-xl p-5 text-xs sm:text-sm space-y-3 animate-fadeIn shadow-xs">
          <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-sm pb-2 border-b border-slate-200/60 dark:border-slate-800">
            <CheckCircle2 size={16} className="text-blue-600 dark:text-blue-400 shrink-0" />
            <span>Correct Answer: <span className="text-blue-600 dark:text-blue-400">{correctAnswer}</span></span>
          </div>

          <div className="text-slate-700 dark:text-slate-300 leading-relaxed text-justify space-y-2">
            <strong className="block text-xs uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400 pt-1">
              Step-by-Step Explanation:
            </strong>
            <div className="whitespace-pre-line">
              <MathRenderer text={explanation} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
