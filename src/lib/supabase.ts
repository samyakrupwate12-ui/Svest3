import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string;
          email: string;
          created_at: string;
        };
        Insert: {
          id: string;
          full_name?: string;
          email?: string;
          created_at?: string;
        };
        Update: {
          full_name?: string;
          email?: string;
        };
      };
      test_attempts: {
        Row: {
          id: string;
          user_id: string;
          test_id: string;
          test_name: string;
          started_at: string;
          submitted_at: string | null;
          total_questions: number;
          attempted: number;
          correct: number;
          incorrect: number;
          skipped: number;
          score: number;
          max_score: number;
          percentage: number;
          passed: boolean;
          time_taken_seconds: number;
          answers: Record<string, string>;
          created_at: string;
        };
        Insert: {
          user_id: string;
          test_id: string;
          test_name: string;
          started_at?: string;
          submitted_at?: string;
          total_questions?: number;
          attempted?: number;
          correct?: number;
          incorrect?: number;
          skipped?: number;
          score?: number;
          max_score?: number;
          percentage?: number;
          passed?: boolean;
          time_taken_seconds?: number;
          answers?: Record<string, string>;
        };
      };
    };
  };
};
