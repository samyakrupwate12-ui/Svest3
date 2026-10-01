import React from 'react';

export type PracticeDiagramType =
  | 'triangle'
  | 'circles'
  | 'rectangle'
  | 'window'
  | 'field'
  | 'linegraph'
  | 'circle-chords'
  | 'square-circle'
  | 'route'
  | 'venn'
  | 'venn3'
  | 'seating-circular'
  | 'seating-linear'
  | 'matrix'
  | 'custom-svg';

interface PracticeDiagramRendererProps {
  diagramType?: PracticeDiagramType | string;
  diagramSvg?: string;
  image?: string | null;
  title?: string;
  className?: string;
}

export default function PracticeDiagramRenderer({
  diagramType,
  diagramSvg,
  image,
  title,
  className = '',
}: PracticeDiagramRendererProps) {
  if (diagramSvg) {
    return (
      <div className={`my-4 flex flex-col items-center justify-center ${className}`}>
        {title && <div className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">{title}</div>}
        <div
          className="w-full max-w-lg overflow-x-auto p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xs flex justify-center"
          dangerouslySetInnerHTML={{ __html: diagramSvg }}
        />
      </div>
    );
  }

  if (image) {
    return (
      <div className={`my-4 flex flex-col items-center justify-center ${className}`}>
        {title && <div className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">{title}</div>}
        <img
          src={image}
          alt={title || 'Question Visual Diagram'}
          className="max-w-full h-auto rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs"
        />
      </div>
    );
  }

  if (!diagramType) return null;

  return (
    <div className={`my-4 flex flex-col items-center justify-center ${className}`}>
      {title && <div className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">{title}</div>}
      <div className="w-full max-w-md p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xs flex justify-center">
        {/* Triangle Diagram */}
        {diagramType === 'triangle' && (
          <svg viewBox="0 0 300 200" className="w-full max-w-[280px] text-slate-900 dark:text-white stroke-current fill-none">
            <polygon points="40,160 260,160 260,40" strokeWidth="2.5" className="stroke-blue-600 dark:stroke-blue-400" />
            <polyline points="245,160 245,145 260,145" strokeWidth="1.5" />
            <text x="20" y="170" fill="currentColor" fontSize="16" fontWeight="bold">P</text>
            <text x="270" y="170" fill="currentColor" fontSize="16" fontWeight="bold">R</text>
            <text x="265" y="35" fill="currentColor" fontSize="16" fontWeight="bold">Q</text>
          </svg>
        )}

        {/* Concentric Circles with Chord */}
        {diagramType === 'circles' && (
          <svg viewBox="0 0 300 260" className="w-full max-w-[280px] text-slate-900 dark:text-white fill-none">
            <defs>
              <pattern id="practice_hatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" strokeWidth="1" opacity="0.25" />
              </pattern>
            </defs>
            <circle cx="150" cy="130" r="110" fill="url(#practice_hatch)" stroke="#2563eb" strokeWidth="2" />
            <circle cx="150" cy="130" r="50" fill="white" className="dark:fill-slate-900" stroke="#2563eb" strokeWidth="2" />
            <circle cx="150" cy="130" r="3" fill="currentColor" />
            <text x="145" y="145" fill="currentColor" fontSize="11" fontWeight="bold">O</text>
            <line x1="50" y1="90" x2="250" y2="170" stroke="#0f172a" strokeWidth="2" className="dark:stroke-slate-200" />
            <text x="35" y="90" fill="currentColor" fontSize="14" fontWeight="bold">A</text>
            <text x="255" y="175" fill="currentColor" fontSize="14" fontWeight="bold">B</text>
            <text x="90" y="70" fill="currentColor" fontSize="12" fontWeight="bold">R</text>
            <text x="180" y="100" fill="currentColor" fontSize="12" fontWeight="bold">r</text>
          </svg>
        )}

        {/* Rectangle with diagonal and perpendiculars */}
        {diagramType === 'rectangle' && (
          <svg viewBox="0 0 340 220" className="w-full max-w-[320px] text-slate-900 dark:text-white fill-none">
            <rect x="40" y="30" width="260" height="160" stroke="#2563eb" strokeWidth="2.5" />
            <line x1="40" y1="190" x2="300" y2="30" stroke="#64748b" strokeWidth="2" strokeDasharray="4,4" />
            <circle cx="100" cy="160" r="4" fill="#2563eb" />
            <text x="105" y="155" fill="currentColor" fontSize="14" fontWeight="bold">P</text>
            <line x1="100" y1="160" x2="40" y2="160" stroke="#0f172a" strokeWidth="1.5" className="dark:stroke-slate-300" />
            <text x="65" y="155" fill="currentColor" fontSize="11" fontWeight="bold">2</text>
            <line x1="100" y1="160" x2="100" y2="190" stroke="#0f172a" strokeWidth="1.5" className="dark:stroke-slate-300" />
            <text x="105" y="180" fill="currentColor" fontSize="11" fontWeight="bold">4</text>
            <circle cx="230" cy="70" r="4" fill="#2563eb" />
            <text x="235" y="65" fill="currentColor" fontSize="14" fontWeight="bold">Q</text>
            <line x1="230" y1="70" x2="300" y2="70" stroke="#0f172a" strokeWidth="1.5" className="dark:stroke-slate-300" />
            <text x="260" y="65" fill="currentColor" fontSize="11" fontWeight="bold">3</text>
            <line x1="230" y1="70" x2="230" y2="30" stroke="#0f172a" strokeWidth="1.5" className="dark:stroke-slate-300" />
            <text x="235" y="50" fill="currentColor" fontSize="11" fontWeight="bold">4</text>
            <text x="25" y="205" fill="currentColor" fontSize="14" fontWeight="bold">A</text>
            <text x="305" y="205" fill="currentColor" fontSize="14" fontWeight="bold">B</text>
            <text x="305" y="25" fill="currentColor" fontSize="14" fontWeight="bold">C</text>
            <text x="25" y="25" fill="currentColor" fontSize="14" fontWeight="bold">D</text>
          </svg>
        )}

        {/* 2-Circle Venn Diagram */}
        {(diagramType === 'venn') && (
          <svg viewBox="0 0 320 200" className="w-full max-w-[300px] text-slate-900 dark:text-white fill-none">
            <rect x="10" y="10" width="300" height="180" rx="8" stroke="#cbd5e1" strokeWidth="1.5" className="dark:stroke-slate-700" />
            <text x="20" y="30" fill="currentColor" fontSize="12" fontWeight="bold">Universal Set (U)</text>
            <circle cx="120" cy="110" r="60" stroke="#2563eb" strokeWidth="2" fill="#2563eb" fillOpacity="0.08" />
            <circle cx="200" cy="110" r="60" stroke="#0f172a" strokeWidth="2" fill="#0f172a" fillOpacity="0.05" className="dark:stroke-slate-300" />
            <text x="95" y="115" fill="#2563eb" fontSize="13" fontWeight="bold">Set A</text>
            <text x="150" y="115" fill="currentColor" fontSize="11" fontWeight="bold">A ∩ B</text>
            <text x="215" y="115" fill="currentColor" fontSize="13" fontWeight="bold">Set B</text>
          </svg>
        )}

        {/* 3-Circle Venn Diagram */}
        {diagramType === 'venn3' && (
          <svg viewBox="0 0 340 260" className="w-full max-w-[320px] text-slate-900 dark:text-white fill-none">
            <rect x="10" y="10" width="320" height="240" rx="8" stroke="#cbd5e1" strokeWidth="1.5" className="dark:stroke-slate-700" />
            <circle cx="130" cy="110" r="65" stroke="#2563eb" strokeWidth="2" fill="#2563eb" fillOpacity="0.07" />
            <circle cx="210" cy="110" r="65" stroke="#0f172a" strokeWidth="2" fill="#0f172a" fillOpacity="0.05" className="dark:stroke-slate-300" />
            <circle cx="170" cy="170" r="65" stroke="#64748b" strokeWidth="2" fill="#64748b" fillOpacity="0.07" />
            <text x="90" y="90" fill="#2563eb" fontSize="13" fontWeight="bold">Set A</text>
            <text x="235" y="90" fill="currentColor" fontSize="13" fontWeight="bold">Set B</text>
            <text x="160" y="225" fill="#64748b" fontSize="13" fontWeight="bold">Set C</text>
            <text x="155" y="135" fill="currentColor" fontSize="11" fontWeight="bold">A∩B∩C</text>
          </svg>
        )}

        {/* Circular Seating Arrangement */}
        {diagramType === 'seating-circular' && (
          <svg viewBox="0 0 280 280" className="w-full max-w-[260px] text-slate-900 dark:text-white fill-none">
            <circle cx="140" cy="140" r="75" stroke="#2563eb" strokeWidth="2.5" fill="#2563eb" fillOpacity="0.05" />
            <text x="140" y="145" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="bold">Table</text>
            {[
              { pos: '1', cx: 140, cy: 35 },
              { pos: '2', cx: 215, cy: 65 },
              { pos: '3', cx: 245, cy: 140 },
              { pos: '4', cx: 215, cy: 215 },
              { pos: '5', cx: 140, cy: 245 },
              { pos: '6', cx: 65, cy: 215 },
              { pos: '7', cx: 35, cy: 140 },
              { pos: '8', cx: 65, cy: 65 },
            ].map((seat) => (
              <g key={seat.pos}>
                <circle cx={seat.cx} cy={seat.cy} r="16" fill="white" className="dark:fill-slate-800" stroke="#cbd5e1" strokeWidth="1.5" />
                <text x={seat.cx} y={seat.cy + 4} textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="bold">
                  S{seat.pos}
                </text>
              </g>
            ))}
          </svg>
        )}

        {/* Network & Routes Diagram */}
        {diagramType === 'route' && (
          <svg viewBox="0 0 320 220" className="w-full max-w-[300px] text-slate-900 dark:text-white fill-none">
            {/* Edges with arrows */}
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#2563eb" />
              </marker>
            </defs>
            <line x1="60" y1="110" x2="140" y2="50" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow)" />
            <line x1="60" y1="110" x2="140" y2="170" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow)" />
            <line x1="160" y1="50" x2="240" y2="110" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow)" />
            <line x1="160" y1="170" x2="240" y2="110" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arrow)" />
            <line x1="150" y1="65" x2="150" y2="155" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3,3" />

            {/* Nodes */}
            <circle cx="50" cy="110" r="18" fill="white" className="dark:fill-slate-800" stroke="#0f172a" strokeWidth="2" />
            <text x="50" y="115" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="bold">A</text>

            <circle cx="150" cy="45" r="18" fill="white" className="dark:fill-slate-800" stroke="#2563eb" strokeWidth="2" />
            <text x="150" y="50" textAnchor="middle" fill="#2563eb" fontSize="13" fontWeight="bold">B</text>

            <circle cx="150" cy="175" r="18" fill="white" className="dark:fill-slate-800" stroke="#2563eb" strokeWidth="2" />
            <text x="150" y="180" textAnchor="middle" fill="#2563eb" fontSize="13" fontWeight="bold">C</text>

            <circle cx="250" cy="110" r="18" fill="white" className="dark:fill-slate-800" stroke="#0f172a" strokeWidth="2" />
            <text x="250" y="115" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="bold">D</text>
          </svg>
        )}

        {/* Window with semicircle */}
        {diagramType === 'window' && (
          <svg viewBox="0 0 260 280" className="w-full max-w-[240px] text-slate-900 dark:text-white fill-none">
            <rect x="50" y="100" width="160" height="150" stroke="#2563eb" strokeWidth="2.5" />
            <path d="M 50,100 A 80,80 0 0,1 210,100" stroke="#0f172a" strokeWidth="2.5" className="dark:stroke-slate-200" fill="none" />
            <text x="30" y="105" fill="currentColor" fontSize="14" fontWeight="bold">A</text>
            <text x="220" y="105" fill="currentColor" fontSize="14" fontWeight="bold">B</text>
            <text x="30" y="260" fill="currentColor" fontSize="14" fontWeight="bold">C</text>
            <text x="220" y="260" fill="currentColor" fontSize="14" fontWeight="bold">D</text>
          </svg>
        )}

        {/* Field polygon */}
        {diagramType === 'field' && (
          <svg viewBox="0 0 280 320" className="w-full max-w-[240px] text-slate-900 dark:text-white fill-none">
            <polygon points="50,40 210,40 210,300 50,300" stroke="#2563eb" strokeWidth="2.5" />
            <circle cx="210" cy="170" r="4" fill="#2563eb" />
            <text x="220" y="175" fill="currentColor" fontSize="14" fontWeight="bold">A</text>
            <circle cx="210" cy="40" r="4" fill="#2563eb" />
            <text x="220" y="35" fill="currentColor" fontSize="14" fontWeight="bold">B</text>
            <circle cx="50" cy="40" r="4" fill="#2563eb" />
            <text x="35" y="35" fill="currentColor" fontSize="14" fontWeight="bold">C</text>
            <text x="220" y="110" fill="currentColor" fontSize="12" fontWeight="bold">150m</text>
            <text x="220" y="240" fill="currentColor" fontSize="12" fontWeight="bold">150m</text>
            <text x="120" y="30" fill="currentColor" fontSize="12" fontWeight="bold">100m</text>
          </svg>
        )}

        {/* Circle with intersecting chords PQ and AB */}
        {diagramType === 'circle-chords' && (
          <svg viewBox="0 0 280 280" className="w-full max-w-[260px] text-slate-900 dark:text-white fill-none">
            <circle cx="140" cy="140" r="100" stroke="#2563eb" strokeWidth="2.5" />
            <circle cx="140" cy="140" r="3.5" fill="currentColor" />
            <text x="145" y="145" fill="currentColor" fontSize="12" fontWeight="bold">O</text>
            {/* Chord AB */}
            <line x1="42" y1="120" x2="238" y2="120" stroke="#0f172a" strokeWidth="2" className="dark:stroke-slate-200" />
            <text x="24" y="125" fill="currentColor" fontSize="14" fontWeight="bold">A</text>
            <text x="245" y="125" fill="currentColor" fontSize="14" fontWeight="bold">B</text>
            {/* Chord PQ */}
            <line x1="140" y1="40" x2="140" y2="240" stroke="#0f172a" strokeWidth="2" className="dark:stroke-slate-200" />
            <text x="135" y="32" fill="currentColor" fontSize="14" fontWeight="bold">P</text>
            <text x="135" y="258" fill="currentColor" fontSize="14" fontWeight="bold">Q</text>
            {/* Intersection N */}
            <circle cx="140" cy="120" r="3.5" fill="#2563eb" />
            <text x="146" y="115" fill="#2563eb" fontSize="13" fontWeight="bold">N</text>
          </svg>
        )}

        {/* Square inscribed in Circle */}
        {diagramType === 'square-circle' && (
          <svg viewBox="0 0 280 280" className="w-full max-w-[260px] text-slate-900 dark:text-white fill-none">
            <circle cx="140" cy="140" r="100" stroke="#2563eb" strokeWidth="2.5" />
            <circle cx="140" cy="140" r="3.5" fill="currentColor" />
            <text x="145" y="145" fill="currentColor" fontSize="12" fontWeight="bold">O</text>
            {/* Inscribed square */}
            <rect x="69" y="69" width="142" height="142" stroke="#0f172a" strokeWidth="2" className="dark:stroke-slate-200" />
            <line x1="69" y1="211" x2="211" y2="69" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,4" />
          </svg>
        )}

        {/* Line graph */}
        {diagramType === 'linegraph' && (
          <svg viewBox="0 0 340 260" className="w-full max-w-[320px] text-slate-900 dark:text-white fill-none">
            {/* Axes */}
            <line x1="60" y1="220" x2="310" y2="220" stroke="currentColor" strokeWidth="2" />
            <line x1="60" y1="220" x2="60" y2="30" stroke="currentColor" strokeWidth="2" />
            {/* Dashed horizontal reference lines */}
            <line x1="60" y1="180" x2="220" y2="180" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3,3" />
            <line x1="60" y1="130" x2="280" y2="130" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3,3" />
            <line x1="60" y1="50" x2="300" y2="50" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3,3" />
            {/* Y axis points */}
            <text x="40" y="185" fill="currentColor" fontSize="13" fontWeight="bold">P</text>
            <text x="40" y="135" fill="currentColor" fontSize="13" fontWeight="bold">Q</text>
            <text x="40" y="55" fill="currentColor" fontSize="13" fontWeight="bold">R</text>
            {/* Graph segments */}
            <line x1="110" y1="180" x2="190" y2="130" stroke="#2563eb" strokeWidth="2.5" />
            <line x1="190" y1="130" x2="260" y2="50" stroke="#2563eb" strokeWidth="2.5" />
            {/* Points A, B, C */}
            <circle cx="110" cy="180" r="4" fill="#2563eb" />
            <text x="95" y="175" fill="currentColor" fontSize="13" fontWeight="bold">A</text>
            <circle cx="190" cy="130" r="4" fill="#2563eb" />
            <text x="175" y="125" fill="currentColor" fontSize="13" fontWeight="bold">B</text>
            <circle cx="260" cy="50" r="4" fill="#2563eb" />
            <text x="270" y="55" fill="currentColor" fontSize="13" fontWeight="bold">C</text>
            {/* Angles */}
            <text x="130" y="175" fill="#2563eb" fontSize="11" fontWeight="bold">40°</text>
            <text x="205" y="125" fill="#2563eb" fontSize="11" fontWeight="bold">80°</text>
            {/* X-axis tick labels */}
            <line x1="110" y1="215" x2="110" y2="225" stroke="currentColor" strokeWidth="1.5" />
            <text x="102" y="240" fill="currentColor" fontSize="11" fontWeight="bold">90</text>
            <line x1="190" y1="215" x2="190" y2="225" stroke="currentColor" strokeWidth="1.5" />
            <text x="182" y="240" fill="currentColor" fontSize="11" fontWeight="bold">91</text>
            <line x1="260" y1="215" x2="260" y2="225" stroke="currentColor" strokeWidth="1.5" />
            <text x="252" y="240" fill="currentColor" fontSize="11" fontWeight="bold">92</text>
          </svg>
        )}
      </div>
    </div>
  );
}
