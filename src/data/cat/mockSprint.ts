// Placeholder monthly schedule for the CAT Daily Sprint.
//
// This models the FUTURE workflow described in the brief:
//   Question Bank -> Monthly Sprint Generator -> random, no-repeat
//   assignment for every day -> saved once -> every user gets the same
//   schedule for the month.
//
// generateMonthSchedule() below only runs ONCE per month (today it runs at
// module load as a stand-in for a real generator job). Nothing re-randomizes
// when a user opens a sprint — SprintPage always asks for the day that was
// already assigned.
//
// TODO: Replace this whole file with a read from the `monthly_sprints`
// table (one row per month, containing the day -> set/question-id mapping
// that a server-side generator job produced and every user shares).

import type { DaySprint, DayMeta, MonthSchedule } from '../../types/cat';
import { RC_IDS } from './rcIds';

const DAYS_IN_MONTH = 31;
const CURRENT_MONTH_LABEL = 'August 2026';

// Assigns the 26 RC passage IDs across `length` days with no repeats until
// every passage has been used once, then reshuffles and cycles again — the
// exact rule the brief asks for. Runs once at schedule-generation time, not
// per view, so a user always sees the same passage on a given day.
function assignRcPassages(ids: string[], length: number): string[] {
  const assignment: string[] = [];
  while (assignment.length < length) {
    const shuffled = [...ids];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    assignment.push(...shuffled);
  }
  return assignment.slice(0, length);
}

function buildDaySprints(): DaySprint[] {
  const rcAssignment = assignRcPassages(RC_IDS, DAYS_IN_MONTH);
  const days: DaySprint[] = [];
  for (let day = 1; day <= DAYS_IN_MONTH; day++) {
    const qaStart = (day - 1) * 8;
    days.push({
      day,
      rcSetId: rcAssignment[day - 1], // no repeat until all 26 used, then reshuffled
      vaQuestionIds: [], // TODO: mix in standalone VA questions once the bank supports it
      dilrSetId: `DILR${String(((day - 1) % 30) + 1).padStart(3, '0')}`, // real DILR set IDs from the bank (cycles through 30 sets)
      qaQuestionIds: Array.from({ length: 8 }, (_, i) => `qa-${qaStart + i + 1}`),
    });
  }
  return days;
}

// Demo progress: Day 1 starts as "current" (interactive), everything after
// it locked — no days are pre-marked "completed", so a fresh app doesn't
// open in confusing read-only review mode before the user has done anything.
// Bump COMPLETED_THROUGH back up if you want to demo the "past days are
// reviewable" behavior deliberately.
function buildDayMeta(): DayMeta[] {
  const COMPLETED_THROUGH = 0;
  const meta: DayMeta[] = [];
  for (let day = 1; day <= DAYS_IN_MONTH; day++) {
    if (day <= COMPLETED_THROUGH) {
      meta.push({ day, status: 'completed', score: 11 + (day % 5), accuracy: 68 + (day % 4) * 6 });
    } else if (day === COMPLETED_THROUGH + 1) {
      meta.push({ day, status: 'current', score: null, accuracy: null });
    } else {
      meta.push({ day, status: 'locked', score: null, accuracy: null });
    }
  }
  return meta;
}

export const mockDaySprints: DaySprint[] = buildDaySprints();

export const mockMonthSchedule: MonthSchedule = {
  month: CURRENT_MONTH_LABEL,
  totalDays: DAYS_IN_MONTH,
  days: buildDayMeta(),
};
