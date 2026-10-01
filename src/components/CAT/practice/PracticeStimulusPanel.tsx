import React, { useRef } from 'react';
import MathRenderer from '../../MathRenderer';
import PracticeTableRenderer, { parseMarkdownTable } from './PracticeTableRenderer';
import PracticeChartRenderer, { type PracticeChartData } from './PracticeChartRenderer';
import PracticeDiagramRenderer, { type PracticeDiagramType } from './PracticeDiagramRenderer';

interface PracticeStimulusPanelProps {
  caselet?: string;
  tableData?: string[][] | Record<string, string | number>[] | null;
  chartData?: PracticeChartData | { labels: string[]; values: number[]; title?: string } | null;
  diagramType?: PracticeDiagramType | string;
  diagramSvg?: string;
  image?: string | null;
  title?: string;
  topic?: string;
  source?: string;
  setInfo?: {
    currentInSet: number;
    totalInSet: number;
  };
  className?: string;
}

/**
 * Extracts embedded markdown tables from a text block, returning both the clean text
 * and the parsed markdown tables.
 */
function extractMarkdownTablesAndNarrative(text: string): { narrativeParts: string[]; detectedTableMarkdown?: string } {
  if (!text || !text.includes('| --- |')) {
    return { narrativeParts: [text] };
  }

  const lines = text.split('\n');
  const tableLines: string[] = [];
  const narrativeLines: string[] = [];
  let inTable = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const isPipeLine = line.trim().startsWith('|') && line.trim().endsWith('|');

    if (isPipeLine) {
      inTable = true;
      tableLines.push(line);
    } else {
      if (inTable && line.trim() === '') {
        // finished table
        inTable = false;
      } else if (!inTable) {
        narrativeLines.push(line);
      }
    }
  }

  const detectedTableMarkdown = tableLines.length > 0 ? tableLines.join('\n') : undefined;
  const cleanNarrative = narrativeLines.join('\n').trim();

  return {
    narrativeParts: cleanNarrative ? [cleanNarrative] : [],
    detectedTableMarkdown,
  };
}

export default function PracticeStimulusPanel({
  caselet,
  tableData,
  chartData,
  diagramType,
  diagramSvg,
  image,
  title = 'Logical Reasoning & Data Interpretation Stimulus',
  topic,
  source,
  setInfo,
  className = '',
}: PracticeStimulusPanelProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const hasContent = caselet || tableData || chartData || diagramType || diagramSvg || image;
  if (!hasContent) return null;

  // Detect candlestick or markdown tables inside caselet text
  const { narrativeParts, detectedTableMarkdown } = caselet
    ? extractMarkdownTablesAndNarrative(caselet)
    : { narrativeParts: [] };

  // If tableData is not explicitly provided, but markdown table was embedded in caselet, use it
  const effectiveTableMarkdown = !tableData ? detectedTableMarkdown : undefined;

  return (
    <div
      className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col h-full lg:max-h-[calc(100vh-12rem)] min-h-[480px] ${className}`}
    >
      {/* Panel Header */}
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
            <span className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2.5 py-0.5 rounded-md font-mono font-semibold">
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

      {/* Independently Scrollable Stimulus Content */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto pr-3 space-y-5 text-slate-900 dark:text-slate-100 text-sm sm:text-base leading-relaxed select-text custom-scrollbar"
      >
        {/* Caselet Text with Justified Paragraphs */}
        {narrativeParts.map((part, idx) => (
          <div key={idx} className="text-justify leading-relaxed whitespace-pre-line font-normal">
            <MathRenderer text={part} />
          </div>
        ))}

        {/* Recreated HTML Table (from tableData or detected markdown table) */}
        {(tableData || effectiveTableMarkdown) && (
          <PracticeTableRenderer
            tableData={tableData}
            markdownTable={effectiveTableMarkdown}
            title={topic ? `${topic} Data Table` : 'Reference Data Table'}
          />
        )}

        {/* Visual Chart if Present */}
        {chartData && (
          <PracticeChartRenderer
            chartData={chartData as any}
          />
        )}

        {/* Visual Diagram if Present */}
        {(diagramType || diagramSvg || image) && (
          <PracticeDiagramRenderer
            diagramType={diagramType}
            diagramSvg={diagramSvg}
            image={image}
            title={topic ? `${topic} Diagram` : 'Set Diagram'}
          />
        )}
      </div>
    </div>
  );
}
