import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import DayGrid from '../../components/CAT/DayGrid';
import CatNavHeader from '../../components/CAT/CatNavHeader';
import { useCatProgress } from '../../hooks/useCatProgress';
import { Flame, Target, BookOpen, Archive, Sparkles, Zap, ShieldCheck } from 'lucide-react';
import type { DayMeta } from '../../types/cat';
import { useAuth } from '../../contexts/AuthContext';
import { fetchUserAccess, type UserAccessResponse } from '../../services/billingService';
import PricingModal from '../../components/billing/PricingModal';

export default function CatDashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { schedule, streak, totalSolved, overallAccuracy } = useCatProgress();
  const [access, setAccess] = useState<UserAccessResponse | null>(null);
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);

  useEffect(() => {
    fetchUserAccess().then(setAccess);
  }, [user]);

  const completed = schedule.days.filter((d) => d.status === 'completed').length;
  const progressPct = Math.round((completed / schedule.totalDays) * 100);
  const current = schedule.days.find((d) => d.status === 'current');

  const handleDayClick = (day: DayMeta) => {
    // completed days open in read-only review mode; today opens live
    navigate(`/cat/sprint/${day.day}${day.status === 'completed' ? '?review=1' : ''}`);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors">
        <title>CAT Daily Sprint | Daily CAT Practice | SVEST</title>
        <meta name="description" content="Practise CAT questions regularly with SVEST Daily Sprint. Build a consistent CAT preparation routine across the key CAT sections." />
        <link rel="canonical" href="https://www.svest.in/cat" />
        <Navbar title="CAT Daily Sprint" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-20">
          {/* Hero Section */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="bg-blue-50 dark:bg-blue-950 text-blue-750 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
              Daily Practice Program
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mt-6 mb-6 leading-tight">
              CAT Daily Sprint – Daily CAT Practice
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg leading-relaxed mb-8">
              Build consistency, improve speed, and master exam-level questions across VARC, DILR, and QA. Every single day, a new timed practice set unlocks.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => navigate('/login')}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-3.5 rounded-xl transition-colors text-sm shadow-md cursor-pointer"
              >
                Sign Up to Start Sprint
              </button>
              <button
                onClick={() => navigate('/cat/pyqs')}
                className="w-full sm:w-auto bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-medium px-8 py-3.5 rounded-xl transition-colors text-sm cursor-pointer"
              >
                Browse CAT PYQs
              </button>
            </div>
          </div>

          {/* Section Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              {
                title: 'VARC Section',
                desc: '4 questions daily. Contains high-quality Reading Comprehension (RC) sets or Verbal Ability (VA) questions to build reading speed and accurate comprehension.',
                emoji: '📚'
              },
              {
                title: 'DILR Section',
                desc: '1 complete set (4 questions) daily. Logical reasoning caselets and data interpretation arrangements with detailed logic walkthroughs.',
                emoji: '📊'
              },
              {
                title: 'Quantitative Ability (QA)',
                desc: '8 questions daily. Covers Arithmetic, Algebra, Geometry, and Number Systems with accurate shortcuts and formulas.',
                emoji: '📐'
              }
            ].map((sec) => (
              <div key={sec.title} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm">
                <span className="text-2xl mb-4 block">{sec.emoji}</span>
                <h3 className="text-gray-950 dark:text-white font-bold text-lg mb-2">{sec.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed">{sec.desc}</p>
              </div>
            ))}
          </div>

          {/* How It Helps / Features */}
          <div className="bg-gray-50 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 mb-16">
            <h2 className="text-xl sm:text-2xl font-bold mb-6 text-center text-gray-950 dark:text-white">
              Why Aspirants Choose SVEST Daily Sprint
            </h2>
            <div className="grid sm:grid-cols-2 gap-6 text-gray-600 dark:text-gray-300">
              <div className="space-y-2">
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">✅ Daily Consistency</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">Regular practice helps build high accuracy and prevents pre-exam burnout.</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">✅ Real Exam Simulation</h4>
                <p className="text-xs text-gray-550 dark:text-gray-400">Sectional timers replicate true CAT exam conditions to build time management.</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">✅ Actionable Progress Analytics</h4>
                <p className="text-xs text-gray-550 dark:text-gray-400">Track streaks, accuracy, and total questions solved over the month.</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">✅ Complete Mistakes Review</h4>
                <p className="text-xs text-gray-550 dark:text-gray-400">Detailed solutions explain key shortcuts and help clarify conceptual mistakes.</p>
              </div>
            </div>
          </div>

          {/* Back Link to Homepage */}
          <div className="text-center">
            <button
              onClick={() => navigate('/')}
              className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              &larr; Back to SVEST Homepage
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors">
      <title>CAT Dashboard | SVEST</title>
      <link rel="canonical" href="https://www.svest.in/cat" />
      <Navbar title="CAT" />
      <CatNavHeader />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* CAT Pro Plan Banner (Similar to NISM Dashboard) */}
        <div className="mb-8 border-2 border-blue-500/60 dark:border-blue-600/70 bg-gradient-to-r from-blue-50/80 via-white to-indigo-50/60 dark:from-blue-950/40 dark:via-gray-900 dark:to-indigo-950/30 rounded-2xl p-6 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-600 text-white mb-2.5">
              <Zap size={13} /> Complete CAT Access
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {access?.catPaid ? 'You Have Active CAT Pro Access' : 'Upgrade to CAT Pro — All Sprints, PYQs & Practice'}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 max-w-2xl leading-relaxed">
              {access?.catPaid
                ? 'Your access includes unlimited Daily Sprints, 3,000+ topic-wise practice questions with detailed solutions, and all 14 official CAT PYQ papers.'
                : 'Unlock unlimited Daily Sprints, 3,000+ topic-wise questions with instant explanations, and all 14 official CAT Previous Year Question Papers (2020–2024).'}
            </p>
          </div>
          <div className="flex sm:flex-col items-center sm:items-end justify-between shrink-0">
            <div className="text-right">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">₹199</span>
              <span className="text-xs text-slate-500 block">/ 30 days</span>
            </div>
            <button
              onClick={() => setIsPricingModalOpen(true)}
              className="mt-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs cursor-pointer shadow-md transition-colors flex items-center gap-1.5"
            >
              <Sparkles size={14} />
              {access?.catPaid ? 'Extend CAT Plan' : 'View CAT Plans'}
            </button>
          </div>
        </div>

        {/* Hero */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-7 mb-8 relative overflow-hidden shadow-sm dark:shadow-none">
          <div className="flex items-start justify-between flex-wrap gap-4 relative">
            <div>
              <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide mb-1">CAT Daily Sprint</div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{schedule.month}</h1>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">16 questions a day · 4 VARC · 1 DILR set · 8 QA</p>
            </div>
            <button
              onClick={() => navigate('/cat/archive')}
              className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
            >
              <Archive size={15} /> Archive
            </button>
          </div>

          <div className="grid sm:grid-cols-3 gap-3 mt-6 relative">
            {[
              { icon: Flame, label: 'Current Streak', value: `${streak} days`, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-950' },
              { icon: BookOpen, label: 'Questions Solved', value: totalSolved, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-950' },
              { icon: Target, label: 'Accuracy', value: `${overallAccuracy}%`, color: 'text-green-600 dark:text-green-400', bg: 'bg-green-50 dark:bg-green-950' },
            ].map((s) => (
              <div key={s.label} className="bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800 rounded-xl p-4">
                <div className={`w-8 h-8 ${s.bg} rounded-lg flex items-center justify-center mb-2`}>
                  <s.icon size={15} className={s.color} />
                </div>
                <div className="text-lg font-bold text-gray-900 dark:text-white">{s.value}</div>
                <div className="text-[11px] text-gray-500 dark:text-gray-500">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-4 h-1.5 rounded-full bg-gray-200 dark:bg-gray-800 overflow-hidden relative">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {current && (
            <div className="mt-5 flex items-center justify-between flex-wrap gap-3 relative">
              <div className="flex items-center gap-3">
                <span className="bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-bold text-sm px-3 py-1.5 rounded-lg">Day {current.day}</span>
                <span className="text-gray-500 dark:text-gray-400 text-sm">Today's sprint is ready</span>
              </div>
              <button
                onClick={() => navigate(`/cat/sprint/${current.day}`)}
                className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors"
              >
                Continue Sprint
              </button>
            </div>
          )}
        </div>

        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{schedule.month}</h2>
        <DayGrid days={schedule.days} onDayClick={handleDayClick} />
      </div>

      <PricingModal
        isOpen={isPricingModalOpen}
        onClose={() => setIsPricingModalOpen(false)}
        category="cat"
        userAccess={access}
        onSuccess={() => fetchUserAccess().then(setAccess)}
      />
    </div>
  );
}
