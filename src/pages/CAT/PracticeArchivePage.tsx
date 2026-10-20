import PracticeSyncNotice from '../../components/CAT/PracticeSyncNotice';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import CatNavHeader from '../../components/CAT/CatNavHeader';
import MathRenderer from '../../components/MathRenderer';
import { useCatPractice } from '../../hooks/useCatPractice';
import { buildPracticeBank, type PracticeQuestionItem } from '../../data/cat/practiceBank';
import { Bookmark, Clock, CheckCircle, Trophy, BookOpen, Trash2, ArrowRight } from 'lucide-react';

export default function PracticeArchivePage() {
  const navigate = useNavigate();
  const { history, bookmarks, toggleBookmark, loading: progressLoading, syncError, retrySync } = useCatPractice();

  const [activeTab, setActiveTab] = useState<'history' | 'bookmarks'>('history');

  const allBank = buildPracticeBank();
  const bankMap = new Map(allBank.map((q) => [q.id, q]));

  const bookmarkedQuestions = bookmarks
    .map((id) => bankMap.get(id))
    .filter((q): q is PracticeQuestionItem => Boolean(q));

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white transition-colors pb-24">
      <title>Saved Questions & Practice Archive | CAT Practice Bank | SVEST</title>
      <Navbar title="Practice Archive & Bookmarks" />
      <PracticeSyncNotice loading={progressLoading} error={syncError} onRetry={retrySync} />
      <CatNavHeader />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Header Tabs */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
              Practice Archive & Saved Vault
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mt-1">
              Review previous practice attempts or revise bookmarked questions.
            </p>
          </div>

          <div className="flex items-center bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-1.5 rounded-xl shadow-sm">
            <button
              onClick={() => setActiveTab('history')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'history'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              Session History ({history.length})
            </button>
            <button
              onClick={() => setActiveTab('bookmarks')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'bookmarks'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              Bookmarked Qs ({bookmarks.length})
            </button>
          </div>
        </div>

        {/* Tab 1: Practice History */}
        {activeTab === 'history' && (
          <div>
            {history.length === 0 ? (
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-12 text-center text-gray-500 space-y-3 shadow-sm">
                <BookOpen size={32} className="mx-auto text-gray-400" />
                <h3 className="font-bold text-gray-900 dark:text-white text-base">No Completed Practice Sets Yet</h3>
                <p className="text-xs max-w-sm mx-auto">
                  When you complete practice sessions, your score summary and answer keys will be archived here.
                </p>
                <button
                  onClick={() => navigate('/cat/practice')}
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow-sm"
                >
                  Start First Practice Set
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {history.map((rec) => (
                  <div
                    key={rec.sessionId}
                    className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm hover:border-blue-300 dark:hover:border-blue-700 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 font-bold text-xs px-2.5 py-0.5 rounded-full border border-blue-200 dark:border-blue-800">
                          {rec.section}
                        </span>
                        <span className="text-xs font-semibold text-gray-500">
                          {new Date(rec.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-1">
                        Topics: {rec.topics.join(', ')}
                      </h3>
                      <p className="text-xs text-gray-500">
                        {rec.totalQuestions} Questions · Mode: {rec.mode === 'instant' ? 'Instant Mode' : 'Test Mode'} · Time: {formatTime(rec.timeTakenSeconds)}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 self-stretch sm:self-auto justify-between sm:justify-end pt-3 sm:pt-0 border-t sm:border-t-0 border-gray-100 dark:border-gray-800">
                      <div className="text-right">
                        <div className="text-sm font-extrabold text-blue-600 dark:text-blue-400">{rec.score} pts</div>
                        <div className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">{rec.accuracy}% Acc</div>
                      </div>
                      <button
                        onClick={() => navigate(`/cat/practice/review/${rec.sessionId}`)}
                        className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-4 py-2 rounded-xl transition-colors shadow-sm cursor-pointer"
                      >
                        Review Solutions
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Bookmarked Questions Vault */}
        {activeTab === 'bookmarks' && (
          <div>
            {bookmarkedQuestions.length === 0 ? (
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-12 text-center text-gray-500 space-y-3 shadow-sm">
                <Bookmark size={32} className="mx-auto text-gray-400" />
                <h3 className="font-bold text-gray-900 dark:text-white text-base">No Bookmarked Questions Yet</h3>
                <p className="text-xs max-w-sm mx-auto">
                  Click the bookmark icon on any practice question to save it for quick revision here.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {bookmarkedQuestions.map((q) => (
                  <div
                    key={q.id}
                    className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm relative"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-800 mb-4">
                      <div className="flex items-center gap-2">
                        <span className="bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 font-bold text-xs px-2.5 py-0.5 rounded-full">
                          {q.section}
                        </span>
                        <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-semibold px-2 py-0.5 rounded-md">
                          {q.topic}
                        </span>
                      </div>

                      <button
                        onClick={() => toggleBookmark(q.id)}
                        className="text-xs text-rose-500 hover:text-rose-700 font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 size={13} /> Remove Bookmark
                      </button>
                    </div>

                    <h4 className="font-bold text-gray-900 dark:text-white text-sm leading-relaxed mb-4">
                      <MathRenderer text={q.questionText} />
                    </h4>

                    <div className="space-y-2 mb-4 text-xs">
                      {q.options.map((opt) => (
                        <div
                          key={opt.id}
                          className={`p-3 rounded-xl border ${
                            opt.id.toLowerCase() === q.correctAnswer.toLowerCase()
                              ? 'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold'
                              : 'bg-gray-50 dark:bg-gray-800/40 border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300'
                          }`}
                        >
                          <strong>{opt.id}:</strong> <MathRenderer text={opt.text} />
                        </div>
                      ))}
                    </div>

                    <div className="bg-blue-50/50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50 rounded-xl p-4 text-xs text-gray-700 dark:text-gray-300">
                      <strong className="block text-blue-900 dark:text-blue-200 mb-1">Explanation:</strong>
                      <MathRenderer text={q.explanation} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

