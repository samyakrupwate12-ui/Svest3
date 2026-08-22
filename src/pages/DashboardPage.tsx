import { useState, useEffect } from 'react';

import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { testSeries } from '../data/questions';
import { mocks } from '../data/mockList';
import { LogOut, Clock, BookOpen, Award, ChevronRight, ChevronDown, ChartBar as BarChart2, CircleCheck as CheckCircle, Circle as XCircle, Target, User } from 'lucide-react';

interface Attempt {
  id: string;
  test_id: string;
  test_name: string;
  submitted_at: string;
  score: number;
  max_score: number;
  percentage: number;
  passed: boolean;
  correct: number;
  incorrect: number;
  total_questions: number;
  time_taken_seconds: number;
}

export default function DashboardPage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [loading, setLoading] = useState(true);
  const [profileName, setProfileName] = useState('');
  const [expandedCategory, setExpandedCategory] = useState<'ra' | 'mf' | null>(null);

  useEffect(() => {
    if (!user) return;

    setProfileName(user.fullName || user.email || 'Aspirant');

    const savedAttempts = localStorage.getItem('svest_attempts');

    try {
      if (savedAttempts) setAttempts(JSON.parse(savedAttempts));
      else setAttempts([]);
    } catch {
      setAttempts([]);
    }

    setLoading(false);
  }, [user]);

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  const bestScore = attempts.length > 0 ? Math.max(...attempts.map(a => a.percentage)) : 0;
  const totalAttempts = attempts.length;
  const avgScore = attempts.length > 0 ? attempts.reduce((sum, a) => sum + a.percentage, 0) / attempts.length : 0;

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m`;
  };

  const toggleCategory = (category: 'ra' | 'mf') => {
    setExpandedCategory((prev) => (prev === category ? null : category));
  };

  // Renders one mock test card. Shared by both the RA and MF sections below
  // so the design/behavior stays identical to the original single-list version.
  const renderMockCard = (series: any) => {
    const attemptsFor = attempts.filter(
      (a) => a.test_id === series.id
    );

    const best = attemptsFor.length > 0
      ? Math.max(...attemptsFor.map(a => a.percentage))
      : null;

    return (
      <div
        key={series.id}
        className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 hover:border-blue-300 dark:hover:border-blue-700 transition-all shadow-sm dark:shadow-none"
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-gray-900 dark:text-white font-semibold">
              {series.name}
            </h3>

            <p className="text-gray-500 dark:text-gray-500 text-sm mt-1">
              {series.description}
            </p>

            <div className="flex gap-4 text-xs text-gray-500 dark:text-gray-400 mt-3">
              <span>⏱ {series.duration} mins</span>
              <span>📚 {series.totalQuestions} Questions</span>
              <span>🎯 Pass: {series.passingPercentage}%</span>
              {series.negativeMarking > 0 && (
                <span>❌ Negative: {series.negativeMarking}</span>
              )}
            </div>

            {best !== null && (
              <div className="text-green-600 dark:text-green-400 text-xs mt-2">
                Best Score: {best.toFixed(1)}%
              </div>
            )}
          </div>

          <button
            onClick={() => navigate(`/exam/${series.id}`)}
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold"
          >
            Start Test
          </button>
        </div>
      </div>
    );
  };

  // Renders a clickable category header card (RA or MF). Clicking it
  // toggles whether that category's mock list is shown beneath it.
  const renderCategoryHeader = (
    category: 'ra' | 'mf',
    emoji: string,
    title: string,
    count: number
  ) => {
    const isExpanded = expandedCategory === category;

    return (
      <button
        onClick={() => toggleCategory(category)}
        className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 flex items-center justify-between hover:border-blue-300 dark:hover:border-blue-700 transition-all text-left shadow-sm dark:shadow-none"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{emoji}</span>
          <div>
            <h3 className="text-gray-900 dark:text-white font-semibold">{title}</h3>
            <p className="text-gray-500 dark:text-gray-500 text-xs mt-0.5">{count} mock{count !== 1 ? 's' : ''}</p>
          </div>
        </div>
        {isExpanded ? (
          <ChevronDown size={20} className="text-gray-400 dark:text-gray-400" />
        ) : (
          <ChevronRight size={20} className="text-gray-400 dark:text-gray-400" />
        )}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors">
      <title>NISM Dashboard | SVEST</title>
      <meta name="robots" content="noindex, nofollow" />
      <link rel="canonical" href="https://www.svest.in/dashboard" />
      <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="SVEST" className="w-9 h-9 rounded-xl object-cover" />
            <span className="font-bold text-gray-900 dark:text-white text-lg">SVEST</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
              <User size={14} />
              <span>{profileName || user?.email}</span>
            </div>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors text-sm px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <LogOut size={15} />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            Welcome back, {profileName ? profileName.split(' ')[0] : 'Aspirant'}
          </h1>
          <p className="text-gray-500 dark:text-gray-400">Track your preparation and attempt mock tests</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Tests Attempted', value: totalAttempts, icon: BookOpen, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-950' },
            { label: 'Best Score', value: `${bestScore.toFixed(1)}%`, icon: Award, color: 'text-green-600 dark:text-green-400', bg: 'bg-green-50 dark:bg-green-950' },
            { label: 'Avg Score', value: `${avgScore.toFixed(1)}%`, icon: BarChart2, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-950' },
            { label: 'Pass Rate', value: totalAttempts > 0 ? `${((attempts.filter(a => a.passed).length / totalAttempts) * 100).toFixed(0)}%` : '—', icon: Target, color: 'text-teal-600 dark:text-teal-400', bg: 'bg-teal-50 dark:bg-teal-950' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 shadow-sm dark:shadow-none">
              <div className={`w-10 h-10 ${stat.bg} rounded-lg flex items-center justify-center mb-3`}>
                <stat.icon size={18} className={stat.color} />
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
              <div className="text-gray-500 dark:text-gray-500 text-xs">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <BookOpen size={18} className="text-blue-600 dark:text-blue-400" />
              Available Mock Tests
            </h2>

            <div className="space-y-4">
              {/* NISM Research Analyst category */}
              <div>
                {renderCategoryHeader('ra', '📈', 'NISM Research Analyst', testSeries.length)}
                {expandedCategory === 'ra' && (
                  <div className="space-y-4 mt-4 pl-2">
                    {testSeries.map((series) => renderMockCard(series))}
                  </div>
                )}
              </div>

              {/* NISM Mutual Fund category */}
              <div>
                {renderCategoryHeader('mf', '📊', 'NISM Mutual Fund', mocks.length)}
                {expandedCategory === 'mf' && (
                  <div className="space-y-4 mt-4 pl-2">
                    {mocks.map((series) => renderMockCard(series))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <BarChart2 size={18} className="text-blue-600 dark:text-blue-400" />
              Recent Attempts
            </h2>

            {loading ? (
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-8 text-center shadow-sm dark:shadow-none">
                <p className="text-gray-500 dark:text-gray-500 text-sm">Loading...</p>
              </div>
            ) : attempts.length === 0 ? (
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-8 text-center shadow-sm dark:shadow-none">
                <BookOpen size={32} className="text-gray-400 dark:text-gray-600 mx-auto mb-3" />
                <p className="text-gray-500 dark:text-gray-500 text-sm">No attempts yet</p>
                <p className="text-gray-400 dark:text-gray-600 text-xs mt-1">Start a test to see your history</p>
              </div>
            ) : (
              <div className="space-y-3">
                {attempts.map((attempt) => (
                  <div
                    key={attempt.id}
                    className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4 cursor-pointer hover:border-gray-300 dark:hover:border-gray-600 transition-colors shadow-sm dark:shadow-none"
                    onClick={() => navigate(`/results/${attempt.id}`)}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-gray-900 dark:text-white text-xs font-medium leading-tight flex-1">{attempt.test_name}</span>
                      {attempt.passed ? (
                        <span className="flex items-center gap-1 text-green-600 dark:text-green-400 text-xs flex-shrink-0">
                          <CheckCircle size={12} /> Pass
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-red-600 dark:text-red-400 text-xs flex-shrink-0">
                          <XCircle size={12} /> Fail
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <span className={`text-xl font-bold ${attempt.passed ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                        {attempt.percentage.toFixed(1)}%
                      </span>
                      <span className="text-gray-500 dark:text-gray-500 text-xs flex items-center gap-1">
                        <Clock size={10} />
                        {formatTime(attempt.time_taken_seconds)}
                      </span>
                    </div>

                    <div className="mt-2 w-full bg-gray-200 dark:bg-gray-800 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full ${attempt.passed ? 'bg-green-500' : 'bg-red-500'}`}
                        style={{ width: `${Math.min(attempt.percentage, 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}