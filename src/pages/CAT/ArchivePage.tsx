import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import DayGrid from '../../components/CAT/DayGrid';
import { useCatProgress } from '../../hooks/useCatProgress';
import { getArchive } from '../../services/catSchedule';
import { Layers, ChevronRight } from 'lucide-react';
import type { DayMeta } from '../../types/cat';

export default function ArchivePage() {
  const navigate = useNavigate();
  const { schedule } = useCatProgress();
  const archive = getArchive();
  const [drilldown, setDrilldown] = useState<{ label: string; days: DayMeta[] } | null>(null);

  const currentCompleted = schedule.days.filter((d) => d.status === 'completed').length;

  const rows = [
    { label: schedule.month, total: schedule.totalDays, completed: currentCompleted, current: true },
    ...archive.map((a) => ({ label: a.label, total: a.totalDays, completed: a.completedDays, current: false })),
  ];

  const openMonth = (row: (typeof rows)[number]) => {
    if (row.current) {
      setDrilldown({ label: row.label, days: schedule.days });
      return;
    }
    // TODO: Load the real per-day status for an archived month from
    // `user_progress`. For now, synthesize a read-only day list.
    const days: DayMeta[] = [];
    for (let d = 1; d <= row.total; d++) {
      days.push({
        day: d,
        status: d <= row.completed ? 'completed' : 'locked',
        score: d <= row.completed ? 10 + (d % 7) : null,
        accuracy: d <= row.completed ? 65 + (d % 20) : null,
      });
    }
    setDrilldown({ label: row.label, days });
  };

  if (drilldown) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors">
        <title>CAT Sprint Archive | SVEST</title>
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href="https://www.svest.in/cat/archive" />
        <Navbar title="Archive" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => setDrilldown(null)}
              className="w-9 h-9 rounded-lg border border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-700"
            >
              <ChevronRight size={16} className="rotate-180" />
            </button>
            <div>
              <h1 className="text-lg font-bold text-gray-900 dark:text-white">{drilldown.label}</h1>
              <p className="text-gray-500 dark:text-gray-500 text-xs">Tap a completed day to review it</p>
            </div>
          </div>
          <DayGrid
            days={drilldown.days}
            onDayClick={(d) => {
              if (d.status === 'completed' || d.status === 'current') {
                navigate(`/cat/sprint/${d.day}?review=1`);
              }
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors">
      <title>CAT Sprint Archive | SVEST</title>
      <meta name="robots" content="noindex, nofollow" />
      <link rel="canonical" href="https://www.svest.in/cat/archive" />
      <Navbar backTo="/cat" title="Archive" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Archive</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Past sprints are read-only — review your attempts anytime.</p>
        </div>

        <div className="space-y-3">
          {rows.map((row) => {
            const pct = Math.round((row.completed / row.total) * 100);
            return (
              <button
                key={row.label}
                onClick={() => openMonth(row)}
                className="w-full flex items-center justify-between bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 hover:border-blue-300 dark:hover:border-blue-700 transition-all text-left shadow-sm dark:shadow-none"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                    <Layers size={16} className="text-gray-500 dark:text-gray-400" />
                  </div>
                  <div>
                    <div className="text-gray-900 dark:text-white font-semibold text-sm">{row.label}</div>
                    <div className="text-gray-500 dark:text-gray-500 text-xs mt-0.5">{row.completed} / {row.total} completed</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${row.current ? 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400' : 'bg-green-50 dark:bg-green-950 text-green-600 dark:text-green-400'}`}>
                    {row.current ? 'In Progress' : 'Completed'}
                  </span>
                  <div className="w-16 h-1.5 rounded-full bg-gray-200 dark:bg-gray-800 overflow-hidden hidden sm:block">
                    <div className="h-full bg-blue-500" style={{ width: `${pct}%` }} />
                  </div>
                  <ChevronRight size={16} className="text-gray-400 dark:text-gray-600" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
