import QAPlayer from './players/QAPlayer';
import VAPlayer from './players/VAPlayer';
import RCPlayer from './players/RCPlayer';
import DILRPlayer from './players/DILRPlayer';
import { getDilrSet } from '../../services/catService';
import type { CatQuestion, QuestionStatus, RcSet } from '../../types/cat';

interface QuestionPlayerProps {
  questions: CatQuestion[]; // the full ordered sprint (all sections), so set-mates can be found
  currentIndex: number;
  answers: Record<string, string>;
  statuses: Record<string, QuestionStatus>;
  timeSpentSeconds: Record<string, number>;
  reviewMode: boolean;
  onSelectOption: (optionId: string) => void;
  onJumpToIndex: (index: number) => void;
  // RC is lazy-loaded by SprintPage (see services/catService.ts#getRcSet)
  // and handed down already-resolved, since QuestionPlayer's render itself
  // stays synchronous. It also has its own local submit/reveal flow,
  // separate from the single-question answer selection used elsewhere.
  rcData: { set: RcSet; questions: CatQuestion[] } | null;
  rcSubmitted: boolean;
  onSelectRcOption: (questionId: string, optionId: string) => void;
  onSubmitRc: () => void;
}

function setNumber(setId: string) {
  // Handle both 'dilr-set-5' and 'DILR005' formats
  const match = setId.match(/(\d+)$/);
  return match ? String(parseInt(match[1], 10)) : setId;
}

// Decides which of the CAT experiences to render for the current question:
// QA/VA get the single-question layout; DILR gets its set-based player that
// keeps the caselet mounted while the active question underneath changes;
// RC gets its own stacked-questions player with the whole passage's
// questions visible at once. This is the only place that needs to know the
// mapping from section -> player.
export default function QuestionPlayer({
  questions,
  currentIndex,
  answers,
  timeSpentSeconds,
  reviewMode,
  onSelectOption,
  onJumpToIndex,
  rcData,
  rcSubmitted,
  onSelectRcOption,
  onSubmitRc,
}: QuestionPlayerProps) {
  const current = questions[currentIndex];
  if (!current) return null;

  const jumpToId = (questionId: string) => {
    const index = questions.findIndex((q) => q.id === questionId);
    if (index !== -1) onJumpToIndex(index);
  };

  if (current.section === 'RC') {
    if (!rcData) return null;
    return (
      <RCPlayer
        rcSet={rcData.set}
        questions={rcData.questions}
        answers={answers}
        onSelectOption={onSelectRcOption}
        revealed={reviewMode || rcSubmitted}
        onSubmit={onSubmitRc}
      />
    );
  }

  if (current.section === 'DILR' && current.setId) {
    const dilrSet = getDilrSet(current.setId);
    const setQuestions = questions.filter((q) => q.setId === current.setId);
    if (!dilrSet) return null;
    return (
      <DILRPlayer
        setLabel={`DILR SET ${setNumber(dilrSet.id)}`}
        dilrSet={dilrSet}
        questions={setQuestions}
        activeQuestionId={current.id}
        onJumpToQuestion={jumpToId}
        selectedOptionId={answers[current.id]}
        onSelectOption={onSelectOption}
        reviewMode={reviewMode}
        timeSpentSeconds={timeSpentSeconds[current.id]}
      />
    );
  }

  if (current.section === 'VA') {
    return (
      <VAPlayer
        question={current}
        selectedOptionId={answers[current.id]}
        onSelectOption={onSelectOption}
        reviewMode={reviewMode}
        timeSpentSeconds={timeSpentSeconds[current.id]}
      />
    );
  }

  // QA (default)
  return (
    <QAPlayer
      question={current}
      selectedOptionId={answers[current.id]}
      onSelectOption={onSelectOption}
      reviewMode={reviewMode}
      timeSpentSeconds={timeSpentSeconds[current.id]}
    />
  );
}
