import React from 'react';
import MathRenderer from '../MathRenderer';
import QuestionHeader from './QuestionHeader';
import MCQOptions, { type OptionItem } from './MCQOptions';
import TITAInput from './TITAInput';
import SolutionPanel from './SolutionPanel';
import QuestionDiagram, { type DiagramType } from './QuestionDiagram';

interface QuestionCardProps {
  questionNumber: number;
  totalQuestions?: number;
  topic?: string;
  difficulty?: string;
  type?: 'mcq' | 'tita';
  source?: string;
  questionText: string;
  options?: OptionItem[];
  selectedAnswer?: string;
  onSelectAnswer: (val: string) => void;
  eliminatedOptionIds?: string[];
  onToggleEliminate?: (optId: string) => void;
  correctAnswer?: string;
  explanation?: string;
  showSolutionToggle?: boolean;
  isSolutionRevealed?: boolean;
  onToggleSolution?: () => void;
  diagramType?: DiagramType;
  diagramSvg?: string;
  image?: string | null;
  className?: string;
}

export default function QuestionCard({
  questionNumber,
  totalQuestions,
  topic,
  difficulty,
  type = 'mcq',
  source,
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
}: QuestionCardProps) {
  return (
    <div className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col justify-between min-h-[50vh] ${className}`}>
      <div>
        {/* Question Header & Metadata */}
        <QuestionHeader
          questionNumber={questionNumber}
          totalQuestions={totalQuestions}
          topic={topic}
          difficulty={difficulty}
          type={type}
          source={source}
        />

        {/* Standalone Question Diagram if present */}
        {(diagramType || diagramSvg || image) && (
          <QuestionDiagram diagramType={diagramType} diagramSvg={diagramSvg} image={image} />
        )}

        {/* Question Statement */}
        <div className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed mb-6 text-justify">
          <MathRenderer text={questionText} />
        </div>

        {/* Answer Interaction */}
        {type === 'tita' ? (
          <TITAInput value={selectedAnswer} onChange={onSelectAnswer} />
        ) : (
          <MCQOptions
            options={options}
            selectedOptionId={selectedAnswer}
            onSelectOption={onSelectAnswer}
            eliminatedOptionIds={eliminatedOptionIds}
            onToggleEliminate={onToggleEliminate}
            correctOptionId={correctAnswer}
            isRevealed={isSolutionRevealed}
          />
        )}

        {/* Collapsible Solution Drawer */}
        {(showSolutionToggle || isSolutionRevealed) && correctAnswer && explanation && (
          <SolutionPanel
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
