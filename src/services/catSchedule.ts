// Listing pages need schedule metadata, never the question or passage banks.
import { getDynamicMonthSchedule } from '../data/cat/mockSprint';
import { getPastISTMonthLabels } from '../utils/dateUtils';
import type { MonthSchedule, ArchiveMonth } from '../types/cat';

export function getMonthlySchedule(): MonthSchedule {
  return getDynamicMonthSchedule();
}

export function getArchive(): ArchiveMonth[] {
  return getPastISTMonthLabels(2).map((p) => ({
    label: p.label,
    totalDays: p.totalDays,
    completedDays: p.totalDays,
    current: false,
  }));
}
