import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { allPyqPapers } from '../../data/cat/pyqRegistry';
import { 
  FileText, 
  Clock, 
  BookOpen, 
  Award, 
  ClipboardList,
  Play,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { getMockAttempts } from '../../services/progressService';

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

  useEffect(() => {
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

          // Merge local and db attempts (preventing duplicates by year/slot timestamp comparison)
          const merged = [...pyqDbAttempts];
          localAttempts.forEach((la) => {
            const hasMatch = merged.some(
              (ma) =>
                ma.paperId === la.paperId &&
                Math.abs(new Date(ma.submittedAt).getTime() - new Date(la.submittedAt).getTime()) < 5000
            );
            if (!hasMatch) {
              merged.push(la);
            }
          });

          // Sort newest first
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
      <meta name="description" content="Practise CAT previous year questions with SVEST and use PYQs to understand CAT-style questions and improve your preparation routine." />
      <link rel="canonical" href="https://www.svest.in/cat/pyqs" />
      <Navbar backTo="/cat" title="CAT PYQs" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 rounded-2xl p-7 text-white mb-8 shadow-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-10 -translate-y-10 opacity-10 pointer-events-none">
            <Sparkles size={280} />
          </div>
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div>
              <span className="bg-white/20 text-white font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-sm">
                Official Previous Year Question Papers
              </span>
              <h1 className="text-2xl md:text-3xl font-extrabold mt-3 tracking-tight">
                CAT Previous Year Questions (PYQs)
              </h1>
              <p className="text-white/85 text-sm mt-1.5 max-w-2xl leading-relaxed">
                Experience authentic real-exam practice across CAT 2024, 2023, 2022, 2021, and 2020 papers. Features sectional timing, full question palettes, on-screen calculator, TITA keypad, and comprehensive solution analysis.
              </p>
            </div>
            
            <div className="flex items-center gap-3 shrink-0">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2.5 rounded-xl text-center">
                <span className="text-2xl font-black block">{allPyqPapers.length}</span>
                <span className="text-[10px] uppercase font-bold text-white/70">Full Papers</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2.5 rounded-xl text-center">
                <span className="text-2xl font-black block">330+</span>
                <span className="text-[10px] uppercase font-bold text-white/70">Total Qs</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Layout Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Left / Main Column - Papers Grid */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                <ClipboardList className="text-blue-600 dark:text-blue-400" size={20} />
                Available Official Papers
              </h2>
              <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                Showing {allPyqPapers.length} real CAT papers
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {allPyqPapers.map((paper) => {
                const varcCount = paper.sections.VARC?.length || 0;
                const dilrCount = paper.sections.DILR?.length || 0;
                const qaCount = paper.sections.QA?.length || 0;
                const totalQuestions = varcCount + dilrCount + qaCount;

                // Check if user has attempted this paper
                const attemptCount = attempts.filter(a => a.paperId === paper.id).length;
                const latestAttempt = attempts.find(a => a.paperId === paper.id);

                return (
                  <div 
                    key={paper.id} 
                    className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 hover:border-blue-500 dark:hover:border-blue-600 transition-all flex flex-col justify-between shadow-sm hover:shadow-md group"
                  >
                    <div>
                      <div className="flex justify-between items-start">
                        <span className="bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-400 border border-blue-200/60 dark:border-blue-900/60 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                          Official Paper
                        </span>
                        <span className="text-xs font-black text-gray-500 dark:text-gray-400 font-mono">
                          {paper.year}
                        </span>
                      </div>
                      
                      <h3 className="font-extrabold text-gray-900 dark:text-white mt-3 text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {paper.title}
                      </h3>
                      
                      {/* Section Badges Breakdown */}
                      <div className="flex items-center gap-1.5 mt-2.5">
                        <span className="text-[10px] font-bold bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded">
                          VARC: {varcCount}
                        </span>
                        <span className="text-[10px] font-bold bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded">
                          DILR: {dilrCount}
                        </span>
                        <span className="text-[10px] font-bold bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded">
                          QA: {qaCount}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4 text-xs text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-gray-850 pt-3">
                        <span className="flex items-center gap-1"><Clock size={13} /> {paper.durationMinutes} min</span>
                        <span className="flex items-center gap-1"><BookOpen size={13} /> {totalQuestions} Questions</span>
                      </div>

                      {latestAttempt && (
                        <div className="mt-3 bg-green-50/70 dark:bg-green-950/30 border border-green-200/60 dark:border-green-900/50 rounded-lg p-2 flex items-center justify-between text-[11px]">
                          <span className="text-green-800 dark:text-green-300 font-semibold flex items-center gap-1">
                            <CheckCircle2 size={12} /> Best Score: {latestAttempt.score} / {latestAttempt.totalQuestions}
                          </span>
                          <span className="text-green-700 dark:text-green-400 font-bold">{latestAttempt.accuracy}% Acc</span>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => navigate(`/cat/pyq/${paper.id}`)}
                      className="mt-5 w-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-3 rounded-lg flex items-center justify-center gap-2 transition-all shadow-sm active:scale-98"
                    >
                      <Play size={13} fill="white" /> {attemptCount > 0 ? 'Retake Exam' : 'Start Practice Exam'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column - Score History & Stats */}
          <div className="space-y-6">
            
            {/* Performance Summary Card */}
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

            {/* Attempt History Log */}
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
                      onClick={() => navigate(`/cat/pyq/${att.paperId}?review=true&attemptId=${att.dbId || att.id}`)}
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
                      <div className="mt-2 text-[10px] text-blue-600 dark:text-blue-400 font-extrabold text-right uppercase tracking-wider flex items-center justify-end gap-1">
                        Review Solutions &rarr;
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>

        {/* Educational SEO block */}
        <div className="mt-12 pt-10 border-t border-gray-200 dark:border-gray-800">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Why Practising CAT Previous Year Questions (PYQs) is Crucial
          </h2>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-600 dark:text-gray-455 leading-relaxed">
            <div>
              <p className="mb-4">
                Solving official CAT previous year questions is the most effective way to understand the actual difficulty level and pattern of the exam. Unlike ordinary mock questions, PYQs reflect the exact phrasing, traps, and concepts designed by the Indian Institutes of Management (IIMs).
              </p>
              <p>
                By practicing these papers in a simulated test environment, you get accustomed to the pressure of sectional time limits, helping you refine your question selection strategy and time distribution.
              </p>
            </div>
            <div>
              <p className="mb-4">
                SVEST provides a highly accurate replication of the actual CAT test interface, featuring sectional lockdowns, a floating on-screen calculator, and a virtual numerical keyboard for TITA (Type In The Answer) questions.
              </p>
              <p>
                After submitting your attempt, you can instantly review detailed step-by-step solution guides to analyze your mistakes, learn alternative shortcut methods, and build a consistent preparation routine.
              </p>
            </div>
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
    </div>
  );
}
