import React, { useRef } from 'react';
import MathRenderer from '../../MathRenderer';

interface PracticePassagePanelProps {
  passage: string;
  title?: string;
  source?: string;
  topic?: string;
  setInfo?: {
    currentInSet: number;
    totalInSet: number;
  };
  className?: string;
}

export default function PracticePassagePanel({
  passage,
  title = 'Reading Comprehension Passage',
  source,
  topic,
  setInfo,
  className = '',
}: PracticePassagePanelProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!passage) return null;

  // Split passage paragraphs cleanly by newlines while preserving formatting
  const paragraphs = passage
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div
      className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col h-full lg:max-h-[calc(100vh-12rem)] min-h-[480px] ${className}`}
    >
      {/* Passage Header */}
      <div className="flex items-center justify-between pb-3.5 border-b border-slate-200 dark:border-slate-800 mb-5 shrink-0 flex-wrap gap-2">
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
            {title}
          </span>
          {topic && (
            <span className="text-xs text-slate-500 font-medium hidden sm:inline">
              · {topic}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
          {setInfo && setInfo.totalInSet > 1 && (
            <span className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md font-mono font-semibold">
              Question {setInfo.currentInSet} of {setInfo.totalInSet} in this set
            </span>
          )}
          {source && (
            <span className="font-medium">
              Source: <strong className="text-slate-700 dark:text-slate-300">{source}</strong>
            </span>
          )}
        </div>
      </div>

      {/* Complete, Independently Scrollable Passage Body (NEVER truncated) */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto pr-3 space-y-4 text-slate-900 dark:text-slate-100 text-sm sm:text-base leading-relaxed text-justify font-normal select-text custom-scrollbar"
      >
        {paragraphs.length > 0 ? (
          paragraphs.map((para, idx) => (
            <p key={idx} className="text-justify leading-relaxed">
              <MathRenderer text={para} />
            </p>
          ))
        ) : (
          <p className="text-justify leading-relaxed">
            <MathRenderer text={passage} />
          </p>
        )}
      </div>
    </div>
  );
}
