// Placeholder question bank for the CAT Daily Sprint.
//
// TODO: Delete this generator entirely once qa.txt / varc.txt / dilr.txt are
// converted to JSON and loaded into the `questions` table (with RC/DILR sets
// in their own tables, or a `set_id` column). Every screen in the CAT module
// reads questions through services/catService.ts, so replacing this file
// (and the fetch functions in catService.ts) is the only change needed — no
// component touches this data directly.

import type { CatQuestion, RcSet, CatSection } from '../../types/cat';
import { realQaQuestions } from './qaBank';
import { realDilrSets, realDilrQuestions } from './dilrBank';
import type { DilrSetWithChart } from './dilrBank';

function makeOptions(prefix: string): CatQuestion['options'] {
  return [
    { id: 'A', text: `${prefix} — Option A (placeholder)` },
    { id: 'B', text: `${prefix} — Option B (placeholder)` },
    { id: 'C', text: `${prefix} — Option C (placeholder)` },
    { id: 'D', text: `${prefix} — Option D (placeholder)` },
  ];
}

function makeQuestions(section: CatSection, count: number, topic: string, idPrefix: string): CatQuestion[] {
  const list: CatQuestion[] = [];
  for (let i = 1; i <= count; i++) {
    const id = `${idPrefix}-${i}`;
    list.push({
      id,
      section,
      text: `[Placeholder ${section} question ${i}] Replace with real question text.`,
      options: makeOptions(`${section} Q${i}`),
      correct: 'A',
      explanation: `[Placeholder explanation for ${id}] — TODO: load real explanation.`,
      topic,
    });
  }
  return list;
}

// --- QA (standalone, single-question layout) ---
// Real question bank (see qaBank.ts) — replaces the placeholder generator.
const qaPool = realQaQuestions;

// --- VA (standalone verbal — para-jumbles, summaries, etc; same layout as
// QA). Not scheduled into any day yet since today's VARC block is a single
// RC set — pool exists so a future day can mix in standalone VA questions
// without any component changes. ---
const vaPool = makeQuestions('VA', 31 * 2, 'Verbal Ability (standalone)', 'va');

// --- RC: one passage per day, 4 questions sharing it ---
function makeRcSets(count: number): { sets: RcSet[]; questions: CatQuestion[] } {
  const sets: RcSet[] = [];
  const questions: CatQuestion[] = [];
  for (let s = 1; s <= count; s++) {
    const setId = `rc-set-${s}`;
    const questionIds: string[] = [];
    for (let q = 1; q <= 4; q++) {
      const id = `${setId}-q${q}`;
      questionIds.push(id);
      questions.push({
        id,
        section: 'RC',
        setId,
        text: `[Placeholder RC question ${q} for passage ${s}] Replace with a real question about the passage above.`,
        options: makeOptions(`RC Set ${s} Q${q}`),
        correct: 'A',
        explanation: `[Placeholder explanation for ${id}] — TODO: load real explanation.`,
        topic: 'Reading Comprehension',
      });
    }
    sets.push({
      id: setId,
      passage: `[Placeholder RC passage ${s}] Replace with a real ~450-600 word passage. ` +
        'This text is intentionally long and scrollable so the RC player can be verified against a ' +
        'realistic passage length — the real passage will read naturally here once the question bank ' +
        'is loaded. Lorem ipsum dolor sit amet, consectetur adipiscing elit. '.repeat(6),
      questionIds,
    });
  }
  return { sets, questions };
}

// --- DILR: real 30-set bank from dilrSets.json (via dilrBank.ts) ---
// Replaces the old placeholder generator entirely.

const { sets: rcSetPool, questions: rcPool } = makeRcSets(31);

export const mockQuestions: CatQuestion[] = [...qaPool, ...vaPool, ...rcPool, ...realDilrQuestions];
export const mockRcSets: RcSet[] = rcSetPool;
export const mockDilrSets: DilrSetWithChart[] = realDilrSets;
