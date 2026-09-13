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
import { getISTMonthInfo } from '../../utils/dateUtils';

const TOTAL_CONTENT_POOL_SETS = 30; // Total available DILR sets / content pool

// Assigns the 26 RC passage IDs across `length` days with no repeats until
// every passage has been used once, then reshuffles and cycles again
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

function buildDaySprints(count: number = TOTAL_CONTENT_POOL_SETS): DaySprint[] {
  const rcAssignment = assignRcPassages(RC_IDS, count);
  const days: DaySprint[] = [];
  for (let day = 1; day <= count; day++) {
    const qaStart = (day - 1) * 8;
    days.push({
      day,
      rcSetId: rcAssignment[day - 1], // no repeat until all 26 used, then reshuffled
      vaQuestionIds: [],
      dilrSetId: `DILR${String(((day - 1) % 30) + 1).padStart(3, '0')}`, // DILR set IDs DILR001 to DILR030
      qaQuestionIds: Array.from({ length: 8 }, (_, i) => `qa-${qaStart + i + 1}`),
    });
  }
  return days;
}

export function getDynamicMonthSchedule(): MonthSchedule {
  const istInfo = getISTMonthInfo();
  const days: DayMeta[] = [];
  
  for (let day = 1; day <= TOTAL_CONTENT_POOL_SETS; day++) {
    days.push({
      day,
      status: day === 1 ? 'current' : 'locked',
      score: null,
      accuracy: null,
    });
  }

  return {
    month: istInfo.monthLabel,
    monthKey: istInfo.monthKey,
    totalDays: TOTAL_CONTENT_POOL_SETS,
    days,
  };
}

export const mockDaySprints: DaySprint[] = buildDaySprints(TOTAL_CONTENT_POOL_SETS);

export const mockMonthSchedule: MonthSchedule = getDynamicMonthSchedule();

