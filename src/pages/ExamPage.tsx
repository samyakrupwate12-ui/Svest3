import BrandLogo from '../components/BrandLogo';
import { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { allMocks } from '../data/allMocks';
import { useAuth } from '../contexts/AuthContext';
import { saveMockAttemptAsync, getMockAttemptById } from '../services/progressService';
import type { MockType, TestSnapshot } from '../types/progress';
import { Flag, ChevronLeft, ChevronRight, Clock, Send, TriangleAlert as AlertTriangle, X, Menu, Lock, Sparkles } from 'lucide-react';
import { fetchUserAccess, type UserAccessResponse } from '../services/billingService';
import PricingModal from '../components/billing/PricingModal';

type QuestionStatus = 'not-visited' | 'not-answered' | 'answered' | 'marked-review' | 'answered-marked';

interface ExamState {
  answers: Record<string, string>;
  statuses: Record<string, QuestionStatus>;
  currentQuestion: string;
}

// Normalizes an option into a consistent { id, text } shape,
// even if a mock file supplies plain strings instead of objects.
function normalizeOption(option: any, index: number) {
  if (typeof option === 'string') {
    return { id: String.fromCharCode(65 + index), text: option };
  }
  return { id: String(option.id), text: option.text };
}

// Normalizes the `options` field into a flat [{id, text}] array regardless
// of whether the source mock stored options as:
//   - an array of strings                (RA-style-ish)
//   - an array of {id, text} objects
//   - an object keyed by letter, e.g. { a: "...", b: "...", c: "...", d: "..." }  (mock5)
function normalizeOptions(rawOptions: any) {
  if (Array.isArray(rawOptions)) {
    return rawOptions.map((opt, i) => normalizeOption(opt, i));
  }
  if (rawOptions && typeof rawOptions === 'object') {
    // mock5 shape: { a: "text", b: "text", c: "text", d: "text" }
    return Object.entries(rawOptions).map(([key, text]) => ({
      id: key,
      text: String(text),
    }));
  }
  return [];
}

// Normalizes a raw question object into the shape ExamPage renders,
// regardless of which mock source it came from. Handles the known shapes:
//   RA style:   { id, text, options: [{id,text}], correct, topic }
//   MF style A: { id, question, options: string[], answer }              (mock1, mock2 wrapper chunks)
//   MF style B: { question_number, question, options: string[], correct_answer } (mock2 tail chunk)
//   MF style C: { number, question, options: {a,b,c,d}, answer }         (mock5)
function normalizeQuestion(q: any, index: number) {
  const id = String(q.id ?? q.question_number ?? q.number ?? index + 1);
  const text = q.text ?? q.question ?? '';
  const options = normalizeOptions(q.options);

  // `correct` must match an option's id. RA mocks already store it that way.
  let correct = q.correct;

  if (correct === undefined && q.correct_answer !== undefined) {
    // MF style B: correct_answer holds the full option TEXT -> resolve to id
    const match = options.find((o: any) => o.text === q.correct_answer);
    correct = match ? match.id : q.correct_answer;
  } else if (correct === undefined && q.answer !== undefined) {
    // MF styles A & C: `answer` may hold either the full option TEXT
    // (mock1/mock2) or the option KEY itself, e.g. "a"/"b" (mock5).
    const matchesId = options.some((o: any) => o.id === q.answer);
    if (matchesId) {
      correct = q.answer;
    } else {
      const match = options.find((o: any) => o.text === q.answer);
      correct = match ? match.id : q.answer;
    }
  }

  return {
    ...q,
    id,
    text,
    options,
    correct,
    topic: q.topic ?? q.unit ?? 'General',
  };
}

export default function ExamPage() {
  const { testId } = useParams<{ testId: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const retakeAttemptId = searchParams.get('retake');

  // ── Retake: load snapshot to replay exact same question order ──
  const [snapshotQuestionIds, setSnapshotQuestionIds] = useState<string[] | null>(null);
  const [snapshotLoading, setSnapshotLoading] = useState(!!retakeAttemptId);

  useEffect(() => {
    if (!retakeAttemptId) return;
    let cancelled = false;
    getMockAttemptById(retakeAttemptId).then((attempt) => {
      if (!cancelled && attempt?.test_snapshot?.questionIds) {
        setSnapshotQuestionIds(attempt.test_snapshot.questionIds);
      }
      if (!cancelled) setSnapshotLoading(false);
    });
    return () => { cancelled = true; };
  }, [retakeAttemptId]);

  const [access, setAccess] = useState<UserAccessResponse | null>(null);
  const [accessLoading, setAccessLoading] = useState(true);
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);

  useEffect(() => {
    fetchUserAccess().then((data) => {
      setAccess(data);
      setAccessLoading(false);
    });
  }, [user]);

  const certScope = (() => {
    if (testId?.startsWith('mf-') || testId === 'nism-mfd') return 'nism-series-va';
    if (testId?.startsWith('nism-ia')) return 'nism-series-xa';
    return 'nism-series-xv';
  })();

  const isFreeMock = testId === 'nism-ra' || testId === 'mf-mock-1' || testId === 'nism-ia';
  const isUnlocked = isFreeMock || Boolean(access?.nismBundleActive) || Boolean(access?.nismGrants[certScope]?.active);

  // Normalize ID comparison so it works whether mock IDs are strings or numbers
  // (this was the root cause of the blank page: RA mocks used one ID type,
  // Mutual Fund mocks used another, so === silently failed to match).
  const series = allMocks.find(s => String(s.id) === String(testId));

  const allNormalized = (series?.questions || []).map((q: unknown, idx: number) => normalizeQuestion(q, idx));

  // If retaking, reorder questions to match the snapshot's exact order.
  // Otherwise, use the default order from the mock data.
  const questions = (() => {
    if (snapshotQuestionIds && snapshotQuestionIds.length > 0) {
      const byId = new Map(allNormalized.map((q: ReturnType<typeof normalizeQuestion>) => [String(q.id), q]));
      return snapshotQuestionIds
        .map((id) => byId.get(String(id)))
        .filter((q): q is ReturnType<typeof normalizeQuestion> => q !== undefined);
    }
    return allNormalized;
  })();

  const [state, setState] = useState<ExamState>(() => {
    const statuses: Record<string, QuestionStatus> = {};
    questions.forEach((q) => { statuses[q.id] = 'not-visited'; });
    return { answers: {}, statuses, currentQuestion: questions[0]?.id ?? '' };
  });

  const totalSeconds = (series?.duration || 120) * 60;
  const [timeLeft, setTimeLeft] = useState(totalSeconds);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const startTime = useRef(Date.now());

  const currentQ = questions.find(q => q.id === state.currentQuestion);
  const currentIndex = questions.findIndex(q => q.id === state.currentQuestion);

  useEffect(() => {
    if (!questions[0]) return;
    setState(prev => ({
      ...prev,
      statuses: {
        ...prev.statuses,
        [questions[0].id]: prev.statuses[questions[0].id] === 'not-visited'
          ? 'not-answered'
          : prev.statuses[questions[0].id]
      }
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [series?.id]);

  useEffect(() => {
    if (timeLeft <= 0) {
      handleSubmit();
      return;
    }
    const interval = setInterval(() => setTimeLeft(t => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  const formatTime = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const goToQuestion = (id: string) => {
    setState(prev => {
      const current = prev.statuses[id];
      return {
        ...prev,
        currentQuestion: id,
        statuses: {
          ...prev.statuses,
          [id]: current === 'not-visited' ? 'not-answered' : current
        }
      };
    });
    setShowNav(false);
  };

  const selectAnswer = (optionId: string) => {
    setState(prev => {
      const isMarked = prev.statuses[prev.currentQuestion] === 'marked-review' || prev.statuses[prev.currentQuestion] === 'answered-marked';
      return {
        ...prev,
        answers: { ...prev.answers, [prev.currentQuestion]: optionId },
        statuses: {
          ...prev.statuses,
          [prev.currentQuestion]: isMarked ? 'answered-marked' : 'answered'
        }
      };
    });
  };

  const clearAnswer = () => {
    setState(prev => {
      const { [prev.currentQuestion]: _, ...rest } = prev.answers;
      const isMarked = prev.statuses[prev.currentQuestion] === 'answered-marked';
      return {
        ...prev,
        answers: rest,
        statuses: {
          ...prev.statuses,
          [prev.currentQuestion]: isMarked ? 'marked-review' : 'not-answered'
        }
      };
    });
  };

  const markForReview = () => {
    setState(prev => {
      const hasAnswer = !!prev.answers[prev.currentQuestion];
      return {
        ...prev,
        statuses: {
          ...prev.statuses,
          [prev.currentQuestion]: hasAnswer ? 'answered-marked' : 'marked-review'
        }
      };
    });
  };

  const saveAndNext = () => {
    if (currentIndex < questions.length - 1) {
      const nextId = questions[currentIndex + 1].id;
      goToQuestion(nextId);
    }
  };

  const handleSubmit = useCallback(async () => {
    if (submitting) return;
    setSubmitting(true);
    setShowSubmitModal(false);

    const timeTaken = Math.floor((Date.now() - startTime.current) / 1000);
    let correct = 0, incorrect = 0, attempted = 0;

    questions.forEach(q => {
      const answer = state.answers[q.id];
      if (answer) {
        attempted++;
        // Normalize both sides so "A" === "A" regardless of how the
        // mock's `correct` field was typed (string id vs option index).
        if (String(answer) === String(q.correct)) correct++;
        else incorrect++;
      }
    });

    const skipped = questions.length - attempted;
    const score = correct * (series?.marksPerQuestion || 1) - incorrect * (series?.negativeMarking || 0.25);
    const maxScore = questions.length * (series?.marksPerQuestion || 1);
    const percentage = (score / maxScore) * 100;
    const passed = percentage >= (series?.passingPercentage || 60);

    const attemptId = Date.now().toString();

    const result = {
      id: attemptId,
      test_id: testId!,
      test_name: series?.name || '',
      submitted_at: new Date().toISOString(),
      total_questions: questions.length,
      attempted,
      correct,
      incorrect,
      skipped,
      score: Math.max(score, 0),
      max_score: maxScore,
      percentage: Math.max(percentage, 0),
      passed,
      time_taken_seconds: timeTaken,
      answers: state.answers
    };

    localStorage.setItem('svest_result', JSON.stringify(result));

    const savedAttempts = localStorage.getItem('svest_attempts');
    const attempts = savedAttempts ? JSON.parse(savedAttempts) : [];
    localStorage.setItem('svest_attempts', JSON.stringify([result, ...attempts]));

    // ── Persist to Supabase (fire-and-forget) ──
    if (user?.id) {
      const mockType: MockType = testId!.startsWith('mf-') ? 'nism-mf' : 'nism-ra';
      const snapshot: TestSnapshot = {
        questionIds: questions.map((q) => String(q.id)),
        testId: testId!,
        testName: series?.name || '',
        mockType,
        answers: state.answers,
        rawScore: Math.max(score, 0),
        maxScore,
        percentage: Math.max(percentage, 0),
        passed,
      };
      saveMockAttemptAsync({
        user_id: user.id,
        mock_id: testId!,
        mock_type: mockType,
        score: Math.round(Math.max(score, 0)),
        correct,
        incorrect,
        unattempted: skipped,
        accuracy: attempted > 0 ? Math.round((correct / attempted) * 100) : 0,
        time_taken: timeTaken,
        total_questions: questions.length,
        completed_at: new Date().toISOString(),
        test_snapshot: snapshot,
      });
    }

    navigate(`/results/${attemptId}`);
  }, [submitting, state, questions, series, testId, navigate, user]);

  const statusCounts = {
    answered: Object.values(state.statuses).filter(s => s === 'answered').length,
    notAnswered: Object.values(state.statuses).filter(s => s === 'not-answered').length,
    markedReview: Object.values(state.statuses).filter(s => s === 'marked-review' || s === 'answered-marked').length,
    notVisited: Object.values(state.statuses).filter(s => s === 'not-visited').length,
  };

  const getStatusStyle = (status: QuestionStatus, isCurrent: boolean) => {
    const base = 'w-8 h-8 rounded-md text-xs font-bold flex items-center justify-center cursor-pointer transition-all border ';
    if (isCurrent) return base + 'ring-2 ring-white ring-offset-1 ring-offset-gray-900 ';
    switch (status) {
      case 'answered': return base + 'bg-green-600 border-green-500 text-white';
      case 'not-answered': return base + 'bg-red-700 border-red-600 text-white';
      case 'marked-review': return base + 'bg-violet-700 border-violet-600 text-white';
      case 'answered-marked': return base + 'bg-violet-700 border-violet-600 text-white ring-2 ring-green-600 dark:ring-green-400';
      default: return base + 'bg-gray-300 dark:bg-gray-700 border-gray-400 dark:border-gray-600 text-gray-700 dark:text-gray-300';
    }
  };

  const timerColor = timeLeft < 300 ? 'text-red-600 dark:text-red-400' : timeLeft < 600 ? 'text-amber-600 dark:text-amber-400' : 'text-gray-900 dark:text-white';

  // Instead of silently returning null (which produced the blank/black screen),
  // show a visible, actionable error. This makes any future mock-data mismatch
  // immediately obvious instead of a mystery blank page.
  if (snapshotLoading || accessLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-gray-400 text-sm">Verifying test access...</span>
        </div>
      </div>
    );
  }

  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center shadow-xl">
          <div className="w-14 h-14 bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 rounded-2xl flex items-center justify-center mx-auto mb-4 text-blue-600 dark:text-blue-400">
            <Lock size={26} />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mb-2">
            Mock Test Locked
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
            "{series?.name || testId}" is a premium mock test. Unlock all 5 mocks for this certification (₹149 / 90 days) or the All-Certification Bundle (₹349 / 180 days). One-time payment.
          </p>
          <div className="space-y-3">
            <button
              onClick={() => setIsPricingModalOpen(true)}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md transition-colors"
            >
              <Sparkles size={14} /> Unlock Access Now
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-semibold cursor-pointer transition-colors"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
        <PricingModal
          isOpen={isPricingModalOpen}
          onClose={() => setIsPricingModalOpen(false)}
          category="nism"
          selectedCertification={certScope}
          userAccess={access}
          onSuccess={() => fetchUserAccess().then(setAccess)}
        />
      </div>
    );
  }

  if (!series || !currentQ) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-gray-100 dark:bg-gray-900 border border-red-200 dark:border-red-800 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle size={20} className="text-red-600 dark:text-red-400" />
            <h2 className="font-bold text-lg">Test data not found</h2>
          </div>
          {!series ? (
            <>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                No mock series matches testId <code className="text-red-700 dark:text-red-300">"{testId}"</code>.
              </p>
              <p className="text-gray-500 text-xs mb-1">Available IDs:</p>
              <ul className="text-xs text-gray-600 dark:text-gray-400 list-disc list-inside max-h-40 overflow-y-auto">
                {allMocks.map((m: any) => (
                  <li key={String(m.id)}><code>{String(m.id)}</code></li>
                ))}
              </ul>
            </>
          ) : (
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Series "{series.name}" was found but has no valid questions array, or its
              current question id ("{state.currentQuestion}") doesn't match any question id.
              Check that every question object has a unique <code>id</code> field.
            </p>
          )}
          <button
            onClick={() => navigate('/')}
            className="mt-4 w-full py-2.5 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-sm border border-gray-300 dark:border-gray-700"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white flex flex-col">
      <title>{series?.name ? `${series.name} | SVEST` : 'Mock Test Player | SVEST'}</title>
      <meta name="robots" content="noindex, nofollow" />
      <link rel="canonical" href={`https://www.svest.in/exam/${testId}`} />
      <header className="bg-gray-100 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 py-3 flex flex-wrap gap-2 items-center justify-between sticky top-0 z-50">
        <BrandLogo compact />
        <div className="flex items-center gap-3 min-w-0">
          <button onClick={() => setShowNav(true)} className="lg:hidden p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400">
            <Menu size={18} />
          </button>
          <div className="min-w-0">
            <div className="text-gray-900 dark:text-white font-semibold text-sm truncate max-w-xs">{series.name}</div>
            <div className="text-gray-500 text-xs">Q {currentIndex + 1} of {questions.length}</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-2 bg-gray-200 dark:bg-gray-800 px-3 py-2 rounded-lg font-mono font-bold ${timerColor}`}>
            <Clock size={15} />
            <span className="text-sm">{formatTime(timeLeft)}</span>
          </div>
          <button onClick={() => setShowSubmitModal(true)} className="flex items-center gap-1.5 bg-green-700 hover:bg-green-600 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors">
            <Send size={13} />
            <span className="hidden sm:inline">Submit</span>
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 px-2.5 py-1 rounded-full border border-blue-200 dark:border-blue-800">
                {currentQ.topic}
              </span>
              <span className="text-xs text-gray-500">
                +{series.marksPerQuestion} mark | -{series.negativeMarking} for wrong
              </span>
            </div>

            <div className="bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 mb-5">
              <div className="flex gap-3">
                <span className="text-blue-600 dark:text-blue-400 font-bold text-sm flex-shrink-0">Q{currentIndex + 1}.</span>
                <p className="text-gray-900 dark:text-white text-sm leading-relaxed">{currentQ.text}</p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              {currentQ.options.map((option) => {
                const isSelected = state.answers[currentQ.id] === option.id;
                return (
                  <button
                    key={option.id}
                    onClick={() => selectAnswer(option.id)}
                    className={`w-full text-left flex items-start gap-3 p-4 rounded-xl border transition-all text-sm ${
                      isSelected
                        ? 'bg-blue-100 dark:bg-blue-900 border-blue-500 text-blue-900 dark:text-white'
                        : 'bg-gray-100 dark:bg-gray-900 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-500 hover:bg-gray-200 dark:hover:bg-gray-800'
                    }`}
                  >
                    <span className={`flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center text-xs font-bold ${
                      isSelected ? 'bg-blue-500 border-blue-600 dark:border-blue-400 text-white' : 'border-gray-600 text-gray-600 dark:text-gray-400'
                    }`}>
                      {option.id}
                    </span>
                    <span className="pt-0.5">{option.text}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3">
              <button onClick={markForReview} className="flex items-center gap-2 bg-violet-100 dark:bg-violet-900 hover:bg-violet-200 dark:hover:bg-violet-800 border border-violet-300 dark:border-violet-700 text-violet-800 dark:text-violet-200 text-sm font-medium px-4 py-2.5 rounded-lg transition-colors">
                <Flag size={14} />
                Mark for Review
              </button>

              {state.answers[currentQ.id] && (
                <button onClick={clearAnswer} className="flex items-center gap-2 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 border border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-400 text-sm px-4 py-2.5 rounded-lg transition-colors">
                  Clear Response
                </button>
              )}

              <div className="flex items-center gap-2 ml-auto">
                <button onClick={() => currentIndex > 0 && goToQuestion(questions[currentIndex - 1].id)} disabled={currentIndex === 0} className="flex items-center gap-1.5 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-sm px-4 py-2.5 rounded-lg transition-colors">
                  <ChevronLeft size={15} /> Prev
                </button>
                <button onClick={saveAndNext} disabled={currentIndex === questions.length - 1} className="flex items-center gap-1.5 bg-blue-700 hover:bg-blue-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors">
                  Save & Next <ChevronRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </main>

        <aside className="hidden lg:flex w-72 bg-gray-100 dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 flex-col">
          <div className="p-4 border-b border-gray-200 dark:border-gray-800">
            <h3 className="text-gray-900 dark:text-white font-semibold text-sm mb-3">Question Palette</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            <div className="grid grid-cols-5 gap-1.5">
              {questions.map((q, idx) => (
                <button key={q.id} onClick={() => goToQuestion(q.id)} className={getStatusStyle(state.statuses[q.id], q.id === state.currentQuestion)}>
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>
          <div className="p-4 border-t border-gray-200 dark:border-gray-800">
            <button onClick={() => setShowSubmitModal(true)} className="w-full flex items-center justify-center gap-2 bg-green-700 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors text-sm">
              <Send size={15} />
              Submit Test
            </button>
          </div>
        </aside>
      </div>

      {showNav && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowNav(false)} />
          <div className="relative ml-auto w-72 bg-gray-100 dark:bg-gray-900 h-full flex flex-col">
            <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
              <h3 className="text-gray-900 dark:text-white font-semibold text-sm">Question Palette</h3>
              <button onClick={() => setShowNav(false)} className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                <X size={18} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <div className="grid grid-cols-5 gap-1.5">
                {questions.map((q, idx) => (
                  <button key={q.id} onClick={() => goToQuestion(q.id)} className={getStatusStyle(state.statuses[q.id], q.id === state.currentQuestion)}>
                    {idx + 1}
                  </button>
                ))}
              </div>
            </div>
            <div className="p-4 border-t border-gray-200 dark:border-gray-800">
              <button onClick={() => { setShowNav(false); setShowSubmitModal(true); }} className="w-full flex items-center justify-center gap-2 bg-green-700 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors text-sm">
                <Send size={15} />
                Submit Test
              </button>
            </div>
          </div>
        </div>
      )}

      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70" onClick={() => setShowSubmitModal(false)} />
          <div className="relative bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-2xl p-6 max-w-sm w-full">
            <div className="w-12 h-12 bg-amber-50 dark:bg-amber-950 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle size={24} className="text-amber-600 dark:text-amber-400" />
            </div>
            <h3 className="text-gray-900 dark:text-white font-bold text-lg text-center mb-2">Submit Test?</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm text-center mb-5">
              You have answered <strong className="text-gray-900 dark:text-white">{statusCounts.answered}</strong> of{' '}
              <strong className="text-gray-900 dark:text-white">{questions.length}</strong> questions.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setShowSubmitModal(false)} className="flex-1 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800 text-sm transition-colors">
                Cancel
              </button>
              <button onClick={handleSubmit} disabled={submitting} className="flex-1 py-2.5 rounded-lg bg-green-700 hover:bg-green-600 disabled:opacity-60 text-white font-semibold text-sm transition-colors">
                {submitting ? 'Submitting...' : 'Submit Now'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

