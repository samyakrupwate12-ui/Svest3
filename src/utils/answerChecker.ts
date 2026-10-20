import type { PracticeQuestionItem } from '../data/cat/practiceBank';

/**
 * Checks if a user's answer is correct for a given PracticeQuestionItem.
 * Adheres strictly to CAT scoring rules:
 * - Blank or whitespace-only answers are NEVER counted as correct.
 * - MCQs: Case-insensitive trimmed equality against correctAnswer option ID.
 * - TITA: Numeric equivalence check. Handles integers, decimals, trailing zeros (e.g., 2 vs 2.0),
 *   equivalent fractions (e.g. 1/2 vs 0.5), and signs, without using unsafe eval.
 */
export function isAnswerCorrect(
  question: Pick<PracticeQuestionItem, 'type' | 'correctAnswer'>,
  userAnswer?: string | null
): boolean {
  if (!userAnswer || typeof userAnswer !== 'string') return false;
  const trimmedUser = userAnswer.trim();
  if (!trimmedUser) return false;

  const trimmedCorrect = (question.correctAnswer || '').trim();
  if (!trimmedCorrect) return false;

  if (question.type === 'mcq') {
    return trimmedUser.toLowerCase() === trimmedCorrect.toLowerCase();
  }

  // TITA question handling
  // 1. Direct string match (handles identical text)
  if (trimmedUser.toLowerCase() === trimmedCorrect.toLowerCase()) {
    return true;
  }

  // Helper: safely parse a numeric string or simple fraction "a/b"
  const parseNumeric = (str: string): number | null => {
    // Fraction format: e.g. "3/4" or "-1/2"
    const fractionMatch = str.match(/^([+-]?\d+)\s*\/\s*([+-]?\d+)$/);
    if (fractionMatch) {
      const num = parseInt(fractionMatch[1], 10);
      const den = parseInt(fractionMatch[2], 10);
      if (den === 0) return null;
      return num / den;
    }

    // Standard number format: e.g. "12", "-3.5", "+0.25", ".5"
    if (/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(str)) {
      const val = Number(str);
      return isNaN(val) ? null : val;
    }

    return null;
  };

  const userNum = parseNumeric(trimmedUser);
  const correctNum = parseNumeric(trimmedCorrect);

  if (userNum !== null && correctNum !== null) {
    // Precision tolerance for floating point representations
    return Math.abs(userNum - correctNum) < 1e-4;
  }

  return false;
}
