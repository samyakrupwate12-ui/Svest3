import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import CatNavHeader from '../../components/CAT/CatNavHeader';
import { allPyqPapers } from '../../data/cat/pyqRegistry';
import {
  FileText,
  Clock,
  BookOpen,
  Award,
  ClipboardList,
  Play,
  CheckCircle2,
  Lock,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { getMockAttempts } from '../../services/progressService';
import { fetchUserAccess, type UserAccessResponse } from '../../services/billingService';
import PricingModal from '../../components/billing/PricingModal';

interface AttemptHistory {
  id?: string;
  paperId: string;
  paperTitle: string;
  submittedAt: string;
  score: number;
  totalQuestions: number;
  accuracy: number;
  timeSpentSeconds: number;
  dbId?: string;
}

export default function CatPyqDashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [attempts, setAttempts] = useState<AttemptHistory[]>([]);
  const [access, setAccess] = useState<UserAccessResponse | null>(null);
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);

  useEffect(() => {
    fetchUserAccess().then(setAccess);
    const fetchAttempts = async () => {
      let localAttempts: AttemptHistory[] = [];
      const savedAttempts = localStorage.getItem('svest_cat_pyq_attempts');
      if (savedAttempts) {
        try {
          localAttempts = JSON.parse(savedAttempts);
        } catch {}
      }

      if (user?.id) {
        try {
          const dbAttempts = await getMockAttempts(user.id);
          const pyqDbAttempts = dbAttempts
            .filter((a) => a.mock_type === 'cat-pyq')
            .map((a) => {
              const snap = a.test_snapshot as any;
              return {
                id: a.id,
                paperId: a.mock_id,
                paperTitle: snap?.testName || `CAT Paper ${a.mock_id}`,
                submittedAt: a.completed_at,
                score: a.score,
                totalQuestions: a.total_questions,
                accuracy: Math.round(Number(a.accuracy)),
                timeSpentSeconds: a.time_taken,
                dbId: a.id,
              };
            });

          const merged = [...pyqDbAttempts];
          localAttempts.forEach((la) => {
            const hasMatch = merged.some(
              (ma) =>
                ma.paperId === la.paperId &&
                Math.abs(new Date(ma.submittedAt).getTime() - new Date(la.submittedAt).getTime()) < 5000
            );
            if (!hasMatch) merged.push(la);
          });

          merged.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
          setAttempts(merged);
          return;
        } catch (err) {
          console.error('[CatPyqDashboardPage] Failed to fetch attempts from Supabase:', err);
        }
      }

      setAttempts(localAttempts);
    };

    fetchAttempts();
  }, [user?.id]);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors">
      <title>CAT Previous Year Questions (PYQs) | SVEST</title>
      <meta
        name="description"
        content="Practice real CAT previous year papers from 2020–2024 with exam-style tools and detailed solutions."
      />
      <link rel="canonical" href="https://www.svest.in/cat/pyqs" />
      <Navbar backTo="/cat" title="CAT PYQs" />
      <CatNavHeader />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">

        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
            CAT Previous Year Questions
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-2 max-w-xl leading-relaxed">
            Practice real CAT papers from 2020–2024 with exam-style tools and detailed solutions.
          </p>

          {/* Stats row */}
          <div className="flex items-center gap-6 mt-5">
            <div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">{allPyqPapers.length}</span>
              <span className="text-gray-400 dark:text-gray-500 text-xs ml-1.5 uppercase tracking-wide font-medium">Full Papers</span>
            </div>
            <div className="w-px h-4 bg-gray-200 dark:bg-gray-700" />
            <div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">330+</span>
              <span className="text-gray-400 dark:text-gray-500 text-xs ml-1.5 uppercase tracking-wide font-medium">Total Qs</span>
            </div>
            <div className="w-px h-4 bg-gray-200 dark:bg-gray-700" />
            <div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">2020–2024</span>
              <span className="text-gray-400 dark:text-gray-500 text-xs ml-1.5 uppercase tracking-wide font-medium">Years</span>
            </div>
          </div>
        </div>

        {/* Main Layout Grid */}
        <div className="grid lg:grid-cols-3 gap-8">

          {/* Left / Main Column - Papers Grid */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest flex items-center gap-2">
                <ClipboardList size={14} className="text-gray-400 dark:text-gray-500" />
                Available Papers
              </h2>
              <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">
                {allPyqPapers.length} papers
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {allPyqPapers.map((paper) => {
                const varcCount = paper.sections.VARC?.length || 0;
                const dilrCount = paper.sections.DILR?.length || 0;
                const qaCount = paper.sections.QA?.length || 0;
                const totalQuestions = varcCount + dilrCount + qaCount;

                const attemptCount = attempts.filter((a) => a.paperId === paper.id).length;
                const latestAttempt = attempts.find((a) => a.paperId === paper.id);

                return (
                  <div
                    key={paper.id}
                    className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 flex flex-col justify-between transition-all group hover:border-blue-500 dark:hover:border-blue-600 shadow-sm hover:shadow-md"
                  >
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-400 border border-blue-200/60 dark:border-blue-900/60">
                          {paper.year}
                        </span>
                        <div className="flex items-center gap-1 text-gray-400 dark:text-gray-500 text-[10px]">
                          <Clock size={10} />
                          {paper.durationMinutes} min
                        </div>
                      </div>

                      <h3 className="font-semibold text-gray-900 dark:text-white text-base leading-snug mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {paper.title}
                      </h3>

                      {/* Section counts */}
                      <div className="flex items-center gap-2 mb-3">
                        {[
                          { label: 'VARC', count: varcCount },
                          { label: 'DILR', count: dilrCount },
                          { label: 'QA', count: qaCount },
                        ].map(({ label, count }) => (
                          <span
                            key={label}
                            className="text-[10px] font-medium px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                          >
                            {label} {count}
                          </span>
                        ))}
                        <span className="text-[10px] text-gray-400 dark:text-gray-500 ml-auto flex items-center gap-1">
                          <BookOpen size={10} /> {totalQuestions} Qs
                        </span>
                      </div>

                      {latestAttempt && (
                        <div className="mt-3 bg-green-50/70 dark:bg-green-950/30 border border-green-200/60 dark:border-green-900/50 rounded-lg p-2 flex items-center justify-between text-[11px] mb-3">
                          <span className="text-green-800 dark:text-green-300 font-semibold flex items-center gap-1">
                            <CheckCircle2 size={12} /> Best Score: {latestAttempt.score} / {latestAttempt.totalQuestions}
                          </span>
                          <span className="text-green-700 dark:text-green-400 font-bold">{latestAttempt.accuracy}% Acc</span>
                        </div>
                      )}
                    </div>

                    {(() => {
                      const isFree = paper.id === 'cat-2024-slot-1' || paper.id === 'cat-2024-slot-2';
                      const isUnlocked = isFree || Boolean(access?.catPaid);

                      if (isUnlocked) {
                        return (
                          <button
                            onClick={() => navigate(`/cat/pyq/${paper.id}`)}
                            className="mt-4 w-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer"
                          >
                            <Play size={11} fill="white" />
                            {isFree && !access?.catPaid ? 'Start Free Mock' : attemptCount > 0 ? 'Retake Exam' : 'Start Practice Exam'}
                          </button>
                        );
                      }

                      return (
                        <button
                          onClick={() => setIsPricingModalOpen(true)}
                          className="mt-4 w-full bg-slate-900 dark:bg-slate-100 hover:bg-blue-600 dark:hover:bg-blue-600 text-white dark:text-slate-900 dark:hover:text-white font-bold text-xs py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer"
                        >
                          <Lock size={12} /> Unlock All PYQs (₹199)
                        </button>
                      );
                    })()}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column - Stats & History */}
          <div className="space-y-4">

            {/* Performance Summary */}
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 shadow-sm">
              <h2 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                <Award className="text-amber-500" size={16} /> Performance Overview
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 dark:bg-gray-850 rounded-xl p-4 text-center border border-gray-100 dark:border-gray-800">
                  <div className="text-2xl font-black text-gray-900 dark:text-white">{attempts.length}</div>
                  <div className="text-[10px] text-gray-500 font-bold uppercase mt-0.5">Tests Completed</div>
                </div>
                <div className="bg-gray-50 dark:bg-gray-850 rounded-xl p-4 text-center border border-gray-100 dark:border-gray-800">
                  <div className="text-2xl font-black text-green-600 dark:text-green-400">
                    {attempts.length > 0
                      ? Math.round(attempts.reduce((acc, curr) => acc + curr.accuracy, 0) / attempts.length)
                      : 0}%
                  </div>
                  <div className="text-[10px] text-gray-500 font-bold uppercase mt-0.5">Avg Accuracy</div>
                </div>
              </div>
            </div>

            {/* Attempt History */}
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 shadow-sm">
              <h2 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                <ClipboardList className="text-blue-500" size={16} /> Scorecard Log
              </h2>

              {attempts.length === 0 ? (
                <div className="text-center py-10 text-gray-400 dark:text-gray-500 text-xs">
                  <FileText className="mx-auto mb-2 opacity-40" size={28} />
                  No attempt history yet.<br />Select a paper to take your first test.
                </div>
              ) : (
                <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                  {attempts.map((att, i) => (
                    <div
                      key={i}
                      onClick={() =>
                        navigate(`/cat/pyq/${att.paperId}?review=true&attemptId=${att.dbId || att.id}`)
                      }
                      className="bg-gray-50 dark:bg-gray-850 rounded-xl p-3.5 border border-gray-150 dark:border-gray-800 hover:border-blue-500 dark:hover:border-blue-600 transition-all cursor-pointer hover:shadow-md"
                      title="Click to review solutions"
                    >
                      <div className="flex justify-between items-start">
                        <span className="font-bold text-xs text-gray-900 dark:text-gray-100 block truncate max-w-[140px]">
                          {att.paperTitle}
                        </span>
                        <span className="text-[10px] text-gray-400 font-mono">
                          {new Date(att.submittedAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-2 text-[11px]">
                        <span className="text-gray-500">Score: <strong className="text-gray-900 dark:text-white font-bold">{att.score} / {att.totalQuestions}</strong></span>
                        <span className="text-gray-500">Accuracy: <strong className="text-green-600 dark:text-green-400 font-bold">{att.accuracy}%</strong></span>
                        <span className="text-gray-400 font-mono">
                          {Math.floor(att.timeSpentSeconds / 60)}m {att.timeSpentSeconds % 60}s
                        </span>
                      </div>
                      <div className="mt-2 text-[10px] text-blue-600 dark:text-blue-400 font-extrabold text-right uppercase tracking-wider">
                        Review Solutions &rarr;
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>

        {/* SEO block */}
        <div className="mt-12 pt-10 border-t border-gray-200 dark:border-gray-800">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Why Practising CAT Previous Year Questions (PYQs) is Crucial
          </h2>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            <p>
              Solving official CAT previous year questions is the most effective way to understand the actual difficulty level and pattern of the exam. Unlike ordinary mock questions, PYQs reflect the exact phrasing, traps, and concepts designed by the Indian Institutes of Management (IIMs).
            </p>
            <p>
              SVEST provides a highly accurate replication of the actual CAT test interface, featuring sectional lockdowns, a floating on-screen calculator, and a virtual numerical keyboard for TITA (Type In The Answer) questions.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-xs font-semibold text-gray-500 dark:text-gray-400">
            <span>Related links:</span>
            <button onClick={() => navigate('/cat')} className="text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">Start your CAT Daily Sprint</button>
            <span>&middot;</span>
            <button onClick={() => navigate('/nism-certifications')} className="text-blue-600 dark:text-blue-400 hover:underline">Explore NISM certifications</button>
            <span>&middot;</span>
            <button onClick={() => navigate('/')} className="text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">Go to Homepage</button>
          </div>
        </div>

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
