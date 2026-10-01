import React from 'react';
import MathRenderer from '../../MathRenderer';
import PracticeQuestionHeader from './PracticeQuestionHeader';
import PracticeMCQOptions, { type PracticeOptionItem } from './PracticeMCQOptions';
import PracticeTITAInput from './PracticeTITAInput';
import PracticeSolutionPanel from './PracticeSolutionPanel';
import PracticeDiagramRenderer, { type PracticeDiagramType } from './PracticeDiagramRenderer';

interface PracticeQuestionCardProps {
  questionNumber: number;
  totalQuestions?: number;
  section: string;
  topic?: string;
  difficulty?: string;
  type?: 'mcq' | 'tita';
  source?: string;
  setInfo?: {
    currentInSet: number;
    totalInSet: number;
    setTitle?: string;
  };
  questionText: string;
  options?: PracticeOptionItem[];
  selectedAnswer?: string;
  onSelectAnswer: (val: string) => void;
  eliminatedOptionIds?: string[];
  onToggleEliminate?: (optId: string) => void;
  correctAnswer?: string;
  explanation?: string;
  showSolutionToggle?: boolean;
  isSolutionRevealed?: boolean;
  onToggleSolution?: () => void;
  diagramType?: PracticeDiagramType | string;
  diagramSvg?: string;
  image?: string | null;
  className?: string;
}

export default function PracticeQuestionCard({
  questionNumber,
  totalQuestions,
  section,
  topic,
  difficulty,
  type = 'mcq',
  source,
  setInfo,
  questionText,
  options = [],
  selectedAnswer = '',
  onSelectAnswer,
  eliminatedOptionIds = [],
  onToggleEliminate,
  correctAnswer,
  explanation,
  showSolutionToggle = false,
  isSolutionRevealed = false,
  onToggleSolution,
  diagramType,
  diagramSvg,
  image,
  className = '',
}: PracticeQuestionCardProps) {
  return (
    <div
      className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col justify-between min-h-[500px] ${className}`}
    >
      <div>
        {/* 1. Consistent Question Header & Metadata */}
        <PracticeQuestionHeader
          questionNumber={questionNumber}
          totalQuestions={totalQuestions}
          section={section}
          topic={topic}
          difficulty={difficulty}
          type={type}
          source={source}
          setInfo={setInfo}
        />

        {/* 2. Standalone Question-specific Diagram if present */}
        {(diagramType || diagramSvg || image) && (
          <PracticeDiagramRenderer
            diagramType={diagramType}
            diagramSvg={diagramSvg}
            image={image}
          />
        )}

        {/* 3. Question Statement with Academic Typography & Justified text */}
        <div className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed mb-6 text-justify">
          <MathRenderer text={questionText} />
        </div>

        {/* 4. Options / Numerical Answer Area */}
        {type === 'tita' ? (
          <PracticeTITAInput
            value={selectedAnswer}
            onChange={onSelectAnswer}
            correctAnswer={correctAnswer}
            isRevealed={isSolutionRevealed}
          />
        ) : (
          <PracticeMCQOptions
            options={options}
            selectedOptionId={selectedAnswer}
            onSelectOption={onSelectAnswer}
            eliminatedOptionIds={eliminatedOptionIds}
            onToggleEliminate={onToggleEliminate}
            correctOptionId={correctAnswer}
            isRevealed={isSolutionRevealed}
          />
        )}

        {/* 5. Collapsible Solution & Explanation Drawer */}
        {(showSolutionToggle || isSolutionRevealed) && correctAnswer && explanation && (
          <PracticeSolutionPanel
            correctAnswer={correctAnswer}
            explanation={explanation}
            isRevealed={isSolutionRevealed}
            onToggleReveal={onToggleSolution}
          />
        )}
      </div>
    </div>
  );
}
