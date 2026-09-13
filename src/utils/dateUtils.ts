/**
 * Utility functions for IST (Asia/Kolkata) date and month handling.
 * Enforces Asia/Kolkata timezone regardless of user's local browser timezone.
 */

export interface ISTMonthInfo {
  monthLabel: string;  // e.g. "September 2026"
  monthKey: string;    // e.g. "2026-09"
  year: number;        // e.g. 2026
  month: number;       // 1-12
  day: number;         // day of month in IST (1-31)
  daysInMonth: number; // total days in current IST month (e.g. 30)
}

export function getISTMonthInfo(date: Date = new Date()): ISTMonthInfo {
  const monthFormatter = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    month: "long",
    year: "numeric",
  });
  const monthLabel = monthFormatter.format(date);

  const partsFormatter = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const parts = partsFormatter.formatToParts(date);

  const yearStr = parts.find((p) => p.type === 'year')?.value || String(date.getFullYear());
  const monthStr = parts.find((p) => p.type === 'month')?.value || String(date.getMonth() + 1).padStart(2, '0');
  const dayStr = parts.find((p) => p.type === 'day')?.value || String(date.getDate());

  const year = parseInt(yearStr, 10);
  const month = parseInt(monthStr, 10);
  const day = parseInt(dayStr, 10);
  const monthKey = `${yearStr}-${monthStr.padStart(2, '0')}`;

  const daysInMonth = new Date(year, month, 0).getDate();

  return {
    monthLabel,
    monthKey,
    year,
    month,
    day,
    daysInMonth,
  };
}

export function getPastISTMonthLabels(count: number = 2): { label: string; totalDays: number }[] {
  const current = getISTMonthInfo();
  const past: { label: string; totalDays: number }[] = [];

  for (let i = 1; i <= count; i++) {
    const targetDate = new Date(current.year, current.month - 1 - i, 15);
    const monthFormatter = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      month: "long",
      year: "numeric",
    });
    const label = monthFormatter.format(targetDate);
    
    // Total days in that past month
    const partsFormatter = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
    });
    const parts = partsFormatter.formatToParts(targetDate);
    const y = parseInt(parts.find((p) => p.type === 'year')?.value || '2026', 10);
    const m = parseInt(parts.find((p) => p.type === 'month')?.value || '1', 10);
    const totalDays = new Date(y, m, 0).getDate();

    past.push({ label, totalDays });
  }

  return past;
}
