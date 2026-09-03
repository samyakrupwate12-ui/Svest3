import React from 'react';
import { Hash } from 'lucide-react';

interface LegalSectionProps {
  id: string;
  number: number;
  title: string;
  children: React.ReactNode;
  isLast?: boolean;
}

export default function LegalSection({
  id,
  number,
  title,
  children,
  isLast = false,
}: LegalSectionProps) {
  const formattedNumber = String(number).padStart(2, '0');

  return (
    <section
      id={id}
      className={`scroll-mt-24 ${isLast ? 'pb-8' : 'pb-12 border-b border-gray-200/80 dark:border-gray-800/80 mb-12'} transition-colors`}
    >
      <div className="flex items-start gap-3 sm:gap-4 mb-4">
        {/* Section number badge */}
        <span className="flex-shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 font-mono text-xs font-bold mt-0.5">
          {formattedNumber}
        </span>

        {/* Section Title */}
        <div className="flex-1 min-w-0">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight flex items-center gap-2 group">
            <span>{title}</span>
            <a
              href={`#${id}`}
              className="text-gray-300 dark:text-gray-700 opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-blue-600 dark:hover:text-blue-400 transition-all p-1"
              aria-label={`Permanent link to section ${number}: ${title}`}
            >
              <Hash size={16} />
            </a>
          </h2>
        </div>
      </div>

      {/* Section Content */}
      <div className="text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300 space-y-4 pl-0 sm:pl-12">
        {children}
      </div>
    </section>
  );
}
