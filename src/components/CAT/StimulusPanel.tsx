import React from 'react';
import MathRenderer from '../MathRenderer';
import TableRenderer from './TableRenderer';
import ChartRenderer from './ChartRenderer';
import QuestionDiagram, { type DiagramType } from './QuestionDiagram';

interface StimulusPanelProps {
  caselet?: string;
  tableData?: string[][] | Record<string, string | number>[] | null;
  chartData?: { labels: string[]; values: number[]; title?: string } | null;
  diagramType?: DiagramType;
  diagramSvg?: string;
  image?: string | null;
  title?: string;
  source?: string;
  className?: string;
}

export default function StimulusPanel({
  caselet,
  tableData,
  chartData,
  diagramType,
  diagramSvg,
  image,
  title = 'Logical Reasoning & Data Interpretation Caselet',
  source,
  className = '',
}: StimulusPanelProps) {
  const hasContent = caselet || tableData || chartData || diagramType || diagramSvg || image;
  if (!hasContent) return null;

  return (
    <div className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs flex flex-col h-full max-h-[calc(100vh-14rem)] lg:max-h-[calc(100vh-12rem)] ${className}`}>
      {/* Header */}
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

      {/* Independently Scrollable Stimulus Content */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-4">
        {/* Caselet Text */}
        {caselet && (
          <div className="text-slate-800 dark:text-slate-200 text-sm sm:text-base leading-relaxed text-justify whitespace-pre-line font-normal">
            <MathRenderer text={caselet} />
          </div>
        )}

        {/* Table rendering if present */}
        {tableData && <TableRenderer tableData={tableData} />}

        {/* Chart rendering if present */}
        {chartData && <ChartRenderer chartData={chartData} />}

        {/* Diagram / Image rendering if present */}
        {(diagramType || diagramSvg || image) && (
          <QuestionDiagram
            diagramType={diagramType}
            diagramSvg={diagramSvg}
            image={image}
          />
        )}
      </div>
    </div>
  );
}
