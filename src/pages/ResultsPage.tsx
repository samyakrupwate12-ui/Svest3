import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { allMocks } from '../data/allMocks';
import { useAuth } from '../contexts/AuthContext';
import { getMockAttempts } from '../services/progressService';
import type { MockAttemptRow } from '../types/progress';
import { CircleCheck as CheckCircle, Circle as XCircle, CircleMinus as MinusCircle, TrendingUp, Trophy, Clock, ChartBar as BarChart2, ChevronDown, ChevronUp, Hop as Home, RotateCcw, BookOpen } from 'lucide-react';

interface AttemptResult {
  id: string;
  test_id: string;
  test_name: string;
  submitted_at: string;
  total_questions: number;
  attempted: number;
  correct: number;
  incorrect: number;
  skipped: number;
  score: number;
  max_score: number;
  percentage: number;
  passed: boolean;
  time_taken_seconds: number;
  answers: Record<string, string>;
}

export default function ResultsPage() {
  const { attemptId } = useParams<{ attemptId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [result, setResult] = useState<AttemptResult | null>(null);
  const [supabaseAttemptId, setSupabaseAttemptId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [expandedQuestion, setExpandedQuestion] = useState<number | null>(null);
  const [filter, setFilter] = useState<'all' | 'correct' | 'incorrect' | 'skipped'>('all');

  useEffect(() => {
    fetchResult();
  }, [attemptId, user]);

  const fetchResult = async () => {
    // 1. Try localStorage first (for the just-completed test)
    const savedResult = localStorage.getItem('svest_result');
    if (savedResult) {
      const parsed = JSON.parse(savedResult) as AttemptResult;
      if (parsed.id === attemptId) {
        setResult(parsed);
      }
    }

    // 2. Also try to find matching Supabase attempt for retake support
    if (user?.id) {
      try {
        const attempts = await getMockAttempts(user.id);
        // Find the Supabase row that matches this attempt's timestamp ID
        const match = attempts.find((a: MockAttemptRow) => {
          // Match by timestamp proximity (within 5 seconds)
          const attemptTs = Number(attemptId);
          const rowTs = new Date(a.completed_at).getTime();
          return Math.abs(attemptTs - rowTs) < 5000;
        });
        if (match) {
          setSupabaseAttemptId(match.id);
          // If localStorage didn't have it, hydrate from Supabase
          if (!result) {
            setResult({
              id: attemptId!,
              test_id: match.mock_id,
              test_name: match.test_snapshot?.testName || '',
              submitted_at: match.completed_at,
              total_questions: match.total_questions,
              attempted: match.correct + match.incorrect,
              correct: match.correct,
              incorrect: match.incorrect,
              skipped: match.unattempted,
              score: match.score,
              max_score: match.test_snapshot?.maxScore || match.total_questions,
              percentage: match.test_snapshot?.percentage || match.accuracy,
              passed: match.test_snapshot?.passed || false,
              time_taken_seconds: match.time_taken,
              answers: match.test_snapshot?.answers || {},
            });
          }
        }
      } catch {
        // Supabase fetch failed — localStorage result is still available
      }
    }

    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="text-gray-600 dark:text-gray-400 text-sm">Loading results...</div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center flex-col gap-4">
        <div className="text-white text-lg">Result not found</div>
        <button onClick={() => navigate('/dashboard')} className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm">
          Back to Dashboard
        </button>
      </div>
    );
  }

  // Find the mock series from allMocks (covers both RA and MF tests)
  const series = allMocks.find(s => String(s.id) === String(result.test_id));
  const questions = series?.questions || [];

  const formatTime = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    if (h > 0) return `${h}h ${m}m ${sec}s`;
    return `${m}m ${sec}s`;
  };

  const filteredQuestions = questions.filter(q => {
    const userAnswer = result.answers[q.id];
    if (filter === 'correct') return userAnswer && userAnswer === q.correct;
    if (filter === 'incorrect') return userAnswer && userAnswer !== q.correct;
    if (filter === 'skipped') return !userAnswer;
    return true;
  });

  const accuracy = result.attempted > 0 ? ((result.correct / result.attempted) * 100).toFixed(1) : '0';

  const topicStats: Record<string, { correct: number; total: number }> = {};
  questions.forEach(q => {
    if (!topicStats[q.topic]) topicStats[q.topic] = { correct: 0, total: 0 };
    topicStats[q.topic].total++;
    if (result.answers[q.id] === q.correct) topicStats[q.topic].correct++;
  });

  const sortedTopics = Object.entries(topicStats)
    .sort((a, b) => (b[1].correct / b[1].total) - (a[1].correct / a[1].total));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-white">
      <title>Exam Results | SVEST</title>
      <meta name="robots" content="noindex, nofollow" />
      <link rel="canonical" href={`https://www.svest.in/results/${attemptId}`} />
      {/* Header */}
      <header className="bg-gray-100 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 sm:px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="SVEST" className="w-8 h-8 rounded-lg object-cover" />
            <span className="font-bold text-gray-900 dark:text-white">SVEST</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center gap-1.5 text-gray-600 dark:text-gray-400 hover:text-white text-sm px-3 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
            >
              <Home size={14} /> Dashboard
            </button>
            <button
              onClick={() => {
                const retakeParam = supabaseAttemptId ? `?retake=${supabaseAttemptId}` : '';
                navigate(`/exam/${result.test_id}${retakeParam}`);
              }}
              className="flex items-center gap-1.5 bg-blue-700 hover:bg-blue-600 text-white text-sm font-medium px-3 py-2 rounded-lg transition-colors"
            >
              <RotateCcw size={14} /> Retake
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Result Banner */}
        <div className={`rounded-2xl p-6 sm:p-8 mb-8 border ${
          result.passed
            ? 'bg-gradient-to-r from-green-950 to-teal-950 border-green-200 dark:border-green-800'
            : 'bg-gradient-to-r from-red-950 to-rose-950 border-red-200 dark:border-red-800'
        }`}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center flex-shrink-0 ${
              result.passed ? 'bg-green-200 dark:bg-green-800' : 'bg-red-200 dark:bg-red-800'
            }`}>
              {result.passed
                ? <Trophy size={36} className="text-green-700 dark:text-green-300" />
                : <XCircle size={36} className="text-red-700 dark:text-red-300" />
              }
            </div>
            <div className="flex-1">
              <div className={`text-xs font-bold uppercase tracking-widest mb-1 ${result.passed ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {result.passed ? 'Congratulations! You Passed' : 'Better Luck Next Time'}
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">{result.test_name}</h1>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Completed on {new Date(result.submitted_at).toLocaleDateString('en-IN', {
                  day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
                })}
              </p>
            </div>
            <div className="text-right">
              <div className={`text-5xl font-black ${result.passed ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>
                {result.percentage.toFixed(1)}%
              </div>
              <div className="text-gray-600 dark:text-gray-400 text-sm mt-1">Score: {result.score.toFixed(2)} / {result.max_score}</div>
              <div className={`text-xs mt-1 ${result.passed ? 'text-green-500' : 'text-red-500'}`}>
                Pass mark: {series?.passingPercentage}%
              </div>
            </div>
          </div>
        </div>

        {/* Score Breakdown */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
          {[
            { label: 'Correct', value: result.correct, icon: CheckCircle, color: 'text-green-600 dark:text-green-400', bg: 'bg-green-50 dark:bg-green-950 border-green-100 dark:border-green-900' },
            { label: 'Incorrect', value: result.incorrect, icon: XCircle, color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-950 border-red-100 dark:border-red-900' },
            { label: 'Skipped', value: result.skipped, icon: MinusCircle, color: 'text-gray-600 dark:text-gray-400', bg: 'bg-gray-200 dark:bg-gray-800 border-gray-300 dark:border-gray-700' },
            { label: 'Attempted', value: result.attempted, icon: BookOpen, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-950 border-blue-100 dark:border-blue-900' },
            { label: 'Accuracy', value: `${accuracy}%`, icon: BarChart2, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-950 border-amber-100 dark:border-amber-900' },
            { label: 'Time Taken', value: formatTime(result.time_taken_seconds), icon: Clock, color: 'text-teal-600 dark:text-teal-400', bg: 'bg-teal-50 dark:bg-teal-950 border-teal-100 dark:border-teal-900' },
          ].map((item) => (
            <div key={item.label} className={`border rounded-xl p-4 ${item.bg}`}>
              <item.icon size={16} className={`${item.color} mb-2`} />
              <div className={`text-xl font-bold ${item.color}`}>{item.value}</div>
              <div className="text-gray-500 text-xs mt-0.5">{item.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Score bar chart */}
          <div className="lg:col-span-2 bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5">
            <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
              <BarChart2 size={16} className="text-blue-600 dark:text-blue-400" />
              Score Breakdown
            </h2>
            <div className="space-y-3">
              {[
                { label: 'Correct', count: result.correct, total: result.total_questions, color: 'bg-green-500' },
                { label: 'Incorrect', count: result.incorrect, total: result.total_questions, color: 'bg-red-500' },
                { label: 'Skipped', count: result.skipped, total: result.total_questions, color: 'bg-gray-600' },
              ].map(item => (
                <div key={item.label}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-gray-600 dark:text-gray-400">{item.label}</span>
                    <span className="text-white font-medium">{item.count} / {item.total} ({((item.count / item.total) * 100).toFixed(1)}%)</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2.5">
                    <div
                      className={`h-2.5 rounded-full ${item.color} transition-all duration-700`}
                      style={{ width: `${(item.count / item.total) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Marking scheme */}
            <div className="mt-5 pt-4 border-t border-gray-200 dark:border-gray-800 grid grid-cols-3 gap-3 text-center text-xs text-gray-600 dark:text-gray-400">
              <div className="bg-green-50 dark:bg-green-950 rounded-lg p-3">
                <div className="text-green-600 dark:text-green-400 font-bold text-base">+{series?.marksPerQuestion || 1}</div>
                <div>Per Correct</div>
              </div>
              <div className="bg-red-50 dark:bg-red-950 rounded-lg p-3">
                <div className="text-red-600 dark:text-red-400 font-bold text-base">-{series?.negativeMarking || 0.25}</div>
                <div>Per Wrong</div>
              </div>
              <div className="bg-gray-200 dark:bg-gray-800 rounded-lg p-3">
                <div className="text-gray-600 dark:text-gray-400 font-bold text-base">0</div>
                <div>Per Skip</div>
              </div>
            </div>
          </div>

          {/* Topic Performance */}
          <div className="bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5">
            <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
              <TrendingUp size={16} className="text-blue-600 dark:text-blue-400" />
              Topic Performance
            </h2>
            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {sortedTopics.map(([topic, stats]) => {
                const pct = (stats.correct / stats.total) * 100;
                return (
                  <div key={topic}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600 dark:text-gray-400 truncate max-w-36">{topic}</span>
                      <span className={`font-medium ml-2 flex-shrink-0 ${pct >= 60 ? 'text-green-600 dark:text-green-400' : pct >= 40 ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400'}`}>
                        {stats.correct}/{stats.total}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full ${pct >= 60 ? 'bg-green-500' : pct >= 40 ? 'bg-amber-500' : 'bg-red-500'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Question Review */}
        <div className="bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl">
          <div className="p-5 border-b border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-white font-semibold flex items-center gap-2">
              <BookOpen size={16} className="text-blue-600 dark:text-blue-400" />
              Detailed Review
            </h2>
            <div className="flex gap-2 flex-wrap">
              {(['all', 'correct', 'incorrect', 'skipped'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`text-xs px-3 py-1.5 rounded-lg font-medium capitalize transition-colors ${
                    filter === f
                      ? 'bg-blue-700 text-white'
                      : 'bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-700'
                  }`}
                >
                  {f === 'all' ? `All (${questions.length})` :
                   f === 'correct' ? `Correct (${result.correct})` :
                   f === 'incorrect' ? `Wrong (${result.incorrect})` :
                   `Skipped (${result.skipped})`}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-gray-200 dark:divide-gray-800">
            {filteredQuestions.map((q, idx) => {
              const userAnswer = result.answers[q.id];
              const isCorrect = userAnswer === q.correct;
              const isSkipped = !userAnswer;
              const isExpanded = expandedQuestion === q.id;

              return (
                <div key={q.id} className="p-4 sm:p-5">
                  <div
                    className="flex items-start gap-3 cursor-pointer"
                    onClick={() => setExpandedQuestion(isExpanded ? null : q.id)}
                  >
                    <div className="flex-shrink-0 mt-0.5">
                      {isSkipped ? (
                        <MinusCircle size={18} className="text-gray-500" />
                      ) : isCorrect ? (
                        <CheckCircle size={18} className="text-green-500" />
                      ) : (
                        <XCircle size={18} className="text-red-500" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-gray-500 text-xs mr-2">Q{idx + 1}.</span>
                          <span className="text-sm text-gray-800 dark:text-gray-200 leading-relaxed">{q.text}</span>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                          {!isSkipped && (
                            <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                              isCorrect ? 'bg-green-50 dark:bg-green-950 text-green-600 dark:text-green-400' : 'bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400'
                            }`}>
                              {isCorrect ? `+${series?.marksPerQuestion}` : `-${series?.negativeMarking}`}
                            </span>
                          )}
                          {isExpanded ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
                        </div>
                      </div>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="mt-4 ml-7 space-y-2">
                      {q.options.map(opt => {
                        const isUserChoice = userAnswer === opt.id;
                        const isRightAnswer = q.correct === opt.id;
                        return (
                          <div
                            key={opt.id}
                            className={`flex items-start gap-2 p-3 rounded-lg text-sm ${
                              isRightAnswer
                                ? 'bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-200'
                                : isUserChoice && !isRightAnswer
                                ? 'bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
                                : 'bg-gray-200 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-400'
                            }`}
                          >
                            <span className="font-bold flex-shrink-0">{opt.id}.</span>
                            <span>{opt.text}</span>
                            {isRightAnswer && <CheckCircle size={14} className="text-green-600 dark:text-green-400 ml-auto flex-shrink-0" />}
                            {isUserChoice && !isRightAnswer && <XCircle size={14} className="text-red-600 dark:text-red-400 ml-auto flex-shrink-0" />}
                          </div>
                        );
                      })}
                      <div className="bg-blue-50 dark:bg-blue-950 border border-blue-100 dark:border-blue-900 rounded-lg p-3 mt-2">
                        <div className="text-blue-600 dark:text-blue-400 font-semibold text-xs mb-1">Explanation</div>
                        <p className="text-blue-800 dark:text-blue-200 text-xs leading-relaxed">{q.explanation}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom actions */}
        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex-1 flex items-center justify-center gap-2 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-medium py-3 rounded-xl transition-colors text-sm"
          >
            <Home size={16} /> Back to Dashboard
          </button>
          <button
            onClick={() => {
              const retakeParam = supabaseAttemptId ? `?retake=${supabaseAttemptId}` : '';
              navigate(`/exam/${result.test_id}${retakeParam}`);
            }}
            className="flex-1 flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-600 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
          >
            <RotateCcw size={16} /> Retake This Test
          </button>
        </div>
      </div>
    </div>
  );
}
