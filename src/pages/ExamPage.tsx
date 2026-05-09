import { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { testSeries } from '../data/questions';
import { Flag, ChevronLeft, ChevronRight, Clock, Send, TriangleAlert as AlertTriangle, X, Menu } from 'lucide-react';

type QuestionStatus = 'not-visited' | 'not-answered' | 'answered' | 'marked-review' | 'answered-marked';

interface ExamState {
  answers: Record<number, string>;
  statuses: Record<number, QuestionStatus>;
  currentQuestion: number;
}

export default function ExamPage() {
  const { testId } = useParams<{ testId: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();

  const series = testSeries.find(s => s.id === testId);
  const questions = series?.questions || [];

  const [state, setState] = useState<ExamState>(() => {
    const statuses: Record<number, QuestionStatus> = {};
    questions.forEach((q) => { statuses[q.id] = 'not-visited'; });
    return { answers: {}, statuses, currentQuestion: questions[0]?.id || 1 };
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
    // Mark first question as not-answered when visited
    setState(prev => ({
      ...prev,
      statuses: {
        ...prev.statuses,
        [questions[0]?.id]: prev.statuses[questions[0]?.id] === 'not-visited'
          ? 'not-answered'
          : prev.statuses[questions[0]?.id]
      }
    }));
  }, []);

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

  const goToQuestion = (id: number) => {
    // Mark current as visited if not-visited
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
        if (answer === q.correct) correct++;
        else incorrect++;
      }
    });

    const skipped = questions.length - attempted;
    const score = correct * (series?.marksPerQuestion || 1) - incorrect * (series?.negativeMarking || 0.25);
    const maxScore = questions.length * (series?.marksPerQuestion || 1);
    const percentage = (score / maxScore) * 100;
    const passed = percentage >= (series?.passingPercentage || 60);

    const { data, error } = await supabase.from('test_attempts').insert({
      user_id: user!.id,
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
    }).select().single();

    if (!error && data) {
      navigate(`/results/${data.id}`);
    }
  }, [submitting, state, questions, series, testId, user, navigate]);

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
      case 'answered-marked': return base + 'bg-violet-700 border-violet-600 text-white ring-2 ring-green-400';
      default: return base + 'bg-gray-700 border-gray-600 text-gray-300';
    }
  };

  const timerColor = timeLeft < 300 ? 'text-red-400' : timeLeft < 600 ? 'text-amber-400' : 'text-white';

  if (!series || !currentQ) return null;

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800 px-4 py-3 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={() => setShowNav(true)}
            className="lg:hidden p-1.5 rounded-lg hover:bg-gray-800 text-gray-400"
          >
            <Menu size={18} />
          </button>
          <div className="min-w-0">
            <div className="text-white font-semibold text-sm truncate max-w-xs">{series.name}</div>
            <div className="text-gray-500 text-xs">Q {currentIndex + 1} of {questions.length}</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-2 bg-gray-800 px-3 py-2 rounded-lg font-mono font-bold ${timerColor}`}>
            <Clock size={15} />
            <span className="text-sm">{formatTime(timeLeft)}</span>
          </div>
          <button
            onClick={() => setShowSubmitModal(true)}
            className="flex items-center gap-1.5 bg-green-700 hover:bg-green-600 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
          >
            <Send size={13} />
            <span className="hidden sm:inline">Submit</span>
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Question Panel */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <div className="max-w-3xl mx-auto">
            {/* Topic badge */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs bg-blue-950 text-blue-300 px-2.5 py-1 rounded-full border border-blue-800">
                {currentQ.topic}
              </span>
              <span className="text-xs text-gray-500">
                +{series.marksPerQuestion} mark | -{series.negativeMarking} for wrong
              </span>
            </div>

            {/* Question */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 mb-5">
              <div className="flex gap-3">
                <span className="text-blue-400 font-bold text-sm flex-shrink-0">Q{currentIndex + 1}.</span>
                <p className="text-white text-sm leading-relaxed">{currentQ.text}</p>
              </div>
            </div>

            {/* Options */}
            <div className="space-y-3 mb-6">
              {currentQ.options.map((option) => {
                const isSelected = state.answers[currentQ.id] === option.id;
                return (
                  <button
                    key={option.id}
                    onClick={() => selectAnswer(option.id)}
                    className={`w-full text-left flex items-start gap-3 p-4 rounded-xl border transition-all text-sm ${
                      isSelected
                        ? 'bg-blue-900 border-blue-500 text-white'
                        : 'bg-gray-900 border-gray-700 text-gray-300 hover:border-gray-500 hover:bg-gray-800'
                    }`}
                  >
                    <span className={`flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center text-xs font-bold ${
                      isSelected ? 'bg-blue-500 border-blue-400 text-white' : 'border-gray-600 text-gray-400'
                    }`}>
                      {option.id}
                    </span>
                    <span className="pt-0.5">{option.text}</span>
                  </button>
                );
              })}
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={markForReview}
                className="flex items-center gap-2 bg-violet-900 hover:bg-violet-800 border border-violet-700 text-violet-200 text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
              >
                <Flag size={14} />
                Mark for Review
              </button>

              {state.answers[currentQ.id] && (
                <button
                  onClick={clearAnswer}
                  className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-400 text-sm px-4 py-2.5 rounded-lg transition-colors"
                >
                  Clear Response
                </button>
              )}

              <div className="flex items-center gap-2 ml-auto">
                <button
                  onClick={() => currentIndex > 0 && goToQuestion(questions[currentIndex - 1].id)}
                  disabled={currentIndex === 0}
                  className="flex items-center gap-1.5 bg-gray-800 hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed border border-gray-700 text-gray-300 text-sm px-4 py-2.5 rounded-lg transition-colors"
                >
                  <ChevronLeft size={15} /> Prev
                </button>
                <button
                  onClick={saveAndNext}
                  disabled={currentIndex === questions.length - 1}
                  className="flex items-center gap-1.5 bg-blue-700 hover:bg-blue-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors"
                >
                  Save & Next <ChevronRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </main>

        {/* Desktop Navigation Panel */}
        <aside className="hidden lg:flex w-72 bg-gray-900 border-l border-gray-800 flex-col">
          <div className="p-4 border-b border-gray-800">
            <h3 className="text-white font-semibold text-sm mb-3">Question Palette</h3>
            <div className="grid grid-cols-2 gap-y-1.5 gap-x-2 text-xs text-gray-400">
              {[
                { color: 'bg-green-600', label: 'Answered', count: statusCounts.answered },
                { color: 'bg-red-700', label: 'Not Answered', count: statusCounts.notAnswered },
                { color: 'bg-violet-700', label: 'Marked Review', count: statusCounts.markedReview },
                { color: 'bg-gray-700', label: 'Not Visited', count: statusCounts.notVisited },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-1.5">
                  <div className={`w-3 h-3 rounded-sm ${item.color}`} />
                  <span className="leading-tight">{item.label} ({item.count})</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            <div className="grid grid-cols-5 gap-1.5">
              {questions.map((q, idx) => (
                <button
                  key={q.id}
                  onClick={() => goToQuestion(q.id)}
                  className={getStatusStyle(state.statuses[q.id], q.id === state.currentQuestion)}
                  title={`Question ${idx + 1}`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>
          <div className="p-4 border-t border-gray-800">
            <button
              onClick={() => setShowSubmitModal(true)}
              className="w-full flex items-center justify-center gap-2 bg-green-700 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors text-sm"
            >
              <Send size={15} />
              Submit Test
            </button>
          </div>
        </aside>
      </div>

      {/* Mobile Navigation Drawer */}
      {showNav && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60" onClick={() => setShowNav(false)} />
          <div className="relative ml-auto w-72 bg-gray-900 h-full flex flex-col">
            <div className="p-4 border-b border-gray-800 flex items-center justify-between">
              <h3 className="text-white font-semibold text-sm">Question Palette</h3>
              <button onClick={() => setShowNav(false)} className="text-gray-400 hover:text-white">
                <X size={18} />
              </button>
            </div>
            <div className="p-4 border-b border-gray-800">
              <div className="grid grid-cols-2 gap-y-1.5 gap-x-2 text-xs text-gray-400">
                {[
                  { color: 'bg-green-600', label: 'Answered', count: statusCounts.answered },
                  { color: 'bg-red-700', label: 'Not Answered', count: statusCounts.notAnswered },
                  { color: 'bg-violet-700', label: 'Marked Review', count: statusCounts.markedReview },
                  { color: 'bg-gray-700', label: 'Not Visited', count: statusCounts.notVisited },
                ].map(item => (
                  <div key={item.label} className="flex items-center gap-1.5">
                    <div className={`w-3 h-3 rounded-sm ${item.color}`} />
                    <span className="leading-tight">{item.label} ({item.count})</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <div className="grid grid-cols-5 gap-1.5">
                {questions.map((q, idx) => (
                  <button
                    key={q.id}
                    onClick={() => goToQuestion(q.id)}
                    className={getStatusStyle(state.statuses[q.id], q.id === state.currentQuestion)}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
            </div>
            <div className="p-4 border-t border-gray-800">
              <button
                onClick={() => { setShowNav(false); setShowSubmitModal(true); }}
                className="w-full flex items-center justify-center gap-2 bg-green-700 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors text-sm"
              >
                <Send size={15} />
                Submit Test
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70" onClick={() => setShowSubmitModal(false)} />
          <div className="relative bg-gray-900 border border-gray-700 rounded-2xl p-6 max-w-sm w-full">
            <div className="w-12 h-12 bg-amber-950 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle size={24} className="text-amber-400" />
            </div>
            <h3 className="text-white font-bold text-lg text-center mb-2">Submit Test?</h3>
            <p className="text-gray-400 text-sm text-center mb-5">
              You have answered <strong className="text-white">{statusCounts.answered}</strong> of{' '}
              <strong className="text-white">{questions.length}</strong> questions.{' '}
              <strong className="text-white">{statusCounts.notAnswered + statusCounts.notVisited}</strong> questions unattempted.
            </p>
            <div className="grid grid-cols-3 gap-2 text-center text-xs mb-6">
              <div className="bg-green-950 rounded-lg p-2">
                <div className="text-green-400 font-bold text-lg">{statusCounts.answered}</div>
                <div className="text-green-600">Answered</div>
              </div>
              <div className="bg-red-950 rounded-lg p-2">
                <div className="text-red-400 font-bold text-lg">{statusCounts.notAnswered}</div>
                <div className="text-red-600">Unattempted</div>
              </div>
              <div className="bg-violet-950 rounded-lg p-2">
                <div className="text-violet-400 font-bold text-lg">{statusCounts.markedReview}</div>
                <div className="text-violet-600">Marked</div>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="flex-1 py-2.5 rounded-lg border border-gray-700 text-gray-300 hover:bg-gray-800 text-sm transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="flex-1 py-2.5 rounded-lg bg-green-700 hover:bg-green-600 disabled:opacity-60 text-white font-semibold text-sm transition-colors"
              >
                {submitting ? 'Submitting...' : 'Submit Now'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
