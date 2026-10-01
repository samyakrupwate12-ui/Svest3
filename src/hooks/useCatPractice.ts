import { useState, useEffect } from 'react';
import type { PracticeQuestionItem, PracticeSection, PracticeSessionConfig } from '../data/cat/practiceBank';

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

const HISTORY_STORAGE_KEY = 'svest_cat_practice_history';
const BOOKMARKS_STORAGE_KEY = 'svest_cat_practice_bookmarks';

export function useCatPractice() {
  const [history, setHistory] = useState<PracticeAttemptRecord[]>(() => {
    try {
      const saved = localStorage.getItem(HISTORY_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch (e) {
      console.error('Failed to save practice history to localStorage', e);
    }
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarks));
    } catch (e) {
      console.error('Failed to save practice bookmarks to localStorage', e);
    }
  }, [bookmarks]);

  const toggleBookmark = (questionId: string) => {
    setBookmarks((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId]
    );
  };

  const isBookmarked = (questionId: string) => bookmarks.includes(questionId);

  const savePracticeSessionResult = (
    config: PracticeSessionConfig,
    userAnswers: Record<string, string>,
    timeTakenSeconds: number
  ): PracticeAttemptRecord => {
    let score = 0;
    let correctCount = 0;
    const correctAnswersMap: Record<string, string> = {};

    const questionDetails = config.questions.map((q) => {
      const userAns = (userAnswers[q.id] || '').trim();
      const correctAns = (q.correctAnswer || '').trim();
      correctAnswersMap[q.id] = correctAns;

      const isCorrect =
        userAns.toLowerCase() === correctAns.toLowerCase();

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

    const attemptedCount = Object.keys(userAnswers).filter((k) => userAnswers[k]).length;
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

    setHistory((prev) => [record, ...prev]);
    return record;
  };

  const getTopicStats = (): TopicPerformanceStat[] => {
    const map = new Map<string, { category: string; section: PracticeSection; attempted: number; correct: number; totalTime: number }>();

    history.forEach((rec) => {
      const perQuestionTime = rec.totalQuestions > 0 ? rec.timeTakenSeconds / rec.totalQuestions : 0;

      (rec.questionDetails || []).forEach((qd) => {
        if (!qd.userAns) return; // count attempted only
        const key = qd.topic;
        if (!map.has(key)) {
          map.set(key, { category: qd.category, section: rec.section, attempted: 0, correct: 0, totalTime: 0 });
        }
        const item = map.get(key)!;
        item.attempted += 1;
        if (qd.isCorrect) item.correct += 1;
        item.totalTime += perQuestionTime;
      });
    });

    const result: TopicPerformanceStat[] = [];
    map.forEach((val, topic) => {
      result.push({
        topic,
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

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem(HISTORY_STORAGE_KEY);
  };

  return {
    history,
    bookmarks,
    toggleBookmark,
    isBookmarked,
    savePracticeSessionResult,
    getTopicStats,
    clearHistory,
  };
}
