-- ============================================================
-- SVEST COMPLETE DATABASE MIGRATION (IDEMPOTENT)
-- Run this in Supabase SQL Editor → bgahnmgrxpdrxjvdyykj.supabase.co
-- Safe to run multiple times — uses IF NOT EXISTS / DO blocks.
-- ============================================================


-- ============================================================
-- TABLE: mock_attempts
-- Stores every test attempt across NISM, CAT Sprint, CAT PYQ
-- ============================================================

CREATE TABLE IF NOT EXISTS mock_attempts (
  id               uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          uuid         NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  mock_id          text         NOT NULL,
  mock_type        text         NOT NULL,  -- 'nism-ra' | 'nism-mf' | 'cat-sprint' | 'cat-pyq' | 'sectional' | 'full-mock'
  score            integer      NOT NULL DEFAULT 0,
  correct          integer      NOT NULL DEFAULT 0,
  incorrect        integer      NOT NULL DEFAULT 0,
  unattempted      integer      NOT NULL DEFAULT 0,
  accuracy         numeric(5,2) NOT NULL DEFAULT 0,
  time_taken       integer      NOT NULL DEFAULT 0,   -- seconds
  total_questions  integer      NOT NULL DEFAULT 0,
  completed_at     timestamptz  NOT NULL DEFAULT now(),
  test_snapshot    jsonb        NOT NULL DEFAULT '{}'::jsonb,
  created_at       timestamptz  NOT NULL DEFAULT now(),

  -- CAT PYQ specific columns (NULL for NISM / sprint attempts)
  pyq_year         integer,                          -- e.g. 2024, 2023
  mcq_correct      integer,
  mcq_incorrect    integer,
  tita_correct     integer,
  tita_incorrect   integer,
  varc_score       integer,
  dilr_score       integer,
  qa_score         integer,
  overall_percentile numeric(5,2),
  varc_percentile    numeric(5,2),
  dilr_percentile    numeric(5,2),
  qa_percentile      numeric(5,2)
);

-- Add new CAT PYQ columns if the table already existed without them
ALTER TABLE mock_attempts ADD COLUMN IF NOT EXISTS pyq_year           integer;
ALTER TABLE mock_attempts ADD COLUMN IF NOT EXISTS mcq_correct        integer;
ALTER TABLE mock_attempts ADD COLUMN IF NOT EXISTS mcq_incorrect      integer;
ALTER TABLE mock_attempts ADD COLUMN IF NOT EXISTS tita_correct       integer;
ALTER TABLE mock_attempts ADD COLUMN IF NOT EXISTS tita_incorrect     integer;
ALTER TABLE mock_attempts ADD COLUMN IF NOT EXISTS varc_score         integer;
ALTER TABLE mock_attempts ADD COLUMN IF NOT EXISTS dilr_score         integer;
ALTER TABLE mock_attempts ADD COLUMN IF NOT EXISTS qa_score           integer;
ALTER TABLE mock_attempts ADD COLUMN IF NOT EXISTS overall_percentile numeric(5,2);
ALTER TABLE mock_attempts ADD COLUMN IF NOT EXISTS varc_percentile    numeric(5,2);
ALTER TABLE mock_attempts ADD COLUMN IF NOT EXISTS dilr_percentile    numeric(5,2);
ALTER TABLE mock_attempts ADD COLUMN IF NOT EXISTS qa_percentile      numeric(5,2);

ALTER TABLE mock_attempts ENABLE ROW LEVEL SECURITY;

-- RLS Policies (drop first so the script is idempotent)
DROP POLICY IF EXISTS "Users can view own mock attempts"   ON mock_attempts;
DROP POLICY IF EXISTS "Users can insert own mock attempts" ON mock_attempts;
DROP POLICY IF EXISTS "Users can update own mock attempts" ON mock_attempts;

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

-- Indexes
CREATE INDEX IF NOT EXISTS idx_mock_attempts_user_id  ON mock_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_mock_attempts_mock_id  ON mock_attempts(mock_id);
CREATE INDEX IF NOT EXISTS idx_mock_attempts_mock_type ON mock_attempts(mock_type);
CREATE INDEX IF NOT EXISTS idx_mock_attempts_pyq_year ON mock_attempts(pyq_year);


-- ============================================================
-- TABLE: daily_sprint_progress
-- One row per (user, day) — tracks CAT Daily Sprint completion
-- ============================================================

CREATE TABLE IF NOT EXISTS daily_sprint_progress (
  id           uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      uuid        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  day          integer     NOT NULL,
  completed    boolean     NOT NULL DEFAULT false,
  score        integer     NOT NULL DEFAULT 0,
  completed_at timestamptz NOT NULL DEFAULT now(),
  created_at   timestamptz NOT NULL DEFAULT now(),

  -- FK to the mock_attempts row for this day's sprint attempt
  attempt_id   uuid        REFERENCES mock_attempts(id) ON DELETE SET NULL,

  CONSTRAINT uq_user_day UNIQUE (user_id, day)
);

-- Add attempt_id column if the table already existed without it
ALTER TABLE daily_sprint_progress ADD COLUMN IF NOT EXISTS
  attempt_id uuid REFERENCES mock_attempts(id) ON DELETE SET NULL;

ALTER TABLE daily_sprint_progress ENABLE ROW LEVEL SECURITY;

-- RLS Policies
DROP POLICY IF EXISTS "Users can view own sprint progress"   ON daily_sprint_progress;
DROP POLICY IF EXISTS "Users can insert own sprint progress" ON daily_sprint_progress;
DROP POLICY IF EXISTS "Users can update own sprint progress" ON daily_sprint_progress;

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

-- Indexes
CREATE INDEX IF NOT EXISTS idx_sprint_progress_user_id   ON daily_sprint_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_sprint_progress_day       ON daily_sprint_progress(day);
CREATE INDEX IF NOT EXISTS idx_sprint_progress_attempt   ON daily_sprint_progress(attempt_id);
