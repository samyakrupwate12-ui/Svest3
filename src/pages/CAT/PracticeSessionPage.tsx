import PracticeSyncNotice from '../../components/CAT/PracticeSyncNotice';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import CatCalculator from '../../components/CAT/CatCalculator';
import {
  PracticePassagePanel,
  PracticeStimulusPanel,
  PracticeQuestionCard,
  PracticeQuestionNavigator,
} from '../../components/CAT/practice';
import { useCatPractice } from '../../hooks/useCatPractice';
import type { PracticeSessionConfig, PracticeQuestionItem } from '../../data/cat/practiceBank';
import {
  Calculator,
  Bookmark,
  Clock,
  Send,
  ArrowLeft,
  Lock,
  Sparkles,
} from 'lucide-react';
import { checkPracticeQuestionAllowance, fetchUserAccess, type UserAccessResponse } from '../../services/billingService';
import PricingModal from '../../components/billing/PricingModal';
import { useAuth } from '../../contexts/AuthContext';

export default function PracticeSessionPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toggleBookmark, isBookmarked, savePracticeSessionResult, loading: progressLoading, syncError, retrySync } = useCatPractice();

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [config, setConfig] = useState<PracticeSessionConfig | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [eliminatedOptions, setEliminatedOptions] = useState<Record<string, string[]>>({});
  const [showExplanation, setShowExplanation] = useState<Record<string, boolean>>({});
  const [isCalcOpen, setIsCalcOpen] = useState<boolean>(false);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState<boolean>(false);
  const [secondsSpent, setSecondsSpent] = useState<number>(0);
  const [access, setAccess] = useState<UserAccessResponse | null>(null);
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);
  const [limitExceeded, setLimitExceeded] = useState<{ section: string; usedCount: number } | null>(null);

  useEffect(() => {
    fetchUserAccess().then(setAccess);
  }, [user]);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('svest_cat_active_session');
      if (raw) {
        const parsed: PracticeSessionConfig = JSON.parse(raw);
        setConfig(parsed);
      } else {
        navigate('/cat/practice');
      }
    } catch {
      navigate('/cat/practice');
    }
  }, [navigate]);

  // Session timer
  useEffect(() => {
    if (!config) return;
    const interval = setInterval(() => {
      setSecondsSpent((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [config]);

  const activeQuestionId = config?.questions[currentIndex]?.id;
  const activeSection = config?.section;

  useEffect(() => {
    let active = true;
    if (!activeQuestionId || !activeSection) return;
    checkPracticeQuestionAllowance(activeSection, activeQuestionId).then((res) => {
      if (!active) return;
      if (!res.allowed) {
        setLimitExceeded({
          section: activeSection,
          usedCount: res.usedCount || 10,
        });
      } else {
        setLimitExceeded(null);
      }
    }).catch((err) => {
      console.warn('Practice allowance check:', err);
    });
    return () => {
      active = false;
    };
  }, [activeQuestionId, activeSection]);

  if (!config || config.questions.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-slate-500 text-xs font-medium">Preparing your practice session...</p>
        </div>
      </div>
    );
  }

  const currentQ: PracticeQuestionItem | undefined = config.questions[currentIndex] || config.questions[0];
  if (!currentQ) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-slate-500 text-xs mb-3">No questions found for this session.</p>
          <button
            onClick={() => navigate('/cat/practice')}
            className="bg-blue-600 text-white font-bold text-xs px-4 py-2 rounded-xl cursor-pointer"
          >
            Return to Practice Bank
          </button>
        </div>
      </div>
    );
  }

  const userAns = userAnswers[currentQ.id] || '';
  const isRevealed = Boolean(showExplanation[currentQ.id]);

  const handleAnswerSelect = (val: string) => {
    setUserAnswers((prev) => ({
      ...prev,
      [currentQ.id]: prev[currentQ.id] === val ? '' : val,
    }));
  };

  const toggleEliminateOption = (optionId: string) => {
    setEliminatedOptions((prev) => {
      const currentList = prev[currentQ.id] || [];
      const updated = currentList.includes(optionId)
        ? currentList.filter((id) => id !== optionId)
        : [...currentList, optionId];
      return { ...prev, [currentQ.id]: updated };
    });
  };

  const toggleShowSolution = () => {
    setShowExplanation((prev) => ({
      ...prev,
      [currentQ.id]: !prev[currentQ.id],
    }));
  };

  const handleFinalSubmit = async () => {
    if (submitting) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const record = await savePracticeSessionResult(config, userAnswers, secondsSpent);
      sessionStorage.removeItem('svest_cat_active_session');
      navigate(`/cat/practice/results/${record.sessionId}`);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Could not save. Please try again.');
    } finally { setSubmitting(false); }
  };

  const formatTimer = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const answeredCount = Object.keys(userAnswers).filter((k) => Boolean(userAnswers[k])).length;
  const questionIds = config.questions.map((q) => q.id);

  // Check if stimulus / passage exists
  const hasStimulus = Boolean(currentQ.passage || currentQ.caselet || currentQ.tableData || currentQ.chartData);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors flex flex-col font-sans">
      <title>{config.section} Practice ({currentIndex + 1}/{config.questions.length}) | SVEST</title>
      <Navbar title={`${config.section} Practice (${config.mode === 'instant' ? 'Instant Solution' : 'Test Mode'})`} />
      <PracticeSyncNotice loading={progressLoading} error={syncError} onRetry={retrySync} />

      {/* Floating Scientific Calculator Modal */}
      <CatCalculator isOpen={isCalcOpen} onClose={() => setIsCalcOpen(false)} />

      {/* Minimal Top Control Bar */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 sm:px-8 py-3 sticky top-16 z-30 flex items-center justify-between flex-wrap gap-3 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/cat/practice')}
            className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer p-1 -ml-1 rounded-lg"
            title="Exit Session"
          >
            <ArrowLeft size={16} />
          </button>
          <span className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-bold text-xs px-3 py-1.5 rounded-lg tracking-wide border border-slate-200 dark:border-slate-700">
            {config.section} · Q{currentIndex + 1} of {config.questions.length}
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium hidden sm:inline">
            Topic: <strong className="text-slate-800 dark:text-slate-200">{currentQ.topic}</strong>
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Session Timer */}
          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-3 py-1.5 rounded-lg text-xs font-mono font-bold border border-slate-200 dark:border-slate-700">
            <Clock size={13} className="text-blue-600 dark:text-blue-400" />
            <span>{formatTimer(secondsSpent)}</span>
          </div>

          {/* Calculator toggle */}
          <button
            type="button"
            onClick={() => setIsCalcOpen(!isCalcOpen)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer border ${
              isCalcOpen
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <Calculator size={13} />
            <span className="hidden sm:inline">Calc</span>
          </button>

          {/* Bookmark toggle */}
          <button
            type="button"
            onClick={() => toggleBookmark(currentQ.id)}
            className={`p-2 rounded-lg text-xs transition-colors cursor-pointer border ${
              isBookmarked(currentQ.id)
                ? 'bg-blue-50 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border-blue-300 dark:border-blue-800'
                : 'bg-white dark:bg-slate-900 text-slate-500 border-slate-200 dark:border-slate-700 hover:text-slate-900 dark:hover:text-white'
            }`}
            title="Bookmark Question"
          >
            <Bookmark size={13} fill={isBookmarked(currentQ.id) ? 'currentColor' : 'none'} />
          </button>

          {/* Finish Set */}
          <button
            type="button"
            onClick={() => setIsSubmitModalOpen(true)}
            className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold px-4 py-1.5 rounded-lg text-xs transition-colors shadow-xs cursor-pointer ml-1"
          >
            <Send size={12} />
            <span>Finish Set</span>
          </button>
        </div>
      </div>

      {/* Main Practice Content Area */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-6 flex flex-col justify-start">
        {/* Responsive Grid: Two-column layout if stimulus exists, otherwise single column */}
        <div className={`grid ${hasStimulus ? 'lg:grid-cols-2' : 'max-w-3xl mx-auto w-full grid-cols-1'} gap-6 flex-1 items-start`}>
          {/* Left Panel: RC Passage or LRDI Stimulus */}
          {currentQ.passage && (
            <PracticePassagePanel
              passage={currentQ.passage}
              title={currentQ.topic === 'Reading Comprehension' ? 'Reading Comprehension Passage' : currentQ.topic}
              source={currentQ.source}
              topic={currentQ.topic}
              setInfo={currentQ.setInfo}
            />
          )}

          {!currentQ.passage && (currentQ.caselet || currentQ.tableData || currentQ.chartData || currentQ.diagramType) && (
            <PracticeStimulusPanel
              caselet={currentQ.caselet}
              tableData={currentQ.tableData}
              chartData={currentQ.chartData}
              diagramType={currentQ.diagramType}
              diagramSvg={currentQ.diagramSvg}
              image={currentQ.image}
              title={currentQ.category === 'Data Interpretation' ? 'Data Interpretation Set' : 'Logical Reasoning Set'}
              topic={currentQ.topic}
              source={currentQ.source}
              setInfo={currentQ.setInfo}
            />
          )}

          {/* Right Panel: Question Card + Navigator */}
          <div className="flex flex-col gap-4 w-full">
            <PracticeQuestionCard
              questionNumber={currentIndex + 1}
              totalQuestions={config.questions.length}
              section={config.section}
              topic={currentQ.topic}
              difficulty={currentQ.difficulty}
              type={currentQ.type}
              source={currentQ.source}
              setInfo={currentQ.setInfo}
              questionText={currentQ.questionText}
              options={currentQ.options}
              selectedAnswer={userAns}
              onSelectAnswer={handleAnswerSelect}
              eliminatedOptionIds={eliminatedOptions[currentQ.id] || []}
              onToggleEliminate={toggleEliminateOption}
              correctAnswer={currentQ.correctAnswer}
              explanation={currentQ.explanation}
              showSolutionToggle={config.mode === 'instant'}
              isSolutionRevealed={isRevealed}
              onToggleSolution={toggleShowSolution}
              diagramType={!hasStimulus ? currentQ.diagramType : undefined}
              diagramSvg={!hasStimulus ? currentQ.diagramSvg : undefined}
              image={!hasStimulus ? currentQ.image : undefined}
            />

            {/* Bottom Question Navigation Controls */}
            <PracticeQuestionNavigator
              currentIndex={currentIndex}
              totalQuestions={config.questions.length}
              userAnswers={userAnswers}
              questionIds={questionIds}
              onSelectIndex={(idx) => setCurrentIndex(idx)}
            />
          </div>
        </div>
      </div>

      {/* Finish Confirmation Modal */}
      {isSubmitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400 flex items-center justify-center mx-auto border border-blue-200 dark:border-blue-800">
              <Send size={20} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Submit Practice Set?</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              You answered <strong>{answeredCount}</strong> out of <strong>{config.questions.length}</strong> questions in <strong>{formatTimer(secondsSpent)}</strong>.
            </p>
            {submitError && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{submitError}</p>}
            <div className="flex flex-col gap-2 pt-2">
              <button
                type="button"
                onClick={handleFinalSubmit}
                disabled={submitting || progressLoading}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition-colors shadow-xs text-sm cursor-pointer"
              >
                {submitting ? 'Saving…' : 'Yes, Submit & View Score'}
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => setIsSubmitModalOpen(false)}
                className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-semibold py-2.5 rounded-xl text-xs cursor-pointer"
              >
                Continue Practice
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Limit Exceeded Paywall Overlay */}
      {limitExceeded && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl text-center space-y-5">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto border border-amber-500/20">
              <Lock size={26} />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                Free Practice Allowance Reached
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-3">
                10 Free {limitExceeded.section} Questions Used
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                You’ve completed your free allowance of 10 questions for <strong>{limitExceeded.section}</strong>. Upgrade to CAT Pro to unlock unlimited practice questions across VARC, DILR, and QA, plus Daily Sprint and all CAT PYQs!
              </p>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setIsPricingModalOpen(true)}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer text-sm"
              >
                <Sparkles size={16} />
                <span>Unlock Unlimited Practice (from ₹199)</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/cat/practice')}
                className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold py-2.5 rounded-xl text-xs cursor-pointer"
              >
                Return to Practice Bank
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pricing Modal */}
      <PricingModal
        isOpen={isPricingModalOpen}
        onClose={() => setIsPricingModalOpen(false)}
        defaultTab="cat"
        onPaymentSuccess={() => {
          setIsPricingModalOpen(false);
          setLimitExceeded(null);
          fetchUserAccess().then(setAccess);
        }}
      />
    </div>
  );
}
