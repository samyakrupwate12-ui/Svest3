import { useState, useEffect } from 'react';
import PracticeSyncNotice from '../../components/CAT/PracticeSyncNotice';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import CatNavHeader from '../../components/CAT/CatNavHeader';
import { getTopicsBySection, buildPracticeBank } from '../../data/cat/practiceBank';
import { useCatPractice } from '../../hooks/useCatPractice';
import { BookOpen, PieChart, Calculator, ChevronRight, Sparkles, ShieldCheck } from 'lucide-react';
import { fetchUserAccess, type UserAccessResponse } from '../../services/billingService';
import PricingModal from '../../components/billing/PricingModal';
import { useAuth } from '../../contexts/AuthContext';

export default function PracticeLandingPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { history, loading: progressLoading, syncError, retrySync } = useCatPractice();
  const [access, setAccess] = useState<UserAccessResponse | null>(null);
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);

  useEffect(() => {
    fetchUserAccess().then(setAccess);
  }, [user]);

  const allBank = buildPracticeBank();
  const varcTopics = getTopicsBySection('VARC');
  const dilrTopics = getTopicsBySection('DILR');
  const qaTopics = getTopicsBySection('QA');

  const varcTotal = allBank.filter((q) => q.section === 'VARC').length;
  const dilrTotal = allBank.filter((q) => q.section === 'DILR').length;
  const qaTotal = allBank.filter((q) => q.section === 'QA').length;

  const safeHistory = Array.isArray(history) ? history : [];
  const totalAttempted = safeHistory.reduce((acc, h) => acc + (h?.totalQuestions || 0), 0);
  const avgAccuracy =
    safeHistory.length > 0
      ? Math.round(safeHistory.reduce((acc, h) => acc + (h?.accuracy || 0), 0) / safeHistory.length)
      : 0;

  const sections = [
    {
      id: 'VARC',
      title: 'Verbal Ability & Reading Comprehension',
      shortTitle: 'VARC',
      description:
        'Reading comprehension, speed reading, inference, tone analysis, analogies, para jumbles, and grammar mechanics.',
      totalQuestions: varcTotal,
      topicsCount: varcTopics.length,
      icon: BookOpen,
      sampleTopics: varcTopics.slice(0, 4).map((t) => t.name),
    },
    {
      id: 'DILR',
      title: 'Data Interpretation & Logical Reasoning',
      shortTitle: 'DILR',
      description:
        'Linear & circular arrangements, number-based matrix puzzles, set theory (Venn diagrams), and data sufficiency.',
      totalQuestions: dilrTotal,
      topicsCount: dilrTopics.length,
      icon: PieChart,
      sampleTopics: dilrTopics.slice(0, 4).map((t) => t.name),
    },
    {
      id: 'QA',
      title: 'Quantitative Ability',
      shortTitle: 'QA',
      description:
        'Time, speed & distance, mixtures & alligation, averages, partnership, percentages, and interest compounding.',
      totalQuestions: qaTotal,
      topicsCount: qaTopics.length,
      icon: Calculator,
      sampleTopics: qaTopics.slice(0, 4).map((t) => t.name),
    },

  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors">
      <title>CAT Practice Bank | SVEST</title>
      <meta
        name="description"
        content="Build your CAT preparation with focused VARC, DILR, and QA practice across key topics."
      />
      <Navbar title="CAT Practice Bank" />
      <PracticeSyncNotice loading={progressLoading} error={syncError} onRetry={retrySync} />
      <CatNavHeader />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">

        {/* Banner */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 mb-10 shadow-lg relative overflow-hidden border border-slate-800">
          <div className="relative z-10 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3 text-white">
              CAT Practice Bank
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
              Build your CAT preparation with focused VARC, DILR, and QA practice.
            </p>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800">
              <div>
                <div className="text-2xl font-bold text-white">{allBank.length.toLocaleString()}</div>
                <div className="text-xs text-slate-400">Total Questions</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">{varcTopics.length + dilrTopics.length + qaTopics.length}</div>
                <div className="text-xs text-slate-400">Topics Covered</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-400">{totalAttempted}</div>
                <div className="text-xs text-slate-400">Questions Attempted</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-400">{avgAccuracy}%</div>
                <div className="text-xs text-slate-400">Avg Accuracy</div>
              </div>
            </div>
          </div>
        </div>

        {/* Paid / Free Access Status Banner */}
        {access?.catPaid ? (
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 sm:p-5 mb-8 flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold">
                <ShieldCheck size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">CAT Pro Active</h3>
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">Unlimited Access</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  You have full unlimited access to all VARC, DILR, and QA questions, Daily Sprint, and CAT PYQs.
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate('/account')}
              className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
            >
              View Subscription →
            </button>
          </div>
        ) : (
          <div className="bg-gradient-to-r from-blue-600/10 via-indigo-600/10 to-transparent border border-blue-200 dark:border-blue-900/40 rounded-2xl p-4 sm:p-5 mb-8 flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-xs">
                <Sparkles size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">Free Practice Mode</h3>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">10 Free Questions / Section</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  Upgrade to CAT Pro to practice all {allBank.length} questions across all topics with instant step-by-step solutions.
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsPricingModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all shadow-xs cursor-pointer flex items-center gap-1.5"
            >
              <Sparkles size={14} />
              <span>Unlock Unlimited Practice (₹199)</span>
            </button>
          </div>
        )}

        {/* Choose Section Title */}
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Choose Section
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
            Select a section to explore topics & practice sets.
          </p>
        </div>

        {/* Section Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {sections.map((sec) => {
            const IconComponent = sec.icon;
            return (
              <div
                key={sec.id}
                onClick={() => navigate(`/cat/practice/${sec.id}`)}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs hover:border-blue-600 transition-all flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform">
                      <IconComponent size={24} />
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {sec.totalQuestions} Questions
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {sec.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {sec.description}
                  </p>

                  <div className="space-y-1.5 mb-6">
                    <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide mb-2">Featured Topics</div>
                    <div className="flex flex-wrap gap-1.5">
                      {sec.sampleTopics.map((t) => (
                        <span key={t} className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2.5 py-1 rounded-lg">
                          {t}
                        </span>
                      ))}
                      <span className="text-xs text-blue-600 dark:text-blue-400 font-semibold px-1 py-1">
                        +{sec.topicsCount - sec.sampleTopics.length} more
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-sm font-semibold text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform">
                  <span>Explore Topics & Start</span>
                  <ChevronRight size={18} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Practice Modes Banner */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 mb-8 shadow-xs">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">
            Practice Modes
          </h3>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              <div className="flex items-center gap-3 mb-2">
                <span className="bg-blue-600 text-white font-bold text-xs px-2.5 py-1 rounded-md">1. Instant Mode</span>
                <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">Learn as you solve</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                Check answers immediately after submitting each question. View detailed step-by-step solutions, key formulas, and shortcut tricks without waiting for the test to end.
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              <div className="flex items-center gap-3 mb-2">
                <span className="bg-slate-800 text-white font-bold text-xs px-2.5 py-1 rounded-md">2. Test Mode</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Exam Simulation</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                Simulate real CAT exam conditions with section countdown timer, CAT calculator, and full score analysis (+3 / -1 format) upon completion.
              </p>
            </div>
          </div>
        </div>

      </div>

      <PricingModal
        isOpen={isPricingModalOpen}
        onClose={() => setIsPricingModalOpen(false)}
        defaultTab="cat"
        onPaymentSuccess={() => {
          setIsPricingModalOpen(false);
          fetchUserAccess().then(setAccess);
        }}
      />
    </div>
  );
}

