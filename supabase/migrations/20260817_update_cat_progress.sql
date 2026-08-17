-- Migration to add CAT PYQ and Daily Sprint progression tracking columns

-- 1. Add attempt_id to daily_sprint_progress referencing mock_attempts
ALTER TABLE daily_sprint_progress 
  ADD COLUMN IF NOT EXISTS attempt_id uuid REFERENCES mock_attempts(id) ON DELETE SET NULL;

-- 2. Add CAT PYQ specific columns to mock_attempts for structured queries
ALTER TABLE mock_attempts
  ADD COLUMN IF NOT EXISTS pyq_year integer,
  ADD COLUMN IF NOT EXISTS mcq_correct integer,
  ADD COLUMN IF NOT EXISTS mcq_incorrect integer,
  ADD COLUMN IF NOT EXISTS tita_correct integer,
  ADD COLUMN IF NOT EXISTS tita_incorrect integer,
  ADD COLUMN IF NOT EXISTS varc_score integer,
  ADD COLUMN IF NOT EXISTS dilr_score integer,
  ADD COLUMN IF NOT EXISTS qa_score integer,
  ADD COLUMN IF NOT EXISTS overall_percentile numeric(5,2),
  ADD COLUMN IF NOT EXISTS varc_percentile numeric(5,2),
  ADD COLUMN IF NOT EXISTS dilr_percentile numeric(5,2),
  ADD COLUMN IF NOT EXISTS qa_percentile numeric(5,2);
