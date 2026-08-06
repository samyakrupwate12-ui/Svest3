import type { CatQuestion, QuestionStatus } from '../../types/cat';

interface QuestionPaletteProps {
  questions: CatQuestion[];
  statuses: Record<string, QuestionStatus>;
  currentId: string;
  onSelect: (id: string) => void;
}

const dotStyle: Record<QuestionStatus, string> = {
  'not-visited': 'bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-700 text-gray-500 dark:text-gray-400',
  'not-answered': 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800 text-red-600 dark:text-red-300',
  answered: 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-700 text-green-600 dark:text-green-300',
  'marked-review': 'bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-700 text-purple-600 dark:text-purple-300',
  'answered-marked': 'bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-700 text-purple-600 dark:text-purple-300',
};

const sectionLabel: Record<CatQuestion['section'], string> = {
  RC: 'VARC — Reading Comprehension',
  VA: 'VARC — Verbal Ability',
  DILR: 'DILR',
  QA: 'QA',
};

export default function QuestionPalette({ questions, statuses, currentId, onSelect }: QuestionPaletteProps) {
  const sections: CatQuestion['section'][] = ['RC', 'VA', 'DILR', 'QA'];

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4">
      <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Question Palette</h3>
      {sections.map((section) => {
        const sectionQuestions = questions.filter((q) => q.section === section);
        if (sectionQuestions.length === 0) return null;
        return (
          <div key={section} className="mb-4 last:mb-0">
            <div className="text-[11px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-2">
              {sectionLabel[section]}
            </div>
            <div className="grid grid-cols-4 gap-2">
              {sectionQuestions.map((q, i) => (
                <button
                  key={q.id}
                  onClick={() => onSelect(q.id)}
                  className={`h-9 rounded-lg border text-xs font-semibold transition-all ${dotStyle[statuses[q.id] ?? 'not-visited']} ${
                    currentId === q.id ? 'ring-2 ring-blue-500' : ''
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
