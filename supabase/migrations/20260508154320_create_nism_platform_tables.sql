/*
  # NISM Mock Test Platform Schema

  1. New Tables
    - `profiles` - User profile data linked to auth.users
      - `id` (uuid, pk, references auth.users)
      - `full_name` (text)
      - `email` (text)
      - `created_at` (timestamptz)

    - `test_attempts` - Records each mock test attempt
      - `id` (uuid, pk)
      - `user_id` (uuid, references profiles)
      - `test_id` (text) - identifier for which test series
      - `test_name` (text)
      - `started_at` (timestamptz)
      - `submitted_at` (timestamptz)
      - `total_questions` (int)
      - `attempted` (int)
      - `correct` (int)
      - `incorrect` (int)
      - `skipped` (int)
      - `score` (numeric)
      - `max_score` (numeric)
      - `percentage` (numeric)
      - `passed` (boolean)
      - `time_taken_seconds` (int)
      - `answers` (jsonb) - stores question_id -> selected_option map

  2. Security
    - Enable RLS on all tables
    - Users can only access their own data
*/

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE TABLE IF NOT EXISTS test_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  test_id text NOT NULL,
  test_name text NOT NULL DEFAULT '',
  started_at timestamptz DEFAULT now(),
  submitted_at timestamptz,
  total_questions int DEFAULT 0,
  attempted int DEFAULT 0,
  correct int DEFAULT 0,
  incorrect int DEFAULT 0,
  skipped int DEFAULT 0,
  score numeric(8,2) DEFAULT 0,
  max_score numeric(8,2) DEFAULT 0,
  percentage numeric(5,2) DEFAULT 0,
  passed boolean DEFAULT false,
  time_taken_seconds int DEFAULT 0,
  answers jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE test_attempts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own attempts"
  ON test_attempts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own attempts"
  ON test_attempts FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own attempts"
  ON test_attempts FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_test_attempts_user_id ON test_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_test_attempts_test_id ON test_attempts(test_id);
