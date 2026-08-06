import { useCallback, useMemo, useState } from 'react';
import { getMonthlySchedule, submitSprintAttempt } from '../services/catService';
import type { MonthSchedule, SprintAttempt, DayMeta } from '../types/cat';

// Mirrors the localStorage pattern DashboardPage.tsx already uses for NISM
// attempts ('svest_attempts'), scoped to the CAT module.
//
// TODO: Once `user_progress` exists, this hook should read/write Supabase
// instead of localStorage, keyed by the authenticated user's id. The
// public API (schedule, getAttempt, saveProgress, submitAttempt) should not
// need to change — only the storage calls inside it.
const STORAGE_KEY = 'svest_cat_progress';

type ProgressStore = Record<number, SprintAttempt>;

function loadStore(): ProgressStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveStore(store: ProgressStore) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function useCatProgress() {
  const [store, setStore] = useState<ProgressStore>(loadStore);
  const baseSchedule = useMemo(() => getMonthlySchedule(), []);

  // Merge the server-provided schedule (locked/current/completed shape)
  // with anything the user has done locally this session.
  const schedule: MonthSchedule = useMemo(() => {
    const days: DayMeta[] = baseSchedule.days.map((d) => {
      const local = store[d.day];
      if (local?.submittedAt) {
        return { ...d, status: 'completed', score: local.score, accuracy: local.accuracy };
      }
      return d;
    });
    return { ...baseSchedule, days };
  }, [baseSchedule, store]);

  const getAttempt = useCallback(
    (day: number): SprintAttempt | undefined => store[day],
    [store]
  );

  const saveProgress = useCallback((day: number, patch: Partial<SprintAttempt>) => {
    setStore((prev) => {
      const existing: SprintAttempt = prev[day] ?? {
        day,
        answers: {},
        statuses: {},
        timeSpentSeconds: {},
        submittedAt: null,
        score: null,
        accuracy: null,
        timeTakenSeconds: null,
      };
      const next = { ...prev, [day]: { ...existing, ...patch } };
      saveStore(next);
      return next;
    });
  }, []);

  const submitAttempt = useCallback((day: number, attempt: SprintAttempt) => {
    setStore((prev) => {
      const next = { ...prev, [day]: attempt };
      saveStore(next);
      return next;
    });
    submitSprintAttempt(attempt);
  }, []);

  const completedDays = schedule.days.filter((d) => d.status === 'completed');
  const streak = completedDays.length; // TODO: real streak needs consecutive-day logic server-side
  const totalSolved = completedDays.length * 16;
  const totalCorrect = completedDays.reduce((sum, d) => sum + (d.score ?? 0), 0);
  const overallAccuracy = totalSolved > 0 ? Math.round((totalCorrect / totalSolved) * 100) : 0;

  // Which RC passages the user has already completed — the monthly
  // scheduler avoids repeating these until all 26 have been used.
  // TODO: once `user_progress` is real, this becomes a server-side query
  // instead of scanning locally stored attempts.
  const completedRcIds = Object.values(store)
    .filter((a) => a.submittedAt && a.rcPassageId)
    .map((a) => a.rcPassageId as string);

  return {
    schedule,
    getAttempt,
    saveProgress,
    submitAttempt,
    streak,
    totalSolved,
    overallAccuracy,
    completedRcIds,
  };
}
