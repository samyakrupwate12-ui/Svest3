import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPyqPaperById } from '../../data/cat/pyqRegistry';
import CatCalculator from '../../components/CAT/CatCalculator';
import CatPyqPalette from '../../components/CAT/CatPyqPalette';
import type { PyqQuestionStatus } from '../../components/CAT/CatPyqPalette';
import { Maximize2, Minimize2, Calculator, AlertCircle, CheckCircle, Home, BarChart2 } from 'lucide-react';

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
              {block.content}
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
                    <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white dark:bg-gray-900' : 'bg-gray-50/80 dark:bg-gray-850'}>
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

  // Load paper
  const [paper, setPaper] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Layout states
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);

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

  // Timer Countdown Effect
  useEffect(() => {
    if (isSubmitted || loading || !paper) return;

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
  }, [currentSection, isSectionalLock, isSubmitted, loading, paper]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!paper) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col items-center justify-center p-4">
        <AlertCircle className="text-red-500 mb-2" size={32} />
        <span className="text-sm font-semibold text-gray-500">Question paper not found.</span>
        <button onClick={() => navigate('/cat/pyqs')} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-bold">
          Return to Dashboard
        </button>
      </div>
    );
  }

  const activeSectionQuestions = paper.sections[currentSection] || [];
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
    // Stop searching if we hit a question that has NO passage field (standalone question, different set).
    if (directPassage && (directPassage.includes('[Same Passage]') || directPassage.includes('[Same Rules]'))) {
      for (let i = currentIndex - 1; i >= 0 && i >= currentIndex - 8; i--) {
        const q = activeSectionQuestions[i];
        if (!q?.passage) break; // hit a standalone question — different set, stop
        if (!q.passage.includes('[Same Passage]') && !q.passage.includes('[Same Rules]')) {
          return q.passage; // found the real anchor passage
        }
      }
    }

    // No passage for this standalone question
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

  // Final Exam submission
  const submitExam = (auto = false) => {
    if (timerRef.current) clearInterval(timerRef.current);
    
    // Save final TITA value if active before submitting
    let finalAnswers = { ...answers };
    if (currentQuestion.type === 'tita' && titaInput.trim()) {
      finalAnswers[currentQuestion.id] = titaInput.trim();
    }

    // Evaluate scorecard
    const varcCorrect = evaluateSection(paper.sections.VARC, finalAnswers);
    const dilrCorrect = evaluateSection(paper.sections.DILR, finalAnswers);
    const qaCorrect = evaluateSection(paper.sections.QA, finalAnswers);

    const totalQuestions = 
      paper.sections.VARC.length + 
      paper.sections.DILR.length + 
      paper.sections.QA.length;

    const totalCorrect = varcCorrect + dilrCorrect + qaCorrect;
    const accuracy = totalQuestions > 0 ? Math.round((totalCorrect / Object.keys(finalAnswers).length || 0) * 100) : 0;
    const timeTaken = Math.round((Date.now() - examStartTimestamp.current) / 1000);

    const report = {
      score: totalCorrect,
      totalQuestions,
      accuracy,
      timeSpentSeconds: timeTaken,
      sections: {
        VARC: { correct: varcCorrect, total: paper.sections.VARC.length },
        DILR: { correct: dilrCorrect, total: paper.sections.DILR.length },
        QA: { correct: qaCorrect, total: paper.sections.QA.length }
      }
    };

    // Save to history in localStorage
    const savedAttempts = localStorage.getItem('svest_cat_pyq_attempts') || '[]';
    try {
      const attemptsList = JSON.parse(savedAttempts);
      attemptsList.unshift({
        paperId: paper.id,
        paperTitle: paper.title,
        submittedAt: new Date().toISOString(),
        score: totalCorrect,
        totalQuestions,
        accuracy,
        timeSpentSeconds: timeTaken
      });
      localStorage.setItem('svest_cat_pyq_attempts', JSON.stringify(attemptsList));
    } catch (e) {
      console.error(e);
    }

    setScoreReport(report);
    setIsSubmitted(true);
    setShowConfirmSubmit(false);
    
    if (!auto) {
      alert('Exam submitted successfully!');
    }
  };

  const evaluateSection = (questions: any[], finalAnswers: Record<string, string>) => {
    return questions.filter((q) => {
      const userAns = (finalAnswers[q.id] || '').trim().toLowerCase();
      const correctAns = (q.correctAnswer || '').trim().toLowerCase();
      return userAns === correctAns;
    }).length;
  };

  // Formatter for timer remaining
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Convert statuses for palette renderer
  const getPaletteStatuses = () => {
    const pStatuses: Record<number, PyqQuestionStatus> = {};
    activeSectionQuestions.forEach((q, index) => {
      pStatuses[index] = statuses[q.id] || 'not-visited';
    });
    return pStatuses;
  };

  return (
    <div className="h-screen flex flex-col bg-white text-gray-900 select-none overflow-hidden">
      
      {/* Top Header Panel */}
      <header className="bg-[#222] text-white px-4 py-2.5 flex items-center justify-between z-10">
        <h1 className="text-sm md:text-base font-bold tracking-tight">
          {paper.title} - {currentSection}
        </h1>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 font-mono text-sm md:text-base bg-black/40 px-3 py-1 rounded border border-gray-700">
            <span className="text-xs text-gray-400 font-semibold uppercase">Time Left:</span>
            <span className="font-bold text-amber-400">
              {formatTime(isSectionalLock ? timeLeft : overallTimeLeft)}
            </span>
          </div>

          <button
            onClick={() => setShowCalculator(!showCalculator)}
            title="Toggle Calculator"
            className="p-1.5 rounded hover:bg-gray-800 transition-colors text-gray-300 hover:text-white"
          >
            <Calculator size={18} />
          </button>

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
        <div className="flex-1 bg-gray-50 dark:bg-gray-950 flex flex-col overflow-hidden">
          {/* Summary Panel */}
          <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-6">
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h2 className="text-xl font-extrabold text-gray-900 dark:text-white">Practice Scorecard</h2>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{paper.title} Attempt Summary</p>
              </div>

              <div className="flex flex-wrap gap-5">
                <div className="bg-gray-50 dark:bg-gray-800/60 border border-gray-150 dark:border-gray-800 rounded-xl px-5 py-3 text-center">
                  <span className="text-2xl font-black text-blue-600 dark:text-blue-400">
                    {scoreReport?.score} / {scoreReport?.totalQuestions}
                  </span>
                  <span className="block text-[9px] font-semibold text-gray-500 uppercase mt-0.5">Total Score</span>
                </div>

                <div className="bg-gray-55 dark:bg-gray-800/60 border border-gray-150 dark:border-gray-800 rounded-xl px-5 py-3 text-center">
                  <span className="text-2xl font-black text-green-600 dark:text-green-400">
                    {scoreReport?.accuracy}%
                  </span>
                  <span className="block text-[9px] font-semibold text-gray-500 uppercase mt-0.5">Accuracy</span>
                </div>

                <div className="bg-gray-55 dark:bg-gray-800/60 border border-gray-150 dark:border-gray-800 rounded-xl px-5 py-3 text-center">
                  <span className="text-2xl font-black text-gray-900 dark:text-white font-mono">
                    {Math.floor(scoreReport?.timeSpentSeconds / 60)}m {scoreReport?.timeSpentSeconds % 60}s
                  </span>
                  <span className="block text-[9px] font-semibold text-gray-500 uppercase mt-0.5">Time Taken</span>
                </div>
              </div>

              <button
                onClick={() => navigate('/cat/pyqs')}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-5 py-3 rounded-lg flex items-center gap-1.5 transition-all self-start md:self-auto shadow"
              >
                <Home size={13} /> Back to Dashboard
              </button>
            </div>
          </div>

          {/* Section Breakdown & Review Lists */}
          <div className="flex-1 max-w-5xl w-full mx-auto p-5 overflow-y-auto space-y-6">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Sectional Breakdown</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {Object.entries(scoreReport?.sections || {}).map(([sec, data]: any) => (
                <div key={sec} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4 flex justify-between items-center shadow-sm">
                  <div>
                    <h4 className="font-bold text-sm text-gray-900 dark:text-white">{sec}</h4>
                    <span className="text-[10px] text-gray-500">Correct answers</span>
                  </div>
                  <span className="font-extrabold text-base text-blue-600 dark:text-blue-400">
                    {data.correct} / {data.total}
                  </span>
                </div>
              ))}
            </div>

            {/* Answer Key Review Details */}
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm overflow-hidden">
              <div className="bg-gray-50 dark:bg-gray-850 p-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
                <span className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-1.5">
                  <BarChart2 size={16} className="text-blue-500" /> Question-by-Question Review
                </span>
                
                {/* Section selection */}
                <div className="flex gap-1.5 bg-gray-200 dark:bg-gray-800 p-0.5 rounded-lg">
                  {['VARC', 'DILR', 'QA'].map((sec) => (
                    <button
                      key={sec}
                      onClick={() => { setCurrentSection(sec as any); setCurrentIndex(0); }}
                      className={`text-[10px] font-bold px-3 py-1.5 rounded-md ${
                        currentSection === sec 
                          ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm' 
                          : 'text-gray-500 hover:text-gray-800 dark:hover:text-gray-300'
                      }`}
                    >
                      {sec}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scrollable Questions list */}
              <div className="divide-y divide-gray-150 dark:divide-gray-800">
                {activeSectionQuestions.map((q, index) => {
                  const userAns = answers[q.id] || '';
                  const correctAns = q.correctAnswer;
                  const isCorrect = userAns.trim().toLowerCase() === correctAns.trim().toLowerCase();
                  
                  return (
                    <div key={q.id} className="p-5 space-y-4">
                      <div className="flex justify-between items-start gap-3">
                        <span className="font-extrabold text-xs text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-2 py-1 rounded">
                          Question {index + 1}
                        </span>
                        
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          isCorrect 
                            ? 'bg-green-50 dark:bg-green-950/40 text-green-600 dark:text-green-400 border border-green-200/20' 
                            : userAns 
                            ? 'bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 border border-red-200/20'
                            : 'bg-gray-50 dark:bg-gray-800 text-gray-400 border border-gray-200 dark:border-gray-700'
                        }`}>
                          {isCorrect ? 'Correct' : userAns ? 'Incorrect' : 'Unanswered'}
                        </span>
                      </div>

                      {q.passage && (
                        <div className="bg-gray-55 dark:bg-gray-850 p-4 rounded-lg border border-gray-150 dark:border-gray-800 text-xs text-gray-600 dark:text-gray-400 max-h-[150px] overflow-y-auto">
                          {q.passage}
                        </div>
                      )}

                      <p className="text-sm font-bold text-gray-800 dark:text-gray-200">{q.questionText}</p>

                      {/* Options or Answer Input */}
                      {q.type === 'mcq' ? (
                        <div className="grid sm:grid-cols-2 gap-3 text-xs">
                          {q.options.map((opt: any) => {
                            const isUserPicked = userAns === opt.id;
                            const isCorrectOpt = correctAns === opt.id;
                            
                            return (
                              <div 
                                key={opt.id} 
                                className={`p-3 border rounded-xl flex items-start gap-2.5 ${
                                  isCorrectOpt 
                                    ? 'bg-green-50/50 dark:bg-green-950/20 border-green-400 text-green-700 dark:text-green-400' 
                                    : isUserPicked 
                                    ? 'bg-red-50/50 dark:bg-red-950/20 border-red-400 text-red-700 dark:text-red-400' 
                                    : 'border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400'
                                }`}
                              >
                                <span className="font-extrabold uppercase">{opt.id}.</span>
                                <span>{opt.text}</span>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="text-xs space-y-2">
                          <div>Your Answer: <strong className={isCorrect ? 'text-green-600' : 'text-red-500'}>{userAns || 'None'}</strong></div>
                          <div>Correct Answer: <strong className="text-green-600">{correctAns}</strong></div>
                        </div>
                      )}

                      {/* Explanation */}
                      {q.explanation && (
                        <div className="bg-blue-50/30 dark:bg-blue-950/10 border border-blue-100/50 dark:border-blue-950/40 rounded-xl p-4 text-xs text-gray-600 dark:text-gray-400">
                          <strong className="text-blue-600 dark:text-blue-400 block mb-1">Explanation:</strong>
                          {q.explanation}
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
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative min-h-0">
          
          {/* Main Grid Area */}
          <div className="flex-1 flex flex-col justify-between overflow-hidden min-h-0">
            
            {/* Split Pane: Passages on Left, Questions/Options on Right */}
            <div className="flex-1 flex flex-col sm:flex-row overflow-hidden min-h-0">
              
              {/* Left Pane - Passage (Render active passage for set questions) */}
              {activePassage ? (
                <div className="w-full sm:w-[50%] h-[50%] sm:h-full border-r border-[#c6cbd9] overflow-y-auto p-5 text-sm leading-relaxed text-gray-800 bg-[#f9fafc] border-b sm:border-b-0">
                  <div className="border-b border-gray-200 pb-2.5 mb-4">
                    <span className="font-extrabold text-xs text-blue-600 uppercase tracking-wider">Passage / Caselet Info</span>
                  </div>
                  <FormattedText text={activePassage} className="text-gray-800 font-medium" />
                </div>
              ) : null}

              {/* Right Pane - Question Text & Answer Inputs */}
              <div className={`flex-1 h-full overflow-y-auto p-5 bg-white ${!activePassage ? 'max-w-3xl mx-auto w-full' : ''}`}>
                <div className="border-b border-gray-150 pb-2 mb-4 flex justify-between items-center">
                  <span className="font-black text-sm text-[#0f2d59]">
                    Question No. {currentIndex + 1}
                  </span>
                  <span className="text-[10px] text-gray-400 font-bold uppercase font-mono bg-gray-100 px-2 py-0.5 rounded">
                    {currentQuestion?.type === 'mcq' ? 'MCQ (Multiple Choice)' : 'TITA (Type In The Answer)'}
                  </span>
                </div>

                <div className="space-y-6">
                  {/* Question Text */}
                  <div className="text-base font-bold text-gray-900 leading-snug">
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
                                ? 'bg-blue-50/50 border-blue-500 text-blue-800 font-bold shadow-sm ring-1 ring-blue-500'
                                : 'border-gray-200 hover:border-gray-300 text-gray-700 hover:bg-gray-50'
                            }`}
                          >
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center border text-[11px] font-black uppercase shrink-0 ${
                              isSelected 
                                ? 'bg-blue-600 border-blue-600 text-white' 
                                : 'border-gray-300 text-gray-500 bg-white'
                            }`}>
                              {opt.id}
                            </span>
                            <span className="text-xs leading-relaxed">{opt.text}</span>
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
                          className="flex-1 border-2 border-gray-300 focus:border-blue-500 rounded-xl px-4 py-3 font-mono text-base font-bold text-gray-900 bg-gray-50 shadow-inner outline-none text-center"
                        />
                        <button
                          onClick={clearResponse}
                          className="border border-gray-300 hover:bg-gray-55 px-4 rounded-xl text-xs font-bold text-gray-600"
                        >
                          Clear
                        </button>
                      </div>

                      {/* On-Screen Keyboard */}
                      <div className="grid grid-cols-4 gap-1.5 bg-[#e1e5ed] p-2.5 rounded-xl border border-gray-200 shadow-sm select-none">
                        {['1', '2', '3', '-'].map((key) => (
                          <button 
                            key={key} 
                            onClick={() => handleTitaKey(key)}
                            className="bg-white hover:bg-gray-50 text-gray-800 font-black text-sm py-2.5 rounded-lg border border-gray-300/80 active:scale-95 transition-all"
                          >
                            {key}
                          </button>
                        ))}
                        {['4', '5', '6', '.'].map((key) => (
                          <button 
                            key={key} 
                            onClick={() => handleTitaKey(key)}
                            className="bg-white hover:bg-gray-50 text-gray-800 font-black text-sm py-2.5 rounded-lg border border-gray-300/80 active:scale-95 transition-all"
                          >
                            {key}
                          </button>
                        ))}
                        {['7', '8', '9', '0'].map((key) => (
                          <button 
                            key={key} 
                            onClick={() => handleTitaKey(key)}
                            className="bg-white hover:bg-gray-50 text-gray-800 font-black text-sm py-2.5 rounded-lg border border-gray-300/80 active:scale-95 transition-all"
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
            <div className="bg-[#f0f4f8] border-t border-[#c6cbd9] px-4 py-3 flex items-center justify-between z-10 select-none">
              <div className="flex items-center gap-3">
                <button
                  onClick={markForReview}
                  className="bg-white hover:bg-gray-50 border border-gray-300 hover:border-gray-400 text-gray-700 font-bold text-xs px-4 py-2.5 rounded-md shadow-sm transition-all"
                >
                  Mark for Review & Next
                </button>
                <button
                  onClick={clearResponse}
                  className="bg-white hover:bg-gray-50 border border-gray-300 hover:border-gray-400 text-gray-700 font-bold text-xs px-4 py-2.5 rounded-md shadow-sm transition-all"
                >
                  Clear Response
                </button>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={saveAndNext}
                  className="bg-[#1c3c6b] hover:bg-[#163056] text-white font-bold text-xs px-5 py-2.5 rounded-md shadow transition-all"
                >
                  Save & Next
                </button>
                <button
                  onClick={() => setShowConfirmSubmit(true)}
                  className="bg-[#1c3c6b] hover:bg-[#163056] text-white font-bold text-xs px-5 py-2.5 rounded-md shadow transition-all border border-[#163056]"
                >
                  Submit
                </button>
              </div>
            </div>

          </div>

          {/* Right Sidebar - Status & Palette Panel */}
          <aside className="w-full md:w-[260px] border-l border-[#c6cbd9] flex flex-col z-10 shrink-0 bg-white">
            
            {/* Section Lock Controller / Mode selector */}
            <div className="p-3 bg-gray-50 border-b border-[#e6e6e6]">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-gray-500 uppercase">Test Mode:</span>
                <span className="text-[11px] font-bold text-blue-600">
                  {isSectionalLock ? 'Standard CAT' : 'Free Practice'}
                </span>
              </div>
              <button
                onClick={() => {
                  if (window.confirm('Switching modes will reset your current progress. Proceed?')) {
                    setIsSectionalLock(!isSectionalLock);
                  }
                }}
                className="w-full mt-2 border border-gray-300 bg-white hover:bg-gray-50 text-[10px] font-bold py-1.5 rounded transition-all text-gray-600"
              >
                Switch to {!isSectionalLock ? 'Standard CAT' : 'Free Practice'}
              </button>
            </div>

            {/* Section tabs */}
            <div className="grid grid-cols-3 bg-[#e6e6e6] p-1 border-b border-[#cccccc] select-none">
              {['VARC', 'DILR', 'QA'].map((sec) => {
                const isActive = currentSection === sec;
                return (
                  <button
                    key={sec}
                    onClick={() => handleSectionSwitch(sec as any)}
                    className={`py-2 text-[11px] font-black tracking-wide rounded transition-all ${
                      isActive 
                        ? 'bg-[#1c3c6b] text-white shadow-sm' 
                        : 'text-gray-700 hover:text-gray-900 hover:bg-gray-300'
                    }`}
                  >
                    {sec}
                  </button>
                );
              })}
            </div>

            {/* Custom shaped question palette and legend component */}
            <div className="flex-1 overflow-hidden">
              <CatPyqPalette
                questionsCount={activeSectionQuestions.length}
                currentIndex={currentIndex}
                statuses={getPaletteStatuses()}
                onSelect={(idx) => handleQuestionChange(idx)}
              />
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
