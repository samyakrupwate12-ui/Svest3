// Real DILR (Data Interpretation & Logical Reasoning) question bank,
// loaded from dilrSets.json (30 sets, 120 questions).
//
// Transforms the raw JSON shape into the project's CatQuestion + DilrSet
// interfaces — exactly the same pattern qaBank.ts uses for QA.
//
// The JSON uses: `options: { A: "...", B: "..." }`, `correctAnswer`,
// `question`, `tableData: Record<string,any>[]`, and `chartData`.
// The project needs: `options: CatOption[]`, `correct`, `text`,
// `tableData: string[][]`, and the player renders chartData separately.

import type { CatQuestion, DilrSet, DilrFormat } from '../../types/cat';
import rawDilrSets from './dilrSets.json';

// ---------- raw JSON shapes ----------

interface RawOption {
  A: string;
  B: string;
  C: string;
  D: string;
}

interface RawQuestion {
  id: string;
  question: string;
  type: string;
  options: RawOption;
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

interface RawChartData {
  labels: string[];
  values: number[];
}

interface RawDilrSet {
  id: string;
  section: string;
  difficulty: string;
  topic: string;
  estimatedTime: number;
  caselet: string;
  tableData: Record<string, string | number>[] | null;
  chartData: RawChartData | null;
  image: string | null;
  questions: RawQuestion[];
}

// ---------- topic → DilrFormat mapping ----------

const TOPIC_TO_FORMAT: Record<string, DilrFormat> = {
  'Linear Arrangement': 'arrangement',
  'Circular Arrangement': 'arrangement',
  'Seating Arrangement': 'arrangement',
  'Scheduling': 'scheduling',
  'Tournaments': 'game',
  'Selection & Distribution': 'selection',
  'Matching': 'matrix',
  'Family Logic': 'text-caselet',
  'Ranking & Ordering': 'text-caselet',
  'Routes & Networks': 'text-caselet',
  'Tables': 'table',
  'Bar Charts': 'chart',
  'Pie Charts': 'chart',
  'Line Graphs': 'chart',
  'Caselets': 'text-caselet',
  'Matrix/Grid': 'matrix',
  'Binary Logic': 'text-caselet',
  'Venn Diagram': 'venn',
  'Team Formation': 'selection',
  'Projects & Resources': 'table',
  'Company Performance': 'table',
  'Sales Analysis': 'table',
  'Inventory': 'table',
  'Election Results': 'table',
  'Student Marks': 'table',
  'Profit Analysis': 'table',
  'Production Planning': 'table',
  'Transport & Logistics': 'table',
  'Time Scheduling': 'scheduling',
  'Mixed DI-LR Sets': 'table',
};

function inferFormat(raw: RawDilrSet): DilrFormat {
  if (TOPIC_TO_FORMAT[raw.topic]) return TOPIC_TO_FORMAT[raw.topic];
  if (raw.chartData) return 'chart';
  if (raw.tableData) return 'table';
  return 'text-caselet';
}

// ---------- tableData conversion ----------
// JSON: [ { Company: "Alpha", Revenue2023: 120, Revenue2024: 150 }, ... ]
// Project DilrSet.tableData: string[][] (header row + data rows)

function convertTableData(raw: Record<string, string | number>[] | null): string[][] | undefined {
  if (!raw || raw.length === 0) return undefined;
  const keys = Object.keys(raw[0]);
  const header = keys;
  const rows = raw.map((row) => keys.map((k) => String(row[k] ?? '')));
  return [header, ...rows];
}

// ---------- chartData embedding ----------
// The DilrSet interface doesn't have chartData, but we need it for
// rendering charts. We'll serialize it into the caselet as a data
// attribute and also extend the DilrSet at runtime. To keep TS happy
// while not changing the interface, we store it alongside the set.

export interface DilrSetWithChart extends DilrSet {
  chartData?: { labels: string[]; values: number[] } | null;
}

// ---------- conversion ----------

const raw = rawDilrSets as unknown as RawDilrSet[];

function convertQuestion(rq: RawQuestion, setId: string, topic: string): CatQuestion {
  return {
    id: rq.id,
    section: 'DILR',
    setId,
    text: rq.question,
    options: (['A', 'B', 'C', 'D'] as const).map((key) => ({
      id: key,
      text: rq.options[key],
    })),
    correct: rq.correctAnswer,
    explanation: rq.explanation,
    topic,
  };
}

function convertSet(rs: RawDilrSet): { set: DilrSetWithChart; questions: CatQuestion[] } {
  const questions = rs.questions.map((rq) => convertQuestion(rq, rs.id, rs.topic));
  const set: DilrSetWithChart = {
    id: rs.id,
    format: inferFormat(rs),
    caselet: rs.caselet,
    tableData: convertTableData(rs.tableData),
    image: rs.image ?? undefined,
    questionIds: questions.map((q) => q.id),
    chartData: rs.chartData ?? undefined,
  };
  return { set, questions };
}

const converted = raw.map(convertSet);

export const realDilrSets: DilrSetWithChart[] = converted.map((c) => c.set);
export const realDilrQuestions: CatQuestion[] = converted.flatMap((c) => c.questions);

// Maps from set ID to set, for fast lookup by catService.
export const dilrSetById = new Map(realDilrSets.map((s) => [s.id, s]));
