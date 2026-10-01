import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import CatNavHeader from '../../components/CAT/CatNavHeader';
import type { PracticeAttemptRecord } from '../../hooks/useCatPractice';
import { Trophy, BookOpen, RotateCcw, BarChart2 } from 'lucide-react';

export default function PracticeResultsPage() {
  const navigate = useNavigate();
  const { sessionId } = useParams<{ sessionId: string }>();
  const [record, setRecord] = useState<PracticeAttemptRecord | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('svest_cat_last_result');
      if (raw) {
        const parsed: PracticeAttemptRecord = JSON.parse(raw);
        setRecord(parsed);
      } else {
        const savedHistory = localStorage.getItem('svest_cat_practice_history');
        if (savedHistory) {
          const list: PracticeAttemptRecord[] = JSON.parse(savedHistory);
          const found = list.find((item) => item.sessionId === sessionId);
          if (found) setRecord(found);
        }
      }
    } catch {
      // ignore error
    }
  }, [sessionId]);

  if (!record) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white flex items-center justify-center p-4">
        <div className="text-center space-y-3">
          <p className="text-slate-500">Practice result not found.</p>
          <button
            onClick={() => navigate('/cat/practice')}
            className="bg-blue-600 text-white font-bold text-xs px-4 py-2 rounded-lg cursor-pointer"
          >
            Back to Practice Bank
          </button>
        </div>
      </div>
    );
  }

  const details = record.questionDetails || [];
  const correctCount = details.filter((q) => q.isCorrect).length;
  const attemptedCount = details.filter((q) => Boolean(q.userAns)).length;
  const incorrectCount = attemptedCount - correctCount;
  const skippedCount = (record.totalQuestions || details.length) - attemptedCount;

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors pb-16">
      <title>Practice Results | CAT Practice Bank | SVEST</title>
      <Navbar title="Practice Results" />
      <CatNavHeader />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Top Minimal Banner */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 mb-8 text-center relative shadow-xs">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400 border border-blue-200 dark:border-blue-800 mb-4">
            <Trophy size={28} />
          </div>

          <span className="block text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-1">
            {record.section} Practice Summary
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
            Practice Session Completed
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm">
            Topics: {record.topics.join(', ')} · {new Date(record.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </p>

          {/* Key Metrics Grid - SVEST Blue & Slate Neutrals */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
            <div className="bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 text-center">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-1">CAT Score</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400">
                {record.score} <span className="text-xs font-normal text-slate-400">pts</span>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 text-center">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-1">Accuracy</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {record.accuracy}%
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 text-center">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-1">Time Taken</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {formatTime(record.timeTakenSeconds)}
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 text-center">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-1">Avg Time / Q</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {record.totalQuestions > 0 ? Math.round(record.timeTakenSeconds / record.totalQuestions) : 0}s
              </div>
            </div>
          </div>
        </div>

        {/* Answer Breakdown Cards - Minimalist Slate & Blue borders */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 text-center shadow-xs">
            <div className="text-2xl font-bold text-slate-900 dark:text-white">{correctCount}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">Correct</div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 text-center shadow-xs">
            <div className="text-2xl font-bold text-slate-900 dark:text-white">{incorrectCount}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">Incorrect</div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 text-center shadow-xs">
            <div className="text-2xl font-bold text-slate-900 dark:text-white">{skippedCount}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">Unanswered</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => navigate(`/cat/practice/review/${record.sessionId}`)}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-3.5 rounded-xl transition-colors text-sm shadow-xs flex items-center justify-center gap-2 cursor-pointer"
          >
            <BookOpen size={16} />
            <span>Review Step-by-Step Solutions</span>
          </button>
          <button
            onClick={() => navigate(`/cat/practice/${record.section}`)}
            className="w-full sm:w-auto bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold px-6 py-3.5 rounded-xl transition-colors text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw size={16} />
            <span>Practice Another Topic</span>
          </button>
          <button
            onClick={() => navigate('/cat/practice/performance')}
            className="w-full sm:w-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold px-6 py-3.5 rounded-xl transition-colors text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <BarChart2 size={16} />
            <span>Performance</span>
          </button>
        </div>
      </div>
    </div>
  );
}
