// Types for the Supabase progress persistence layer.
// Mirrors the `mock_attempts` and `daily_sprint_progress` tables.

export type MockType =
  | 'nism-ra'
  | 'nism-mf'
  | 'cat-sprint'
  | 'sectional'
  | 'full-mock';

/** The JSONB blob stored in `mock_attempts.test_snapshot`. */
export interface TestSnapshot {
  /** Ordered question IDs — replay uses this exact sequence. */
  questionIds: string[];
  testId: string;
  testName: string;
  mockType: MockType;
  /** Answers map (questionId → optionId) from the completed attempt. */
  answers: Record<string, string>;

  // ── NISM-specific ──
  /** Raw score (may include negative marking). */
  rawScore?: number;
  maxScore?: number;
  percentage?: number;
  passed?: boolean;

  // ── CAT Sprint-specific ──
  day?: number;
  rcSetId?: string;
  dilrSetId?: string;
  qaQuestionIds?: string[];
  vaQuestionIds?: string[];
}

// ── mock_attempts ────────────────────────────────────────────

/** Shape of a row returned from `mock_attempts`. */
export interface MockAttemptRow {
  id: string;
  user_id: string;
  mock_id: string;
  mock_type: MockType;
  score: number;
  correct: number;
  incorrect: number;
  unattempted: number;
  accuracy: number;
  time_taken: number;
  total_questions: number;
  completed_at: string;
  test_snapshot: TestSnapshot;
  created_at: string;
}

/** Payload for inserting a new row into `mock_attempts`. */
export interface MockAttemptInsert {
  user_id: string;
  mock_id: string;
  mock_type: MockType;
  score: number;
  correct: number;
  incorrect: number;
  unattempted: number;
  accuracy: number;
  time_taken: number;
  total_questions: number;
  completed_at: string;
  test_snapshot: TestSnapshot;
}

// ── daily_sprint_progress ────────────────────────────────────

/** Shape of a row returned from `daily_sprint_progress`. */
export interface SprintProgressRow {
  id: string;
  user_id: string;
  day: number;
  completed: boolean;
  score: number;
  completed_at: string;
  created_at: string;
}

/** Payload for upserting into `daily_sprint_progress`. */
export interface SprintProgressUpsert {
  user_id: string;
  day: number;
  completed: boolean;
  score: number;
  completed_at: string;
}
