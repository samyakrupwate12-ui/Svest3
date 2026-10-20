import { NEW_PRACTICE_PDF_BANK } from './newPracticePdfBank';
import { REVIEWED_PRACTICE_BATCH } from './reviewedPracticeBatch';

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
 * Builds the complete New Practice Question Bank.
 * Combines the initial verified bank (140 questions) and the reviewed PDF batch (294 questions).
 * Strict validation: Only genuine verified questions extracted from the official PDF booklets are allowed.
 */
export function buildPracticeBank(): PracticeQuestionItem[] {
  if (practiceBankCache) return practiceBankCache;

  const combined = [...NEW_PRACTICE_PDF_BANK, ...REVIEWED_PRACTICE_BATCH];
  const verifiedQuestions = combined.filter((q) => {
    return (
      q.source_type === 'new_practice_pdf' &&
      Boolean(q.source_pdf) &&
      Boolean(q.source_page)
    );
  });

  practiceBankCache = verifiedQuestions;
  return verifiedQuestions;
}

// Helper to get descriptive text for verified PDF topics across all booklets
function getTopicDescription(topicName: string, category: string, section: PracticeSection): string {
  if (section === 'QA') {
    if (topicName.includes('Time') || topicName.includes('Distance') || topicName.includes('Speed')) {
      return 'Relative speed, trains, circular tracks, escalators, races, and average speed drills from QA-07 and QA-08.';
    }
    if (topicName.includes('Mixture') || topicName.includes('Alligation')) {
      return 'Rule of alligation, successive dilutions, milk-water ratios, and multi-stage replacements from QA-06.';
    }
    if (topicName.includes('Average')) {
      return 'Weighted averages, replacement methods, age problems, and class averages from QA-05.';
    }
    if (topicName.includes('Partnership')) {
      return 'Investment ratios, active vs sleeping partners, and profit-sharing distributions from QA-05.';
    }
    if (topicName.includes('Multiplication')) {
      return 'Mental math, fast multiplication tricks, Vedic math and calculation drills directly from QA-01.';
    }
    if (topicName.includes('Squares') || topicName.includes('Cubes')) {
      return 'Square and cube base-methods (base 100, 1000) and powers directly from QA-01.';
    }
    if (topicName.includes('Fractions')) {
      return 'Percentage-fraction equivalence, approximations and decimal conversions from QA-01.';
    }
    if (topicName.includes('Simple') || topicName.includes('Compound') || topicName.includes('Interest')) {
      return 'Annual & half-yearly compounding, difference between CI & SI, and multi-year investments from QA-02.';
    }
    return 'Percentage increases, successive changes, mixtures, alloys, exam marks and word problems from QA-01 and QA-02.';
  }

  if (section === 'DILR') {
    if (topicName.includes('Arrangement')) {
      return 'Linear & circular seating arrangements, multi-variable matching, scheduling, and sequencing from LRDI-05 and LRDI-06.';
    }
    if (topicName.includes('Number Based')) {
      return '4x4 matrix puzzles, magic squares, family tree candy distribution, and numeric deduction from LRDI-07.';
    }
    if (topicName.includes('Set Theory') || topicName.includes('Venn')) {
      return '2, 3, 4 and 5-set Venn diagrams, survey distributions, and maxima-minima in set intersections from LRDI-08.';
    }
    return 'Data sufficiency with geometry, algebra, arithmetic, line graphs, and logic from LRDI-04.';
  }

  // VARC
  if (topicName.includes('Reading Comprehension')) {
    return 'Speed reading, inference, tone, main purpose, authorial agreement, and critical analysis from VA-02, VA-04, and VA-27.';
  }
  if (topicName.includes('Articles')) {
    return 'Indefinite and definite articles (a, an, the) usage and rules from VA-08.';
  }
  if (topicName.includes('Parts of Speech')) {
    return 'Identification of nouns, verbs, adjectives, adverbs, pronouns from VA-08.';
  }
  if (topicName.includes('Prepositions')) {
    return 'Prepositions of time, place, direction and movement from VA-08.';
  }
  if (topicName.includes('Idioms')) {
    return 'Idiomatic expressions, phrases and phrasal verbs from VA-08.';
  }
  return 'Word analogies, sentence correction, para jumbles, error spotting, and grammatical structure from VA-04, VA-08, and VA-27.';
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
 * Generates a practice session strictly from the PDF pool, preserving complete shared sets.
 * - Entire RC passages and DILR caselets are kept together in logical order (never split).
 * - Topic and difficulty filtering never produce incomplete sets or questions without stimulus.
 * - Question count intelligently selects whole sets without slicing them in half.
 */
export function generatePracticeSession(params: {
  section: PracticeSection;
  topicNames?: string[];
  questionCount?: number;
  difficulty?: 'All' | 'Easy' | 'Medium' | 'Hard';
  mode: 'instant' | 'test';
}): PracticeSessionConfig {
  const bank = buildPracticeBank();
  const sectionQuestions = bank.filter((q) => q.section === params.section);

  // Group questions into atomic units: complete sets or standalone questions
  const setMap = new Map<string, PracticeQuestionItem[]>();
  const standaloneUnits: { setId?: string; questions: PracticeQuestionItem[] }[] = [];

  for (const q of sectionQuestions) {
    if (q.setId) {
      if (!setMap.has(q.setId)) {
        setMap.set(q.setId, []);
      }
      setMap.get(q.setId)!.push(q);
    } else {
      standaloneUnits.push({ questions: [q] });
    }
  }

  const allUnits: { setId?: string; questions: PracticeQuestionItem[] }[] = [];

  // Sort questions within each set by currentInSet to preserve logical order
  for (const [sid, qs] of setMap.entries()) {
    qs.sort((a, b) => (a.setInfo?.currentInSet || 0) - (b.setInfo?.currentInSet || 0));
    allUnits.push({
      setId: sid,
      questions: qs,
    });
  }

  allUnits.push(...standaloneUnits);

  // Filter units by topic
  let filteredUnits = allUnits;
  if (params.topicNames && params.topicNames.length > 0) {
    const topicSet = new Set(params.topicNames);
    filteredUnits = filteredUnits.filter((unit) =>
      unit.questions.some((q) => topicSet.has(q.topic))
    );
  }

  // Filter units by difficulty: Whole sets must remain intact; never split sets
  if (params.difficulty && params.difficulty !== 'All') {
    filteredUnits = filteredUnits.filter((unit) => {
      if (!unit.setId) {
        return unit.questions[0].difficulty === params.difficulty;
      }
      // For sets: match if the majority/representative difficulty matches
      const matchingCount = unit.questions.filter((q) => q.difficulty === params.difficulty).length;
      return matchingCount >= Math.ceil(unit.questions.length / 2);
    });
  }

  // Shuffle candidate units (never shuffle individual questions within a set)
  const shuffledUnits = [...filteredUnits].sort(() => Math.random() - 0.5);

  const requestedCount = params.questionCount || 10;
  const selectedUnits: { setId?: string; questions: PracticeQuestionItem[] }[] = [];
  let currentCount = 0;

  for (const unit of shuffledUnits) {
    if (currentCount >= requestedCount) break;

    const unitLen = unit.questions.length;
    if (currentCount === 0) {
      selectedUnits.push(unit);
      currentCount += unitLen;
      continue;
    }

    const nextCount = currentCount + unitLen;
    // Include unit if within target or reasonably close, never cutting sets in half
    if (nextCount <= requestedCount || currentCount < requestedCount * 0.75 || Math.abs(nextCount - requestedCount) <= Math.abs(currentCount - requestedCount)) {
      selectedUnits.push(unit);
      currentCount += unitLen;
    } else {
      break;
    }
  }

  const selectedQuestions = selectedUnits.flatMap((u) => u.questions);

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

