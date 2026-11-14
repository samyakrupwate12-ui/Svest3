import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Timer from '../../components/CAT/Timer';
import QuestionPalette from '../../components/CAT/QuestionPalette';
import QuestionPlayer from '../../components/CAT/QuestionPlayer';
import ResultModal from '../../components/CAT/ResultModal';
import { useCatProgress } from '../../hooks/useCatProgress';
import { getDaySprint, getQuestionsByIds, getRcSet, getDilrSet } from '../../services/catService';
import type { CatQuestion, QuestionStatus, SprintAttempt, RcSet } from '../../types/cat';
import { Flag, ChevronLeft, ChevronRight, Send, Lock, Sparkles, Clock, Play } from 'lucide-react';
import { fetchUserAccess, startDailySprintTrial, type UserAccessResponse } from '../../services/billingService';
import PricingModal from '../../components/billing/PricingModal';
import { useAuth } from '../../contexts/AuthContext';

// Display label for the outer section indicator — RC and VA are both part
// of the VARC exam area, so they're shown as "VARC" here even though each
// routes to a different player internally (see QuestionPlayer).
function displaySection(section: CatQuestion['section']) {
  return section === 'RC' || section === 'VA' ? 'VARC' : section;
}

export default function SprintPage() {
  const { user } = useAuth();
  const { day } = useParams<{ day: string }>();
  const dayNum = Number(day);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { schedule, getAttempt, saveProgress, submitAttempt } = useCatProgress();

  const [access, setAccess] = useState<UserAccessResponse | null>(null);
  const [accessLoading, setAccessLoading] = useState(true);
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);
  const [startingTrial, setStartingTrial] = useState(false);

  useEffect(() => {
    fetchUserAccess().then((data) => {
      setAccess(data);
      setAccessLoading(false);
    });
  }, [user]);

  const daySprint = useMemo(() => getDaySprint(dayNum), [dayNum]);

  // RC is the one lazy-loaded piece — the 26-passage bank (~240KB) is only
  // fetched here, when a sprint that actually needs a passage is opened,
  // not on initial app load. Everything else (VA/DILR/QA) stays the
  // synchronous mock lookup it always was.
  const [rcData, setRcData] = useState<{ set: RcSet; questions: CatQuestion[] } | null>(null);
  const [rcLoading, setRcLoading] = useState(true);
  const [rcSubmitted, setRcSubmitted] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setRcLoading(true);
    setRcData(null);
    setRcSubmitted(false);
    if (daySprint) {
      getRcSet(daySprint.rcSetId).then((data) => {
        if (!cancelled) {
          setRcData(data);
          setRcLoading(false);
        }
      });
    }
    return () => {
      cancelled = true;
    };
  }, [daySprint?.rcSetId]);

  // Build the full ordered 16-question sequence for the day: RC passage's
  // questions, then any standalone VA, then the DILR set's questions, then
  // QA. The palette and Prev/Next footer walk this whole list; RC/DILR
  // questions are also handed to QuestionPlayer grouped by their set so the
  // passage/caselet stays visible while moving between them.
  const questions: CatQuestion[] = useMemo(() => {
    if (!daySprint) return [];
    const rc = rcData?.questions ?? [];
    const va = getQuestionsByIds(daySprint.vaQuestionIds);
    const dilrSet = getDilrSet(daySprint.dilrSetId);
    const dilr = dilrSet ? getQuestionsByIds(dilrSet.questionIds) : [];
    const qa = getQuestionsByIds(daySprint.qaQuestionIds);
    return [...rc, ...va, ...dilr, ...qa];
  }, [daySprint, rcData]);

  const savedAttempt = getAttempt(dayNum);
  const alreadySubmitted = Boolean(savedAttempt?.submittedAt);
  const [reviewMode, setReviewMode] = useState(alreadySubmitted || searchParams.get('review') === '1');

  const [answers, setAnswers] = useState<Record<string, string>>(savedAttempt?.answers ?? {});
  const [statuses, setStatuses] = useState<Record<string, QuestionStatus>>(savedAttempt?.statuses ?? {});
  const [timeSpent, setTimeSpent] = useState<Record<string, number>>(savedAttempt?.timeSpentSeconds ?? {});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [elapsedTotal, setElapsedTotal] = useState(savedAttempt?.timeTakenSeconds ?? 0);

  const current = questions[currentIndex];
  const questionEnteredAt = useRef(Date.now());

  useEffect(() => {
    questionEnteredAt.current = Date.now();
  }, [currentIndex]);

  // Records elapsed seconds on the question being left, called right before
  // navigating away from it (goTo / submit).
  const flushTimeSpent = () => {
    if (!current || reviewMode) return;
    const seconds = Math.round((Date.now() - questionEnteredAt.current) / 1000);
    setTimeSpent((prev) => ({ ...prev, [current.id]: (prev[current.id] ?? 0) + seconds }));
  };

  useEffect(() => {
    if (!current || reviewMode) return;
    setStatuses((prev) =>
      prev[current.id] ? prev : { ...prev, [current.id]: 'not-answered' }
    );
  }, [current, reviewMode]);

  if (accessLoading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // 1. If not paid and trial not yet started, require explicit click to start trial
  if (!access?.catPaid && !access?.sprintTrial?.started) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white flex flex-col">
        <Navbar backTo="/cat" title="Daily Sprint" />
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center shadow-xl">
            <div className="w-14 h-14 bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 rounded-2xl flex items-center justify-center mx-auto mb-4 text-blue-600 dark:text-blue-400">
              <Clock size={28} />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mb-2">
              Start Your 120-Hour Free Sprint Trial
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
              Your 120-hour trial begins only when you explicitly start your first sprint. Enjoy full access to Daily Sprint with instant ranking and score analysis.
            </p>
            <button
              onClick={async () => {
                setStartingTrial(true);
                await startDailySprintTrial();
                const updated = await fetchUserAccess();
                setAccess(updated);
                setStartingTrial(false);
              }}
              disabled={startingTrial}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md transition-colors"
            >
              <Play size={14} fill="white" /> {startingTrial ? 'Starting Trial...' : 'Start 120-Hour Free Trial'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 2. If not paid and trial expired, require upgrade
  if (!access?.catPaid && access?.sprintTrial?.expired) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white flex flex-col">
        <Navbar backTo="/cat" title="Daily Sprint" />
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center shadow-xl">
            <div className="w-14 h-14 bg-rose-50 dark:bg-rose-950/70 border border-rose-200 dark:border-rose-800 rounded-2xl flex items-center justify-center mx-auto mb-4 text-rose-600 dark:text-rose-400">
              <Lock size={26} />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mb-2">
              120-Hour Sprint Trial Expired
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
              Your free sprint trial has completed. Upgrade to the CAT 30-Day Pass (₹199) or Annual Pass (₹799) to continue Daily Sprint and unlock full preparation access.
            </p>
            <div className="space-y-3">
              <button
                onClick={() => setIsPricingModalOpen(true)}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md transition-colors"
              >
                <Sparkles size={14} /> Unlock CAT Access (₹199)
              </button>
              <button
                onClick={() => navigate('/cat')}
                className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-semibold cursor-pointer transition-colors"
              >
                Back to CAT Dashboard
              </button>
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

  if (!daySprint) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white flex items-center justify-center">
        <p className="text-gray-500 dark:text-gray-500 text-sm">Sprint not found for Day {day}.</p>
      </div>
    );
  }

  if (rcLoading || !rcData) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white flex flex-col">
        <Navbar backTo="/cat" title="Daily Sprint" />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500 dark:text-gray-500 text-sm">Loading today's passage...</p>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white flex items-center justify-center">
        <p className="text-gray-500 dark:text-gray-500 text-sm">Sprint not found for Day {day}.</p>
      </div>
    );
  }

  const selectOption = (optionId: string) => {
    if (reviewMode) return;
    setAnswers((prev) => ({ ...prev, [current.id]: optionId }));
    setStatuses((prev) => ({
      ...prev,
      [current.id]: prev[current.id] === 'marked-review' ? 'answered-marked' : 'answered',
    }));
  };

  // RC shows all of its questions at once, so answering one doesn't go
  // through the single "current question" flow above — this targets the
  // question explicitly instead of `current.id`.
  const selectRcOption = (questionId: string, optionId: string) => {
    if (reviewMode || rcSubmitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
    setStatuses((prev) => ({ ...prev, [questionId]: 'answered' }));
  };

  const submitRc = () => {
    setRcSubmitted(true);
    setStatuses((prev) => {
      const next = { ...prev };
      for (const q of rcData.questions) {
        if (!next[q.id]) next[q.id] = 'not-answered';
      }
      return next;
    });
  };

  const toggleMarkReview = () => {
    if (reviewMode) return;
    setStatuses((prev) => {
      const s = prev[current.id];
      const next: QuestionStatus =
        s === 'marked-review' || s === 'answered-marked'
          ? answers[current.id]
            ? 'answered'
            : 'not-answered'
          : answers[current.id]
          ? 'answered-marked'
          : 'marked-review';
      return { ...prev, [current.id]: next };
    });
  };

  const goTo = (index: number) => {
    if (index < 0 || index >= questions.length) return;
    flushTimeSpent();
    setCurrentIndex(index);
  };

  const handleTick = () => setElapsedTotal((e) => e + 1);

  const handleSubmit = () => {
    flushTimeSpent();
    const correctCount = questions.filter((q) => answers[q.id] === q.correct).length;
    const accuracy = Math.round((correctCount / questions.length) * 100);

    const attempt: SprintAttempt = {
      day: dayNum,
      rcPassageId: rcData.set.id, // tracked so the scheduler won't repeat it until all 26 are used
      answers,
      statuses,
      timeSpentSeconds: timeSpent,
      submittedAt: new Date().toISOString(),
      score: correctCount,
      accuracy,
      timeTakenSeconds: elapsedTotal,
    };
    submitAttempt(dayNum, attempt);
    saveProgress(dayNum, attempt);
    setShowResult(true);
  };

  // RC + VA are reported together as "VARC" in the result breakdown, since
  // that's how the exam area is scored even though they use different players.
  const sectionBreakdown = [
    { label: 'VARC', members: ['RC', 'VA'] as CatQuestion['section'][] },
    { label: 'DILR', members: ['DILR'] as CatQuestion['section'][] },
    { label: 'QA', members: ['QA'] as CatQuestion['section'][] },
  ].map(({ label, members }) => {
    const sectionQs = questions.filter((q) => members.includes(q.section));
    const correct = sectionQs.filter((q) => answers[q.id] === q.correct).length;
    return { section: label, correct, total: sectionQs.length };
  });

  const answeredCount = Object.values(statuses).filter((s) => s === 'answered' || s === 'answered-marked').length;

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors">
      <title>CAT Daily Sprint - Day {dayNum} | SVEST</title>
      <meta name="robots" content="noindex, nofollow" />
      <link rel="canonical" href={`https://www.svest.in/cat/sprint/${day}`} />
      <Navbar backTo="/cat" title={reviewMode ? 'Review' : 'Daily Sprint'} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">Day {dayNum} · {schedule.month}</h1>
            <p className="text-gray-500 dark:text-gray-500 text-xs mt-0.5">
              {reviewMode ? 'Read-only review' : `${answeredCount}/${questions.length} answered`}
            </p>
          </div>
          {!reviewMode && <Timer running={!showResult} onTick={handleTick} />}
        </div>

        <div className="grid lg:grid-cols-[1fr_280px] gap-6">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm dark:shadow-none">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide">
                {displaySection(current.section)} · Question {currentIndex + 1} of {questions.length}
              </span>
              {!reviewMode && current.section !== 'RC' && (
                <button
                  onClick={toggleMarkReview}
                  className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
                    statuses[current.id] === 'marked-review' || statuses[current.id] === 'answered-marked'
                      ? 'bg-purple-600 border-purple-600 text-white'
                      : 'border-purple-300 dark:border-purple-700 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950'
                  }`}
                >
                  <Flag size={12} /> Mark for Review
                </button>
              )}
            </div>

            <QuestionPlayer
              questions={questions}
              currentIndex={currentIndex}
              answers={answers}
              statuses={statuses}
              timeSpentSeconds={timeSpent}
              reviewMode={reviewMode}
              onSelectOption={selectOption}
              onJumpToIndex={goTo}
              rcData={rcData}
              rcSubmitted={rcSubmitted}
              onSelectRcOption={selectRcOption}
              onSubmitRc={submitRc}
            />

            <div className="flex items-center justify-between mt-6 pt-2">
              <button
                onClick={() => goTo(currentIndex - 1)}
                disabled={currentIndex === 0}
                className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white disabled:opacity-30 disabled:cursor-not-allowed px-3 py-2"
              >
                <ChevronLeft size={16} /> Previous
              </button>

              {reviewMode ? (
                <button
                  onClick={() => goTo(currentIndex + 1)}
                  disabled={currentIndex === questions.length - 1}
                  className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 text-sm font-medium px-4 py-2 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  Next Question <ChevronRight size={16} />
                </button>
              ) : currentIndex === questions.length - 1 ? (
                <button
                  onClick={handleSubmit}
                  className="flex items-center gap-1.5 bg-green-600 hover:bg-green-500 text-white text-sm font-semibold px-5 py-2.5 rounded-lg"
                >
                  <Send size={14} /> Submit Sprint
                </button>
              ) : (
                <button
                  onClick={() => goTo(currentIndex + 1)}
                  className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-4 py-2 rounded-lg"
                >
                  Next <ChevronRight size={16} />
                </button>
              )}
            </div>
          </div>

          <QuestionPalette
            questions={questions}
            statuses={statuses}
            currentId={current.id}
            onSelect={(id) => goTo(questions.findIndex((q) => q.id === id))}
          />
        </div>
      </div>

      {showResult && (
        <ResultModal
          day={dayNum}
          month={schedule.month}
          score={getAttempt(dayNum)?.score ?? 0}
          accuracy={getAttempt(dayNum)?.accuracy ?? 0}
          timeTakenMin={Math.round(elapsedTotal / 60)}
          sectionBreakdown={sectionBreakdown}
          onContinueTomorrow={() => navigate('/cat')}
          onReviewSolutions={() => {
            setShowResult(false);
            setReviewMode(true);
            setCurrentIndex(0);
          }}
        />
      )}
    </div>
  );
}
