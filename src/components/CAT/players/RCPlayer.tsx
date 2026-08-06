import { CircleCheck as CheckCircle, Circle as XCircle } from 'lucide-react';
import type { CatQuestion, RcSet } from '../../../types/cat';

interface RCPlayerProps {
  rcSet: RcSet;
  questions: CatQuestion[]; // all questions belonging to this passage
  answers: Record<string, string>;
  onSelectOption: (questionId: string, optionId: string) => void;
  revealed: boolean; // true once locally submitted, or once the whole sprint is in review mode
  onSubmit: () => void;
}

// TODO: Load this RC set (passage + questions) from the question bank —
// see services/catService.ts#getRcSet. Answers/score are persisted through
// the normal sprint-attempt flow (see SprintPage) — nothing here talks to
// storage directly.
export default function RCPlayer({ rcSet, questions, answers, onSelectOption, revealed, onSubmit }: RCPlayerProps) {
  const answeredCount = questions.filter((q) => answers[q.id]).length;
  const score = revealed ? questions.filter((q) => answers[q.id] === q.correct).length : null;

  return (
    <div>
      <div className="mb-1 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
        Reading Comprehension
      </div>
      <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">{rcSet.title}</h2>
        <div className="flex items-center gap-2 text-xs">
          <span className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-2.5 py-1 rounded-full font-medium">
            Passage 1 of 1
          </span>
          <span className="bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 px-2.5 py-1 rounded-full font-medium">
            Difficulty: {rcSet.difficulty}
          </span>
          <span className="bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-full font-medium">
            Topic: {rcSet.topic}
          </span>
        </div>
      </div>

      {/* Sticky progress indicator while solving */}
      <div className="sticky top-16 z-10 -mx-6 px-6 py-2 mb-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur border-b border-gray-200 dark:border-gray-800 text-xs font-medium text-gray-500 dark:text-gray-400 flex items-center justify-between">
        {revealed ? (
          <span>
            Score: <strong className="text-gray-900 dark:text-white">{score}/{questions.length}</strong>
          </span>
        ) : (
          <span>{answeredCount} of {questions.length} answered</span>
        )}
        <span>{rcSet.estimatedTime} min read</span>
      </div>

      {/* Passage — stays visible above all questions, scrollable if long */}
      <div className="bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800 rounded-xl p-4 mb-6 max-h-72 overflow-y-auto text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
        {rcSet.passage}
      </div>

      {/* Questions, stacked one below another */}
      <div className="space-y-6">
        {questions.map((q, qi) => {
          const selected = answers[q.id];
          const isCorrect = selected === q.correct;
          return (
            <div key={q.id} className="border-t border-gray-200 dark:border-gray-800 pt-5 first:border-t-0 first:pt-0">
              <p className="text-gray-900 dark:text-white text-sm font-medium mb-3">
                Question {qi + 1}
                <span className="block font-normal text-[15px] mt-1 leading-relaxed">{q.text}</span>
              </p>

              <div className="space-y-2">
                {q.options.map((opt) => {
                  const isSelected = selected === opt.id;
                  let style = 'border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700';
                  if (revealed) {
                    if (opt.id === q.correct) style = 'border-green-400 dark:border-green-700 bg-green-50 dark:bg-green-950/40';
                    else if (isSelected) style = 'border-red-400 dark:border-red-700 bg-red-50 dark:bg-red-950/40';
                  } else if (isSelected) {
                    style = 'border-blue-600 bg-blue-50 dark:bg-blue-950/50';
                  }
                  return (
                    <label
                      key={opt.id}
                      className={`flex items-center gap-3 border rounded-xl px-4 py-2.5 text-sm cursor-pointer transition-colors ${style} ${revealed ? 'cursor-default' : ''}`}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        value={opt.id}
                        checked={isSelected}
                        disabled={revealed}
                        onChange={() => onSelectOption(q.id, opt.id)}
                        className="w-4 h-4 accent-blue-600 flex-shrink-0"
                      />
                      <span className="text-gray-700 dark:text-gray-200">{opt.text}</span>
                    </label>
                  );
                })}
              </div>

              {revealed && (
                <div className="mt-3 bg-gray-50 dark:bg-gray-800/40 border border-gray-200 dark:border-gray-800 rounded-xl p-4 text-sm">
                  <div className="flex items-center gap-2 font-medium mb-2">
                    {isCorrect ? (
                      <span className="flex items-center gap-1.5 text-green-600 dark:text-green-400">
                        <CheckCircle size={15} /> Correct
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-red-600 dark:text-red-400">
                        <XCircle size={15} /> Incorrect
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-x-6 gap-y-1 text-gray-500 dark:text-gray-400 mb-2">
                    <span>Your Answer: <strong className="text-gray-800 dark:text-gray-200">{selected ?? '—'}</strong></span>
                    <span>Correct Answer: <strong className="text-green-600 dark:text-green-400">{q.correct}</strong></span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    <span className="font-medium text-gray-700 dark:text-gray-300">Explanation: </span>
                    {q.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!revealed && (
        <button
          onClick={onSubmit}
          className="mt-6 w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors"
        >
          Submit
        </button>
      )}
    </div>
  );
}
