import PracticeSyncNotice from '../../components/CAT/PracticeSyncNotice';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import CatNavHeader from '../../components/CAT/CatNavHeader';
import { useCatPractice } from '../../hooks/useCatPractice';
import { BarChart2, TrendingUp, AlertTriangle, CheckCircle, Clock, Zap, ArrowRight, Play } from 'lucide-react';

export default function PracticePerformancePage() {
  const navigate = useNavigate();
  const { history, getTopicStats, clearHistory, loading: progressLoading, syncError, retrySync } = useCatPractice();

  const stats = getTopicStats();

  const totalAttempted = history.reduce((acc, h) => acc + h.totalQuestions, 0);
  const avgAccuracy = history.length > 0
    ? Math.round(history.reduce((acc, h) => acc + h.accuracy, 0) / history.length)
    : 0;

  const strongTopics = stats.filter((s) => s.accuracy >= 75);
  const moderateTopics = stats.filter((s) => s.accuracy >= 50 && s.accuracy < 75);
  const weakTopics = stats.filter((s) => s.accuracy < 50);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white transition-colors pb-24">
      <title>Topic Performance Analytics | CAT Practice Bank | SVEST</title>
      <Navbar title="Topic Performance Analytics" />
      <PracticeSyncNotice loading={progressLoading} error={syncError} onRetry={retrySync} />
      <CatNavHeader />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3">
              <BarChart2 className="text-blue-600 dark:text-blue-400" />
              <span>Performance Analytics</span>
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mt-1">
              Identify strong topics, speed bottlenecks, and weak areas needing practice.
            </p>
          </div>

          {history.length > 0 && (
            <button
              onClick={clearHistory}
              className="text-xs text-rose-600 hover:text-rose-700 dark:text-rose-400 font-semibold underline cursor-pointer"
            >
              Reset History Stats
            </button>
          )}
        </div>

        {/* High level metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm">
            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Sessions Completed</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">{history.length}</div>
            <div className="text-[11px] text-gray-500 mt-1">Total practice sets</div>
          </div>

          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm">
            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Questions Solved</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400">{totalAttempted}</div>
            <div className="text-[11px] text-gray-500 mt-1">Attempted questions</div>
          </div>

          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm">
            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Overall Accuracy</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">{avgAccuracy}%</div>
            <div className="text-[11px] text-gray-500 mt-1">Average correctness</div>
          </div>

          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm">
            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Topics Analyzed</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-purple-600 dark:text-purple-400">{stats.length}</div>
            <div className="text-[11px] text-gray-500 mt-1">Distinct CAT topics</div>
          </div>
        </div>

        {stats.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-12 text-center space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400 flex items-center justify-center mx-auto">
              <Zap size={24} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">No Analytics Data Available Yet</h3>
            <p className="text-xs text-gray-500 max-w-md mx-auto">
              Complete practice sets across VARC, DILR, and QA to generate your personalized topic accuracy and speed metrics.
            </p>
            <button
              onClick={() => navigate('/cat/practice')}
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-6 py-3 rounded-xl transition-colors shadow-sm"
            >
              Start Practice Session
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Focus / Weak Area Alert Box */}
            {weakTopics.length > 0 && (
              <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <AlertTriangle className="text-rose-600 dark:text-rose-400" size={20} />
                  <h3 className="text-base font-bold text-rose-950 dark:text-rose-200">
                    Recommended Focus Topics (&lt;50% Accuracy)
                  </h3>
                </div>
                <p className="text-xs text-rose-800 dark:text-rose-300 mb-4 leading-relaxed">
                  These topics need focused practice to improve accuracy and prevent score losses in the exam:
                </p>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {weakTopics.map((wt) => (
                    <div
                      key={wt.topic}
                      className="bg-white dark:bg-gray-900 border border-rose-200 dark:border-rose-900 rounded-xl p-3.5 flex items-center justify-between"
                    >
                      <div>
                        <div className="font-bold text-xs text-gray-900 dark:text-white">{wt.topic}</div>
                        <div className="text-[11px] text-rose-600 font-semibold">{wt.accuracy}% accuracy</div>
                      </div>
                      <button
                        onClick={() => navigate(`/cat/practice/${wt.section}`)}
                        className="bg-rose-600 hover:bg-rose-500 text-white font-bold text-[11px] px-3 py-1.5 rounded-lg flex items-center gap-1"
                      >
                        <Play size={10} fill="currentColor" /> Practice
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Detailed Topic Accuracy Table */}
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
                Topic Performance Breakdown
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-gray-800/60 text-gray-500 dark:text-gray-400 uppercase tracking-wider font-bold border-b border-gray-200 dark:border-gray-800">
                      <th className="p-3">Topic Name</th>
                      <th className="p-3">Section</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Attempted</th>
                      <th className="p-3">Correct</th>
                      <th className="p-3">Accuracy</th>
                      <th className="p-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {stats.map((row) => (
                      <tr key={row.topic} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/40">
                        <td className="p-3 font-bold text-gray-900 dark:text-white">{row.topic}</td>
                        <td className="p-3">
                          <span className="bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 font-bold px-2 py-0.5 rounded text-[10px]">
                            {row.section}
                          </span>
                        </td>
                        <td className="p-3 text-gray-600 dark:text-gray-400">{row.category}</td>
                        <td className="p-3 font-semibold text-gray-700 dark:text-gray-300">{row.totalAttempted}</td>
                        <td className="p-3 font-semibold text-emerald-600 dark:text-emerald-400">{row.totalCorrect}</td>
                        <td className="p-3 font-bold">
                          <div className="flex items-center gap-2">
                            <div className="w-16 bg-gray-200 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  row.accuracy >= 75
                                    ? 'bg-emerald-500'
                                    : row.accuracy >= 50
                                    ? 'bg-amber-500'
                                    : 'bg-rose-500'
                                }`}
                                style={{ width: `${row.accuracy}%` }}
                              />
                            </div>
                            <span className={row.accuracy >= 75 ? 'text-emerald-600' : row.accuracy >= 50 ? 'text-amber-600' : 'text-rose-600'}>
                              {row.accuracy}%
                            </span>
                          </div>
                        </td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => navigate(`/cat/practice/${row.section}`)}
                            className="bg-gray-100 dark:bg-gray-800 hover:bg-blue-600 hover:text-white text-gray-700 dark:text-gray-300 font-semibold px-2.5 py-1 rounded text-[11px] transition-colors"
                          >
                            Practice
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

