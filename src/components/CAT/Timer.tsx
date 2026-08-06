import { useEffect, useRef, useState } from 'react';
import { Clock } from 'lucide-react';

interface TimerProps {
  running: boolean;
  onTick?: (elapsedSeconds: number) => void;
}

function format(seconds: number) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

// Counts UP elapsed time for the sprint (20-30 min sprints don't need a
// hard countdown/auto-submit the way full NISM mocks do — ExamPage.tsx
// already owns that pattern for full-length tests).
export default function Timer({ running, onTick }: TimerProps) {
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 1;
        onTick?.(next);
        return next;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  return (
    <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg px-3 py-2 text-sm font-semibold text-gray-700 dark:text-gray-200">
      <Clock size={14} className="text-blue-400" />
      {format(elapsed)}
    </div>
  );
}
