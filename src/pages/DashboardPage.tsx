import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { testSeries } from '../data/questions';
import { TrendingUp, LogOut, Clock, BookOpen, Award, ChevronRight, ChartBar as BarChart2, CircleCheck as CheckCircle, Circle as XCircle, Target, User } from 'lucide-react';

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

  useEffect(() => {
    if (!user) return;
    Promise.all([fetchAttempts(), fetchProfile()]);
  }, [user]);

  const fetchProfile = async () => {
    if (!user) return;
    const { data } = await supabase
      .from('profiles')
      .select('full_name')
      .eq('id', user.id)
      .maybeSingle();
    if (data) setProfileName(data.full_name);
  };

  const fetchAttempts = async () => {
    if (!user) return;
    const { data } = await supabase
      .from('test_attempts')
      .select('*')
      .eq('user_id', user.id)
      .not('submitted_at', 'is', null)
      .order('submitted_at', { ascending: false })
      .limit(10);
    setAttempts(data || []);
    setLoading(false);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  const bestScore = attempts.length > 0 ? Math.max(...attempts.map(a => a.percentage)) : 0;
  const totalAttempts = attempts.length;
  const avgScore = attempts.length > 0
    ? (attempts.reduce((sum, a) => sum + a.percentage, 0) / attempts.length)
    : 0;

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m`;
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Navbar */}
      <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
              <TrendingUp size={18} className="text-white" />
            </div>
            <span className="font-bold text-white text-lg">SVEST</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-gray-400 text-sm">
              <User size={14} />
              <span>{profileName || user?.email}</span>
            </div>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm px-3 py-2 rounded-lg hover:bg-gray-800"
            >
              <LogOut size={15} />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-1">
            Welcome back, {profileName ? profileName.split(' ')[0] : 'Aspirant'}
          </h1>
          <p className="text-gray-400">Track your preparation and attempt mock tests</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Tests Attempted', value: totalAttempts, icon: BookOpen, color: 'text-blue-400', bg: 'bg-blue-950' },
            { label: 'Best Score', value: `${bestScore.toFixed(1)}%`, icon: Award, color: 'text-green-400', bg: 'bg-green-950' },
            { label: 'Avg Score', value: `${avgScore.toFixed(1)}%`, icon: BarChart2, color: 'text-amber-400', bg: 'bg-amber-950' },
            { label: 'Pass Rate', value: totalAttempts > 0 ? `${((attempts.filter(a => a.passed).length / totalAttempts) * 100).toFixed(0)}%` : '—', icon: Target, color: 'text-teal-400', bg: 'bg-teal-950' },
          ].map((stat) => (
            <div key={stat.label} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <div className={`w-10 h-10 ${stat.bg} rounded-lg flex items-center justify-center mb-3`}>
                <stat.icon size={18} className={stat.color} />
              </div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-gray-500 text-xs">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Available Tests */}
          <div className="lg:col-span-2">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <BookOpen size={18} className="text-blue-400" />
              Available Mock Tests
            </h2>
            <div className="space-y-3">
              {testSeries.map((series) => {
                const attempts_for = attempts.filter(a => a.test_id === series.id);
                const best = attempts_for.length > 0 ? Math.max(...attempts_for.map(a => a.percentage)) : null;

                return (
                  <div
                    key={series.id}
                    className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-blue-700 transition-all group"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <h3 className="font-semibold text-white text-sm group-hover:text-blue-300 transition-colors">
                            {series.name}
                          </h3>
                          {best !== null && (
                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${best >= series.passingPercentage ? 'bg-green-950 text-green-400' : 'bg-red-950 text-red-400'}`}>
                              Best: {best.toFixed(1)}%
                            </span>
                          )}
                        </div>
                        <p className="text-gray-500 text-xs mb-4 leading-relaxed">{series.description}</p>
                        <div className="flex flex-wrap gap-4 text-xs text-gray-400">
                          <span className="flex items-center gap-1"><Clock size={12} />{series.duration} mins</span>
                          <span className="flex items-center gap-1"><BookOpen size={12} />{series.totalQuestions} questions</span>
                          <span className="flex items-center gap-1"><Target size={12} />Pass: {series.passingPercentage}%</span>
                          <span className="flex items-center gap-1"><XCircle size={12} />-{series.negativeMarking * 100}% penalty</span>
                        </div>
                      </div>
                      <button
                        onClick={() => navigate(`/exam/${series.id}`)}
                        className="flex-shrink-0 flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors"
                      >
                        Start Test
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent History */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <BarChart2 size={18} className="text-blue-400" />
              Recent Attempts
            </h2>
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl p-4 animate-pulse">
                    <div className="h-3 bg-gray-700 rounded w-3/4 mb-2" />
                    <div className="h-3 bg-gray-700 rounded w-1/2" />
                  </div>
                ))}
              </div>
            ) : attempts.length === 0 ? (
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 text-center">
                <BookOpen size={32} className="text-gray-600 mx-auto mb-3" />
                <p className="text-gray-500 text-sm">No attempts yet</p>
                <p className="text-gray-600 text-xs mt-1">Start a test to see your history</p>
              </div>
            ) : (
              <div className="space-y-3">
                {attempts.map((attempt) => (
                  <div
                    key={attempt.id}
                    className="bg-gray-900 border border-gray-800 rounded-xl p-4 cursor-pointer hover:border-gray-600 transition-colors"
                    onClick={() => navigate(`/results/${attempt.id}`)}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-white text-xs font-medium leading-tight flex-1">{attempt.test_name}</span>
                      {attempt.passed ? (
                        <span className="flex items-center gap-1 text-green-400 text-xs flex-shrink-0">
                          <CheckCircle size={12} /> Pass
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-red-400 text-xs flex-shrink-0">
                          <XCircle size={12} /> Fail
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={`text-xl font-bold ${attempt.passed ? 'text-green-400' : 'text-red-400'}`}>
                        {attempt.percentage.toFixed(1)}%
                      </span>
                      <span className="text-gray-500 text-xs flex items-center gap-1">
                        <Clock size={10} />
                        {formatTime(attempt.time_taken_seconds)}
                      </span>
                    </div>
                    <div className="mt-2 w-full bg-gray-800 rounded-full h-1.5">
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
