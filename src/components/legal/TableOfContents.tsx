import { useState, useEffect } from 'react';
import { ListOrdered, ChevronDown, ChevronUp } from 'lucide-react';

export interface TocItem {
  id: string;
  number: number;
  title: string;
}

interface TableOfContentsProps {
  items: TocItem[];
  activeId?: string;
  onItemClick?: (id: string) => void;
}

export default function TableOfContents({ items, activeId, onItemClick }: TableOfContentsProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Smooth scroll handler
  const handleScrollTo = (id: string) => {
    if (onItemClick) {
      onItemClick(id);
    }
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -90; // offset for sticky navbar
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  return (
    <nav
      aria-label="Table of contents"
      className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4 sm:p-5 shadow-xs transition-colors"
    >
      {/* Mobile Toggle Header */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="w-full flex items-center justify-between gap-3 text-left py-1 text-gray-900 dark:text-white font-bold text-sm"
          aria-expanded={mobileOpen}
          aria-controls="mobile-toc-list"
        >
          <span className="flex items-center gap-2">
            <ListOrdered size={18} className="text-blue-600 dark:text-blue-400" />
            <span>Table of Contents ({items.length} Sections)</span>
          </span>
          <span className="p-1 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
            {mobileOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </span>
        </button>

        {mobileOpen && (
          <div id="mobile-toc-list" className="mt-4 pt-4 border-t border-gray-150 dark:border-gray-800 max-h-80 overflow-y-auto pr-1">
            <ol className="space-y-1.5 text-xs">
              {items.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleScrollTo(item.id)}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-baseline gap-2 transition-colors ${
                        isActive
                          ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800'
                          : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800/60 font-medium'
                      }`}
                    >
                      <span className="text-[11px] tabular-nums font-semibold text-gray-400 dark:text-gray-500 w-5 flex-shrink-0">
                        {item.number}.
                      </span>
                      <span className="truncate">{item.title}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </div>

      {/* Desktop Sticky View */}
      <div className="hidden lg:block">
        <div className="flex items-center gap-2 pb-3 mb-3 border-b border-gray-150 dark:border-gray-800 text-gray-900 dark:text-white font-bold text-sm tracking-tight">
          <ListOrdered size={16} className="text-blue-600 dark:text-blue-400" />
          <span>Table of Contents</span>
          <span className="ml-auto text-[11px] font-semibold text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full">
            {items.length}
          </span>
        </div>

        <ol className="space-y-1 text-xs max-h-[calc(100vh-180px)] overflow-y-auto pr-1">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleScrollTo(item.id)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-baseline gap-2 transition-all group ${
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 font-bold border-l-2 border-blue-600 dark:border-blue-400 pl-2'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800/60 font-medium'
                  }`}
                >
                  <span className={`text-[10px] tabular-nums font-semibold flex-shrink-0 ${
                    isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500'
                  }`}>
                    {String(item.number).padStart(2, '0')}.
                  </span>
                  <span className="truncate leading-snug">{item.title}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
