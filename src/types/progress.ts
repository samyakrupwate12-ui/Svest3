// Types for the Supabase progress persistence layer.
// Mirrors the `mock_attempts` and `daily_sprint_progress` tables.

export type MockType =
  | 'nism-ra'
  | 'nism-mf'
  | 'cat-sprint'
  | 'cat-pyq'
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
  statuses?: Record<string, string>;
  timeSpentSeconds?: Record<string, number>;

  // ── CAT PYQ-specific (also stored in dedicated columns) ──
  pyqYear?: number;
  mcqCorrect?: number;
  mcqIncorrect?: number;
  titaCorrect?: number;
  titaIncorrect?: number;
  varcScore?: number;
  dilrScore?: number;
  qaScore?: number;
  overallPercentile?: number;
  varcPercentile?: number;
  dilrPercentile?: number;
  qaPercentile?: number;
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

  // CAT PYQ dedicated columns (nullable for non-PYQ attempts)
  pyq_year?: number | null;
  mcq_correct?: number | null;
  mcq_incorrect?: number | null;
  tita_correct?: number | null;
  tita_incorrect?: number | null;
  varc_score?: number | null;
  dilr_score?: number | null;
  qa_score?: number | null;
  overall_percentile?: number | null;
  varc_percentile?: number | null;
  dilr_percentile?: number | null;
  qa_percentile?: number | null;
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
  test_snapshot: TestSnapshot | Record<string, unknown>;

  // CAT PYQ dedicated columns (optional)
  pyq_year?: number;
  mcq_correct?: number;
  mcq_incorrect?: number;
  tita_correct?: number;
  tita_incorrect?: number;
  varc_score?: number;
  dilr_score?: number;
  qa_score?: number;
  overall_percentile?: number;
  varc_percentile?: number;
  dilr_percentile?: number;
  qa_percentile?: number;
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
  attempt_id?: string | null;
}

/** Payload for upserting into `daily_sprint_progress`. */
export interface SprintProgressUpsert {
  user_id: string;
  day: number;
  completed: boolean;
  score: number;
  completed_at: string;
  attempt_id?: string | null;
}
