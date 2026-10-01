import React from 'react';

export type DiagramType =
  | 'triangle'
  | 'circles'
  | 'rectangle'
  | 'window'
  | 'field'
  | 'linegraph'
  | 'route'
  | 'shi-chart'
  | 'dorms-chart'
  | 'cauliflower-chart'
  | 'custom-svg';

interface QuestionDiagramProps {
  diagramType?: DiagramType;
  diagramSvg?: string;
  image?: string | null;
  title?: string;
  className?: string;
}

export default function QuestionDiagram({
  diagramType,
  diagramSvg,
  image,
  title,
  className = '',
}: QuestionDiagramProps) {
  if (diagramSvg) {
    return (
      <div className={`my-4 flex flex-col items-center justify-center ${className}`}>
        {title && <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{title}</div>}
        <div
          className="w-full max-w-md overflow-x-auto p-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm flex justify-center"
          dangerouslySetInnerHTML={{ __html: diagramSvg }}
        />
      </div>
    );
  }

  if (image) {
    return (
      <div className={`my-4 flex flex-col items-center justify-center ${className}`}>
        {title && <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{title}</div>}
        <img
          src={image}
          alt={title || 'Question Diagram'}
          className="max-w-full h-auto rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm"
        />
      </div>
    );
  }

  if (!diagramType) return null;

  return (
    <div className={`my-4 flex flex-col items-center justify-center ${className}`}>
      {title && <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{title}</div>}
      <div className="w-full max-w-md p-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm flex justify-center">
        {diagramType === 'triangle' && (
          <svg viewBox="0 0 300 200" className="w-full max-w-[280px] text-gray-900 dark:text-white stroke-current fill-none">
            {/* Right-angled triangle PQR */}
            <polygon points="40,160 260,160 260,40" strokeWidth="2.5" className="stroke-blue-600 dark:stroke-blue-400" />
            {/* Right angle symbol at R (260, 160) */}
            <polyline points="245,160 245,145 260,145" strokeWidth="1.5" />
            {/* Vertex Labels */}
            <text x="20" y="170" fill="currentColor" fontSize="16" fontWeight="bold">P</text>
            <text x="270" y="170" fill="currentColor" fontSize="16" fontWeight="bold">R</text>
            <text x="265" y="35" fill="currentColor" fontSize="16" fontWeight="bold">Q</text>
          </svg>
        )}

        {diagramType === 'circles' && (
          <svg viewBox="0 0 300 260" className="w-full max-w-[280px] text-gray-900 dark:text-white fill-none">
            {/* Concentric circles with chord AB */}
            <defs>
              <pattern id="hatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" strokeWidth="1" opacity="0.3" />
              </pattern>
            </defs>

            {/* Shaded ring / annulus */}
            <circle cx="150" cy="130" r="110" fill="url(#hatch)" stroke="#3b82f6" strokeWidth="2" />
            <circle cx="150" cy="130" r="50" fill="white" className="dark:fill-gray-900" stroke="#3b82f6" strokeWidth="2" />

            {/* Centers */}
            <circle cx="140" cy="130" r="3" fill="currentColor" />
            <text x="135" y="145" fill="currentColor" fontSize="11" fontWeight="bold">O₁</text>

            <circle cx="155" cy="120" r="3" fill="currentColor" />
            <text x="155" y="115" fill="currentColor" fontSize="11" fontWeight="bold">O₂</text>

            {/* Chord AB tangent to inner circle */}
            <line x1="50" y1="90" x2="250" y2="170" stroke="#ef4444" strokeWidth="2.5" />

            {/* Tangent point label */}
            <text x="35" y="90" fill="currentColor" fontSize="14" fontWeight="bold">A</text>
            <text x="255" y="175" fill="currentColor" fontSize="14" fontWeight="bold">B</text>
            <text x="90" y="70" fill="currentColor" fontSize="12" fontWeight="bold">R</text>
            <text x="180" y="100" fill="currentColor" fontSize="12" fontWeight="bold">r</text>
          </svg>
        )}

        {diagramType === 'rectangle' && (
          <svg viewBox="0 0 340 220" className="w-full max-w-[320px] text-gray-900 dark:text-white fill-none">
            {/* Rectangle ABCD with diagonal BD */}
            <rect x="40" y="30" width="260" height="160" stroke="#3b82f6" strokeWidth="2.5" />
            <line x1="40" y1="190" x2="300" y2="30" stroke="#6366f1" strokeWidth="2" strokeDasharray="4,4" />

            {/* Points P and Q on BD */}
            <circle cx="100" cy="160" r="4" fill="#ef4444" />
            <text x="105" y="155" fill="currentColor" fontSize="14" fontWeight="bold">P</text>

            {/* Perpendiculars from P */}
            <line x1="100" y1="160" x2="40" y2="160" stroke="#10b981" strokeWidth="1.5" />
            <text x="65" y="155" fill="#10b981" fontSize="11" fontWeight="bold">2</text>

            <line x1="100" y1="160" x2="100" y2="190" stroke="#10b981" strokeWidth="1.5" />
            <text x="105" y="180" fill="#10b981" fontSize="11" fontWeight="bold">4</text>

            <circle cx="230" cy="70" r="4" fill="#ef4444" />
            <text x="235" y="65" fill="currentColor" fontSize="14" fontWeight="bold">Q</text>

            {/* Perpendiculars from Q */}
            <line x1="230" y1="70" x2="300" y2="70" stroke="#10b981" strokeWidth="1.5" />
            <text x="260" y="65" fill="#10b981" fontSize="11" fontWeight="bold">3</text>

            <line x1="230" y1="70" x2="230" y2="30" stroke="#10b981" strokeWidth="1.5" />
            <text x="235" y="50" fill="#10b981" fontSize="11" fontWeight="bold">4</text>

            {/* Labels A, B, C, D */}
            <text x="25" y="205" fill="currentColor" fontSize="14" fontWeight="bold">A</text>
            <text x="305" y="205" fill="currentColor" fontSize="14" fontWeight="bold">B</text>
            <text x="305" y="25" fill="currentColor" fontSize="14" fontWeight="bold">C</text>
            <text x="25" y="25" fill="currentColor" fontSize="14" fontWeight="bold">D</text>
          </svg>
        )}

        {diagramType === 'window' && (
          <svg viewBox="0 0 260 280" className="w-full max-w-[240px] text-gray-900 dark:text-white fill-none">
            {/* Rectangle ABCD */}
            <rect x="50" y="100" width="160" height="150" stroke="#3b82f6" strokeWidth="2.5" />
            {/* Semicircle AB on top */}
            <path d="M 50,100 A 80,80 0 0,1 210,100" stroke="#ef4444" strokeWidth="2.5" fill="none" />

            {/* Labels A, B, C, D */}
            <text x="30" y="105" fill="currentColor" fontSize="14" fontWeight="bold">A</text>
            <text x="220" y="105" fill="currentColor" fontSize="14" fontWeight="bold">B</text>
            <text x="30" y="260" fill="currentColor" fontSize="14" fontWeight="bold">C</text>
            <text x="220" y="260" fill="currentColor" fontSize="14" fontWeight="bold">D</text>
          </svg>
        )}

        {diagramType === 'field' && (
          <svg viewBox="0 0 280 320" className="w-full max-w-[240px] text-gray-900 dark:text-white fill-none">
            {/* Polygon field: C (50, 40) -> B (210, 40) -> A (210, 180) -> bottom (210, 300) -> left (50, 300) -> C */}
            <polygon points="50,40 210,40 210,300 50,300" stroke="#3b82f6" strokeWidth="2.5" />

            {/* Segment marks */}
            <circle cx="210" cy="170" r="4" fill="#ef4444" />
            <text x="220" y="175" fill="currentColor" fontSize="14" fontWeight="bold">A</text>

            <circle cx="210" cy="40" r="4" fill="#ef4444" />
            <text x="220" y="35" fill="currentColor" fontSize="14" fontWeight="bold">B</text>

            <circle cx="50" cy="40" r="4" fill="#ef4444" />
            <text x="35" y="35" fill="currentColor" fontSize="14" fontWeight="bold">C</text>

            {/* Distance labels */}
            <text x="220" y="110" fill="#10b981" fontSize="12" fontWeight="bold">150m</text>
            <text x="220" y="240" fill="#10b981" fontSize="12" fontWeight="bold">150m</text>
            <text x="120" y="30" fill="#10b981" fontSize="12" fontWeight="bold">100m</text>
          </svg>
        )}

        {diagramType === 'linegraph' && (
          <svg viewBox="0 0 320 220" className="w-full max-w-[300px] text-gray-900 dark:text-white fill-none">
            {/* X and Y axes */}
            <line x1="40" y1="180" x2="290" y2="180" stroke="currentColor" strokeWidth="2" />
            <line x1="40" y1="180" x2="40" y2="30" stroke="currentColor" strokeWidth="2" />

            {/* Points A(80, 150), B(160, 90), C(240, 30) */}
            <polyline points="80,150 160,90 240,30" stroke="#3b82f6" strokeWidth="2.5" />

            <circle cx="80" cy="150" r="4" fill="#ef4444" />
            <text x="70" y="140" fill="currentColor" fontSize="13" fontWeight="bold">A</text>

            <circle cx="160" cy="90" r="4" fill="#ef4444" />
            <text x="150" y="80" fill="currentColor" fontSize="13" fontWeight="bold">B</text>

            <circle cx="240" cy="30" r="4" fill="#ef4444" />
            <text x="250" y="30" fill="currentColor" fontSize="13" fontWeight="bold">C</text>

            {/* Dashed horizontal reference lines */}
            <line x1="40" y1="150" x2="120" y2="150" stroke="#9ca3af" strokeDasharray="3,3" />
            <line x1="120" y1="90" x2="200" y2="90" stroke="#9ca3af" strokeDasharray="3,3" />

            {/* Angles 40 deg and 80 deg */}
            <text x="105" y="145" fill="#10b981" fontSize="11" fontWeight="bold">40°</text>
            <text x="180" y="85" fill="#10b981" fontSize="11" fontWeight="bold">80°</text>

            {/* Year ticks */}
            <text x="75" y="200" fill="currentColor" fontSize="12" fontWeight="bold">90</text>
            <text x="155" y="200" fill="currentColor" fontSize="12" fontWeight="bold">91</text>
            <text x="235" y="200" fill="currentColor" fontSize="12" fontWeight="bold">92</text>
          </svg>
        )}

        {diagramType === 'route' && (
          <svg viewBox="0 0 340 180" className="w-full max-w-[320px] text-gray-900 dark:text-white fill-none">
            {/* Route diagram: A -> M -> B, A -> N -> B, M -> N */}
            <circle cx="40" cy="90" r="18" fill="#3b82f6" />
            <text x="35" y="95" fill="white" fontSize="14" fontWeight="bold">A</text>

            <circle cx="170" cy="35" r="18" fill="#6366f1" />
            <text x="163" y="40" fill="white" fontSize="14" fontWeight="bold">M</text>

            <circle cx="170" cy="145" r="18" fill="#6366f1" />
            <text x="164" y="150" fill="white" fontSize="14" fontWeight="bold">N</text>

            <circle cx="300" cy="90" r="18" fill="#3b82f6" />
            <text x="295" y="95" fill="white" fontSize="14" fontWeight="bold">B</text>

            {/* Connectors with arrows */}
            <line x1="56" y1="80" x2="152" y2="42" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrow)" />
            <line x1="188" y1="42" x2="284" y2="80" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrow)" />

            <line x1="56" y1="100" x2="152" y2="138" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrow)" />
            <line x1="188" y1="138" x2="284" y2="100" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrow)" />

            {/* M to N road */}
            <line x1="170" y1="53" x2="170" y2="127" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="4,4" />
            <text x="178" y="95" fill="#ef4444" fontSize="11" fontWeight="bold">M → N</text>

            <text x="80" y="55" fill="currentColor" fontSize="10">6 min (short)</text>
            <text x="220" y="55" fill="currentColor" fontSize="10">20 min</text>
            <text x="80" y="135" fill="currentColor" fontSize="10">20 min</text>
            <text x="220" y="135" fill="currentColor" fontSize="10">6 min (short)</text>
          </svg>
        )}
      </div>
    </div>
  );
}
