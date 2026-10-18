import { useCallback, useMemo, useState, useEffect } from 'react';
import { getMonthlySchedule } from '../services/catSchedule';
import type { MonthSchedule, SprintAttempt, DayMeta, DayStatus } from '../types/cat';
import { useAuth } from '../contexts/AuthContext';
import { getMockAttempts, saveMockAttempt, upsertSprintProgress } from '../services/progressService';

// Scoped to the CAT module.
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
  const { user } = useAuth();
  const [store, setStore] = useState<ProgressStore>(loadStore);
  const baseSchedule = useMemo(() => getMonthlySchedule(), []);

  // Sync Supabase progress on mount or user change
  useEffect(() => {
    if (!user?.id) {
      setStore(loadStore());
      return;
    }

    let active = true;
    const syncProgress = async () => {
      try {
        const dbAttempts = await getMockAttempts(user.id);
        if (!active) return;

        const sprintAttempts = dbAttempts.filter((a) => a.mock_type === 'cat-sprint');
        const dbStore: ProgressStore = {};

        // Process oldest first, so newest attempt's data wins
        for (const att of [...sprintAttempts].reverse()) {
          const snap = att.test_snapshot as any;
          const day = snap?.day;
          if (day) {
            dbStore[day] = {
              day,
              rcPassageId: snap?.rcSetId || undefined,
              answers: snap?.answers || {},
              statuses: snap?.statuses || {},
              timeSpentSeconds: snap?.timeSpentSeconds || {},
              submittedAt: att.completed_at,
              score: att.score,
              accuracy: Math.round(Number(att.accuracy)),
              timeTakenSeconds: att.time_taken,
            };
          }
        }

        setStore((prev) => {
          const merged = { ...prev, ...dbStore };
          saveStore(merged);
          return merged;
        });
      } catch (err) {
        console.error('[useCatProgress] Failed to sync from Supabase:', err);
      }
    };

    syncProgress();
    return () => {
      active = false;
    };
  }, [user?.id]);

  // Merge the server-provided schedule (locked/current/completed shape)
  // with anything the user has done locally or loaded from Supabase.
  const schedule: MonthSchedule = useMemo(() => {
    let unlockedNext = true; // Day 1 is unlocked by default
    const days: DayMeta[] = baseSchedule.days.map((d) => {
      const local = store[d.day];
      const isCompleted = Boolean(local?.submittedAt);

      let status: DayStatus = 'locked';
      if (isCompleted) {
        status = 'completed';
      } else if (unlockedNext) {
        status = 'current';
        unlockedNext = false;
      } else {
        status = 'locked';
      }

      if (isCompleted) {
        unlockedNext = true;
      }

      return {
        ...d,
        status,
        score: local ? local.score : null,
        accuracy: local ? local.accuracy : null,
      };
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

  const submitAttempt = useCallback(
    async (day: number, attempt: SprintAttempt) => {
      setStore((prev) => {
        const next = { ...prev, [day]: attempt };
        saveStore(next);
        return next;
      });

      if (user?.id) {
        try {
          const score = attempt.score ?? 0;
          const totalQuestions = 16;
          const attempted = Object.keys(attempt.answers).length;

          // Save detailed attempt structure to mock_attempts
          const attemptPayload = {
            user_id: user.id,
            mock_id: `cat-sprint-day-${day}`,
            mock_type: 'cat-sprint' as const,
            score: score,
            correct: score,
            incorrect: attempted - score,
            unattempted: totalQuestions - attempted,
            accuracy: attempt.accuracy ?? 0,
            time_taken: attempt.timeTakenSeconds ?? 0,
            total_questions: totalQuestions,
            completed_at: attempt.submittedAt || new Date().toISOString(),
            test_snapshot: {
              questionIds: [],
              testId: `cat-sprint-day-${day}`,
              testName: `CAT Daily Sprint Day ${day}`,
              mockType: 'cat-sprint',
              answers: attempt.answers,
              day,
              rcSetId: attempt.rcPassageId,
              statuses: attempt.statuses,
              timeSpentSeconds: attempt.timeSpentSeconds,
            },
          };

          const savedAttempt = await saveMockAttempt(attemptPayload);

          // Save progression record linking to this mock_attempt
          await upsertSprintProgress({
            user_id: user.id,
            day,
            completed: true,
            score: score,
            completed_at: attempt.submittedAt || new Date().toISOString(),
            attempt_id: savedAttempt.id,
          });
        } catch (err) {
          console.error('[useCatProgress] Failed to persist submit to Supabase:', err);
        }
      }
    },
    [user]
  );

  const completedDays = schedule.days.filter((d) => d.status === 'completed');
  const streak = completedDays.length;
  const totalSolved = completedDays.length * 16;
  const totalCorrect = completedDays.reduce((sum, d) => sum + (d.score ?? 0), 0);
  const overallAccuracy = totalSolved > 0 ? Math.round((totalCorrect / totalSolved) * 100) : 0;

  const completedRcIds = Object.values(store)
    .filter((a) => a.submittedAt && a.rcPassageId)
    .map((a) => a.rcPassageId as string);

  const completedCount = completedDays.length;
  const totalPool = schedule.totalDays;
  const remainingSets = Math.max(0, totalPool - completedCount);

  return {
    schedule,
    getAttempt,
    saveProgress,
    submitAttempt,
    streak,
    totalSolved,
    overallAccuracy,
    completedRcIds,
    completedCount,
    totalPool,
    remainingSets,
  };
}

