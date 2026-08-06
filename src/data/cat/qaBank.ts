// Real QA (Quantitative Ability) question bank, converted from qa.txt via
// build_qa.py -> qa.json (see /src/data/cat/qaBank.json).
//
// This is the first slice of the TODO described in mockQuestions.ts:
//   "Delete this generator entirely once qa.txt / varc.txt / dilr.txt are
//    converted to JSON and loaded into the `questions` table."
// QA is done here as a static import; VA/RC/DILR still come from the
// placeholder generator until their own bank files exist. Once there's a
// real `questions` table, this file's job moves into catService.ts and this
// file goes away.

import type { CatQuestion } from '../../types/cat';
import rawQaBank from './qaBank.json';

// Shape produced by build_qa.py.
interface RawQaQuestion {
  id: string; // e.g. "QA001" — not used as the app id; mockSprint.ts assigns qa-N by day
  section: string;
  difficulty: string;
  topic: string;
  estimatedTime: number;
  question: string;
  options: Record<'A' | 'B' | 'C' | 'D', string>;
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

const rawQuestions = rawQaBank as RawQaQuestion[];

// mockSprint.ts hands out ids `qa-1` .. `qa-${DAYS_IN_MONTH * 8}` (currently
// 31 * 8 = 248), one block of 8 per day. We only have 192 real questions
// today, so we cycle through the bank to fill every slot rather than leaving
// the later days on placeholder text. Once the bank grows past 248 this
// cycling stops mattering.
const SLOTS_NEEDED = 31 * 8;

function toCatQuestion(raw: RawQaQuestion, slotId: string): CatQuestion {
  return {
    id: slotId,
    section: 'QA',
    text: raw.question,
    options: (['A', 'B', 'C', 'D'] as const).map((key) => ({
      id: key,
      text: raw.options[key],
    })),
    correct: raw.correctAnswer,
    explanation: raw.explanation,
    topic: raw.topic,
  };
}

export const realQaQuestions: CatQuestion[] = Array.from({ length: SLOTS_NEEDED }, (_, i) => {
  const raw = rawQuestions[i % rawQuestions.length];
  return toCatQuestion(raw, `qa-${i + 1}`);
});
