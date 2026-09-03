import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import MathRenderer from '../components/MathRenderer';
import LegalFooter from '../components/legal/LegalFooter';
import {
  Zap,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Layers,
  Sparkles,
  BarChart3,
  Brain,
  Calculator,
  ChevronRight,
  TrendingUp,
  Target,
  FileCheck,
} from 'lucide-react';

export default function LearnPage() {
  const navigate = useNavigate();

  const years = [
    { year: 'CAT 2025', paperId: 'cat-2024-slot1', label: 'Latest Pattern' },
    { year: 'CAT 2024', paperId: 'cat-2024-slot1', label: 'Slot 1' },
    { year: 'CAT 2023', paperId: 'cat-2023-slot1', label: 'Slot 1' },
    { year: 'CAT 2022', paperId: 'cat-2022-slot1', label: 'Slot 1 & 3' },
    { year: 'CAT 2021', paperId: 'cat-2021-slot1', label: 'Slot 1, 2 & 3' },
    { year: 'CAT 2020', paperId: 'cat-2020-slot1', label: 'Slot 1, 2 & 3' },
    { year: 'CAT 2019', paperId: 'cat-2024-slot1', label: 'Official PYQs' },
    { year: 'CAT 2018', paperId: 'cat-2024-slot1', label: 'Official PYQs' },
    { year: 'CAT 2017', paperId: 'cat-2024-slot1', label: 'Official PYQs' },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors flex flex-col justify-between">
      {/* SEO Tags */}
      <title>Learn CAT Preparation &amp; PYQs | SVEST</title>
      <meta
        name="description"
        content="Build your CAT preparation with daily practice and previous year CAT questions (PYQs) — all in one place on SVEST."
      />
      <link rel="canonical" href="https://www.svest.in/learn" />

      {/* Header Navigation */}
      <Navbar title="Learn" />

      <main className="flex-1">
        {/* 1. LEARN PAGE HERO */}
        <section className="border-b border-gray-150 dark:border-gray-800/80 bg-gradient-to-b from-blue-50/50 via-white to-white dark:from-blue-950/20 dark:via-gray-950 dark:to-gray-950 py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 mb-5">
              <Sparkles size={13} className="text-blue-600 dark:text-blue-400" />
              <span>CAT Preparation Hub</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-gray-900 dark:text-white mb-4 leading-tight">
              Learn. Practice. Improve.
            </h1>

            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8 leading-relaxed">
              Build your CAT preparation with daily practice and previous year CAT questions — all in one place.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/cat')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-xs group"
              >
                <Zap size={16} />
                <span>Start Daily Sprint</span>
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => navigate('/cat/pyqs')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-blue-300 dark:hover:border-blue-700 text-gray-800 dark:text-gray-200 font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-xs"
              >
                <BookOpen size={16} className="text-blue-600 dark:text-blue-400" />
                <span>Practice CAT PYQs</span>
              </button>
            </div>
          </div>
        </section>

        {/* 2. CAT DAILY SPRINT SECTION */}
        <section className="py-14 sm:py-16 border-b border-gray-150 dark:border-gray-800/80">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                <Zap size={14} />
                <span>Daily Practice Program</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-3">
                CAT Daily Sprint
              </h2>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                Practice a focused set of CAT questions every day and build consistency one sprint at a time.
              </p>
            </div>

            {/* Subject Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {/* Quantitative Aptitude */}
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-xs hover:border-blue-300 dark:hover:border-blue-700/60 transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 bg-blue-50 dark:bg-blue-950/70 border border-blue-150 dark:border-blue-900/60 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4">
                    <Calculator size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    Quantitative Aptitude
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                    Practice arithmetic, algebra, geometry, number systems and other important CAT QA topics.
                  </p>
                </div>
                <div className="pt-3 border-t border-gray-100 dark:border-gray-800 text-xs text-gray-500 dark:text-gray-400 bg-gray-50/70 dark:bg-gray-950/50 p-2.5 rounded-lg">
                  <span className="font-semibold text-gray-700 dark:text-gray-300 block mb-1">Math Format Example:</span>
                  <div className="font-mono text-blue-600 dark:text-blue-400 font-medium">
                    <MathRenderer text="Solve $x^2 + y^2 = 25$ for $x > 0$" />
                  </div>
                </div>
              </div>

              {/* DILR */}
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-xs hover:border-blue-300 dark:hover:border-blue-700/60 transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 bg-blue-50 dark:bg-blue-950/70 border border-blue-150 dark:border-blue-900/60 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4">
                    <BarChart3 size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    DILR
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                    Improve your Data Interpretation and Logical Reasoning skills through carefully selected practice sets.
                  </p>
                </div>
                <div className="pt-3 border-t border-gray-100 dark:border-gray-800 text-xs text-gray-500 dark:text-gray-400 bg-gray-50/70 dark:bg-gray-950/50 p-2.5 rounded-lg">
                  <span className="font-semibold text-gray-700 dark:text-gray-300 block mb-1">Focus Areas:</span>
                  <span>Grid puzzles, tables, charts &amp; logical arrangements</span>
                </div>
              </div>

              {/* VARC */}
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-xs hover:border-blue-300 dark:hover:border-blue-700/60 transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 bg-blue-50 dark:bg-blue-950/70 border border-blue-150 dark:border-blue-900/60 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4">
                    <Brain size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    VARC
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                    Strengthen Reading Comprehension, vocabulary and verbal reasoning with regular practice.
                  </p>
                </div>
                <div className="pt-3 border-t border-gray-100 dark:border-gray-800 text-xs text-gray-500 dark:text-gray-400 bg-gray-50/70 dark:bg-gray-950/50 p-2.5 rounded-lg">
                  <span className="font-semibold text-gray-700 dark:text-gray-300 block mb-1">Focus Areas:</span>
                  <span>RC passages, para-jumbles &amp; odd sentence out</span>
                </div>
              </div>
            </div>

            {/* Progress Strip & Action Button */}
            <div className="bg-gray-50 dark:bg-gray-900/80 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
              {/* Step Sequence Indicator */}
              <div className="flex flex-col gap-2 text-center md:text-left">
                <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Sprint Sequence Progress
                </span>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-xs font-semibold">
                  <span className="px-3 py-1.5 rounded-lg bg-blue-600 text-white shadow-2xs font-mono">Day 1</span>
                  <ChevronRight size={14} className="text-gray-400" />
                  <span className="px-3 py-1.5 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 font-mono">Day 2</span>
                  <ChevronRight size={14} className="text-gray-400" />
                  <span className="px-3 py-1.5 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 font-mono">Day 3</span>
                  <ChevronRight size={14} className="text-gray-400" />
                  <span className="px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-medium">Keep Going</span>
                </div>
              </div>

              {/* Start Sprint Button */}
              <button
                type="button"
                onClick={() => navigate('/cat/sprint/1')}
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-xs flex-shrink-0"
              >
                <Zap size={16} />
                <span>Start Today’s Sprint</span>
              </button>
            </div>
          </div>
        </section>

        {/* 3. WHY DAILY SPRINT? */}
        <section className="py-14 sm:py-16 border-b border-gray-150 dark:border-gray-800/80 bg-gray-50/40 dark:bg-gray-900/20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-2">
                Why Daily Sprint?
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                A structured methodology built to turn preparation into a daily habit.
              </p>
            </div>

            {/* 4-Card Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-xs">
                <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm mb-3">
                  01
                </div>
                <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1.5">
                  Daily Practice
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  Short and manageable CAT practice every day.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-xs">
                <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm mb-3">
                  02
                </div>
                <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1.5">
                  Mixed Questions
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  Practice questions from different CAT topics instead of repeating only one topic.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-xs">
                <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm mb-3">
                  03
                </div>
                <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1.5">
                  Build Consistency
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  Develop a regular CAT preparation habit.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-xs">
                <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm mb-3">
                  04
                </div>
                <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1.5">
                  Track Progress
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  See completed sprints and continue from where you left off.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. CAT PREVIOUS YEAR QUESTIONS */}
        <section className="py-14 sm:py-16 border-b border-gray-150 dark:border-gray-800/80">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                <BookOpen size={14} />
                <span>Real Exam Archives</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-3">
                CAT Previous Year Questions
              </h2>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                Practice real CAT questions and understand the level, pattern and difficulty of the examination.
              </p>
            </div>

            {/* Selectable Years Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-9 gap-3 mb-8">
              {years.map((y) => (
                <button
                  key={y.year}
                  type="button"
                  onClick={() => navigate('/cat/pyqs')}
                  className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-blue-500 dark:hover:border-blue-500 rounded-xl p-3 text-center transition-all group shadow-2xs hover:shadow-xs"
                >
                  <div className="text-xs font-black text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {y.year}
                  </div>
                  <div className="text-[10px] text-gray-400 dark:text-gray-500 truncate mt-0.5">
                    {y.label}
                  </div>
                </button>
              ))}
            </div>

            {/* Explore All CTA */}
            <div className="text-center">
              <button
                type="button"
                onClick={() => navigate('/cat/pyqs')}
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-xs group"
              >
                <span>Explore All CAT PYQs</span>
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </section>

        {/* 5. PYQ SUBJECT SELECTION */}
        <section className="py-14 sm:py-16 border-b border-gray-150 dark:border-gray-800/80 bg-gray-50/40 dark:bg-gray-900/20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-2">
                PYQ Subject Selection
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Filter official CAT previous papers by section according to your study goals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* VARC Card */}
              <div
                onClick={() => navigate('/cat/pyqs')}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 cursor-pointer hover:border-blue-400 dark:hover:border-blue-600 transition-all shadow-xs group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                  <Brain size={20} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center justify-between">
                  <span>VARC</span>
                  <ChevronRight size={18} className="text-gray-400 group-hover:translate-x-0.5 transition-transform" />
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  Previous CAT Reading Comprehension and Verbal Ability questions.
                </p>
              </div>

              {/* DILR Card */}
              <div
                onClick={() => navigate('/cat/pyqs')}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 cursor-pointer hover:border-blue-400 dark:hover:border-blue-600 transition-all shadow-xs group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                  <BarChart3 size={20} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center justify-between">
                  <span>DILR</span>
                  <ChevronRight size={18} className="text-gray-400 group-hover:translate-x-0.5 transition-transform" />
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  Previous CAT Data Interpretation and Logical Reasoning sets.
                </p>
              </div>

              {/* QA Card */}
              <div
                onClick={() => navigate('/cat/pyqs')}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 cursor-pointer hover:border-blue-400 dark:hover:border-blue-600 transition-all shadow-xs group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                  <Calculator size={20} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center justify-between">
                  <span>Quantitative Aptitude</span>
                  <ChevronRight size={18} className="text-gray-400 group-hover:translate-x-0.5 transition-transform" />
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3">
                  Previous CAT Mathematics questions with properly formatted mathematical expressions.
                </p>
                <div className="text-xs text-blue-600 dark:text-blue-400 font-mono font-medium">
                  <MathRenderer text="$\int_{0}^{1} x^2 dx = \frac{1}{3}$" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. DAILY SPRINT VS PYQS */}
        <section className="py-14 sm:py-16 border-b border-gray-150 dark:border-gray-800/80">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-2">
                Daily Sprint vs CAT PYQs
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Understand how to combine both resources for an optimal preparation strategy.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Daily Sprint Card */}
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-xs">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                    <Zap size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Daily Sprint</h3>
                    <span className="text-xs text-gray-500 dark:text-gray-400">Daily Routine Builder</span>
                  </div>
                </div>
                <div className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-2">
                  Best For:
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
                    <span>Building a daily CAT preparation habit</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
                    <span>Topic practice</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
                    <span>Regular revision</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
                    <span>Consistency</span>
                  </li>
                </ul>
              </div>

              {/* CAT PYQs Card */}
              <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-xs">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm">
                    <BookOpen size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">CAT PYQs</h3>
                    <span className="text-xs text-gray-500 dark:text-gray-400">Real Exam Mastery</span>
                  </div>
                </div>
                <div className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-2">
                  Best For:
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
                    <span>Understanding actual CAT difficulty</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
                    <span>Learning previous exam patterns</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
                    <span>Exam-level practice</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
                    <span>Identifying frequently tested concepts</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Takeaway Box */}
            <div className="p-4 sm:p-5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/80 text-center">
              <p className="text-sm sm:text-base font-bold text-blue-900 dark:text-blue-200">
                Use Daily Sprint to build your skills. Use CAT PYQs to test them.
              </p>
            </div>
          </div>
        </section>

        {/* 7. FINAL CTA */}
        <section className="py-16 bg-gradient-to-b from-white to-blue-50/40 dark:from-gray-950 dark:to-gray-900/60">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white mx-auto mb-4 flex items-center justify-center shadow-xs">
              <Target size={24} />
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-3">
              Your CAT preparation starts with one question.
            </h2>

            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 max-w-xl mx-auto mb-8 leading-relaxed">
              Practice daily, learn from previous CAT papers and keep improving with SVEST.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/cat')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-xs group"
              >
                <Zap size={16} />
                <span>Start Daily Sprint</span>
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => navigate('/cat/pyqs')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-blue-300 dark:hover:border-blue-700 text-gray-800 dark:text-gray-200 font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-xs"
              >
                <BookOpen size={16} className="text-blue-600 dark:text-blue-400" />
                <span>Solve CAT PYQs</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Legal Links */}
      <LegalFooter />
    </div>
  );
}
