import { buildPracticeBank, generatePracticeSession, getTopicsBySection, type PracticeQuestionItem } from '../data/cat/practiceBank';
import { isAnswerCorrect } from '../utils/answerChecker';

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

console.log('=== RUNNING SVEST PRACTICE BANK VERIFICATION TESTS ===\n');

// ----------------------------------------------------------------------
// TEST SUITE 1: Import Validation & Duplicate Detection
// ----------------------------------------------------------------------
console.log('Test Suite 1: Import Validation & Duplicate Detection');

const allBank = buildPracticeBank();
console.log(`Total questions in bank: ${allBank.length}`);
assert(allBank.length === 434, `Expected 434 questions (140 initial + 294 reviewed), got ${allBank.length}`);

// Unique IDs
const idSet = new Set<string>();
for (const q of allBank) {
  assert(!idSet.has(q.id), `Duplicate question ID found: ${q.id}`);
  idSet.add(q.id);
}
console.log(`✓ All ${allBank.length} question IDs are strictly unique.`);

// Content deduplication check
const contentFingerprints = new Map<string, string>();
for (const q of allBank) {
  const norm = (s: string) => s.toLowerCase().replace(/\W+/g, ' ').trim();
  const optsStr = q.options.map((o) => norm(o.text)).sort().join('|');
  const fp = `${norm(q.questionText)}:::${norm(q.passage || q.caselet || '')}:::${optsStr}`;

  if (contentFingerprints.has(fp)) {
    throw new Error(`Duplicate content detected between ${q.id} and ${contentFingerprints.get(fp)}`);
  }
  contentFingerprints.set(fp, q.id);
}
console.log(`✓ No duplicate content detected across all 434 questions.`);

// Field completeness & option integrity
for (const q of allBank) {
  assert(Boolean(q.id && q.id.trim()), `Empty ID in question`);
  assert(Boolean(q.questionText && q.questionText.trim()), `Empty questionText in ${q.id}`);
  assert(Boolean(q.explanation && q.explanation.trim()), `Empty explanation in ${q.id}`);
  assert(Boolean(q.correctAnswer && q.correctAnswer.trim()), `Empty correctAnswer in ${q.id}`);
  assert(Boolean(q.topic && q.topic.trim()), `Empty topic in ${q.id}`);
  assert(Boolean(q.category && q.category.trim()), `Empty category in ${q.id}`);
  assert(q.source_page >= 1, `Invalid source page in ${q.id}`);
  assert(['Easy', 'Medium', 'Hard'].includes(q.difficulty), `Invalid difficulty ${q.difficulty} in ${q.id}`);

  if (q.type === 'mcq') {
    assert(q.options.length >= 2, `MCQ ${q.id} has fewer than 2 options`);
    const optIds = q.options.map((o) => o.id);
    assert(new Set(optIds).size === optIds.length, `MCQ ${q.id} has duplicate option IDs`);
    assert(optIds.includes(q.correctAnswer), `MCQ ${q.id} correctAnswer ${q.correctAnswer} not in options`);
  } else if (q.type === 'tita') {
    assert(q.options.length === 0, `TITA ${q.id} must have empty options`);
    assert(/^-?\d+(?:\.\d+)?$/.test(q.correctAnswer), `TITA ${q.id} answer ${q.correctAnswer} is not numeric`);
  }
}
console.log(`✓ All 434 questions satisfy strict type, field, and option integrity.`);

// Shared Set structural integrity
const setGroups = new Map<string, PracticeQuestionItem[]>();
for (const q of allBank) {
  if (q.setId) {
    if (!setGroups.has(q.setId)) setGroups.set(q.setId, []);
    setGroups.get(q.setId)!.push(q);
  }
}

for (const [sid, qs] of setGroups.entries()) {
  const totals = new Set(qs.map((q) => q.setInfo?.totalInSet));
  const positions = qs.map((q) => q.setInfo?.currentInSet || 0).sort((a, b) => a - b);
  assert(totals.size === 1 && totals.has(qs.length), `Set ${sid} totalInSet mismatch (has ${qs.length})`);
  assert(positions.every((p, idx) => p === idx + 1), `Set ${sid} non-contiguous positions: ${positions.join(',')}`);
  // Every question in the set must share the same stimulus
  const hasPassage = qs.every((q) => q.passage === qs[0].passage && Boolean(q.passage));
  const hasCaselet = qs.every((q) => q.caselet === qs[0].caselet && Boolean(q.caselet));
  assert(hasPassage || hasCaselet, `Set ${sid} lacks consistent passage or caselet`);
}
console.log(`✓ All ${setGroups.size} shared sets have complete membership and identical shared stimulus.\n`);

// ----------------------------------------------------------------------
// TEST SUITE 2: MCQ & TITA Answer Checking & CAT Scoring Rules
// ----------------------------------------------------------------------
console.log('Test Suite 2: MCQ & TITA Grading and Unanswered Handling');

// Unanswered / blank checks
assert(!isAnswerCorrect({ type: 'mcq', correctAnswer: 'A' }, ''), 'Blank answer must never be correct');
assert(!isAnswerCorrect({ type: 'mcq', correctAnswer: 'A' }, '   '), 'Whitespace-only answer must never be correct');
assert(!isAnswerCorrect({ type: 'tita', correctAnswer: '40' }, ''), 'Blank TITA must never be correct');
assert(!isAnswerCorrect({ type: 'tita', correctAnswer: '40' }, '   '), 'Whitespace TITA must never be correct');
assert(!isAnswerCorrect({ type: 'tita', correctAnswer: '40' }, null), 'Null answer must never be correct');
console.log('✓ Unanswered and blank responses correctly rejected.');

// MCQ grading checks
assert(isAnswerCorrect({ type: 'mcq', correctAnswer: 'A' }, 'A'), 'MCQ exact match should pass');
assert(isAnswerCorrect({ type: 'mcq', correctAnswer: 'A' }, 'a'), 'MCQ lowercase match should pass');
assert(isAnswerCorrect({ type: 'mcq', correctAnswer: 'b' }, 'B'), 'MCQ uppercase match should pass');
assert(isAnswerCorrect({ type: 'mcq', correctAnswer: 'C' }, ' C '), 'MCQ trimmed match should pass');
assert(!isAnswerCorrect({ type: 'mcq', correctAnswer: 'A' }, 'B'), 'MCQ wrong option should fail');
console.log('✓ MCQ case-insensitive option matching verified.');

// TITA numeric equivalence checks
assert(isAnswerCorrect({ type: 'tita', correctAnswer: '40' }, '40'), 'TITA 40 === 40');
assert(isAnswerCorrect({ type: 'tita', correctAnswer: '40' }, '40.0'), 'TITA 40 === 40.0');
assert(isAnswerCorrect({ type: 'tita', correctAnswer: '40' }, ' 40.00 '), 'TITA 40 === 40.00 with spaces');
assert(isAnswerCorrect({ type: 'tita', correctAnswer: '2.5' }, '2.50'), 'TITA 2.5 === 2.50');
assert(isAnswerCorrect({ type: 'tita', correctAnswer: '0.5' }, '.5'), 'TITA 0.5 === .5');
assert(isAnswerCorrect({ type: 'tita', correctAnswer: '0.75' }, '3/4'), 'TITA 0.75 === 3/4 fraction equivalence');
assert(!isAnswerCorrect({ type: 'tita', correctAnswer: '40' }, '41'), 'TITA wrong number should fail');
assert(!isAnswerCorrect({ type: 'tita', correctAnswer: '40' }, '40abc'), 'TITA invalid string should fail');
console.log('✓ TITA numeric equivalence (decimals, fractions, integers) verified.\n');

// ----------------------------------------------------------------------
// TEST SUITE 3: Set-Preserving Session Generation
// ----------------------------------------------------------------------
console.log('Test Suite 3: Set-Preserving Session Generation');

// Generate 50 simulated sessions to stress-test set integrity
for (let i = 0; i < 50; i++) {
  const sections: ('VARC' | 'DILR' | 'QA')[] = ['VARC', 'DILR', 'QA'];
  const sec = sections[i % sections.length];
  const requestedCounts = [5, 10, 15, 20];
  const req = requestedCounts[i % requestedCounts.length];

  const session = generatePracticeSession({
    section: sec,
    questionCount: req,
    mode: 'test',
  });

  assert(session.questions.length > 0, `Session ${i} returned 0 questions`);

  // Verify that any set present in the session is 100% complete and in order
  const sessionSetMap = new Map<string, PracticeQuestionItem[]>();
  for (const q of session.questions) {
    if (q.setId) {
      if (!sessionSetMap.has(q.setId)) sessionSetMap.set(q.setId, []);
      sessionSetMap.get(q.setId)!.push(q);
    }
  }

  for (const [sid, qs] of sessionSetMap.entries()) {
    const originalSet = setGroups.get(sid)!;
    assert(qs.length === originalSet.length, `Session split set ${sid}: has ${qs.length}/${originalSet.length} questions`);

    // Verify questions appear consecutively and in order
    const firstIdx = session.questions.findIndex((q) => q.setId === sid);
    for (let j = 0; j < qs.length; j++) {
      const currentQ = session.questions[firstIdx + j];
      assert(currentQ.setId === sid, `Set ${sid} questions are not consecutive in session`);
      assert(currentQ.setInfo?.currentInSet === j + 1, `Set ${sid} questions out of order at position ${j + 1}`);
    }
  }
}
console.log('✓ 50 randomized sessions verified: shared sets are ALWAYS 100% complete and consecutively ordered.');

// Test Topic Filtering preserving sets
const rcSession = generatePracticeSession({
  section: 'VARC',
  topicNames: ['Reading Comprehension'],
  questionCount: 10,
  mode: 'instant',
});
for (const q of rcSession.questions) {
  assert(q.topic === 'Reading Comprehension', `Topic filter leaked question with topic ${q.topic}`);
  if (q.setId) {
    const fullSet = setGroups.get(q.setId)!;
    assert(rcSession.questions.filter((item) => item.setId === q.setId).length === fullSet.length,
      `Topic filter broke set ${q.setId}`);
  }
}
console.log('✓ Topic filtering preserves entire sets and correct stimuli.');

// Test Difficulty Filtering preserving sets
const hardSession = generatePracticeSession({
  section: 'DILR',
  difficulty: 'Hard',
  questionCount: 10,
  mode: 'test',
});
for (const q of hardSession.questions) {
  if (q.setId) {
    const fullSet = setGroups.get(q.setId)!;
    assert(hardSession.questions.filter((item) => item.setId === q.setId).length === fullSet.length,
      `Difficulty filter broke set ${q.setId}`);
  }
}
console.log('✓ Difficulty filtering preserves entire sets without splitting.');

console.log('\n=== ALL 3 SUITES PASSED WITH ZERO FAILURES! ===');
