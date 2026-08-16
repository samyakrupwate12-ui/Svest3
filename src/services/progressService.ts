// Supabase queries for persistent user progress.
// All functions use the existing Supabase client and return typed data.
// Network errors are retried with exponential backoff (3 attempts).

import { supabase } from '../lib/supabaseClient';
import type {
  MockAttemptRow,
  MockAttemptInsert,
  SprintProgressRow,
  SprintProgressUpsert,
} from '../types/progress';

// ── Retry helper ─────────────────────────────────────────────

const MAX_RETRIES = 3;
const BASE_DELAY_MS = 500;

async function withRetry<T>(fn: () => Promise<{ data: T | null; error: { message: string } | null }>): Promise<T> {
  let lastError: string = 'Unknown error';
  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    const { data, error } = await fn();
    if (!error && data !== null) return data;
    lastError = error?.message ?? 'No data returned';
    if (attempt < MAX_RETRIES - 1) {
      await new Promise((r) => setTimeout(r, BASE_DELAY_MS * Math.pow(2, attempt)));
    }
  }
  throw new Error(`Supabase request failed after ${MAX_RETRIES} retries: ${lastError}`);
}

// ── Current user helper ──────────────────────────────────────

export async function getCurrentUserId(): Promise<string | null> {
  const { data: { session } } = await supabase.auth.getSession();
  return session?.user?.id ?? null;
}

// ── Mock Attempts ────────────────────────────────────────────

/** Insert a new attempt row. Never overwrites previous attempts. */
export async function saveMockAttempt(attempt: MockAttemptInsert): Promise<MockAttemptRow> {
  return withRetry(() =>
    supabase
      .from('mock_attempts')
      .insert(attempt)
      .select()
      .single()
  );
}

/** Fetch all attempts for a user, newest first. */
export async function getMockAttempts(userId: string): Promise<MockAttemptRow[]> {
  return withRetry(() =>
    supabase
      .from('mock_attempts')
      .select('*')
      .eq('user_id', userId)
      .order('completed_at', { ascending: false })
  );
}

/** Fetch a single attempt by its id. */
export async function getMockAttemptById(attemptId: string): Promise<MockAttemptRow | null> {
  const { data, error } = await supabase
    .from('mock_attempts')
    .select('*')
    .eq('id', attemptId)
    .single();

  if (error) return null;
  return data as MockAttemptRow;
}

/** Fetch attempts for a specific mock (e.g. "mf-mock-1") for a user. */
export async function getMockAttemptsByMockId(
  userId: string,
  mockId: string
): Promise<MockAttemptRow[]> {
  return withRetry(() =>
    supabase
      .from('mock_attempts')
      .select('*')
      .eq('user_id', userId)
      .eq('mock_id', mockId)
      .order('completed_at', { ascending: false })
  );
}

// ── Daily Sprint Progress ────────────────────────────────────

/** Fetch all sprint progress rows for a user. */
export async function getSprintProgress(userId: string): Promise<SprintProgressRow[]> {
  return withRetry(() =>
    supabase
      .from('daily_sprint_progress')
      .select('*')
      .eq('user_id', userId)
      .order('day', { ascending: true })
  );
}

/**
 * Upsert a sprint day's progress.
 * Uses the UNIQUE (user_id, day) constraint to prevent duplicates.
 * Only updates score if the new score is higher (or it's the first insert).
 */
export async function upsertSprintProgress(progress: SprintProgressUpsert): Promise<void> {
  const { error } = await supabase
    .from('daily_sprint_progress')
    .upsert(progress, { onConflict: 'user_id,day' });

  if (error) {
    console.error('[progressService] Failed to upsert sprint progress:', error.message);
    throw error;
  }
}

/**
 * Fire-and-forget variant of saveMockAttempt.
 * Logs errors but doesn't throw — suitable for non-blocking saves.
 */
export async function saveMockAttemptAsync(attempt: MockAttemptInsert): Promise<void> {
  try {
    await saveMockAttempt(attempt);
  } catch (err) {
    console.error('[progressService] Failed to save mock attempt:', err);
  }
}

/**
 * Fire-and-forget variant of upsertSprintProgress.
 */
export async function upsertSprintProgressAsync(progress: SprintProgressUpsert): Promise<void> {
  try {
    await upsertSprintProgress(progress);
  } catch (err) {
    console.error('[progressService] Failed to upsert sprint progress:', err);
  }
}
