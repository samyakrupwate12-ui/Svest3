import { NEW_PRACTICE_PDF_BANK } from './newPracticePdfBank';

export type PracticeSection = 'VARC' | 'DILR' | 'QA';

export interface PracticeQuestionItem {
  id: string;
  source_type: 'new_practice_pdf';
  source_pdf: string;
  source_page: number;
  section: PracticeSection;
  topic: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  questionText: string;
  passage?: string; // For RC (if present in official PDFs)
  caselet?: string; // For DILR
  tableData?: string[][]; // For DILR
  chartData?: any;
  diagramType?: string;
  diagramSvg?: string;
  image?: string | null;
  type: 'mcq' | 'tita';
  options: { id: string; text: string }[];
  correctAnswer: string;
  explanation: string;
  source: string;
  setId?: string;
  setInfo?: {
    currentInSet: number;
    totalInSet: number;
    setTitle?: string;
  };
}

export interface PracticeTopicMeta {
  id: string;
  name: string;
  section: PracticeSection;
  category: string;
  description: string;
  totalQuestions: number;
  difficultyCounts: { Easy: number; Medium: number; Hard: number };
}

export interface PracticeSessionConfig {
  sessionId: string;
  section: PracticeSection;
  topics: string[];
  mode: 'instant' | 'test';
  timeLimitMinutes: number;
  questions: PracticeQuestionItem[];
  createdAt: string;
}

// Global cache for strict PDF questions pool
let practiceBankCache: PracticeQuestionItem[] | null = null;

/**
 * Builds the New Practice Question Bank.
 * CRITICAL RULE: ONLY questions extracted from the 5 provided PDFs are allowed.
 * Absolutely NO CAT PYQs, NO old question banks, NO AI-generated questions, NO fallback questions.
 */
export function buildPracticeBank(): PracticeQuestionItem[] {
  if (practiceBankCache) return practiceBankCache;

  // STRICT VALIDATION: Every question MUST satisfy source_type === 'new_practice_pdf'
  // and source_pdf matching the provided PDF booklets.
  const verifiedQuestions = NEW_PRACTICE_PDF_BANK.filter((q) => {
    return (
      q.source_type === 'new_practice_pdf' &&
      Boolean(q.source_pdf) &&
      Boolean(q.source_page)
    );
  });

  practiceBankCache = verifiedQuestions;
  return verifiedQuestions;
}

// Helper to get descriptive text for verified PDF topics
function getTopicDescription(topicName: string, category: string, section: PracticeSection): string {
  if (section === 'QA') {
    if (topicName.includes('Multiplication')) return 'Mental math, fast multiplication tricks, Vedic math and calculation drills directly from QA-01.';
    if (topicName.includes('Squares') || topicName.includes('Cubes')) return 'Square and cube base-methods (base 100, 1000) and powers directly from QA-01.';
    if (topicName.includes('Fractions')) return 'Percentage-fraction equivalence, approximations and decimal conversions from QA-01.';
    if (topicName.includes('Simple') || topicName.includes('Compound') || topicName.includes('Interest')) return 'Annual & half-yearly compounding, difference between CI & SI, and multi-year investments from QA-02.';
    return 'Percentage increases, successive changes, mixtures, alloys, exam marks and word problems from QA-01 and QA-02.';
  }
  if (section === 'DILR') {
    return 'Data sufficiency with geometry, algebra, arithmetic, line graphs, and logic from LRDI-04.';
  }
  if (topicName.includes('Articles')) return 'Indefinite and definite articles (a, an, the) usage and rules from VA-08.';
  if (topicName.includes('Parts of Speech')) return 'Identification of nouns, verbs, adjectives, adverbs, pronouns from VA-08.';
  if (topicName.includes('Prepositions')) return 'Prepositions of time, place, direction and movement from VA-08.';
  if (topicName.includes('Idioms')) return 'Idiomatic expressions, phrases and phrasal verbs from VA-08.';
  return 'Sentence correction, error spotting, and grammatical structure from VA-08.';
}

export function getTopicsBySection(section: PracticeSection): PracticeTopicMeta[] {
  const allQuestions = buildPracticeBank().filter((q) => q.section === section);
  const map = new Map<string, {
    category: string;
    total: number;
    diff: { Easy: number; Medium: number; Hard: number };
  }>();

  allQuestions.forEach((q) => {
    const key = q.topic;
    if (!map.has(key)) {
      map.set(key, { category: q.category, total: 0, diff: { Easy: 0, Medium: 0, Hard: 0 } });
    }
    const entry = map.get(key)!;
    entry.total += 1;
    entry.diff[q.difficulty] += 1;
  });

  const topics: PracticeTopicMeta[] = [];
  map.forEach((val, topicName) => {
    topics.push({
      id: topicName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: topicName,
      section,
      category: val.category,
      description: getTopicDescription(topicName, val.category, section),
      totalQuestions: val.total,
      difficultyCounts: val.diff,
    });
  });

  // Sort topics by total questions descending
  return topics.sort((a, b) => b.totalQuestions - a.totalQuestions);
}

/**
 * Generates a practice session strictly from the PDF pool.
 * - Randomization is ONLY allowed within the provided PDF questions.
 * - NO automatic question generation.
 * - If user requests more questions than available, ONLY the available questions are returned.
 */
export function generatePracticeSession(params: {
  section: PracticeSection;
  topicNames?: string[];
  questionCount?: number;
  difficulty?: 'All' | 'Easy' | 'Medium' | 'Hard';
  mode: 'instant' | 'test';
}): PracticeSessionConfig {
  const bank = buildPracticeBank();
  let filtered = bank.filter((q) => q.section === params.section);

  if (params.topicNames && params.topicNames.length > 0) {
    const topicSet = new Set(params.topicNames);
    filtered = filtered.filter((q) => topicSet.has(q.topic));
  }

  if (params.difficulty && params.difficulty !== 'All') {
    filtered = filtered.filter((q) => q.difficulty === params.difficulty);
  }

  // Shuffle ONLY the questions that exist in this filtered pool
  const shuffled = [...filtered].sort(() => Math.random() - 0.5);

  // If available questions < requested count, cap at available questions (Rule 14).
  const requestedCount = params.questionCount || 10;
  const countToPick = Math.min(requestedCount, shuffled.length);

  const selectedQuestions = shuffled.slice(0, countToPick);

  // Average 2 minutes per question (minimum 3 minutes)
  const timeLimitMinutes = Math.max(3, Math.round(selectedQuestions.length * 2));

  return {
    sessionId: `session_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    section: params.section,
    topics: params.topicNames || ['All Topics'],
    mode: params.mode,
    timeLimitMinutes,
    questions: selectedQuestions,
    createdAt: new Date().toISOString(),
  };
}
