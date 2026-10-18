import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'src/data/catalogs/pyq.json'), 'utf8'));
function createLoader(failOnce = false) {
  const modules = new Map();
  const requests = [];
  function load(filename) {
    if (modules.has(filename)) return modules.get(filename);
    const exports = {};
    const source = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    }).outputText;
    const require = (specifier) => {
      requests.push(specifier);
      if (failOnce) { failOnce = false; throw new Error('Simulated failed download'); }
      return load(path.resolve(path.dirname(filename), `${specifier}.ts`));
    };
    new Function('require', 'exports', source)(require, exports);
    modules.set(filename, exports);
    return exports;
  }
  return { registry: load(path.join(root, 'src/data/cat/pyqRegistry.ts')), requests };
}
for (const metadata of catalog) {
  const { registry, requests } = createLoader();
  assert.equal(requests.length, 0, 'Registry must not eagerly load any papers');
  const [paper, repeated] = await Promise.all([
    registry.getPyqPaperById(metadata.id), registry.getPyqPaperById(metadata.id),
  ]);
  assert.equal(paper, repeated, 'Concurrent requests must share one download');
  assert.equal(requests.length, 1, 'Opening a paper must load exactly one paper');
  assert.equal(paper.title, metadata.title);
  for (const section of ['VARC', 'DILR', 'QA']) {
    assert.equal(paper.sections[section].length, metadata.sectionCounts[section]);
    assert.ok(paper.sections[section].length > 0);
  }
}
const retry = createLoader(true);
await assert.rejects(retry.registry.getPyqPaperById(catalog[0].id));
assert.equal((await retry.registry.getPyqPaperById(catalog[0].id)).id, catalog[0].id);
assert.equal(retry.requests.length, 2, 'Failed downloads must be retryable');
const unknown = createLoader();
assert.equal(await unknown.registry.getPyqPaperById('missing-paper'), undefined);
assert.equal(unknown.requests.length, 0);
console.log(`PASS: ${catalog.length} papers load independently; catalogs match; concurrent, retry and unknown-paper cases pass.`);

// When a manifest is available, guard against accidentally reconnecting a
// dashboard to the large question banks through a shared import.
const manifestPath = path.join(root, 'dist/.vite/manifest.json');
if (fs.existsSync(manifestPath)) {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  for (const route of [
    'src/pages/DashboardPage.tsx',
    'src/pages/CAT/CatDashboardPage.tsx',
    'src/pages/CAT/CatPyqDashboardPage.tsx',
    'src/pages/CAT/PracticeLandingPage.tsx',
  ]) {
    const visited = new Set();
    const visit = (key) => {
      if (visited.has(key)) return;
      visited.add(key);
      for (const dependency of manifest[key].imports ?? []) visit(dependency);
    };
    visit(route);
    for (const key of visited) {
      assert.doesNotMatch(manifest[key].file, /(?:allMocks|mockList|questions-|practiceBank|pyqRegistry|cat20\d\dSlot|rcPassages|SprintPage)/,
        `${route} must not download exam content`);
    }
  }
  console.log('PASS: dashboard import graphs exclude all question banks.');
}
