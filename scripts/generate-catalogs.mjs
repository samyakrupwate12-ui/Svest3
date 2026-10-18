// Keep lightweight listing data in sync with the question banks at build time.
// The browser imports only these JSON catalogs until an exam is opened.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cache = new Map();
function load(relativePath) {
  const filename = path.resolve(root, relativePath);
  if (cache.has(filename)) return cache.get(filename);
  if (filename.endsWith('.json')) return JSON.parse(fs.readFileSync(filename, 'utf8'));
  const exports = {};
  cache.set(filename, exports);
  const source = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const require = (specifier) => {
    if (!specifier.startsWith('.')) throw new Error(`Unexpected catalog dependency: ${specifier}`);
    const resolved = path.resolve(path.dirname(filename), specifier);
    return load(path.extname(resolved) ? resolved : `${resolved}.ts`);
  };
  new Function('require', 'exports', source)(require, exports);
  return exports;
}

const { testSeries } = load('src/data/questions.ts');
const { mocks } = load('src/data/mockList.ts');
const withoutQuestions = ({ questions, ...metadata }) => metadata;
const nism = { testSeries: testSeries.map(withoutQuestions), mocks: mocks.map(withoutQuestions) };
const paperNames = [
  'cat2024Slot1', 'cat2024Slot2', 'cat2023Slot1', 'cat2023Slot2', 'cat2023Slot3',
  'cat2022Slot1', 'cat2022Slot2', 'cat2022Slot3', 'cat2021Slot1', 'cat2021Slot2',
  'cat2021Slot3', 'cat2020Slot1', 'cat2020Slot2', 'cat2020Slot3',
];
const pyq = paperNames.map((name) => {
  const { sections, ...metadata } = load(`src/data/cat/${name}.ts`)[name];
  return { ...metadata, sectionCounts: Object.fromEntries(
    Object.entries(sections).map(([section, questions]) => [section, questions.length]),
  ) };
});
const { getTopicsBySection } = load('src/data/cat/practiceBank.ts');
const practice = Object.fromEntries(['VARC', 'DILR', 'QA'].map((section) => [section, getTopicsBySection(section)]));
for (const [name, data] of Object.entries({ nism, pyq, practice })) {
  const target = path.join(root, 'src/data/catalogs', `${name}.json`);
  const content = JSON.stringify(data, null, 2) + '\n';
  if (process.argv.includes('--check')) {
    if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== content) {
      throw new Error(`Stale catalog: ${name}. Run npm run catalogs.`);
    }
  } else {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
  }
}
console.log('Catalogs verified: NISM tests, CAT papers, and practice topics.');
