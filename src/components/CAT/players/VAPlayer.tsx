import QAPlayer from './QAPlayer';
import type { CatQuestion } from '../../../types/cat';

interface VAPlayerProps {
  question: CatQuestion;
  selectedOptionId?: string;
  onSelectOption: (optionId: string) => void;
  reviewMode: boolean;
  timeSpentSeconds?: number;
}

// Standalone Verbal Ability questions (para-jumbles, para-summary, odd
// sentence out, etc.) use the same single-question layout as QA. Kept as
// its own component — per the QuestionPlayer -> QAPlayer / VAPlayer / RCPlayer
// / DILRPlayer tree — so VA-specific rendering (e.g. a reorderable sentence
// list for para-jumbles) can be added later without touching QAPlayer.
export default function VAPlayer(props: VAPlayerProps) {
  return <QAPlayer {...props} />;
}
