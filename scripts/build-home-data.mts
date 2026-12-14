/**
 * Writes src/data/latest-round.json for the home page ranking from a checkout
 * of sca-bench/sca-benchmark. Run it with the benchmark's own tsx:
 *
 *   (cd <benchmark> && npx tsx <site>/scripts/build-home-data.mts <benchmark> <out.json>)
 *
 * The averages must equal the leaderboard's summary table, which is the
 * "All metrics (ecosystems combined)" table of the Dependencies category that
 * runner/site.ts renders first. So the per-cell rule comes from the benchmark
 * itself (overviewCell, imported from runner/site.ts), and the per-tool average
 * follows colAvg in categoryTables: the mean of the numeric cells over the
 * category's fixtures, keeping only tools with at least one numeric cell.
 * scripts/check-home-ranking.mjs compares the built home page with the built
 * leaderboard and fails on any difference.
 */

import {mkdirSync, readFileSync, readdirSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const [benchArg, outArg] = process.argv.slice(2);
if (!benchArg || !outArg) {
  process.stderr.write('usage: build-home-data.mts <benchmark dir> <out.json>\n');
  process.exit(2);
}
const BENCH = path.resolve(benchArg);
const OUT = path.resolve(outArg);

const site = await import(pathToFileURL(path.join(BENCH, 'runner', 'site.ts')).href);

const readJson = (p: string) => JSON.parse(readFileSync(p, 'utf8'));
const results = path.join(BENCH, 'results', 'public');
const scores = readJson(path.join(results, 'scores.json')) as {tool: string; axis: string}[];
const outputs = readJson(path.join(results, 'outputs.json'));
const runInfo = readJson(path.join(results, 'run-info.json')) as {
  generatedAt?: string;
  dbSnapshot?: string | null;
};
let round = '';
try {
  round = (readJson(path.join(BENCH, 'reports', 'highlights.json')) as {round?: string}).round ?? '';
} catch {
  /* no highlights: the section shows no round name */
}

const expectedDir = path.join(BENCH, 'expected');
// Like runner/site.ts, leave out fixtures with no results in this round (added for the next round):
// counted, they would score 0 for every tool.
const measured = new Set([
  ...(scores as {fixture: string}[]).map(s => s.fixture),
  ...(outputs as {fixture: string}[]).map(o => o.fixture),
]);
const expected = readdirSync(expectedDir)
  .filter(f => f.endsWith('.json'))
  .map(f => readJson(path.join(expectedDir, f)))
  .filter(e => measured.has((e as {fixture: string}).fixture));

// Same as categoryOf in runner/site.ts (not exported there).
type E = {
  fixture: string;
  category?: string;
  input: {kind: string};
  axes?: string[];
  tools?: string[];
  components: {licenses?: string[]}[];
};
function categoryOf(e: E): string {
  if (e.category) return e.category;
  if (e.input.kind === 'image') return 'image';
  if (e.input.kind === 'firmware' || e.input.kind === 'binary') return 'firmware';
  if (e.axes?.length === 1 && e.axes[0] === 'license' && (e.tools ?? []).includes('scancode')) return 'source';
  return 'dependency';
}

// COL_COMP and COL_VULN are exported; COL_LIC is not, so it is restated here.
const COL_LIC = {
  axis: 'license',
  h: 'Licenses',
  get: (m: Record<string, number>) => m.licenseMatchRate,
  den: (e: E) => e.components.filter(c => (c.licenses ?? []).length > 0).length,
};
const AXES = [
  {id: 'components', col: site.COL_COMP},
  {id: 'licenses', col: COL_LIC},
  {id: 'vulnerabilities', col: site.COL_VULN},
] as const;

const deps = (expected as E[]).filter(e => categoryOf(e) === 'dependency');
const tools = [...new Set(scores.map(s => s.tool))];
const errored = new Set(
  (outputs as {tool: string; fixture: string; error?: string}[])
    .filter(o => o.error)
    .map(o => `${o.tool}|${o.fixture}`),
);
const ctx = {scores, outputs, errored};

const axes: Record<string, {tool: string; score: number; fixtures: number}[]> = {};
for (const {id, col} of AXES) {
  axes[id] = tools
    .map(tool => {
      const vs = deps
        .map(e => site.overviewCell(tool, e, col, ctx))
        .filter((v: unknown): v is number => typeof v === 'number');
      return vs.length
        ? {tool, score: vs.reduce((a: number, b: number) => a + b, 0) / vs.length, fixtures: vs.length}
        : null;
    })
    .filter((x): x is {tool: string; score: number; fixtures: number} => x !== null)
    .sort((a, b) => b.score - a.score || a.tool.localeCompare(b.tool));
}

// Round summary for the hero and showcase text, so their counts follow the results.
const KINDS = ['source', 'image', 'binary', 'firmware'] as const;
const lock = (runInfo as {toolsLock?: Record<string, string>}).toolsLock ?? {};
const summary = {
  fixtures: expected.length,
  byKind: Object.fromEntries(
    KINDS.map(k => [k, (expected as E[]).filter(e => e.input.kind === k).length]),
  ),
  tools: tools.length,
  vulnComplete: (expected as {vulnComplete?: boolean}[]).filter(e => e.vulnComplete === true).length,
  rawOutputs: readdirSync(path.join(results, 'raw')).length,
  toolsLock: Object.fromEntries(Object.entries(lock).slice(0, 4)),
};

const data = {
  round,
  dbSnapshot: runInfo.dbSnapshot ?? null,
  toolsRun: runInfo.generatedAt ? String(runInfo.generatedAt).slice(0, 10) : null,
  category: 'dependency',
  fixtures: deps.length,
  axes,
  summary,
};
mkdirSync(path.dirname(OUT), {recursive: true});
writeFileSync(OUT, `${JSON.stringify(data, null, 2)}\n`);
process.stdout.write(
  `home ranking: round ${round || '(none)'}, ${deps.length} dependency fixtures, ` +
    `${AXES.map(a => `${a.id} ${axes[a.id]!.length}`).join(', ')} -> ${OUT}\n`,
);
