import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import CatNavHeader from '../../components/CAT/CatNavHeader';
import { getTopicsBySection, generatePracticeSession, type PracticeSection, type PracticeTopicMeta } from '../../data/cat/practiceBank';
import { Play, CheckSquare, Square, Sliders, ArrowLeft, Layers } from 'lucide-react';

export default function PracticeTopicPage() {
  const { section: sectionParam } = useParams<{ section: string }>();
  const navigate = useNavigate();

  const section: PracticeSection = (['VARC', 'DILR', 'QA'].includes((sectionParam || '').toUpperCase())
    ? sectionParam!.toUpperCase()
    : 'QA') as PracticeSection;

  const topics = getTopicsBySection(section);

  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [mode, setMode] = useState<'instant' | 'test'>('instant');
  const [difficulty, setDifficulty] = useState<'All' | 'Easy' | 'Medium' | 'Hard'>('All');
  const [isConfigOpen, setIsConfigOpen] = useState<boolean>(false);

  // Group topics by category
  const categoriesMap = new Map<string, PracticeTopicMeta[]>();
  topics.forEach((t) => {
    const cat = t.category || 'General';
    if (!categoriesMap.has(cat)) categoriesMap.set(cat, []);
    categoriesMap.get(cat)!.push(t);
  });

  const toggleTopicSelect = (topicName: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topicName)
        ? prev.filter((t) => t !== topicName)
        : [...prev, topicName]
    );
  };

  const selectAllInCategory = (catName: string) => {
    const catTopics = (categoriesMap.get(catName) || []).map((t) => t.name);
    const allSelected = catTopics.every((t) => selectedTopics.includes(t));
    if (allSelected) {
      setSelectedTopics((prev) => prev.filter((t) => !catTopics.includes(t)));
    } else {
      setSelectedTopics((prev) => Array.from(new Set([...prev, ...catTopics])));
    }
  };

  const handleStartSession = (customTopics?: string[]) => {
    const targetTopics = customTopics || (selectedTopics.length > 0 ? selectedTopics : undefined);
    const config = generatePracticeSession({
      section,
      topicNames: targetTopics,
      questionCount,
      difficulty,
      mode,
    });

    sessionStorage.setItem('svest_cat_active_session', JSON.stringify(config));
    navigate('/cat/practice/session');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors pb-24">
      <title>{section} Practice Topics | CAT Practice Bank | SVEST</title>
      <Navbar title={`${section} Practice Topics`} />
      <CatNavHeader />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Header Navigation */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div>
            <button
              onClick={() => navigate('/cat/practice')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline mb-2 cursor-pointer"
            >
              <ArrowLeft size={14} /> Back to Section Selection
            </button>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
              <span>{section} Practice Topics</span>
              <span className="text-xs bg-blue-50 text-blue-800 dark:bg-blue-950 dark:text-blue-300 font-bold px-3 py-1 rounded-lg border border-blue-200 dark:border-blue-800">
                {topics.reduce((acc, t) => acc + t.totalQuestions, 0)} Questions
              </span>
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsConfigOpen(true)}
              className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium px-4 py-2.5 rounded-xl text-sm transition-colors shadow-xs cursor-pointer"
            >
              <Sliders size={16} />
              <span>Customize Set</span>
            </button>
            <button
              onClick={() => handleStartSession()}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-colors shadow-xs cursor-pointer"
            >
              <Play size={16} fill="currentColor" />
              <span>Start Practice ({selectedTopics.length === 0 ? 'All Topics' : `${selectedTopics.length} Selected`})</span>
            </button>
          </div>
        </div>

        {/* Floating selected counter banner */}
        {selectedTopics.length > 0 && (
          <div className="mb-6 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 rounded-2xl p-4 flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2 text-sm text-blue-900 dark:text-blue-200 font-medium">
              <Layers size={18} className="text-blue-600 dark:text-blue-400" />
              <span>
                <strong>{selectedTopics.length}</strong> topic{selectedTopics.length > 1 ? 's' : ''} selected: {selectedTopics.slice(0, 3).join(', ')}{selectedTopics.length > 3 ? ` +${selectedTopics.length - 3} more` : ''}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSelectedTopics([])}
                className="text-xs text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 font-medium px-2 py-1 cursor-pointer"
              >
                Clear Selection
              </button>
              <button
                onClick={() => handleStartSession()}
                className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2 rounded-lg cursor-pointer"
              >
                Start Selected Set
              </button>
            </div>
          </div>
        )}

        {/* Categories & Topics Grid */}
        <div className="space-y-10">
          {Array.from(categoriesMap.entries()).map(([catName, catTopics]) => {
            const allCatSelected = catTopics.every((t) => selectedTopics.includes(t.name));
            return (
              <div key={catName} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 mb-6">
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <span>{catName}</span>
                      <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-semibold px-2.5 py-0.5 rounded-full">
                        {catTopics.length} Topics
                      </span>
                    </h2>
                  </div>
                  <button
                    onClick={() => selectAllInCategory(catName)}
                    className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    {allCatSelected ? 'Deselect Category' : 'Select All Category Topics'}
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {catTopics.map((t) => {
                    const isSelected = selectedTopics.includes(t.name);
                    return (
                      <div
                        key={t.id}
                        onClick={() => toggleTopicSelect(t.name)}
                        className={`border rounded-xl p-4 transition-all cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? 'bg-blue-50/70 dark:bg-blue-950/40 border-blue-600 dark:border-blue-600 shadow-xs'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                              {t.name}
                            </h3>
                            <button className="text-blue-600 dark:text-blue-400 flex-shrink-0 cursor-pointer">
                              {isSelected ? <CheckSquare size={18} /> : <Square size={18} className="text-slate-300 dark:text-slate-600" />}
                            </button>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                            {t.description}
                          </p>
                        </div>

                        <div>
                          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                            <span className="font-semibold text-slate-700 dark:text-slate-300">
                              {t.totalQuestions} Questions
                            </span>
                            <div className="flex items-center gap-1.5 font-medium">
                              {t.difficultyCounts.Easy > 0 && <span className="text-slate-600 dark:text-slate-400">Easy ({t.difficultyCounts.Easy})</span>}
                              {t.difficultyCounts.Medium > 0 && <span className="text-slate-600 dark:text-slate-400">Med ({t.difficultyCounts.Medium})</span>}
                              {t.difficultyCounts.Hard > 0 && <span className="text-slate-600 dark:text-slate-400">Hard ({t.difficultyCounts.Hard})</span>}
                            </div>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleStartSession([t.name]);
                            }}
                            className="w-full mt-3 bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 text-slate-700 dark:text-slate-300 font-semibold text-xs py-2 rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <Play size={12} fill="currentColor" /> Quick Practice Topic
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Customizer Drawer / Modal */}
      {isConfigOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sliders size={20} className="text-blue-600" />
                Customize Practice Session
              </h3>
              <button
                onClick={() => setIsConfigOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-lg font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Question Count */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Number of Questions
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[5, 10, 15, 20].map((num) => (
                  <button
                    key={num}
                    onClick={() => setQuestionCount(num)}
                    className={`py-2.5 rounded-xl font-bold text-sm transition-all border cursor-pointer ${
                      questionCount === num
                        ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {num} Qs
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                Complete RC passages and DILR caselets are preserved intact without splitting sets. Total question count will naturally adjust to include full sets.
              </p>
            </div>

            {/* Mode */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Practice Mode
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setMode('instant')}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    mode === 'instant'
                      ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-600 text-blue-900 dark:text-blue-200'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div className="font-bold text-sm mb-1">Instant Mode</div>
                  <div className="text-[11px] opacity-80">Instant answer check & solutions after each question.</div>
                </button>

                <button
                  onClick={() => setMode('test')}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    mode === 'test'
                      ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-600 text-blue-900 dark:text-blue-200'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div className="font-bold text-sm mb-1">Test Mode</div>
                  <div className="text-[11px] opacity-80">Timed exam conditions with full summary at the end.</div>
                </button>
              </div>
            </div>

            {/* Difficulty */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Difficulty Level
              </label>
              <div className="grid grid-cols-4 gap-2">
                {(['All', 'Easy', 'Medium', 'Hard'] as const).map((diff) => (
                  <button
                    key={diff}
                    onClick={() => setDifficulty(diff)}
                    className={`py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                      difficulty === diff
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                setIsConfigOpen(false);
                handleStartSession();
              }}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-xl transition-colors shadow-xs text-sm cursor-pointer"
            >
              Launch Custom Practice Set
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
