import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import CatNavHeader from '../../components/CAT/CatNavHeader';
import {
  PracticePassagePanel,
  PracticeStimulusPanel,
  PracticeQuestionCard,
} from '../../components/CAT/practice';
import { buildPracticeBank, type PracticeQuestionItem } from '../../data/cat/practiceBank';
import type { PracticeAttemptRecord } from '../../hooks/useCatPractice';
import { useCatPractice } from '../../hooks/useCatPractice';
import { ArrowLeft } from 'lucide-react';

export default function PracticeReviewPage() {
  const navigate = useNavigate();
  const { sessionId } = useParams<{ sessionId: string }>();
  const { isBookmarked } = useCatPractice();

  const [record, setRecord] = useState<PracticeAttemptRecord | null>(null);
  const [filter, setFilter] = useState<'all' | 'correct' | 'incorrect' | 'unanswered' | 'bookmarked'>('all');

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('svest_cat_last_result');
      if (raw) {
        const parsed: PracticeAttemptRecord = JSON.parse(raw);
        setRecord(parsed);
      } else {
        const savedHistory = localStorage.getItem('svest_cat_practice_history');
        if (savedHistory) {
          const list: PracticeAttemptRecord[] = JSON.parse(savedHistory);
          const found = list.find((item) => item.sessionId === sessionId);
          if (found) setRecord(found);
        }
      }
    } catch {
      // ignore error
    }
  }, [sessionId]);

  if (!record) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white flex items-center justify-center p-4">
        <div className="text-center space-y-3">
          <p className="text-slate-500 text-sm">Session review not found.</p>
          <button
            onClick={() => navigate('/cat/practice')}
            className="bg-blue-600 text-white font-bold text-xs px-4 py-2 rounded-lg cursor-pointer"
          >
            Back to Practice
          </button>
        </div>
      </div>
    );
  }

  // Lookup full question data from practice bank
  const allBank = buildPracticeBank();
  const questionMap = new Map(allBank.map((q) => [q.id, q]));

  const details = record.questionDetails || [];
  const fullQuestions = details
    .map((qd) => {
      const qObj = questionMap.get(qd.id);
      if (!qObj) return null;
      return {
        ...qObj,
        userAns: qd.userAns,
        correctAns: qd.correctAns,
        isCorrect: qd.isCorrect,
      };
    })
    .filter((q): q is PracticeQuestionItem & { userAns: string; correctAns: string; isCorrect: boolean } => Boolean(q));

  const filteredQuestions = fullQuestions.filter((q) => {
    if (filter === 'correct') return q.isCorrect;
    if (filter === 'incorrect') return Boolean(q.userAns) && !q.isCorrect;
    if (filter === 'unanswered') return !q.userAns;
    if (filter === 'bookmarked') return isBookmarked(q.id);
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors pb-24">
      <title>Solutions & Review | CAT Practice Bank | SVEST</title>
      <Navbar title="Review & Solutions" />
      <CatNavHeader />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div>
            <button
              onClick={() => navigate(`/cat/practice/results/${record.sessionId}`)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline mb-2 cursor-pointer"
            >
              <ArrowLeft size={14} /> Back to Results Summary
            </button>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Solutions & Logic Review
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-1">
              Section: <strong>{record.section}</strong> · Score: <strong>{record.score} pts</strong> · Accuracy: <strong>{record.accuracy}%</strong>
            </p>
          </div>

          {/* Filter Bar */}
          <div className="flex items-center gap-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1.5 rounded-xl shadow-xs overflow-x-auto no-scrollbar">
            {[
              { id: 'all', label: `All (${fullQuestions.length})` },
              { id: 'correct', label: `Correct (${fullQuestions.filter((q) => q.isCorrect).length})` },
              { id: 'incorrect', label: `Incorrect (${fullQuestions.filter((q) => Boolean(q.userAns) && !q.isCorrect).length})` },
              { id: 'unanswered', label: `Skipped (${fullQuestions.filter((q) => !q.userAns).length})` },
              { id: 'bookmarked', label: `Bookmarked (${fullQuestions.filter((q) => isBookmarked(q.id)).length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Questions Review List */}
        {filteredQuestions.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center text-slate-500">
            No questions match the selected filter.
          </div>
        ) : (
          <div className="space-y-8">
            {filteredQuestions.map((q, idx) => {
              const hasStimulus = Boolean(q.passage || q.caselet || q.tableData || q.chartData);

              return (
                <div key={q.id} className="flex flex-col gap-6">
                  <div className={`grid ${hasStimulus ? 'lg:grid-cols-2' : 'max-w-3xl mx-auto w-full grid-cols-1'} gap-6 items-start`}>
                    {q.passage && (
                      <PracticePassagePanel
                        passage={q.passage}
                        title={q.topic === 'Reading Comprehension' ? 'Reading Comprehension Passage' : q.topic}
                        source={q.source}
                        topic={q.topic}
                        setInfo={q.setInfo}
                      />
                    )}

                    {!q.passage && (q.caselet || q.tableData || q.chartData || q.diagramType) && (
                      <PracticeStimulusPanel
                        caselet={q.caselet}
                        tableData={q.tableData}
                        chartData={q.chartData}
                        diagramType={q.diagramType}
                        diagramSvg={q.diagramSvg}
                        image={q.image}
                        title={q.category === 'Data Interpretation' ? 'Data Interpretation Set' : 'Logical Reasoning Set'}
                        topic={q.topic}
                        source={q.source}
                        setInfo={q.setInfo}
                      />
                    )}

                    <PracticeQuestionCard
                      questionNumber={idx + 1}
                      totalQuestions={filteredQuestions.length}
                      section={q.section}
                      topic={q.topic}
                      difficulty={q.difficulty}
                      type={q.type}
                      source={q.source}
                      setInfo={q.setInfo}
                      questionText={q.questionText}
                      options={q.options}
                      selectedAnswer={q.userAns || ''}
                      onSelectAnswer={() => {}}
                      correctAnswer={q.correctAns}
                      explanation={q.explanation}
                      isSolutionRevealed={true}
                      diagramType={!hasStimulus ? q.diagramType : undefined}
                      diagramSvg={!hasStimulus ? q.diagramSvg : undefined}
                      image={!hasStimulus ? q.image : undefined}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
