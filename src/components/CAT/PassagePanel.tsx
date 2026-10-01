import React from 'react';
import MathRenderer from '../MathRenderer';

interface PassagePanelProps {
  passage: string;
  title?: string;
  source?: string;
  className?: string;
}

export default function PassagePanel({ passage, title = 'Reading Comprehension Passage', source, className = '' }: PassagePanelProps) {
  if (!passage) return null;

  return (
    <div className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs flex flex-col h-full max-h-[calc(100vh-14rem)] lg:max-h-[calc(100vh-12rem)] ${className}`}>
      {/* Panel Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4 shrink-0">
        <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
          {title}
        </span>
        {source && (
          <span className="text-[11px] text-slate-400 font-medium">
            Source: {source}
          </span>
        )}
      </div>

      {/* Independently Scrollable Passage Body */}
      <div className="flex-1 overflow-y-auto pr-2 text-slate-800 dark:text-slate-200 text-sm sm:text-base leading-relaxed text-justify space-y-4 font-normal">
        <MathRenderer text={passage} />
      </div>
    </div>
  );
}
