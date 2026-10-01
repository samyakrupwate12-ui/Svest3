import type { CatQuestion, RcSet } from '../../types/cat';
import { realQaQuestions } from './qaBank';
import { realDilrSets, realDilrQuestions, type DilrSetWithChart } from './dilrBank';
import rawRcPassages from './rcPassages.json';

// --- QA & DILR ---
const qaPool = realQaQuestions;
const dilrPool = realDilrQuestions;

// --- RC: Real 26-passage bank from rcPassages.json ---
interface RawRcPassage {
  id: string;
  title: string;
  difficulty: string;
  topic: string;
  estimatedTime: number;
  passage: string;
  questionIds: string[];
  questions: {
    id: string;
    section: 'RC';
    setId: string;
    text: string;
    options: { id: string; text: string }[];
    correct: string;
    explanation: string;
    topic: string;
  }[];
}

const rawRcList = rawRcPassages as unknown as RawRcPassage[];

const rcSetPool: RcSet[] = rawRcList.map((p) => ({
  id: p.id,
  title: p.title,
  difficulty: p.difficulty,
  topic: p.topic,
  estimatedTime: p.estimatedTime,
  passage: p.passage,
  questionIds: p.questionIds,
}));

const rcPool: CatQuestion[] = rawRcList.flatMap((p) => p.questions);

// Clean question pool containing ONLY real, non-placeholder questions
export const mockQuestions: CatQuestion[] = [...qaPool, ...rcPool, ...dilrPool];
export const mockRcSets: RcSet[] = rcSetPool;
export const mockDilrSets: DilrSetWithChart[] = realDilrSets;
