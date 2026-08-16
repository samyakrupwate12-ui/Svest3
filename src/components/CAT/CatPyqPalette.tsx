import React from 'react';

export type PyqQuestionStatus =
  | 'not-visited'
  | 'not-answered'
  | 'answered'
  | 'marked-review'
  | 'answered-marked';

interface CatPyqPaletteProps {
  questionsCount: number;
  currentIndex: number;
  statuses: Record<number, PyqQuestionStatus>;
  onSelect: (index: number) => void;
}

export default function CatPyqPalette({
  questionsCount,
  currentIndex,
  statuses,
  onSelect,
}: CatPyqPaletteProps) {
  
  // Calculate counts for the legend/stats
  const stats = {
    answered: 0,
    notAnswered: 0,
    notVisited: 0,
    markedReview: 0,
    answeredMarked: 0,
  };

  for (let i = 0; i < questionsCount; i++) {
    const status = statuses[i] || 'not-visited';
    if (status === 'answered') stats.answered++;
    else if (status === 'not-answered') stats.notAnswered++;
    else if (status === 'marked-review') stats.markedReview++;
    else if (status === 'answered-marked') stats.answeredMarked++;
    else stats.notVisited++;
  }

  // Helper to get CSS classes and clip paths for each status
  const getButtonStyles = (status: PyqQuestionStatus, isActive: boolean) => {
    let baseClass = "h-[35px] w-[40px] flex items-center justify-center text-xs font-bold transition-all relative ";
    let style: React.CSSProperties = {};

    switch (status) {
      case 'answered':
        // Green upward-pointing pentagon
        baseClass += "bg-[#2d8d55] text-white hover:bg-[#237042]";
        style = { clipPath: 'polygon(50% 0%, 100% 30%, 100% 100%, 0% 100%, 0% 30%)' };
        break;
      case 'not-answered':
        // Red downward-pointing pentagon
        baseClass += "bg-[#c9302c] text-white hover:bg-[#ac2925]";
        style = { clipPath: 'polygon(0% 0%, 100% 0%, 100% 70%, 50% 100%, 0% 70%)' };
        break;
      case 'marked-review':
        // Purple circle
        baseClass += "bg-[#5c3e98] text-white rounded-full hover:bg-[#4a307a]";
        break;
      case 'answered-marked':
        // Purple circle with a small checkmark overlay
        baseClass += "bg-[#5c3e98] text-white rounded-full hover:bg-[#4a307a]";
        break;
      case 'not-visited':
      default:
        // Plain gray rectangle
        baseClass += "bg-[#eeeeee] text-[#333333] border border-[#cccccc] hover:bg-[#e0e0e0]";
        break;
    }

    if (isActive) {
      baseClass += " ring-2 ring-blue-500 ring-offset-1 scale-105 z-10";
    }

    return { className: baseClass, style };
  };

  return (
    <div className="bg-[#f5f5f5] border border-[#d3d3d3] flex flex-col h-full font-sans select-none">
      
      {/* Profile area */}
      <div className="p-3 bg-white border-b border-[#e6e6e6] flex items-center gap-3">
        <div className="w-10 h-10 rounded bg-[#eeeeee] border border-[#cccccc] flex items-center justify-center overflow-hidden">
          <svg className="w-8 h-8 text-[#aaaaaa]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-500 font-semibold uppercase">Candidate</span>
          <span className="text-sm font-bold text-gray-800">Guest</span>
        </div>
      </div>

      {/* Color Statistics Legend Grid */}
      <div className="p-3.5 bg-white border-b border-[#e6e6e6] grid grid-cols-2 gap-x-2 gap-y-3 text-[10px] text-gray-700">
        
        {/* Answered */}
        <div className="flex items-center gap-2">
          <div 
            className="w-8 h-7 bg-[#2d8d55] text-white flex items-center justify-center font-bold text-xs"
            style={{ clipPath: 'polygon(50% 0%, 100% 30%, 100% 100%, 0% 100%, 0% 30%)' }}
          >
            {stats.answered}
          </div>
          <span>Answered</span>
        </div>

        {/* Not Answered */}
        <div className="flex items-center gap-2">
          <div 
            className="w-8 h-7 bg-[#c9302c] text-white flex items-center justify-center font-bold text-xs"
            style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 70%, 50% 100%, 0% 70%)' }}
          >
            {stats.notAnswered}
          </div>
          <span>Not Answered</span>
        </div>

        {/* Not Visited */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-6 bg-[#eeeeee] border border-[#cccccc] flex items-center justify-center font-bold text-xs text-[#333]">
            {stats.notVisited}
          </div>
          <span>Not Visited</span>
        </div>

        {/* Marked for Review */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-[#5c3e98] text-white rounded-full flex items-center justify-center font-bold text-xs">
            {stats.markedReview}
          </div>
          <span>Marked for Review</span>
        </div>

        {/* Answered & Marked for Review */}
        <div className="flex items-center gap-2 col-span-2">
          <div className="w-7 h-7 bg-[#5c3e98] text-white rounded-full flex items-center justify-center font-bold text-xs relative">
            {stats.answeredMarked}
            <div className="absolute -bottom-0.5 -right-0.5 bg-[#2d8d55] text-white w-3 h-3 rounded-full flex items-center justify-center border border-white text-[8px]">
              ✓
            </div>
          </div>
          <span className="leading-tight">Answered & Marked for Review <br/><span className="text-[9px] text-gray-500">(considered for evaluation)</span></span>
        </div>

      </div>

      {/* Palette Title Grid */}
      <div className="bg-[#1c3c6b] text-white font-bold text-xs px-3 py-2">
        Choose a Question
      </div>

      {/* Palette Buttons Grid */}
      <div className="p-3 overflow-y-auto flex-1 bg-white">
        <div className="grid grid-cols-4 gap-x-2 gap-y-3.5 justify-items-center">
          {Array.from({ length: questionsCount }).map((_, i) => {
            const status = statuses[i] || 'not-visited';
            const isActive = currentIndex === i;
            const btn = getButtonStyles(status, isActive);
            
            return (
              <button
                key={i}
                onClick={() => onSelect(i)}
                className={btn.className}
                style={btn.style}
              >
                {i + 1}
                {status === 'answered-marked' && (
                  <div className="absolute bottom-0 right-0 bg-[#2d8d55] text-white w-2.5 h-2.5 rounded-full flex items-center justify-center border border-white text-[6px]">
                    ✓
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}
