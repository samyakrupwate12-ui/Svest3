// Every CAT screen goes through this file for data instead of importing
// mock files directly. That's the seam: swap the bodies below for Supabase
// queries against `profiles`, `questions` (or dedicated `rc_sets` /
// `dilr_sets` tables), `monthly_sprints`, and `user_progress`, and no
// component needs to change.

import { mockMonthSchedule, mockDaySprints } from '../data/cat/mockSprint';
import { mockQuestions, mockDilrSets } from '../data/cat/mockQuestions';
import { mockArchive } from '../data/cat/mockArchive';
import type { DilrSetWithChart } from '../data/cat/dilrBank';
import type {
  MonthSchedule,
  DaySprint,
  CatQuestion,
  RcSet,
  SprintAttempt,
  ArchiveMonth,
} from '../types/cat';

export function getMonthlySchedule(): MonthSchedule {
  // TODO: Load the current month's day-by-day status for this user from
  // `monthly_sprints` (schedule) + `user_progress` (completion/score).
  return mockMonthSchedule;
}

export function getDaySprint(day: number): DaySprint | null {
  // TODO: Load this day's set/question-id assignment from `monthly_sprints`.
  return mockDaySprints.find((d) => d.day === day) ?? null;
}

export function getQuestionsByIds(ids: string[]): CatQuestion[] {
  // TODO: Load full question content (text/options/explanation) from
  // `questions`, keyed by id. Keep IDs and content separate server-side too
  // — the schedule should reference IDs, not embed question text.
  const byId = new Map(mockQuestions.map((q) => [q.id, q]));
  return ids.map((id) => byId.get(id)).filter((q): q is CatQuestion => Boolean(q));
}

// --- RC: real 26-passage bank, lazy-loaded ---
// The 26 passages (~240KB of text) are only fetched the first time a sprint
// actually needs one — not on initial app load. The dynamic import is
// memoized so subsequent lookups (switching questions within the same
// passage, revisiting a completed day) don't re-fetch.
type RcPassageRecord = RcSet & { questions: CatQuestion[] };
let rcPassagesCache: RcPassageRecord[] | null = null;

async function loadRcPassages(): Promise<RcPassageRecord[]> {
  if (rcPassagesCache) return rcPassagesCache;
  // TODO: Replace with a Supabase query against `rc_sets` (+ `questions`
  // filtered by set id) once the real backend exists. Until then this is
  // the one place that pulls in the full passage bank.
  const mod = await import('../data/cat/rcPassages.json');
  rcPassagesCache = mod.default as unknown as RcPassageRecord[];
  return rcPassagesCache;
}

export async function getRcSet(setId: string): Promise<{ set: RcSet; questions: CatQuestion[] } | null> {
  const passages = await loadRcPassages();
  const record = passages.find((p) => p.id === setId);
  if (!record) return null;
  const { questions, ...set } = record;
  return { set, questions };
}

export function getDilrSet(setId: string): DilrSetWithChart | null {
  // TODO: Load the DILR caselet/table/chart + question ids from `questions`
  // (or a dedicated `dilr_sets` table).
  return mockDilrSets.find((s) => s.id === setId) ?? null;
}

export function submitSprintAttempt(attempt: SprintAttempt): void {
  // TODO: Upsert into `user_progress` (answers, score, accuracy, time,
  // submittedAt, flagged questions, completed RC passage id) keyed by user
  // id + day. Also unlock the next day's cell server-side rather than
  // trusting the client.
  console.log('[catService] TODO: persist sprint attempt', attempt);
}

export function getArchive(): ArchiveMonth[] {
  // TODO: Load past months aggregated from `user_progress`.
  return mockArchive;
}
