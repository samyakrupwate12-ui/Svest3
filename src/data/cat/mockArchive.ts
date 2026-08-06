// TODO: Replace with a real query aggregating `user_progress` by month.
import type { ArchiveMonth } from '../../types/cat';

export const mockArchive: ArchiveMonth[] = [
  { label: 'July 2026', totalDays: 31, completedDays: 31, current: false },
  { label: 'June 2026', totalDays: 30, completedDays: 24, current: false },
];
