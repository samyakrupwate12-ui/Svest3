import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { testSeries } from '../data/questions';
import { mocks as mfMocks } from '../data/mockList';
import { fetchUserAccess, type UserAccessResponse } from '../services/billingService';
import PricingModal from '../components/billing/PricingModal';
import {
  LogOut,
  Clock,
  BookOpen,
  Award,
  ChevronRight,
  ChevronDown,
  ChartBar as BarChart2,
  CircleCheck as CheckCircle,
  Circle as XCircle,
  Target,
  User,
  Lock,
  Sparkles,
  Zap,
  RotateCcw
} from 'lucide-react';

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
  const [expandedCategory, setExpandedCategory] = useState<'ra' | 'mf' | 'ia' | null>('ra');
  const [access, setAccess] = useState<UserAccessResponse | null>(null);
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);
  const [selectedCertificationForModal, setSelectedCertificationForModal] = useState<string | undefined>(undefined);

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

    fetchUserAccess().then((userAccess) => {
      setAccess(userAccess);
      setLoading(false);
    });
  }, [user]);

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  const bestScore = attempts.length > 0 ? Math.max(...attempts.map((a) => a.percentage)) : 0;
  const totalAttempts = attempts.length;
  const avgScore = attempts.length > 0 ? attempts.reduce((sum, a) => sum + a.percentage, 0) / attempts.length : 0;

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m`;
  };

  const toggleCategory = (category: 'ra' | 'mf' | 'ia') => {
    setExpandedCategory((prev) => (prev === category ? null : category));
  };

  // Group mocks into the 3 certifications (5 mocks each)
  const raMocks = testSeries.filter((s) => s.id.startsWith('nism-ra')).slice(0, 5);
  const mfdMocks = mfMocks.slice(0, 5);
  const iaMocks = testSeries.filter((s) => s.id.startsWith('nism-ia')).slice(0, 5);

  const certificationsConfig = [
    {
      key: 'ra' as const,
      scope: 'nism-series-xv',
      planId: 'nism-series-xv-90d',
      emoji: '📈',
      title: 'NISM Series XV: Research Analyst',
      shortTitle: 'Research Analyst',
      mocks: raMocks,
      freeMockId: 'nism-ra'
    },
    {
      key: 'mf' as const,
      scope: 'nism-series-va',
      planId: 'nism-series-va-90d',
      emoji: '📊',
      title: 'NISM Series V-A: Mutual Fund Distributor',
      shortTitle: 'Mutual Fund Distributor',
      mocks: mfdMocks,
      freeMockId: 'mf-mock-1'
    },
    {
      key: 'ia' as const,
      scope: 'nism-series-xa',
      planId: 'nism-series-xa-90d',
      emoji: '💼',
      title: 'NISM Series X-A: Investment Adviser',
      shortTitle: 'Investment Adviser',
      mocks: iaMocks,
      freeMockId: 'nism-ia'
    }
  ];

  const checkMockUnlocked = (mockId: string, certScope: string) => {
    // 1. Designated free mocks are free for signed-in users
    if (
      mockId === 'nism-ra' ||
      mockId === 'mf-mock-1' ||
      mockId === 'nism-ia'
    ) {
      return true;
    }
    // 2. All-NISM Bundle unlocks all
    if (access?.nismBundleActive) return true;
    // 3. Single certification unlocks all 5 mocks for that cert
    if (access?.nismGrants[certScope]?.active) return true;

    return false;
  };

  const renderMockCard = (series: any, certScope: string, freeMockId: string) => {
    const isFree = series.id === freeMockId;
    const isUnlocked = checkMockUnlocked(series.id, certScope);

    const attemptsFor = attempts.filter((a) => a.test_id === series.id);
    const best = attemptsFor.length > 0 ? Math.max(...attemptsFor.map((a) => a.percentage)) : null;

    return (
      <div
        key={series.id}
        className={`border rounded-xl p-5 transition-all shadow-sm ${
          isUnlocked
            ? 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 hover:border-blue-300 dark:hover:border-blue-700'
            : 'bg-gray-50/60 dark:bg-gray-900/40 border-gray-200 dark:border-gray-800/80 opacity-90'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1.5">
              <h3 className="text-gray-900 dark:text-white font-semibold text-base">
                {series.name}
              </h3>
              {isFree ? (
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                  Free Mock
                </span>
              ) : isUnlocked ? (
                <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded-full border border-blue-200 dark:border-blue-800">
                  Unlocked
                </span>
              ) : (
                <span className="text-[10px] font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Lock size={10} /> Premium
                </span>
              )}
            </div>

            <p className="text-gray-500 dark:text-gray-400 text-xs mt-1 leading-relaxed">
              {series.description}
            </p>

            <div className="flex flex-wrap gap-3 text-xs text-gray-500 dark:text-gray-400 mt-3">
              <span>⏱ {series.duration} mins</span>
              <span>📚 {series.totalQuestions} Questions</span>
              <span>🎯 Pass: {series.passingPercentage}%</span>
              {series.negativeMarking > 0 && <span>❌ Negative: {series.negativeMarking}</span>}
            </div>

            {best !== null && (
              <div className="text-green-600 dark:text-green-400 text-xs mt-2 font-medium">
                Best Score: {best.toFixed(1)}%
              </div>
            )}
          </div>

          <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center shrink-0">
            {isUnlocked ? (
              <button
                onClick={() => navigate(`/exam/${series.id}`)}
                className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition-colors shadow-sm"
              >
                {isFree ? 'Start Free Mock' : 'Start Test'}
              </button>
            ) : (
              <button
                onClick={() => {
                  setSelectedCertificationForModal(certScope);
                  setIsPricingModalOpen(true);
                }}
                className="bg-slate-900 dark:bg-slate-100 hover:bg-blue-600 text-white dark:text-slate-900 dark:hover:text-white px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition-colors flex items-center gap-1.5"
              >
                <Lock size={12} /> Unlock (₹149)
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-950 text-gray-900 dark:text-white transition-colors">
      <title>NISM Dashboard | SVEST</title>
      <meta name="robots" content="noindex, nofollow" />
      <link rel="canonical" href="https://www.svest.in/dashboard" />

      {/* Navigation */}
      <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/select')}
              className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mr-2"
            >
              ← Tracks
            </button>
            <img src="/logo.png" alt="SVEST" className="w-8 h-8 rounded-xl object-cover" />
            <span className="font-bold text-gray-900 dark:text-white text-base">SVEST NISM</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/account')}
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800"
            >
              <User size={13} />
              <span>Account & Plans</span>
            </button>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white text-xs px-3 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <LogOut size={13} />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Welcome Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
              Welcome back, {profileName ? profileName.split(' ')[0] : 'Aspirant'}
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mt-1">
              Prepare for SEBI NISM certifications with exam-standard mock tests
            </p>
          </div>
          <button
            onClick={() => {
              setSelectedCertificationForModal(undefined);
              setIsPricingModalOpen(true);
            }}
            className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center gap-2 cursor-pointer shadow-sm"
          >
            <Sparkles size={14} /> View NISM Plans
          </button>
        </div>

        {/* All-NISM Bundle Highlight Card */}
        <div className="mb-8 border-2 border-indigo-500/60 dark:border-indigo-600/70 bg-gradient-to-r from-indigo-50/80 via-white to-purple-50/60 dark:from-indigo-950/40 dark:via-gray-900 dark:to-purple-950/30 rounded-2xl p-6 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-600 text-white mb-2.5">
              <Zap size={13} /> All-Certification Bundle
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Get Complete Access to All 3 Certifications (15 Mocks Total)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 max-w-2xl leading-relaxed">
              Unlock all 5 Research Analyst mocks, 5 Mutual Fund mocks, and 5 Investment Adviser mocks for 180 days.
              One-time payment of ₹349. No automatic renewal.
            </p>
          </div>
          <div className="flex sm:flex-col items-center sm:items-end justify-between shrink-0">
            <div className="text-right">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">₹349</span>
              <span className="text-xs text-slate-500 block">/ 180 days</span>
            </div>
            <button
              onClick={() => {
                setSelectedCertificationForModal(undefined);
                setIsPricingModalOpen(true);
              }}
              className="mt-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs cursor-pointer shadow-md transition-colors"
            >
              {access?.nismBundleActive ? 'Renew Bundle' : 'Buy All-NISM Bundle'}
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Tests Attempted', value: totalAttempts, icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-950/60' },
            { label: 'Best Score', value: `${bestScore.toFixed(1)}%`, icon: Award, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-950/60' },
            { label: 'Avg Score', value: `${avgScore.toFixed(1)}%`, icon: BarChart2, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-950/60' },
            { label: 'Pass Rate', value: totalAttempts > 0 ? `${((attempts.filter((a) => a.passed).length / totalAttempts) * 100).toFixed(0)}%` : '—', icon: Target, color: 'text-teal-600', bg: 'bg-teal-50 dark:bg-teal-950/60' }
          ].map((stat) => (
            <div key={stat.label} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 shadow-sm">
              <div className={`w-9 h-9 ${stat.bg} rounded-lg flex items-center justify-center mb-2.5`}>
                <stat.icon size={17} className={stat.color} />
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-0.5">{stat.value}</div>
              <div className="text-gray-500 text-xs">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Main Content Layout */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Mock Test Sections */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <BookOpen size={18} className="text-blue-600 dark:text-blue-400" />
              NISM Certifications & Mock Tests (15 Total)
            </h2>

            {certificationsConfig.map((cert) => {
              const isExpanded = expandedCategory === cert.key;
              const hasActiveGrant = access?.nismBundleActive || access?.nismGrants[cert.scope]?.active;

              return (
                <div key={cert.key} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm">
                  {/* Category Header Card */}
                  <div
                    onClick={() => toggleCategory(cert.key)}
                    className="p-5 flex items-center justify-between cursor-pointer hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="text-3xl">{cert.emoji}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-gray-900 dark:text-white font-bold text-base">{cert.title}</h3>
                          {hasActiveGrant ? (
                            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">
                              Active
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold text-blue-600 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded-full">
                              Mock 1 Free
                            </span>
                          )}
                        </div>
                        <p className="text-gray-500 text-xs mt-0.5">
                          5 mocks total • 1 Free + 4 Premium • ₹149 for 90 days
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {isExpanded ? (
                        <ChevronDown size={20} className="text-gray-400" />
                      ) : (
                        <ChevronRight size={20} className="text-gray-400" />
                      )}
                    </div>
                  </div>

                  {/* Expanded Mock List */}
                  {isExpanded && (
                    <div className="p-5 pt-0 space-y-3 border-t border-gray-100 dark:border-gray-800/80">
                      <div className="flex items-center justify-between py-2 text-xs text-slate-500">
                        <span>Showing all 5 mock tests for {cert.shortTitle}</span>
                        {!hasActiveGrant && (
                          <button
                            onClick={() => {
                              setSelectedCertificationForModal(cert.scope);
                              setIsPricingModalOpen(true);
                            }}
                            className="text-blue-600 dark:text-blue-400 font-bold hover:underline"
                          >
                            Unlock all 5 mocks for ₹149 &rarr;
                          </button>
                        )}
                      </div>

                      {cert.mocks.map((mock) => renderMockCard(mock, cert.scope, cert.freeMockId))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Recent Attempts Sidebar */}
          <div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <BarChart2 size={18} className="text-blue-600 dark:text-blue-400" />
              Recent Attempts
            </h2>

            {loading ? (
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-8 text-center shadow-sm">
                <p className="text-gray-500 text-sm">Loading attempts...</p>
              </div>
            ) : attempts.length === 0 ? (
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-8 text-center shadow-sm">
                <BookOpen size={30} className="text-gray-300 dark:text-gray-600 mx-auto mb-2" />
                <p className="text-gray-500 text-sm font-semibold">No attempts yet</p>
                <p className="text-gray-400 text-xs mt-1">Start a free mock test to begin</p>
              </div>
            ) : (
              <div className="space-y-3">
                {attempts.slice(0, 8).map((attempt) => (
                  <div
                    key={attempt.id}
                    className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4 cursor-pointer hover:border-blue-300 dark:hover:border-blue-700 transition-colors shadow-sm"
                    onClick={() => navigate(`/results/${attempt.id}`)}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <span className="text-gray-900 dark:text-white text-xs font-semibold leading-tight line-clamp-1">
                        {attempt.test_name}
                      </span>
                      {attempt.passed ? (
                        <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold shrink-0">
                          <CheckCircle size={11} /> Pass
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-rose-600 dark:text-rose-400 text-[11px] font-bold shrink-0">
                          <XCircle size={11} /> Fail
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className={`font-extrabold ${attempt.passed ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {attempt.percentage.toFixed(1)}%
                      </span>
                      <span className="text-gray-400 text-[11px] flex items-center gap-1">
                        <Clock size={10} /> {formatTime(attempt.time_taken_seconds)}
                      </span>
                    </div>

                    <div className="mt-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full ${attempt.passed ? 'bg-emerald-500' : 'bg-rose-500'}`}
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

      <PricingModal
        isOpen={isPricingModalOpen}
        onClose={() => setIsPricingModalOpen(false)}
        category="nism"
        selectedCertification={selectedCertificationForModal}
        userAccess={access}
        onSuccess={() => fetchUserAccess().then(setAccess)}
      />
    </div>
  );
}