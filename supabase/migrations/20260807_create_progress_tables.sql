/*
  # Persistent User Progress Tables
  
  1. New Tables
    - `mock_attempts` — Records every test attempt (NISM, CAT sprint, sectional, full mock)
      with a `test_snapshot` JSONB column that stores the exact question IDs and order
      used in the attempt so the same test can be replayed later.
    
    - `daily_sprint_progress` — Tracks which CAT sprint days are completed for each user,
      with a UNIQUE constraint on (user_id, day) to prevent duplicate records.

  2. Security
    - RLS enabled on both tables
    - Users can only SELECT, INSERT, UPDATE their own rows
*/

-- ============================================================
-- mock_attempts
-- ============================================================
CREATE TABLE IF NOT EXISTS mock_attempts (
  id              uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         uuid        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  mock_id         text        NOT NULL,
  mock_type       text        NOT NULL,
  score           integer     NOT NULL DEFAULT 0,
  correct         integer     NOT NULL DEFAULT 0,
  incorrect       integer     NOT NULL DEFAULT 0,
  unattempted     integer     NOT NULL DEFAULT 0,
  accuracy        numeric(5,2) NOT NULL DEFAULT 0,
  time_taken      integer     NOT NULL DEFAULT 0,
  total_questions integer     NOT NULL DEFAULT 0,
  completed_at    timestamptz NOT NULL DEFAULT now(),
  test_snapshot   jsonb       NOT NULL DEFAULT '{}'::jsonb,
  created_at      timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE mock_attempts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own mock attempts"
  ON mock_attempts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own mock attempts"
  ON mock_attempts FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own mock attempts"
  ON mock_attempts FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_mock_attempts_user_id ON mock_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_mock_attempts_mock_id ON mock_attempts(mock_id);
CREATE INDEX IF NOT EXISTS idx_mock_attempts_mock_type ON mock_attempts(mock_type);

-- ============================================================
-- daily_sprint_progress
-- ============================================================
CREATE TABLE IF NOT EXISTS daily_sprint_progress (
  id              uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         uuid        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  day             integer     NOT NULL,
  completed       boolean     NOT NULL DEFAULT false,
  score           integer     NOT NULL DEFAULT 0,
  completed_at    timestamptz NOT NULL DEFAULT now(),
  created_at      timestamptz NOT NULL DEFAULT now(),

  CONSTRAINT uq_user_day UNIQUE (user_id, day)
);

ALTER TABLE daily_sprint_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own sprint progress"
  ON daily_sprint_progress FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own sprint progress"
  ON daily_sprint_progress FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own sprint progress"
  ON daily_sprint_progress FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_sprint_progress_user_id ON daily_sprint_progress(user_id);
