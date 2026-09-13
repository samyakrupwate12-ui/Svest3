// Domain types for the CAT Daily Sprint module.
// Nothing here is CAT-question-bank-specific — this is the shape the UI
// expects, whether the data comes from mock files today or from Supabase
// (`questions`, `monthly_sprints`, `user_progress`) tomorrow.
//
// The CAT player has three distinct experiences (see components/CAT/players):
//   - QA / VA  -> single-question layout (QAPlayer)
//   - RC       -> one shared passage across a set of questions (RCPlayer)
//   - DILR     -> one shared caselet/table/chart across a set (DILRPlayer)
// 'VARC' as an exam area is split into 'RC' (set-based) and 'VA' (standalone,
// same single-question layout as QA) so each maps to exactly one player.

export type CatSection = 'RC' | 'VA' | 'DILR' | 'QA';

export interface CatOption {
  id: string;
  text: string;
}

export interface CatQuestion {
  id: string;
  section: CatSection;
  setId?: string; // present for RC/DILR questions — groups them into a set
  text: string;
  options: CatOption[];
  correct: string; // option id
  explanation: string;
  topic: string;
}

// A Reading Comprehension set: one passage, several questions.
// Backed by data/cat/rcPassages.json (26 real passages), lazy-loaded via
// services/catService.ts#getRcSet — see that file for the loading strategy.
export interface RcSet {
  id: string;
  title: string;
  difficulty: string;
  topic: string;
  estimatedTime: number; // minutes
  passage: string;
  questionIds: string[];
}

// DILR caselet formats a set can take. The player renders the same shell
// (caselet/table/chart area + questions) regardless of which one this is.
export type DilrFormat =
  | 'text-caselet'
  | 'table'
  | 'chart'
  | 'arrangement'
  | 'game'
  | 'venn'
  | 'selection'
  | 'scheduling'
  | 'matrix';

// A DILR set: one caselet (text/table/chart/etc.), several questions.
// TODO: Load from `questions` (or a dedicated `dilr_sets` table) — this is a
// set-based object, not one row per question.
export interface DilrSet {
  id: string;
  format: DilrFormat;
  caselet: string; // text description / prompt shown above the data
  tableData?: string[][]; // placeholder grid for table-based sets
  image?: string | null; // placeholder for chart/diagram sets
  questionIds: string[];
}

export type QuestionStatus =
  | 'not-visited'
  | 'not-answered'
  | 'answered'
  | 'marked-review'
  | 'answered-marked';

// The question/set IDs assigned to a single calendar day, generated once
// when the month's schedule is created (see services/catService.ts).
export interface DaySprint {
  day: number;
  rcSetId: string; // 1 RC set -> 4 questions today
  vaQuestionIds: string[]; // standalone VA questions (empty until the real bank has them)
  dilrSetId: string; // 1 DILR set -> 4 questions
  qaQuestionIds: string[]; // 8
}

export type DayStatus = 'completed' | 'current' | 'locked';

export interface DayMeta {
  day: number;
  status: DayStatus;
  score: number | null; // out of 16
  accuracy: number | null; // 0-100
}

export interface MonthSchedule {
  month: string; // e.g. "September 2026"
  monthKey?: string; // e.g. "2026-09"
  totalDays: number;
  days: DayMeta[];
}

export interface SprintAttempt {
  day: number;
  rcPassageId?: string; // which RC passage this day used — tracked for the "don't repeat until all 26 used" rule
  answers: Record<string, string>; // questionId -> optionId
  statuses: Record<string, QuestionStatus>;
  timeSpentSeconds: Record<string, number>;
  submittedAt: string | null; // doubles as "date attempted" once set
  score: number | null;
  accuracy: number | null;
  timeTakenSeconds: number | null;
}

export interface ArchiveMonth {
  label: string;
  totalDays: number;
  completedDays: number;
  current: boolean;
}
