import type { CatQuestion } from '../../../types/cat';
import MathRenderer from '../../MathRenderer';

interface QAPlayerProps {
  question: CatQuestion;
  selectedOptionId?: string;
  onSelectOption: (optionId: string) => void;
  reviewMode: boolean;
  timeSpentSeconds?: number;
}

// Single-question layout: the existing SVEST question card design.
// Used directly for QA, reused by VAPlayer for standalone VA questions, and
// reused again inside RCPlayer/DILRPlayer to render whichever question in
// the set is currently active — so the "one question, four options" look
// stays identical everywhere in the app.
export default function QAPlayer({
  question,
  selectedOptionId,
  onSelectOption,
  reviewMode,
  timeSpentSeconds,
}: QAPlayerProps) {
  return (
    <div>
      <p className="text-gray-900 dark:text-white text-[15px] leading-relaxed mb-6">
        <MathRenderer text={question.text} />
      </p>

      <div className="space-y-2.5">
        {question.options.map((opt) => {
          const isSelected = selectedOptionId === opt.id;
          const isCorrect = opt.id === question.correct;
          let style = 'border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/40 hover:border-gray-300 dark:hover:border-gray-700';
          if (reviewMode) {
            if (isCorrect) style = 'border-green-400 dark:border-green-700 bg-green-50 dark:bg-green-950/40';
            else if (isSelected) style = 'border-red-400 dark:border-red-700 bg-red-50 dark:bg-red-950/40';
          } else if (isSelected) {
            style = 'border-blue-600 bg-blue-50 dark:bg-blue-950/50';
          }
          return (
            <button
              key={opt.id}
              onClick={() => onSelectOption(opt.id)}
              disabled={reviewMode}
              className={`w-full text-left flex items-center gap-3 border rounded-xl px-4 py-3 text-sm transition-colors ${style} ${reviewMode ? 'cursor-default' : ''}`}
            >
              <span className="w-6 h-6 rounded-full border border-gray-300 dark:border-gray-700 flex items-center justify-center text-xs font-semibold flex-shrink-0">
                {opt.id}
              </span>
              <span className="text-gray-700 dark:text-gray-200">
                <MathRenderer text={opt.text} />
              </span>
            </button>
          );
        })}
      </div>

      {reviewMode && (
        <div className="mt-6 bg-gray-50 dark:bg-gray-800/40 border border-gray-200 dark:border-gray-800 rounded-xl p-4 text-sm">
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-gray-500 dark:text-gray-400 mb-2">
            <span>Your answer: <strong className="text-gray-800 dark:text-gray-200">{selectedOptionId ?? '—'}</strong></span>
            <span>Correct answer: <strong className="text-green-600 dark:text-green-400">{question.correct}</strong></span>
            <span>Time spent: <strong className="text-gray-800 dark:text-gray-200">{timeSpentSeconds ?? 0}s</strong></span>
          </div>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            <MathRenderer text={question.explanation} />
          </p>
        </div>
      )}
    </div>
  );
}
