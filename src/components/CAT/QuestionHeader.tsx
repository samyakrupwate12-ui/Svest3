import React from 'react';

interface QuestionHeaderProps {
  questionNumber: number;
  totalQuestions?: number;
  topic?: string;
  difficulty?: string;
  type?: 'mcq' | 'tita';
  source?: string;
  className?: string;
}

export default function QuestionHeader({
  questionNumber,
  totalQuestions,
  topic,
  difficulty,
  type = 'mcq',
  source,
  className = '',
}: QuestionHeaderProps) {
  return (
    <div className={`flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4 flex-wrap gap-2 ${className}`}>
      <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
        <span className="text-xs font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
          Q{questionNumber} {totalQuestions ? `of ${totalQuestions}` : ''}
        </span>

        {topic && (
          <span className="text-xs bg-blue-50 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300 font-semibold px-2.5 py-1 rounded-lg">
            {topic}
          </span>
        )}

        {difficulty && (
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium border border-slate-200 dark:border-slate-800 px-2 py-0.5 rounded-md">
            Difficulty: {difficulty}
          </span>
        )}
      </div>

      <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
        <span>{type === 'tita' ? 'TITA (Non-MCQ)' : 'MCQ (+3 / -1)'}</span>
        {source && <span className="text-[11px] text-slate-400 hidden sm:inline">· {source}</span>}
      </div>
    </div>
  );
}
