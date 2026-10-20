import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabaseClient';
import type { PracticeSection, PracticeSessionConfig } from '../data/cat/practiceBank';

export interface PracticeAttemptRecord {
  sessionId: string;
  section: PracticeSection;
  topics: string[];
  mode: 'instant' | 'test';
  date: string;
  totalQuestions: number;
  score: number; // CAT style: +3 correct, -1 incorrect for MCQ, 0 for unanswered or TITA wrong
  accuracy: number; // 0 - 100
  timeTakenSeconds: number;
  userAnswers: Record<string, string>; // questionId -> answer
  correctAnswers: Record<string, string>;
  questionDetails: {
    id: string;
    topic: string;
    category: string;
    difficulty: string;
    isCorrect: boolean;
    userAns: string;
    correctAns: string;
  }[];
}

export interface TopicPerformanceStat {
  topic: string;
  category: string;
  section: PracticeSection;
  totalAttempted: number;
  totalCorrect: number;
  accuracy: number;
  avgTimeSeconds: number;
}

// Legacy unscoped data is left untouched: it cannot safely be assigned to an account.
const GUEST_KEY = 'svest_cat_practice_guest_v2';
type Progress = { owner: string; history: PracticeAttemptRecord[]; bookmarks: string[] };

export function useCatPractice() {
  const { user, loading: authLoading } = useAuth();
  const owner = user?.id ?? 'guest';
  const [progress, setProgress] = useState<Progress>({ owner: '', history: [], bookmarks: [] });
  const [loading, setLoading] = useState(true);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [revision, setRevision] = useState(0);
  const busy = useRef(false);
  const currentOwner = useRef(owner);
  currentOwner.current = owner;
  const history = progress.owner === owner ? progress.history : [];
  const bookmarks = progress.owner === owner ? progress.bookmarks : [];
  const isLoading = authLoading || loading || progress.owner !== owner;

  useEffect(() => {
    if (authLoading) return;
    let cancelled = false;
    setLoading(true);
    setSyncError(null);
    setProgress({ owner, history: [], bookmarks: [] });
    const load = async () => {
      try {
        let next: Progress = { owner, history: [], bookmarks: [] };
        if (!user) {
          const raw = localStorage.getItem(GUEST_KEY);
          if (raw) {
            const saved = JSON.parse(raw);
            next = { owner, history: Array.isArray(saved.history) ? saved.history : [], bookmarks: Array.isArray(saved.bookmarks) ? saved.bookmarks : [] };
          }
        } else {
          // Paginate explicitly; PostgREST otherwise truncates long histories.
          const readAll = async (table: string, columns: string, order: string) => {
            const rows = [];
            for (let offset = 0; ; offset += 500) {
              const { data, error } = await supabase.from(table).select(columns).eq('user_id', user.id).order(order).range(offset, offset + 499);
              if (error) throw error;
              rows.push(...(data ?? []));
              if (!data || data.length < 500) break;
            }
            return rows;
          };
          const [attemptRows, bookmarkRows] = await Promise.all([
            readAll('cat_practice_attempts', 'result', 'session_id'),
            readAll('cat_practice_bookmarks', 'question_id', 'question_id'),
          ]);
          next = { owner,
            history: attemptRows.map(row => (row as unknown as { result: PracticeAttemptRecord }).result).sort((a, b) => b.date.localeCompare(a.date)),
            bookmarks: bookmarkRows.map(row => (row as unknown as { question_id: string }).question_id),
          };
        }
        if (!cancelled) setProgress(next);
      } catch {
        if (!cancelled) setSyncError('Could not load practice progress. Check your connection and retry.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void load();
    return () => { cancelled = true; };
  }, [owner, user?.id, authLoading, revision]);

  const updateProgress = (next: Progress) => {
    if (currentOwner.current !== next.owner) return;
    if (next.owner === 'guest') localStorage.setItem(GUEST_KEY, JSON.stringify(next));
    setProgress(next);
  };

  const toggleBookmark = async (questionId: string) => {
    if (isLoading || busy.current) return;
    busy.current = true;
    try {
      const removing = bookmarks.includes(questionId);
      if (user) {
        const query = supabase.from('cat_practice_bookmarks');
        const { error } = removing
          ? await query.delete().eq('user_id', user.id).eq('question_id', questionId)
          : await query.upsert({ user_id: user.id, question_id: questionId }, { onConflict: 'user_id,question_id', ignoreDuplicates: true });
        if (error) throw error;
      }
      updateProgress({ owner, history, bookmarks: removing ? bookmarks.filter(id => id !== questionId) : [...bookmarks, questionId] });
      setSyncError(null);
    } catch {
      setSyncError('Bookmark was not saved. Check your connection and try again.');
    } finally { busy.current = false; }
  };

  const isBookmarked = (questionId: string) => bookmarks.includes(questionId);

  const savePracticeSessionResult = async (
    config: PracticeSessionConfig,
    userAnswers: Record<string, string>,
    timeTakenSeconds: number
  ): Promise<PracticeAttemptRecord> => {
    if (isLoading || busy.current) throw new Error('Please wait for practice progress to load.');
    let score = 0;
    let correctCount = 0;
    const correctAnswersMap: Record<string, string> = {};

    const questionDetails = config.questions.map((q) => {
      const userAns = (userAnswers[q.id] || '').trim();
      const correctAns = (q.correctAnswer || '').trim();
      correctAnswersMap[q.id] = correctAns;

      const isCorrect =
        Boolean(userAns && correctAns) && userAns.toLowerCase() === correctAns.toLowerCase();

      if (userAns) {
        if (isCorrect) {
          score += 3;
          correctCount += 1;
        } else {
          // Negative marking only for MCQ, not for TITA
          if (q.type !== 'tita') {
            score -= 1;
          }
        }
      }

      return {
        id: q.id,
        topic: q.topic,
        category: q.category,
        difficulty: q.difficulty,
        isCorrect,
        userAns,
        correctAns,
      };
    });

    const attemptedCount = questionDetails.filter(q => Boolean(q.userAns)).length;
    const accuracy = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

    const record: PracticeAttemptRecord = {
      sessionId: config.sessionId,
      section: config.section,
      topics: config.topics,
      mode: config.mode,
      date: new Date().toISOString(),
      totalQuestions: config.questions.length,
      score,
      accuracy,
      timeTakenSeconds,
      userAnswers,
      correctAnswers: correctAnswersMap,
      questionDetails,
    };

    busy.current = true;
    try {
      if (user) {
        const { error } = await supabase.from('cat_practice_attempts').upsert({
          user_id: user.id, session_id: record.sessionId, section: record.section,
          completed_at: record.date, result: record,
        }, { onConflict: 'user_id,session_id', ignoreDuplicates: true });
        if (error) throw error;
      }
      if (currentOwner.current !== owner) throw new Error('Account changed. Please sign in again before submitting.');
      updateProgress({ owner, bookmarks, history: [record, ...history.filter(item => item.sessionId !== record.sessionId)] });
      setSyncError(null);
      return record;
    } catch {
      const message = 'Your result could not be saved. Your answers are still here; check your connection and submit again.';
      setSyncError(message);
      throw new Error(message);
    } finally { busy.current = false; }
  };

  const getTopicStats = (): TopicPerformanceStat[] => {
    const map = new Map<string, { topic: string; category: string; section: PracticeSection; attempted: number; correct: number; totalTime: number }>();

    history.forEach((rec) => {
      const perQuestionTime = rec.totalQuestions > 0 ? rec.timeTakenSeconds / rec.totalQuestions : 0;

      (rec.questionDetails || []).forEach((qd) => {
        if (!qd.userAns) return; // count attempted only
        const key = `${rec.section}:${qd.category}:${qd.topic}`;
        if (!map.has(key)) {
          map.set(key, { topic: qd.topic, category: qd.category, section: rec.section, attempted: 0, correct: 0, totalTime: 0 });
        }
        const item = map.get(key)!;
        item.attempted += 1;
        if (qd.isCorrect) item.correct += 1;
        item.totalTime += perQuestionTime;
      });
    });

    const result: TopicPerformanceStat[] = [];
    map.forEach((val) => {
      result.push({
        topic: val.topic,
        category: val.category,
        section: val.section,
        totalAttempted: val.attempted,
        totalCorrect: val.correct,
        accuracy: val.attempted > 0 ? Math.round((val.correct / val.attempted) * 100) : 0,
        avgTimeSeconds: val.attempted > 0 ? Math.round(val.totalTime / val.attempted) : 0,
      });
    });

    return result.sort((a, b) => b.totalAttempted - a.totalAttempted);
  };

  const clearHistory = async () => {
    if (isLoading || busy.current) return;
    busy.current = true;
    try {
      if (user) {
        const { error } = await supabase.from('cat_practice_attempts').delete().eq('user_id', user.id);
        if (error) throw error;
      }
      updateProgress({ owner, history: [], bookmarks });
      setSyncError(null);
    } catch {
      setSyncError('History could not be cleared. Please try again.');
    } finally { busy.current = false; }
  };

  return {
    loading: isLoading,
    syncError,
    retrySync: () => { if (!busy.current) setRevision(value => value + 1); },
    history,
    bookmarks,
    toggleBookmark,
    isBookmarked,
    savePracticeSessionResult,
    getTopicStats,
    clearHistory,
  };
}
