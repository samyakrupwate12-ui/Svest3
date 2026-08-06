import { CircleCheck as CheckCircle, Lock, Play } from 'lucide-react';
import type { DayMeta } from '../../types/cat';

interface DayGridProps {
  days: DayMeta[];
  onDayClick: (day: DayMeta) => void;
}

function iconFor(status: DayMeta['status']) {
  if (status === 'completed') return <CheckCircle size={16} />;
  if (status === 'current') return <Play size={16} />;
  return <Lock size={16} />;
}

const styles: Record<DayMeta['status'], string> = {
  completed: 'bg-green-50 dark:bg-green-950/60 border-transparent text-green-600 dark:text-green-400 hover:shadow-lg hover:shadow-green-100 dark:hover:shadow-green-950/40',
  current: 'bg-blue-50 dark:bg-blue-950/60 border-blue-600 text-blue-600 dark:text-blue-400 shadow-[0_0_0_3px_rgba(37,99,235,0.25)]',
  locked: 'bg-gray-100 dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-400 dark:text-gray-600 cursor-not-allowed',
};

export default function DayGrid({ days, onDayClick }: DayGridProps) {
  return (
    <div>
      <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mb-3 flex-wrap">
        <span className="flex items-center gap-1.5"><i className="w-2 h-2 rounded-sm bg-green-500 inline-block" /> Completed</span>
        <span className="flex items-center gap-1.5"><i className="w-2 h-2 rounded-sm bg-blue-500 inline-block" /> Today</span>
        <span className="flex items-center gap-1.5"><i className="w-2 h-2 rounded-sm bg-gray-700 inline-block" /> Locked</span>
      </div>
      <div className="grid gap-2.5" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(72px, 1fr))' }}>
        {days.map((d) => (
          <button
            key={d.day}
            onClick={() => (d.status !== 'locked' ? onDayClick(d) : undefined)}
            disabled={d.status === 'locked'}
            className={`aspect-square rounded-xl border-1.5 flex flex-col items-center justify-center gap-1 transition-all hover:-translate-y-0.5 ${styles[d.status]}`}
          >
            {iconFor(d.status)}
            <span className="text-xs font-semibold">Day {d.day}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
