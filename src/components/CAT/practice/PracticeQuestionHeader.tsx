import React from 'react';

interface PracticeQuestionHeaderProps {
  questionNumber: number;
  totalQuestions?: number;
  section: string;
  topic?: string;
  difficulty?: string;
  type?: 'mcq' | 'tita';
  source?: string;
  setInfo?: {
    currentInSet: number;
    totalInSet: number;
    setTitle?: string;
  };
  className?: string;
}

export default function PracticeQuestionHeader({
  questionNumber,
  totalQuestions,
  section,
  topic,
  difficulty = 'Medium',
  type = 'mcq',
  source,
  setInfo,
  className = '',
}: PracticeQuestionHeaderProps) {
  return (
    <div className={`border-b border-slate-200 dark:border-slate-800 pb-4 mb-5 ${className}`}>
      {/* Top Line: Category & Question Metadata */}
      <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
        <div className="flex items-center gap-2">
          {/* Main Identifier */}
          <span className="font-extrabold text-slate-900 dark:text-white text-base sm:text-lg tracking-tight">
            Q{questionNumber}
          </span>

          <span className="text-slate-300 dark:text-slate-700">·</span>

          {/* Topic Name */}
          {topic && (
            <span className="font-semibold text-slate-800 dark:text-slate-200 text-xs sm:text-sm">
              {topic}
            </span>
          )}

          <span className="text-slate-300 dark:text-slate-700">·</span>

          {/* Difficulty (Subtle academic indicator) */}
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {difficulty}
          </span>

          {/* Question Type pill */}
          <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
            {type === 'tita' ? 'TITA' : 'MCQ'}
          </span>
        </div>

        {/* Right side: Set counter and source */}
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          {setInfo && setInfo.totalInSet > 1 && (
            <span className="bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/80 px-2.5 py-0.5 rounded-md font-semibold text-[11px]">
              Set Question {setInfo.currentInSet} of {setInfo.totalInSet}
            </span>
          )}
          {totalQuestions && (
            <span className="hidden sm:inline font-mono">
              ({questionNumber}/{totalQuestions})
            </span>
          )}
        </div>
      </div>

      {/* Secondary Line: Source attribution if present */}
      {source && (
        <div className="text-[11px] text-slate-400 dark:text-slate-500 flex items-center gap-1.5 font-normal">
          <span>Source:</span>
          <span className="text-slate-600 dark:text-slate-400 font-medium">{source}</span>
        </div>
      )}
    </div>
  );
}
