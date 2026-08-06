import { Trophy } from 'lucide-react';

interface SectionBreakdown {
  section: string;
  correct: number;
  total: number;
}

interface ResultModalProps {
  day: number;
  month: string;
  score: number;
  accuracy: number;
  timeTakenMin: number;
  sectionBreakdown: SectionBreakdown[];
  onContinueTomorrow: () => void;
  onReviewSolutions: () => void;
}

export default function ResultModal({
  day,
  month,
  score,
  accuracy,
  timeTakenMin,
  sectionBreakdown,
  onContinueTomorrow,
  onReviewSolutions,
}: ResultModalProps) {
  return (
    <div className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl">
        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 flex items-center justify-center">
          <Trophy size={26} className="text-blue-600 dark:text-blue-400" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Sprint Complete!</h2>
        <p className="text-gray-500 dark:text-gray-500 text-sm mb-6">Day {day} · {month}</p>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-gray-100 dark:bg-gray-800/60 rounded-xl py-3">
            <div className="text-xl font-bold text-gray-900 dark:text-white">{score}/16</div>
            <div className="text-[11px] text-gray-500 dark:text-gray-500">Score</div>
          </div>
          <div className="bg-gray-100 dark:bg-gray-800/60 rounded-xl py-3">
            <div className="text-xl font-bold text-gray-900 dark:text-white">{accuracy}%</div>
            <div className="text-[11px] text-gray-500 dark:text-gray-500">Accuracy</div>
          </div>
          <div className="bg-gray-100 dark:bg-gray-800/60 rounded-xl py-3">
            <div className="text-xl font-bold text-gray-900 dark:text-white">{timeTakenMin}m</div>
            <div className="text-[11px] text-gray-500 dark:text-gray-500">Time Taken</div>
          </div>
        </div>

        <div className="space-y-2 mb-7 text-left">
          {sectionBreakdown.map((s) => (
            <div key={s.section} className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">{s.section}</span>
              <span className="text-gray-700 dark:text-gray-200 font-medium">{s.correct}/{s.total}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <button
            onClick={onContinueTomorrow}
            className="bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-xl text-sm transition-colors"
          >
            Continue Tomorrow
          </button>
          <button
            onClick={onReviewSolutions}
            className="bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-medium py-3 rounded-xl text-sm transition-colors"
          >
            Review Solutions
          </button>
        </div>
      </div>
    </div>
  );
}
