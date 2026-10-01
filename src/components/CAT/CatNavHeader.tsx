import { useNavigate, useLocation } from 'react-router-dom';
import { Zap, FileText, Target, BarChart2, Bookmark, Flame } from 'lucide-react';

export default function CatNavHeader() {
  const navigate = useNavigate();
  const location = useLocation();

  const isSprint = location.pathname === '/cat' || location.pathname.startsWith('/cat/sprint');
  const isPyq = location.pathname.startsWith('/cat/pyq');
  const isPractice = location.pathname.startsWith('/cat/practice') && !location.pathname.includes('/performance') && !location.pathname.includes('/archive');
  const isPerformance = location.pathname.includes('/performance');
  const isArchive = location.pathname.includes('/archive') || location.pathname === '/cat/archive';

  return (
    <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-16 z-30 transition-colors shadow-sm dark:shadow-none">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between overflow-x-auto no-scrollbar py-2.5 gap-2 sm:gap-4">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-max">
            {/* Daily Sprint */}
            <button
              onClick={() => navigate('/cat')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isSprint
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <Zap size={16} />
              <span>Daily Sprint</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold uppercase ${
                isSprint ? 'bg-blue-500 text-white' : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
              }`}>
                Live
              </span>
            </button>

            {/* PYQ Papers */}
            <button
              onClick={() => navigate('/cat/pyqs')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isPyq
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <FileText size={16} />
              <span>PYQs</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                isPyq ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
              }`}>
                14 Papers
              </span>
            </button>

            {/* Practice Questions */}
            <button
              onClick={() => navigate('/cat/practice')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isPractice
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <Target size={16} />
              <span>Practice Bank</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                isPractice ? 'bg-blue-500 text-white' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
              }`}>
                3,000+
              </span>
            </button>
          </div>

          <div className="flex items-center gap-1 min-w-max border-l border-gray-200 dark:border-gray-800 pl-2 sm:pl-4">
            {/* Performance */}
            <button
              onClick={() => navigate('/cat/practice/performance')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                isPerformance
                  ? 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-semibold'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <BarChart2 size={14} />
              <span className="hidden sm:inline">Performance</span>
            </button>

            {/* Archive & Saved */}
            <button
              onClick={() => navigate('/cat/practice/archive')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                isArchive
                  ? 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-semibold'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Bookmark size={14} />
              <span className="hidden sm:inline">Saved & Archive</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
