import { Link } from 'react-router-dom';
import { Shield, Clock, Calendar, ArrowLeft } from 'lucide-react';

interface LegalHeaderProps {
  title: string;
  subtitle: string;
  effectiveDate: string;
  badgeText?: string;
  lastUpdated?: string;
}

export default function LegalHeader({
  title,
  subtitle,
  effectiveDate,
  badgeText = 'Official Agreement',
  lastUpdated,
}: LegalHeaderProps) {
  return (
    <header className="border-b border-gray-200 dark:border-gray-800 bg-gradient-to-b from-gray-50/80 via-white to-white dark:from-gray-900/40 dark:via-gray-950 dark:to-gray-950 pt-8 pb-12 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Navigation Breadcrumb */}
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to SVEST Home</span>
          </Link>
        </div>

        {/* Legal Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 mb-4">
          <Shield size={13} className="text-blue-600 dark:text-blue-400" />
          <span>{badgeText}</span>
        </div>

        {/* Page Title & Subtitle */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight leading-tight mb-4">
          {title}
        </h1>
        <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-3xl leading-relaxed mb-6">
          {subtitle}
        </p>

        {/* Metadata Badges */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-gray-500 dark:text-gray-400 pt-2 border-t border-gray-150 dark:border-gray-800/80">
          <div className="flex items-center gap-1.5">
            <Calendar size={14} className="text-blue-500" />
            <span>Effective Date: <strong className="text-gray-900 dark:text-gray-200">{effectiveDate}</strong></span>
          </div>
          {lastUpdated && (
            <>
              <span className="text-gray-300 dark:text-gray-700 select-none">•</span>
              <div className="flex items-center gap-1.5">
                <Clock size={14} className="text-blue-500" />
                <span>Last Updated: <strong className="text-gray-900 dark:text-gray-200">{lastUpdated}</strong></span>
              </div>
            </>
          )}
          <span className="text-gray-300 dark:text-gray-700 select-none">•</span>
          <span className="text-gray-500 dark:text-gray-400">Applicable Jurisdiction: <strong className="text-gray-900 dark:text-gray-200">India</strong></span>
        </div>
      </div>
    </header>
  );
}
