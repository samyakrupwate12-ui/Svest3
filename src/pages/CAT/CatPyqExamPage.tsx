import BrandLogo from '../../components/BrandLogo';
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { getPyqPaperById } from '../../data/cat/pyqRegistry';
import CatCalculator from '../../components/CAT/CatCalculator';
import CatPyqPalette from '../../components/CAT/CatPyqPalette';
import type { PyqQuestionStatus } from '../../components/CAT/CatPyqPalette';
import { 
  Maximize2, Minimize2, Calculator, AlertCircle, CheckCircle, Home, BarChart2,
  Check, X, Info, Lock, Sparkles
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { getMockAttemptById, saveMockAttempt } from '../../services/progressService';
import { percentileRegistry, interpolatePercentile } from '../../services/catPercentiles';
import MathRenderer from '../../components/MathRenderer';
import { fetchUserAccess, type UserAccessResponse } from '../../services/billingService';
import PricingModal from '../../components/billing/PricingModal';

function FormattedText({ text, className = '' }: { text?: string; className?: string }) {
  if (!text) return null;

  const lines = text.split('\n');
  const blocks: ({ type: 'text'; content: string } | { type: 'table'; headers: string[]; rows: string[][] })[] = [];

  let currentTextBuffer: string[] = [];
  let inTable = false;
  let tableHeaders: string[] = [];
  let tableRows: string[][] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    const isTableLine = line.startsWith('|') && line.endsWith('|');

    if (isTableLine) {
      if (!inTable) {
        if (currentTextBuffer.length > 0) {
          blocks.push({ type: 'text', content: currentTextBuffer.join('\n') });
          currentTextBuffer = [];
        }
        inTable = true;
        tableHeaders = line.split('|').slice(1, -1).map(s => s.trim());
        tableRows = [];
      } else {
        if (line.includes('---')) {
          continue;
        }
        const rowCells = line.split('|').slice(1, -1).map(s => s.trim());
        tableRows.push(rowCells);
      }
    } else {
      if (inTable) {
        blocks.push({ type: 'table', headers: tableHeaders, rows: tableRows });
        inTable = false;
        tableHeaders = [];
        tableRows = [];
      }
      currentTextBuffer.push(lines[i]);
    }
  }

  if (inTable) {
    blocks.push({ type: 'table', headers: tableHeaders, rows: tableRows });
  } else if (currentTextBuffer.length > 0) {
    blocks.push({ type: 'text', content: currentTextBuffer.join('\n') });
  }

  return (
    <div className={`space-y-3 ${className}`}>
      {blocks.map((block, idx) => {
        if (block.type === 'text') {
          return (
            <div key={idx} className="whitespace-pre-wrap leading-relaxed">
              <MathRenderer text={block.content} />
            </div>
          );
        } else {
          return (
            <div key={idx} className="my-4 overflow-x-auto rounded-lg border border-gray-300 dark:border-gray-700 shadow-sm">
              <table className="min-w-full divide-y divide-gray-300 dark:divide-gray-700 text-xs text-left">
                <thead className="bg-[#1c3c6b] text-white">
                  <tr>
                    {block.headers.map((h, hIdx) => (
                      <th key={hIdx} className="px-3.5 py-2.5 font-bold tracking-wide border-r border-blue-900 last:border-r-0 text-center">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-800 bg-white dark:bg-gray-900">
                  {block.rows.map((row, rIdx) => (
                    <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white dark:bg-gray-900' : 'bg-gray-55 dark:bg-gray-800'}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-3.5 py-2 font-medium text-gray-800 dark:text-gray-200 border-r border-gray-200 dark:border-gray-800 last:border-r-0 text-center">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
      })}
    </div>
  );
}

export default function CatPyqExamPage() {
  const { paperId } = useParams<{ paperId: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isReviewMode = searchParams.get('review') === 'true';
  const attemptId = searchParams.get('attemptId');
  const { user } = useAuth();

  // Load paper
  const [paper, setPaper] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [access, setAccess] = useState<UserAccessResponse | null>(null);
  const [accessLoading, setAccessLoading] = useState(true);
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);

  useEffect(() => {
    fetchUserAccess().then((data) => {
      setAccess(data);
      setAccessLoading(false);
    });
  }, [user]);

  const isFreePaper = paperId === 'cat-2024-slot-1' || paperId === 'cat-2024-slot-2';
  const isUnlocked = isFreePaper || Boolean(access?.catPaid);

  // Layout states
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);
  const [showMobilePalette, setShowMobilePalette] = useState(false);

  // Exam state
  const [currentSection, setCurrentSection] = useState<'VARC' | 'DILR' | 'QA'>('VARC');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({}); // questionId -> answer
  const [statuses, setStatuses] = useState<Record<string, PyqQuestionStatus>>({}); // questionId -> status
  
  // Timer states
  const [isSectionalLock, setIsSectionalLock] = useState(false);
  const [timeLeft, setTimeLeft] = useState(40 * 60); // 40 mins per section
  const [overallTimeLeft, setOverallTimeLeft] = useState(120 * 60); // 120 mins overall
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const examStartTimestamp = useRef<number>(Date.now());

  // TITA input value state
  const [titaInput, setTitaInput] = useState('');

  // Submit states
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [scoreReport, setScoreReport] = useState<any>(null);

  // Load paper from registry or custom localStorage
  useEffect(() => {
    setLoading(true);
    let selectedPaper = getPyqPaperById(paperId || '');

    if (!selectedPaper) {
      const savedCustom = localStorage.getItem('svest_custom_pyq_papers');
      if (savedCustom) {
        try {
          const list = JSON.parse(savedCustom);
          selectedPaper = list.find((p: any) => p.id === paperId);
        } catch (e) {
          console.error(e);
        }
      }
    }

    if (selectedPaper) {
      setPaper(selectedPaper);
      
      // Initialize question statuses
      const initialStatuses: Record<string, PyqQuestionStatus> = {};
      const allQs = [
        ...(selectedPaper.sections.VARC || []),
        ...(selectedPaper.sections.DILR || []),
        ...(selectedPaper.sections.QA || []),
      ];
      
      allQs.forEach((q) => {
        initialStatuses[q.id] = 'not-visited';
      });

      // Mark the very first question as not-answered (visited)
      if (selectedPaper.sections.VARC?.[0]) {
        initialStatuses[selectedPaper.sections.VARC[0].id] = 'not-answered';
      }

      setStatuses(initialStatuses);
      
      // Setup timing
      const duration = selectedPaper.durationMinutes || 120;
      if (isSectionalLock) {
        setTimeLeft(Math.floor((duration / 3) * 60));
      } else {
        setOverallTimeLeft(duration * 60);
      }
    }
    setLoading(false);
  }, [paperId, isSectionalLock]);

  // Load review attempt if URL flags are present
  useEffect(() => {
    if (!isReviewMode || !attemptId || !paper) return;

    const loadAttemptData = async () => {
      setLoading(true);
      try {
        let attemptData: any = null;

        // 1. Try Supabase first
        if (user?.id) {
          try {
            attemptData = await getMockAttemptById(attemptId);
          } catch (e) {
            console.warn('[CatPyqExamPage] Supabase fetch failed, trying local storage...', e);
          }
        }

        // 2. Try LocalStorage fallback
        if (!attemptData) {
          const savedAttempts = localStorage.getItem('svest_cat_pyq_attempts');
          if (savedAttempts) {
            const list = JSON.parse(savedAttempts);
            attemptData = list.find((a: any) => String(a.id) === String(attemptId) || String(a.dbId) === String(attemptId));
          }
        }

        if (attemptData) {
          const snap = attemptData.test_snapshot || attemptData;
          const finalAnswers = snap.answers || {};
          setAnswers(finalAnswers);

          // Evaluate sections
          const varcResult = evaluateSection(paper.sections.VARC || [], finalAnswers);
          const dilrResult = evaluateSection(paper.sections.DILR || [], finalAnswers);
          const qaResult   = evaluateSection(paper.sections.QA || [],   finalAnswers);

          const totalQuestions = 
            (paper.sections.VARC?.length || 0) + 
            (paper.sections.DILR?.length || 0) + 
            (paper.sections.QA?.length || 0);

          const totalCorrect = varcResult.correct + dilrResult.correct + qaResult.correct;
          const totalWrong   = varcResult.wrong   + dilrResult.wrong   + qaResult.wrong;
          const totalMarks   = attemptData.score !== undefined ? attemptData.score : (varcResult.marks + dilrResult.marks + qaResult.marks);
          const attempted    = Object.keys(finalAnswers).length;
          const accuracy     = attempted > 0 ? Math.round((totalCorrect / attempted) * 100) : 0;
          
          const yearPercentileData = percentileRegistry[paper.year] || percentileRegistry[2024];
          const overallPercentile = snap.overallPercentile || snap.percentile || interpolatePercentile(totalMarks, yearPercentileData.overall);
          const varcPercentile = snap.varcPercentile || interpolatePercentile(varcResult.marks, yearPercentileData.VARC);
          const dilrPercentile = snap.dilrPercentile || interpolatePercentile(dilrResult.marks, yearPercentileData.DILR);
          const qaPercentile = snap.qaPercentile || interpolatePercentile(qaResult.marks, yearPercentileData.QA);

          setScoreReport({
            score: totalMarks,
            correctCount: totalCorrect,
            wrongCount: totalWrong,
            totalQuestions,
            accuracy,
            percentile: overallPercentile,
            timeSpentSeconds: attemptData.time_taken || attemptData.timeSpentSeconds || 0,
            sections: {
              VARC: { 
                ...varcResult,
                percentile: varcPercentile,
                posMarks: varcResult.mcqCorrect * 3 + varcResult.titaCorrect * 3,
                negMarks: varcResult.mcqIncorrect * 1,
              },
              DILR: { 
                ...dilrResult,
                percentile: dilrPercentile,
                posMarks: dilrResult.mcqCorrect * 3 + dilrResult.titaCorrect * 3,
                negMarks: dilrResult.mcqIncorrect * 1,
              },
              QA:   { 
                ...qaResult,
                percentile: qaPercentile,
                posMarks: qaResult.mcqCorrect * 3 + qaResult.titaCorrect * 3,
                negMarks: qaResult.mcqIncorrect * 1,
              }
            }
          });
          setIsSubmitted(true);
        } else {
          alert('Attempt record not found.');
        }
      } catch (e) {
        console.error('Error loading review attempt:', e);
      } finally {
        setLoading(false);
      }
    };

    loadAttemptData();
  }, [isReviewMode, attemptId, paper, user?.id]);

  // Timer Countdown Effect
  useEffect(() => {
    if (isSubmitted || loading || !paper || isReviewMode) return;

    timerRef.current = setInterval(() => {
      if (isSectionalLock) {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleSectionTimeout();
            return 0;
          }
          return prev - 1;
        });
      } else {
        setOverallTimeLeft((prev) => {
          if (prev <= 1) {
            submitExam(true);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentSection, isSectionalLock, isSubmitted, loading, paper, isReviewMode]);

  // Formatter for timer remaining
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const activeSectionQuestions = paper?.sections[currentSection] || [];
  const currentQuestion = activeSectionQuestions[currentIndex];

  // Helper function to resolve active passage (inherits from set if missing)
  const getActivePassage = () => {
    if (!activeSectionQuestions || activeSectionQuestions.length === 0) return null;
    const directPassage = currentQuestion?.passage;

    // If current question has a real passage (not a placeholder), use it directly
    if (directPassage && !directPassage.includes('[Same Passage]') && !directPassage.includes('[Same Rules]')) {
      return directPassage;
    }

    // If current question has a placeholder, look back to find the real passage for this set.
    if (directPassage && (directPassage.includes('[Same Passage]') || directPassage.includes('[Same Rules]'))) {
      for (let i = currentIndex - 1; i >= 0 && i >= currentIndex - 8; i--) {
        const q = activeSectionQuestions[i];
        if (!q?.passage) break; // hit a standalone question — different set, stop
        if (!q.passage.includes('[Same Passage]') && !q.passage.includes('[Same Rules]')) {
          return q.passage; // found the real anchor passage
        }
      }
    }

    return null;
  };

  const activePassage = getActivePassage();

  // Update TITA input when question changes
  const handleQuestionChange = (newIndex: number) => {
    const nextQ = activeSectionQuestions[newIndex];
    if (nextQ) {
      setTitaInput(answers[nextQ.id] || '');
      
      // Update status to not-answered if it was not-visited
      setStatuses((prev) => {
        if (prev[nextQ.id] === 'not-visited') {
          return { ...prev, [nextQ.id]: 'not-answered' };
        }
        return prev;
      });
    }
    setCurrentIndex(newIndex);
  };

  // Section timeout switcher
  const handleSectionTimeout = () => {
    if (currentSection === 'VARC') {
      setCurrentSection('DILR');
      setCurrentIndex(0);
      setTimeLeft(40 * 60);
      alert('Time ended for VARC section. Moving to DILR.');
    } else if (currentSection === 'DILR') {
      setCurrentSection('QA');
      setCurrentIndex(0);
      setTimeLeft(40 * 60);
      alert('Time ended for DILR section. Moving to QA.');
    } else {
      submitExam(true);
    }
  };

  // Switch section manually
  const handleSectionSwitch = (section: 'VARC' | 'DILR' | 'QA') => {
    setCurrentSection(section);
    setCurrentIndex(0);
    const firstQ = paper?.sections?.[section]?.[0];
    if (firstQ) {
      setTitaInput(answers[firstQ.id] || '');
      setStatuses((prev) => {
        if (prev[firstQ.id] === 'not-visited') {
          return { ...prev, [firstQ.id]: 'not-answered' };
        }
        return prev;
      });
    }
  };

  // Option select
  const selectOption = (optId: string) => {
    if (isSubmitted) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optId }));
  };

  // Clear answer
  const clearResponse = () => {
    if (isSubmitted) return;
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[currentQuestion.id];
      return next;
    });
    setTitaInput('');
    setStatuses((prev) => ({ ...prev, [currentQuestion.id]: 'not-answered' }));
  };

  // Mark for review & Next
  const markForReview = () => {
    if (isSubmitted) return;
    const hasAnswer = answers[currentQuestion.id] || titaInput.trim();
    
    // Save TITA text if applicable
    if (currentQuestion.type === 'tita' && titaInput.trim()) {
      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: titaInput.trim() }));
    }

    setStatuses((prev) => ({
      ...prev,
      [currentQuestion.id]: hasAnswer ? 'answered-marked' : 'marked-review',
    }));

    // Go to next question
    if (currentIndex < activeSectionQuestions.length - 1) {
      handleQuestionChange(currentIndex + 1);
    }
  };

  // Save & Next
  const saveAndNext = () => {
    if (isSubmitted) return;
    const hasAnswer = answers[currentQuestion.id] || titaInput.trim();
    
    // Save TITA text if applicable
    if (currentQuestion.type === 'tita') {
      if (titaInput.trim()) {
        setAnswers((prev) => ({ ...prev, [currentQuestion.id]: titaInput.trim() }));
      } else {
        // Clear if empty
        setAnswers((prev) => {
          const next = { ...prev };
          delete next[currentQuestion.id];
          return next;
        });
      }
    }

    setStatuses((prev) => ({
      ...prev,
      [currentQuestion.id]: hasAnswer ? 'answered' : 'not-answered',
    }));

    // Go to next question
    if (currentIndex < activeSectionQuestions.length - 1) {
      handleQuestionChange(currentIndex + 1);
    }
  };

  // TITA numeric keyboard handler
  const handleTitaKey = (key: string) => {
    if (isSubmitted) return;
    let nextVal = titaInput;
    if (key === 'back') {
      nextVal = titaInput.slice(0, -1);
    } else if (key === 'clear') {
      nextVal = '';
    } else {
      nextVal += key;
    }
    setTitaInput(nextVal);
    // Mark as answered-marked or just answered based on keyboard entry
    if (nextVal.trim()) {
      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: nextVal }));
    }
  };

  // Fullscreen trigger
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true));
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false));
    }
  };

  // Evaluate scorecard using CAT marking scheme
  const evaluateSection = (questions: any[], finalAnswers: Record<string, string>) => {
    let correct = 0;
    let wrong = 0;
    let marks = 0;
    let mcqCorrect = 0;
    let mcqIncorrect = 0;
    let titaCorrect = 0;
    let titaIncorrect = 0;
    let unattempted = 0;

    for (const q of questions) {
      const userAns = (finalAnswers[q.id] || '').trim().toLowerCase();
      const correctAns = (q.correctAnswer || '').trim().toLowerCase();
      
      if (!userAns) {
        unattempted++;
        continue;
      }
      
      if (userAns === correctAns) {
        correct++;
        marks += 3;
        if (q.type === 'mcq') {
          mcqCorrect++;
        } else {
          titaCorrect++;
        }
      } else {
        wrong++;
        if (q.type === 'mcq') {
          mcqIncorrect++;
          marks -= 1;
        } else {
          titaIncorrect++;
        }
      }
    }
    
    return { 
      correct, 
      wrong, 
      marks, 
      total: questions.length,
      mcqCorrect,
      mcqIncorrect,
      titaCorrect,
      titaIncorrect,
      unattempted
    };
  };

  // Final Exam submission
  const submitExam = async (auto = false) => {
    if (timerRef.current) clearInterval(timerRef.current);
    
    // Save final TITA value if active before submitting
    let finalAnswers = { ...answers };
    if (currentQuestion && currentQuestion.type === 'tita' && titaInput.trim()) {
      finalAnswers[currentQuestion.id] = titaInput.trim();
    }

    // Evaluate scorecard using CAT marking scheme
    const varcResult = evaluateSection(paper.sections.VARC || [], finalAnswers);
    const dilrResult = evaluateSection(paper.sections.DILR || [], finalAnswers);
    const qaResult   = evaluateSection(paper.sections.QA || [],   finalAnswers);

    const totalQuestions = 
      (paper.sections.VARC?.length || 0) + 
      (paper.sections.DILR?.length || 0) + 
      (paper.sections.QA?.length || 0);

    const totalCorrect = varcResult.correct + dilrResult.correct + qaResult.correct;
    const totalWrong   = varcResult.wrong   + dilrResult.wrong   + qaResult.wrong;
    const totalMarks   = varcResult.marks   + dilrResult.marks   + qaResult.marks;
    const attempted    = Object.keys(finalAnswers).length;
    const accuracy     = attempted > 0 ? Math.round((totalCorrect / attempted) * 100) : 0;
    
    // Percentile calculations
    const yearPercentileData = percentileRegistry[paper.year] || percentileRegistry[2024];
    const overallPercentile = interpolatePercentile(totalMarks, yearPercentileData.overall);
    const varcPercentile = interpolatePercentile(varcResult.marks, yearPercentileData.VARC);
    const dilrPercentile = interpolatePercentile(dilrResult.marks, yearPercentileData.DILR);
    const qaPercentile = interpolatePercentile(qaResult.marks, yearPercentileData.QA);
    
    const timeTaken    = Math.round((Date.now() - examStartTimestamp.current) / 1000);

    const report = {
      score: totalMarks,
      correctCount: totalCorrect,
      wrongCount: totalWrong,
      totalQuestions,
      accuracy,
      percentile: overallPercentile,
      timeSpentSeconds: timeTaken,
      sections: {
        VARC: { 
          ...varcResult,
          percentile: varcPercentile,
          posMarks: varcResult.mcqCorrect * 3 + varcResult.titaCorrect * 3,
          negMarks: varcResult.mcqIncorrect * 1,
        },
        DILR: { 
          ...dilrResult,
          percentile: dilrPercentile,
          posMarks: dilrResult.mcqCorrect * 3 + dilrResult.titaCorrect * 3,
          negMarks: dilrResult.mcqIncorrect * 1,
        },
        QA:   { 
          ...qaResult,
          percentile: qaPercentile,
          posMarks: qaResult.mcqCorrect * 3 + qaResult.titaCorrect * 3,
          negMarks: qaResult.mcqIncorrect * 1,
        }
      }
    };

    // Save to history in localStorage
    const savedAttempts = localStorage.getItem('svest_cat_pyq_attempts') || '[]';
    const localAttemptId = String(Date.now());
    try {
      const attemptsList = JSON.parse(savedAttempts);
      attemptsList.unshift({
        id: localAttemptId,
        paperId: paper.id,
        paperTitle: paper.title,
        submittedAt: new Date().toISOString(),
        score: totalMarks,
        correctCount: totalCorrect,
        wrongCount: totalWrong,
        totalQuestions,
        accuracy,
        percentile: overallPercentile,
        timeSpentSeconds: timeTaken,
        answers: finalAnswers,
      });
      localStorage.setItem('svest_cat_pyq_attempts', JSON.stringify(attemptsList));
    } catch (e) {
      console.error(e);
    }

    // Save to Supabase if user is logged in
    if (user?.id) {
      try {
        const attemptPayload = {
          user_id: user.id,
          mock_id: paper.id,
          mock_type: 'cat-pyq' as const,
          score: totalMarks,
          correct: totalCorrect,
          incorrect: totalWrong,
          unattempted: totalQuestions - attempted,
          accuracy: accuracy,
          time_taken: timeTaken,
          total_questions: totalQuestions,
          completed_at: new Date().toISOString(),
          test_snapshot: {
            questionIds: [
              ...(paper.sections.VARC || []).map((q: any) => q.id),
              ...(paper.sections.DILR || []).map((q: any) => q.id),
              ...(paper.sections.QA || []).map((q: any) => q.id),
            ],
            testId: paper.id,
            testName: paper.title,
            mockType: 'cat-pyq',
            answers: finalAnswers,
            pyqYear: paper.year,
            mcqCorrect: varcResult.mcqCorrect + dilrResult.mcqCorrect + qaResult.mcqCorrect,
            mcqIncorrect: varcResult.mcqIncorrect + dilrResult.mcqIncorrect + qaResult.mcqIncorrect,
            titaCorrect: varcResult.titaCorrect + dilrResult.titaCorrect + qaResult.titaCorrect,
            titaIncorrect: varcResult.titaIncorrect + dilrResult.titaIncorrect + qaResult.titaIncorrect,
            varcScore: varcResult.marks,
            dilrScore: dilrResult.marks,
            qaScore: qaResult.marks,
            overallPercentile,
            varcPercentile,
            dilrPercentile,
            qaPercentile,
          },
          pyq_year: paper.year,
          mcq_correct: varcResult.mcqCorrect + dilrResult.mcqCorrect + qaResult.mcqCorrect,
          mcq_incorrect: varcResult.mcqIncorrect + dilrResult.mcqIncorrect + qaResult.mcqIncorrect,
          tita_correct: varcResult.titaCorrect + dilrResult.titaCorrect + qaResult.titaCorrect,
          tita_incorrect: varcResult.titaIncorrect + dilrResult.titaIncorrect + qaResult.titaIncorrect,
          varc_score: varcResult.marks,
          dilr_score: dilrResult.marks,
          qa_score: qaResult.marks,
          overall_percentile: overallPercentile,
          varc_percentile: varcPercentile,
          dilr_percentile: dilrPercentile,
          qa_percentile: qaPercentile,
        };
        await saveMockAttempt(attemptPayload);
      } catch (err) {
        console.error('[CatPyqExamPage] Failed to save attempt to Supabase:', err);
      }
    }

    setScoreReport(report);
    setIsSubmitted(true);
    setShowConfirmSubmit(false);
    
    if (!auto) {
      alert('Exam submitted successfully!');
    }
  };

  // Convert statuses for palette renderer
  const getPaletteStatuses = () => {
    const pStatuses: Record<number, PyqQuestionStatus> = {};
    activeSectionQuestions.forEach((q, index) => {
      pStatuses[index] = statuses[q.id] || 'not-visited';
    });
    return pStatuses;
  };

  // Strengths and weaknesses generator
  const performanceFeedback = useMemo(() => {
    if (!scoreReport) return null;
    const { VARC, DILR, QA } = scoreReport.sections;
    
    const sections = [
      { name: 'VARC', percentile: VARC.percentile, accuracy: VARC.total - VARC.unattempted > 0 ? Math.round((VARC.correct / (VARC.total - VARC.unattempted)) * 100) : 0, attemptRate: Math.round(((VARC.total - VARC.unattempted) / VARC.total) * 100) },
      { name: 'DILR', percentile: DILR.percentile, accuracy: DILR.total - DILR.unattempted > 0 ? Math.round((DILR.correct / (DILR.total - DILR.unattempted)) * 100) : 0, attemptRate: Math.round(((DILR.total - DILR.unattempted) / DILR.total) * 100) },
      { name: 'QA', percentile: QA.percentile, accuracy: QA.total - QA.unattempted > 0 ? Math.round((QA.correct / (QA.total - QA.unattempted)) * 100) : 0, attemptRate: Math.round(((QA.total - QA.unattempted) / QA.total) * 100) },
    ];

    const sorted = [...sections].sort((a, b) => b.percentile - a.percentile || b.accuracy - a.accuracy);
    const strongest = sorted[0];
    const weakest = sorted[2];
    const middle = sorted[1];

    return {
      strongest: {
        name: strongest.name,
        text: `${strongest.name} is your strongest section. You achieved ${strongest.percentile}%ile with ${strongest.accuracy}% accuracy.`
      },
      improve: {
        name: middle.name,
        text: `${middle.name} needs more consistency. Your accuracy is ${middle.accuracy}%, but your attempt rate is ${middle.attemptRate}%.`
      },
      workOn: {
        name: weakest.name,
        text: `${weakest.name} is your biggest area to work on. Your accuracy is ${weakest.accuracy}% and sectional percentile is ${weakest.percentile}%ile, currently lower than other sections.`
      }
    };
  }, [scoreReport]);

  // Topic-level stats
  const topicPerformance = useMemo(() => {
    if (!paper || !answers) return null;
    const stats: Record<string, { correct: number; total: number; attempted: number }> = {};
    
    const allQs = [
      ...(paper.sections.VARC || []),
      ...(paper.sections.DILR || []),
      ...(paper.sections.QA || []),
    ];

    allQs.forEach(q => {
      const topic = q.topic;
      if (!topic) return;
      if (!stats[topic]) {
        stats[topic] = { correct: 0, total: 0, attempted: 0 };
      }
      stats[topic].total++;
      const userAns = answers[q.id];
      if (userAns) {
        stats[topic].attempted++;
        if (userAns.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase()) {
          stats[topic].correct++;
        }
      }
    });

    const strong: string[] = [];
    const average: string[] = [];
    const needsWork: string[] = [];

    Object.entries(stats).forEach(([topic, data]) => {
      if (data.attempted === 0) {
        needsWork.push(topic);
      } else {
        const acc = (data.correct / data.attempted) * 100;
        if (acc >= 75) {
          strong.push(topic);
        } else if (acc >= 50) {
          average.push(topic);
        } else {
          needsWork.push(topic);
        }
      }
    });

    return { strong, average, needsWork };
  }, [paper, answers]);

  if (loading || accessLoading) {
    return (
      <div className="min-h-screen bg-gray-55 dark:bg-gray-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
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
            CAT Paper Locked
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
            "{paper?.title || paperId}" is a premium paper. Unlock all 14 official CAT PYQ papers with the CAT 30-Day Pass (₹199) or Annual Pass (₹799). One-time payment.
          </p>
          <div className="space-y-3">
            <button
              onClick={() => setIsPricingModalOpen(true)}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md transition-colors"
            >
              <Sparkles size={14} /> Unlock All CAT Papers
            </button>
            <button
              onClick={() => navigate('/cat/pyqs')}
              className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-semibold cursor-pointer transition-colors"
            >
              Back to PYQs
            </button>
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

  if (!paper) {
    return (
      <div className="min-h-screen bg-gray-55 dark:bg-gray-950 flex flex-col items-center justify-center p-4">
        <AlertCircle className="text-red-500 mb-2" size={32} />
        <span className="text-sm font-semibold text-gray-500">Question paper not found.</span>
        <button onClick={() => navigate('/cat/pyqs')} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-bold">
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-dvh md:h-dvh min-w-0 flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-white select-none md:overflow-hidden transition-colors">
      <title>{paper?.title ? `${paper.title} | SVEST` : 'CAT PYQ Practice | SVEST'}</title>
      <meta name="robots" content="noindex, nofollow" />
      <link rel="canonical" href={`https://www.svest.in/cat/pyq/${paperId}`} />
      
      {/* Top Header Panel */}
      <header className="bg-[#222] text-white px-4 py-2.5 flex flex-wrap gap-2 shrink-0 items-center justify-between z-10">
        <BrandLogo compact />
        <h1 className="w-full md:w-auto text-sm md:text-base font-bold tracking-tight">
          {paper.title} {isSubmitted ? '· Results' : `- ${currentSection}`}
        </h1>

        <div className="flex items-center gap-2 sm:gap-4">
          {!isSubmitted && (
            <div className="flex items-center gap-1.5 font-mono text-sm md:text-base bg-black/40 px-3 py-1 rounded border border-gray-700">
              <span className="text-xs text-gray-400 font-semibold uppercase">Time Left:</span>
              <span className="font-bold text-amber-400">
                {formatTime(isSectionalLock ? timeLeft : overallTimeLeft)}
              </span>
            </div>
          )}

          {!isSubmitted && (
            <button
              onClick={() => setShowCalculator(!showCalculator)}
              title="Toggle Calculator"
              className="p-1.5 rounded hover:bg-gray-800 transition-colors text-gray-300 hover:text-white"
            >
              <Calculator size={18} />
            </button>
          )}

          <button
            onClick={toggleFullscreen}
            title="Toggle Fullscreen"
            className="p-1.5 rounded hover:bg-gray-800 transition-colors text-gray-300 hover:text-white"
          >
            {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
          </button>
        </div>
      </header>

      {/* Floating Draggable Calculator */}
      <CatCalculator isOpen={showCalculator} onClose={() => setShowCalculator(false)} />

      {/* Post-Submit Scorecard Review Mode */}
      {isSubmitted ? (
        <div className="flex-1 flex flex-col overflow-hidden" style={{ background: '#F8FAFC' }}>
          {/* Summary Panel */}
          <div className="bg-white border-b border-gray-200 p-6">
            <div className="max-w-5xl mx-auto">
              {/* Header row */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-6">
                <div>
                  <h2 className="text-xl font-extrabold flex items-center gap-2" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>
                    <BarChart2 size={20} style={{ color: '#2563EB' }} />
                    Practice Results Dashboard
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">{paper.title} · CAT Marking Scheme (+3 / −1 / 0)</p>
                </div>
                <button
                  onClick={() => navigate('/cat/pyqs')}
                  className="flex items-center gap-1.5 font-bold text-xs px-5 py-2.5 rounded-lg transition-colors self-start md:self-auto"
                  style={{ background: '#2563EB', color: '#fff' }}
                >
                  <Home size={13} /> Back to Dashboard
                </button>
              </div>

              {/* Metric cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {/* Scaled Score */}
                <div className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-center">
                  <span className="text-2xl font-black block" style={{ color: '#2563EB' }}>
                    {scoreReport?.score}
                  </span>
                  <span className="block text-[9px] font-bold uppercase tracking-wider mt-0.5" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>Scaled Score</span>
                  <span className="block text-[8px] text-gray-400">out of {(scoreReport?.totalQuestions ?? 0) * 3}</span>
                </div>

                {/* Estimated Percentile */}
                <div className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-center">
                  <span className="text-2xl font-black block" style={{ color: '#2563EB' }}>
                    {scoreReport?.percentile}<span className="text-sm font-bold">%ile</span>
                  </span>
                  <span className="block text-[9px] font-bold uppercase tracking-wider mt-0.5" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>CAT Percentile</span>
                  <span className="block text-[8px] text-gray-400">Estimated</span>
                </div>

                {/* Correct */}
                <div className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-center">
                  <span className="text-2xl font-black block" style={{ color: '#2563EB' }}>
                    {scoreReport?.correctCount}
                  </span>
                  <span className="block text-[9px] font-bold uppercase tracking-wider mt-0.5" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>Correct</span>
                  <span className="block text-[8px] text-gray-400">questions</span>
                </div>

                {/* Incorrect */}
                <div className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-center">
                  <span className="text-2xl font-black block" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>
                    {scoreReport?.wrongCount}
                  </span>
                  <span className="block text-[9px] font-bold uppercase tracking-wider mt-0.5" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>Incorrect</span>
                  <span className="block text-[8px] text-gray-400">questions</span>
                </div>

                {/* Accuracy */}
                <div className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-center">
                  <span className="text-2xl font-black block" style={{ color: '#2563EB' }}>
                    {scoreReport?.accuracy}%
                  </span>
                  <span className="block text-[9px] font-bold uppercase tracking-wider mt-0.5" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>Accuracy</span>
                  <span className="block text-[8px] text-gray-400">of attempted</span>
                </div>

                {/* Time Taken */}
                <div className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-center">
                  <span className="text-xl font-black block font-mono" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>
                    {Math.floor((scoreReport?.timeSpentSeconds ?? 0) / 60)}m {(scoreReport?.timeSpentSeconds ?? 0) % 60}s
                  </span>
                  <span className="block text-[9px] font-bold uppercase tracking-wider mt-0.5" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>Time Taken</span>
                  <span className="block text-[8px] text-gray-400">&nbsp;</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section Breakdown & Review Lists */}
          <div className="flex-1 max-w-5xl w-full mx-auto p-5 overflow-y-auto space-y-5">

            {/* Sectional Results Cards */}
            <div className="space-y-2">
              <h3 className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#64748B' }}>Sectional Performance</h3>
              <div className="grid sm:grid-cols-3 gap-4">
                {Object.entries(scoreReport?.sections || {}).map(([sec, data]: any) => (
                  <div key={sec} className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="font-extrabold text-sm" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>{sec}</h4>
                        <span className="text-xs font-black font-mono px-2 py-0.5 rounded border border-gray-200" style={{ color: '#2563EB', background: '#F8FAFC' }}>
                          {data.percentile}%ile
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-xs mb-3 border-b border-gray-100 pb-2.5">
                        <div className="text-gray-500">Correct: <strong style={{ color: 'oklch(20.8% 0.042 265.755)' }}>{data.correct}</strong></div>
                        <div className="text-gray-500">Incorrect: <strong style={{ color: 'oklch(20.8% 0.042 265.755)' }}>{data.wrong}</strong></div>
                        <div className="text-gray-500">Skipped: <strong className="text-gray-600">{data.unattempted}</strong></div>
                        <div className="text-gray-500">Accuracy: <strong style={{ color: '#2563EB' }}>{data.total - data.unattempted > 0 ? Math.round((data.correct / (data.total - data.unattempted)) * 100) : 0}%</strong></div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-[10px] uppercase font-bold text-gray-400">
                      <span>Score:</span>
                      <span className="font-black text-sm" style={{ color: '#2563EB' }}>
                        {data.marks} / {data.total * 3}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Score Breakdown Table */}
            <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-4">
              <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#64748B' }}>Score Calculation Breakdown</div>
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200 text-xs text-left">
                  <thead style={{ background: '#F8FAFC' }}>
                    <tr>
                      <th className="px-4 py-3 font-bold" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>Section</th>
                      <th className="px-4 py-3 font-bold text-center" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>Correct MCQs (+3)</th>
                      <th className="px-4 py-3 font-bold text-center" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>Correct TITA (+3)</th>
                      <th className="px-4 py-3 font-bold text-center" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>MCQ Penalty (−1)</th>
                      <th className="px-4 py-3 font-bold text-right" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>Sectional Score</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {['VARC', 'DILR', 'QA'].map((sec) => {
                      const data = scoreReport.sections[sec];
                      return (
                        <tr key={sec} className="hover:bg-gray-50/50">
                          <td className="px-4 py-3.5 font-extrabold" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>{sec}</td>
                          <td className="px-4 py-3.5 text-center font-semibold" style={{ color: '#2563EB' }}>+{data.mcqCorrect * 3} ({data.mcqCorrect} Qs)</td>
                          <td className="px-4 py-3.5 text-center font-semibold" style={{ color: '#2563EB' }}>+{data.titaCorrect * 3} ({data.titaCorrect} Qs)</td>
                          <td className="px-4 py-3.5 text-center font-semibold" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>−{data.mcqIncorrect * 1} ({data.mcqIncorrect} Qs)</td>
                          <td className="px-4 py-3.5 text-right font-black" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>{data.marks}</td>
                        </tr>
                      );
                    })}
                    <tr style={{ background: '#F8FAFC' }} className="font-black">
                      <td className="px-4 py-4 uppercase text-xs" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>Overall Score</td>
                      <td colSpan={3} className="px-4 py-4 text-right text-xs" style={{ color: '#64748B' }}>Estimated Percentile: {scoreReport.percentile}%ile</td>
                      <td className="px-4 py-4 text-right text-sm font-black" style={{ color: '#2563EB' }}>{scoreReport.score}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Performance Comparison Visualizations */}
            <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-6">
              <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#64748B' }}>Sectional Score &amp; Percentile Chart</div>
              <div className="space-y-5">
                {/* Score Chart */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold" style={{ color: '#64748B' }}>Sectional Scores</div>
                  <div className="grid grid-cols-3 gap-4">
                    {['VARC', 'DILR', 'QA'].map((sec) => {
                      const marks = scoreReport.sections[sec].marks;
                      const total = scoreReport.sections[sec].total * 3;
                      const pct = Math.max(0, (marks / total) * 100);
                      return (
                        <div key={sec} className="rounded-xl p-3 border border-gray-100" style={{ background: '#F8FAFC' }}>
                          <div className="flex justify-between items-center text-xs font-bold mb-1.5" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>
                            <span>{sec}</span>
                            <span style={{ color: '#2563EB' }}>{marks} / {total}</span>
                          </div>
                          <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                            <div className="h-full rounded-full" style={{ width: `${pct}%`, background: '#2563EB' }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Percentile Chart */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold" style={{ color: '#64748B' }}>Sectional Percentiles</div>
                  <div className="grid grid-cols-3 gap-4">
                    {['VARC', 'DILR', 'QA'].map((sec) => {
                      const pctVal = scoreReport.sections[sec].percentile;
                      return (
                        <div key={sec} className="rounded-xl p-3 border border-gray-100" style={{ background: '#F8FAFC' }}>
                          <div className="flex justify-between items-center text-xs font-bold mb-1.5" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>
                            <span>{sec}</span>
                            <span style={{ color: '#2563EB' }}>{pctVal}%ile</span>
                          </div>
                          <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                            <div className="h-full rounded-full" style={{ width: `${pctVal}%`, background: 'oklch(20.8% 0.042 265.755)' }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Your Performance Section */}
            {performanceFeedback && (
              <div className="grid md:grid-cols-3 gap-4 bg-white border border-gray-200 rounded-xl p-5">
                {/* Strongest */}
                <div className="border border-gray-200 rounded-xl p-4 space-y-2" style={{ background: '#F8FAFC' }}>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#2563EB' }} />
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>Your Strength</span>
                  </div>
                  <p className="text-xs leading-relaxed font-semibold" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>
                    {performanceFeedback.strongest.text}
                  </p>
                </div>
                {/* Improve */}
                <div className="border border-gray-200 rounded-xl p-4 space-y-2" style={{ background: '#F8FAFC' }}>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#2563EB', opacity: 0.5 }} />
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>Areas to Improve</span>
                  </div>
                  <p className="text-xs leading-relaxed font-semibold" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>
                    {performanceFeedback.improve.text}
                  </p>
                </div>
                {/* Work On */}
                <div className="border border-gray-200 rounded-xl p-4 space-y-2" style={{ background: '#F8FAFC' }}>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full border-2" style={{ borderColor: 'oklch(20.8% 0.042 265.755)', background: 'transparent' }} />
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>Work On</span>
                  </div>
                  <p className="text-xs leading-relaxed font-semibold" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>
                    {performanceFeedback.workOn.text}
                  </p>
                </div>
              </div>
            )}

            {/* Topic Performance Section */}
            {topicPerformance && (
              <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-4">
                <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#64748B' }}>Topic-Level Performance</div>
                <div className="grid sm:grid-cols-3 gap-6">
                  {/* Strong */}
                  <div>
                    <div className="text-xs font-extrabold mb-2.5 flex items-center gap-1.5" style={{ color: '#2563EB' }}>
                      <Check size={14} className="stroke-[3px]" /> Strong Topics
                    </div>
                    {topicPerformance.strong.length === 0 ? (
                      <div className="text-xs text-gray-400 italic">None</div>
                    ) : (
                      <ul className="space-y-1.5 text-xs font-semibold list-none pl-0" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>
                        {topicPerformance.strong.map(t => <li key={t} className="flex items-center gap-1.5">✓ {t}</li>)}
                      </ul>
                    )}
                  </div>
                  {/* Average */}
                  <div>
                    <div className="text-xs font-extrabold mb-2.5 flex items-center gap-1.5" style={{ color: '#2563EB' }}>
                      <span className="font-mono text-sm leading-none">~</span> Average Topics
                    </div>
                    {topicPerformance.average.length === 0 ? (
                      <div className="text-xs text-gray-400 italic">None</div>
                    ) : (
                      <ul className="space-y-1.5 text-xs font-semibold list-none pl-0" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>
                        {topicPerformance.average.map(t => <li key={t} className="flex items-center gap-1.5">~ {t}</li>)}
                      </ul>
                    )}
                  </div>
                  {/* Needs Work */}
                  <div>
                    <div className="text-xs font-extrabold mb-2.5 flex items-center gap-1.5" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>
                      <span className="font-mono text-sm leading-none">!</span> Needs Work
                    </div>
                    {topicPerformance.needsWork.length === 0 ? (
                      <div className="text-xs text-gray-400 italic">None</div>
                    ) : (
                      <ul className="space-y-1.5 text-xs font-semibold list-none pl-0" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>
                        {topicPerformance.needsWork.map(t => <li key={t} className="flex items-center gap-1.5">! {t}</li>)}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Answer Key Review Details */}
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              <div className="p-4 border-b border-gray-200 flex justify-between items-center" style={{ background: '#F8FAFC' }}>
                <span className="font-bold text-sm flex items-center gap-1.5" style={{ color: 'oklch(20.8% 0.042 265.755)' }}>
                  <BarChart2 size={16} style={{ color: '#2563EB' }} /> Question-by-Question Review
                </span>

                {/* Section selection */}
                <div className="flex gap-1.5 bg-gray-200 p-0.5 rounded-lg">
                  {['VARC', 'DILR', 'QA'].map((sec) => (
                    <button
                      key={sec}
                      onClick={() => { setCurrentSection(sec as any); setCurrentIndex(0); }}
                      className="text-[10px] font-bold px-3 py-1.5 rounded-md transition-colors"
                      style={currentSection === sec
                        ? { background: '#fff', color: 'oklch(20.8% 0.042 265.755)', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }
                        : { color: '#64748B' }}
                    >
                      {sec}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scrollable Questions list */}
              <div className="divide-y divide-gray-100">
                {activeSectionQuestions.map((q, index) => {
                  const userAns = answers[q.id] || '';
                  const correctAns = q.correctAnswer;
                  const isCorrect = userAns.trim().toLowerCase() === correctAns.trim().toLowerCase();
                  const isAttempted = !!userAns;
                  const qMarks = !isAttempted ? 0 : isCorrect ? 3 : q.type === 'mcq' ? -1 : 0;

                  return (
                    <div key={q.id} className="p-5 space-y-4">
                      <div className="flex justify-between items-start gap-3">
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-xs px-2 py-1 rounded border" style={{ color: '#2563EB', borderColor: '#E5E7EB', background: '#F8FAFC' }}>
                            Q{index + 1}
                          </span>
                          <span className="text-[9px] font-bold uppercase text-gray-400">{q.type === 'tita' ? 'TITA' : 'MCQ'} · {q.topic}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-black px-2 py-0.5 rounded font-mono border border-gray-200" style={{
                            background: '#F8FAFC',
                            color: qMarks > 0 ? '#2563EB' : qMarks < 0 ? 'oklch(20.8% 0.042 265.755)' : '#64748B'
                          }}>
                            {qMarks > 0 ? `+${qMarks}` : qMarks}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border" style={
                            isCorrect
                              ? { background: '#EFF6FF', color: '#2563EB', borderColor: '#BFDBFE' }
                              : isAttempted
                              ? { background: '#F8FAFC', color: 'oklch(20.8% 0.042 265.755)', borderColor: '#E5E7EB' }
                              : { background: '#F8FAFC', color: '#64748B', borderColor: '#E5E7EB' }
                          }>
                            {isCorrect ? 'Correct' : isAttempted ? 'Incorrect' : 'Skipped'}
                          </span>
                        </div>
                      </div>

                      {q.passage && (
                        <div className="p-4 rounded-lg border border-gray-100 text-xs max-h-[150px] overflow-y-auto" style={{ background: '#F8FAFC', color: '#64748B' }}>
                          {q.passage}
                        </div>
                      )}

                      <p className="text-sm font-bold leading-snug" style={{ color: 'oklch(20.8% 0.042 265.755)' }}><MathRenderer text={q.questionText} /></p>

                      {q.type === 'mcq' ? (
                        <div className="grid sm:grid-cols-2 gap-3 text-xs">
                          {q.options.map((opt: any) => {
                            const isUserPicked = userAns === opt.id;
                            const isCorrectOpt = correctAns === opt.id;

                            return (
                              <div
                                key={opt.id}
                                className="p-3 border rounded-xl flex items-start gap-2.5"
                                style={
                                  isCorrectOpt
                                    ? { background: '#EFF6FF', borderColor: '#2563EB', color: '#1e3a6e', fontWeight: 600 }
                                    : isUserPicked
                                    ? { background: '#F8FAFC', borderColor: 'oklch(20.8% 0.042 265.755)', color: 'oklch(20.8% 0.042 265.755)' }
                                    : { borderColor: '#E5E7EB', color: '#64748B' }
                                }
                              >
                                <span className="font-extrabold uppercase">{opt.id}.</span>
                                <span><MathRenderer text={opt.text} /></span>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="text-xs space-y-2 p-3 rounded-lg border border-gray-100" style={{ background: '#F8FAFC' }}>
                          <div style={{ color: 'oklch(20.8% 0.042 265.755)' }}>Your Answer: <strong style={{ color: isCorrect ? '#2563EB' : 'oklch(20.8% 0.042 265.755)' }}>{userAns || 'None'}</strong></div>
                          <div style={{ color: 'oklch(20.8% 0.042 265.755)' }}>Correct Answer: <strong style={{ color: '#2563EB' }}>{correctAns}</strong></div>
                        </div>
                      )}

                      {q.explanation && (
                        <div className="border border-gray-100 rounded-xl p-4 text-xs" style={{ background: '#F8FAFC', color: '#64748B' }}>
                          <strong className="block mb-1" style={{ color: '#2563EB' }}>Explanation:</strong>
                          <MathRenderer text={q.explanation} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Active Test Interface */
        <div className="md:flex-1 flex flex-col md:flex-row md:overflow-hidden relative min-h-0 min-w-0">
          
          {/* Main Grid Area */}
          <div className="md:flex-1 flex flex-col justify-between md:overflow-hidden min-h-0 min-w-0">
            
            {/* Split Pane: Passages on Left, Questions/Options on Right */}
            <div className="md:flex-1 flex flex-col md:flex-row md:overflow-hidden min-h-0 min-w-0">
              
              {/* Left Pane - Passage */}
              {activePassage ? (
                <div className="w-full md:w-1/2 shrink-0 max-h-[45dvh] md:max-h-none md:h-full border-r border-[#c6cbd9] dark:border-gray-800 overflow-y-auto p-5 text-sm leading-relaxed text-gray-800 bg-[#f9fafc] dark:bg-gray-900 border-b md:border-b-0">
                  <div className="border-b border-gray-200 dark:border-gray-800 pb-2.5 mb-4">
                    <span className="font-extrabold text-xs text-blue-600 dark:text-blue-400 uppercase tracking-wider">Passage / Caselet Info</span>
                  </div>
                  <FormattedText text={activePassage} className="text-gray-800 dark:text-gray-200 font-medium" />
                </div>
              ) : null}

              {/* Right Pane - Question Text & Answer Inputs */}
              <div className={`min-w-0 md:flex-1 md:h-full md:overflow-y-auto p-4 sm:p-5 bg-white dark:bg-gray-950 ${!activePassage ? 'max-w-3xl mx-auto w-full' : ''}`}>
                <div className="border-b border-gray-150 dark:border-gray-800 pb-2 mb-4 flex flex-wrap gap-2 justify-between items-center">
                  <span className="font-black text-sm text-[#0f2d59] dark:text-blue-400">
                    Question No. {currentIndex + 1}
                  </span>
                  <span className="text-[10px] text-gray-400 font-bold uppercase font-mono bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded">
                    {currentQuestion?.type === 'mcq' ? 'MCQ (Multiple Choice)' : 'TITA (Type In The Answer)'}
                  </span>
                </div>

                <div className="space-y-6">
                  {/* Question Text */}
                  <div className="text-base font-bold text-gray-900 dark:text-white leading-snug">
                    <FormattedText text={currentQuestion?.questionText} />
                  </div>

                  {/* Options List (for MCQ) */}
                  {currentQuestion?.type === 'mcq' ? (
                    <div className="space-y-3.5">
                      {currentQuestion?.options.map((opt: any) => {
                        const isSelected = answers[currentQuestion.id] === opt.id;
                        return (
                          <button
                            key={opt.id}
                            onClick={() => selectOption(opt.id)}
                            className={`w-full text-left p-3.5 border rounded-xl flex items-start gap-3 transition-all ${
                              isSelected
                                ? 'bg-blue-50/50 border-blue-500 text-blue-800 dark:text-blue-300 font-bold shadow-sm ring-1 ring-blue-500'
                                : 'border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900'
                            }`}
                          >
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center border text-[11px] font-black uppercase shrink-0 ${
                              isSelected 
                                ? 'bg-blue-600 border-blue-600 text-white' 
                                : 'border-gray-300 text-gray-500 bg-white dark:bg-gray-800'
                            }`}>
                              {opt.id}
                            </span>
                            <span className="text-xs leading-relaxed"><MathRenderer text={opt.text} /></span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    /* TITA Numeric Inputs Box */
                    <div className="space-y-4 max-w-sm">
                      <div className="text-xs text-gray-500 font-semibold mb-1">Type your response below:</div>
                      
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={titaInput}
                          readOnly
                          placeholder="Your answer"
                          className="min-w-0 w-full flex-1 border-2 border-gray-300 dark:border-gray-700 focus:border-blue-500 rounded-xl px-4 py-3 font-mono text-base font-bold text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-900 shadow-inner outline-none text-center"
                        />
                        <button
                          onClick={clearResponse}
                          className="border border-gray-300 dark:border-gray-700 hover:bg-gray-55 dark:hover:bg-gray-900 px-4 rounded-xl text-xs font-bold text-gray-600 dark:text-gray-400"
                        >
                          Clear
                        </button>
                      </div>

                      {/* On-Screen Keyboard */}
                      <div className="grid grid-cols-4 gap-1.5 bg-[#e1e5ed] dark:bg-gray-900 p-2.5 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm select-none">
                        {['1', '2', '3', '-'].map((key) => (
                          <button 
                            key={key} 
                            onClick={() => handleTitaKey(key)}
                            className="bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-800 dark:text-white font-black text-sm py-2.5 rounded-lg border border-gray-300/80 dark:border-gray-700 active:scale-95 transition-all animate-none"
                          >
                            {key}
                          </button>
                        ))}
                        {['4', '5', '6', '.'].map((key) => (
                          <button 
                            key={key} 
                            onClick={() => handleTitaKey(key)}
                            className="bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-800 dark:text-white font-black text-sm py-2.5 rounded-lg border border-gray-300/80 dark:border-gray-700 active:scale-95 transition-all animate-none"
                          >
                            {key}
                          </button>
                        ))}
                        {['7', '8', '9', '0'].map((key) => (
                          <button 
                            key={key} 
                            onClick={() => handleTitaKey(key)}
                            className="bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-800 dark:text-white font-black text-sm py-2.5 rounded-lg border border-gray-300/80 dark:border-gray-700 active:scale-95 transition-all animate-none"
                          >
                            {key}
                          </button>
                        ))}
                        <button 
                          onClick={() => handleTitaKey('clear')}
                          style={{ gridColumn: 'span 2' }}
                          className="bg-red-500 hover:bg-red-600 text-white font-bold text-xs py-2.5 rounded-lg active:scale-95 transition-all"
                        >
                          CLEAR
                        </button>
                        <button 
                          onClick={() => handleTitaKey('back')}
                          style={{ gridColumn: 'span 2' }}
                          className="bg-gray-600 hover:bg-gray-700 text-white font-bold text-xs py-2.5 rounded-lg active:scale-95 transition-all flex items-center justify-center"
                        >
                          BACKSPACE
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* Bottom Exam Footer Controls */}
            <div className="min-h-11 min-w-0 bg-[#f0f4f8] dark:bg-gray-900 border-t border-[#c6cbd9] dark:border-gray-800 px-4 py-3 grid grid-cols-2 sm:flex gap-2 items-stretch sm:items-center justify-between z-10 select-none">
              <div className="contents sm:flex items-center gap-3">
                <button
                  onClick={markForReview}
                  className="min-h-11 min-w-0 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 border border-gray-300 dark:border-gray-700 hover:border-gray-400 text-gray-700 dark:text-gray-300 font-bold text-xs px-4 py-2.5 rounded-md shadow-sm transition-all"
                >
                  Mark for Review & Next
                </button>
                <button
                  onClick={clearResponse}
                  className="min-h-11 min-w-0 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 border border-gray-300 dark:border-gray-700 hover:border-gray-400 text-gray-700 dark:text-gray-300 font-bold text-xs px-4 py-2.5 rounded-md shadow-sm transition-all"
                >
                  Clear Response
                </button>
              </div>

              <div className="contents sm:flex items-center gap-3">
                <button
                  onClick={saveAndNext}
                  className="min-h-11 min-w-0 bg-[#1c3c6b] hover:bg-[#163056] text-white font-bold text-xs px-5 py-2.5 rounded-md shadow transition-all border-none"
                >
                  Save & Next
                </button>
                <button
                  onClick={() => setShowConfirmSubmit(true)}
                  className="min-h-11 min-w-0 bg-[#1c3c6b] hover:bg-[#163056] text-white font-bold text-xs px-5 py-2.5 rounded-md shadow transition-all border border-[#163056]"
                >
                  Submit
                </button>
              </div>
            </div>

          </div>

          {/* Right Sidebar - Status & Palette Panel */}
          <aside className="order-first md:order-none min-h-0 w-full md:w-[260px] border-l border-[#c6cbd9] dark:border-gray-800 flex flex-col z-10 shrink-0 bg-white dark:bg-gray-950">
            
            <button className="md:hidden min-h-12 px-4 py-3 flex justify-between items-center gap-2 text-sm font-bold border-b border-gray-200 dark:border-gray-800" aria-expanded={showMobilePalette} aria-controls="pyq-navigation-panel" onClick={() => setShowMobilePalette(!showMobilePalette)}>
              <span>{currentSection} · Q{currentIndex + 1}/{activeSectionQuestions.length}</span>
              <span>{showMobilePalette ? 'Hide questions' : 'Questions & sections'}</span>
            </button>
            <div id="pyq-navigation-panel" className={`${showMobilePalette ? 'flex' : 'hidden'} md:flex flex-col min-h-0 max-h-[65dvh] overflow-y-auto md:max-h-none md:overflow-hidden md:flex-1`}>
            {/* Section Lock Controller */}
            <div className="p-3 bg-gray-50 dark:bg-gray-900 border-b border-[#e6e6e6] dark:border-gray-800">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-gray-500 uppercase">Test Mode:</span>
                <span className="font-bold text-blue-600 dark:text-blue-400">
                  {isSectionalLock ? 'Standard CAT' : 'Free Practice'}
                </span>
              </div>
              <button
                onClick={() => {
                  if (window.confirm('Switching modes will reset your current progress. Proceed?')) {
                    setIsSectionalLock(!isSectionalLock);
                  }
                }}
                className="w-full mt-2 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 text-[10px] font-bold py-1.5 rounded transition-all text-gray-600 dark:text-gray-300"
              >
                Switch to {!isSectionalLock ? 'Standard CAT' : 'Free Practice'}
              </button>
            </div>

            {/* Section tabs */}
            <div className="grid grid-cols-3 bg-[#e6e6e6] dark:bg-gray-900 p-1 border-b border-[#cccccc] dark:border-gray-800 select-none">
              {['VARC', 'DILR', 'QA'].map((sec) => {
                const isActive = currentSection === sec;
                return (
                  <button
                    key={sec}
                    onClick={() => { handleSectionSwitch(sec as any); setShowMobilePalette(false); }}
                    className={`py-2 text-[11px] font-black tracking-wide rounded transition-all ${
                      isActive 
                        ? 'bg-[#1c3c6b] text-white shadow-sm border-none' 
                        : 'text-gray-700 dark:text-gray-350 hover:text-gray-900 dark:hover:text-white hover:bg-gray-300 dark:hover:bg-gray-800 border-none'
                    }`}
                  >
                    {sec}
                  </button>
                );
              })}
            </div>

            {/* Question palette */}
            <div className="shrink-0 md:shrink md:flex-1 md:overflow-hidden">
              <CatPyqPalette
                questionsCount={activeSectionQuestions.length}
                currentIndex={currentIndex}
                statuses={getPaletteStatuses()}
                onSelect={(idx) => { handleQuestionChange(idx); setShowMobilePalette(false); }}
              />
            </div>

            </div>
          </aside>

        </div>
      )}

      {/* Confirmation Submit Modal */}
      {showConfirmSubmit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl max-w-md w-full p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <AlertCircle className="text-blue-500" size={20} />
              Submit Practice Exam?
            </h3>
            
            <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed mb-6">
              Are you sure you want to end and submit this test? You will be presented with a detailed report showing your accuracy, score, and correct options.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowConfirmSubmit(false)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => submitExam(false)}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold shadow-sm transition-all"
              >
                Submit Exam
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

