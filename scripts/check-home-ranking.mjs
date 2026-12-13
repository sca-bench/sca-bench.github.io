#!/usr/bin/env node
/**
 * Checks that the home page ranking shows the same averages as the leaderboard.
 *
 * Usage: node scripts/check-home-ranking.mjs [build dir]   (default: build)
 *
 * For each locale (build/index.html with build/leaderboard/index.html, and
 * build/ko/index.html with build/leaderboard/ko/index.html when that exists) it
 * reads the ranking rows (data-axis, data-tool, data-score) of the home page
 * and the first summary table (table.glance) of the leaderboard's Dependencies
 * section, then requires that:
 *   - each axis lists the same tools as the matching leaderboard column
 *     (tools shown there as unsupported or not measured are absent from the home page),
 *   - each displayed home value, rounded to a whole percent the way the
 *     leaderboard rounds, equals the leaderboard percentage,
 *   - the displayed two-decimal value agrees with data-score,
 *   - rows are sorted by score, highest first.
 * Any difference fails the build. No dependencies; Node 22 or later.
 */

import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve(process.argv[2] ?? 'build');
const AXIS_COLUMN = {
  components: ['Components', '컴포넌트'],
  licenses: ['Licenses', '라이선스'],
  vulnerabilities: ['Vulnerabilities', '취약점'],
};

const decode = s =>
  s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, '&');
const text = html => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

// Attributes of one start tag. The production build minifies HTML, so values
// may be quoted or not.
function attrsOf(tag) {
  const out = {};
  for (const m of tag.matchAll(/([\w-]+)(?:=(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
    out[m[1]] = decode(m[2] ?? m[3] ?? m[4] ?? '');
  }
  return out;
}

function homeRows(html) {
  const out = {};
  for (const panel of html.matchAll(/<div\b([^>]*\bdata-axis=[^>]*)>([\s\S]*?)<\/ol>/g)) {
    const axis = attrsOf(panel[1])['data-axis'];
    const rows = [];
    // Minified HTML drops optional end tags such as </li>, so a row ends at the
    // next <li> or at the end of the list.
    for (const li of panel[2].matchAll(/<li\b([^>]*)>([\s\S]*?)(?=<li\b|<\/li>|$)/g)) {
      const a = attrsOf(li[1]);
      if (!a['data-tool']) continue;
      const shown = [...li[2].matchAll(/<span\b[^>]*>([^<]*)<\/span>/g)].map(m => m[1]).pop();
      rows.push({tool: a['data-tool'], score: Number(a['data-score']), shown});
    }
    out[axis] = rows;
  }
  return out;
}

function leaderboardColumns(html) {
  const sec = html.match(/<section id="cat-dependency">([\s\S]*?)<\/section>/);
  if (!sec) throw new Error('leaderboard has no Dependencies section (section#cat-dependency)');
  const table = sec[1].match(/<table class="glance">([\s\S]*?)<\/table>/);
  if (!table) throw new Error('leaderboard Dependencies section has no summary table (table.glance)');
  const head = [...table[1].match(/<thead>([\s\S]*?)<\/thead>/)[1].matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map(m => text(m[1]));
  const body = table[1].replace(/<thead>[\s\S]*?<\/thead>/, '');
  const rows = [...body.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map(m =>
    [...m[1].matchAll(/<td([^>]*)>([\s\S]*?)<\/td>/g)].map(c => ({attrs: c[1], html: c[2]})),
  );
  const out = {};
  for (const [axis, names] of Object.entries(AXIS_COLUMN)) {
    const col = head.findIndex(h => names.includes(h));
    if (col < 0) throw new Error(`leaderboard summary table has no column for ${axis} (looked for ${names.join(' or ')})`);
    out[axis] = new Map();
    for (const cells of rows) {
      const tool = text(cells[0].html);
      const cell = cells[col];
      const pct = cell.html.match(/(\d+)%/);
      if (/\bna\b/.test(attrsOf(cell.attrs).class ?? '') || !pct) continue;
      out[axis].set(tool, Number(pct[1]));
    }
  }
  return out;
}

const pairs = [['en', 'index.html', 'leaderboard/index.html']];
if (fs.existsSync(path.join(dir, 'leaderboard', 'ko', 'index.html'))) {
  pairs.push(['ko', 'ko/index.html', 'leaderboard/ko/index.html']);
}

const errors = [];
let checked = 0;
for (const [locale, homeFile, boardFile] of pairs) {
  const homePath = path.join(dir, homeFile);
  const boardPath = path.join(dir, boardFile);
  for (const p of [homePath, boardPath]) {
    if (!fs.existsSync(p)) errors.push(`${locale}: missing ${path.relative(dir, p)}`);
  }
  if (errors.length) continue;
  const home = homeRows(fs.readFileSync(homePath, 'utf8'));
  let board;
  try {
    board = leaderboardColumns(fs.readFileSync(boardPath, 'utf8'));
  } catch (e) {
    errors.push(`${locale}: ${e.message}`);
    continue;
  }
  for (const axis of Object.keys(AXIS_COLUMN)) {
    const rows = home[axis];
    if (!rows) {
      errors.push(`${locale}: home page has no ranking panel for ${axis}`);
      continue;
    }
    const want = board[axis];
    const got = new Set(rows.map(r => r.tool));
    for (const tool of want.keys()) {
      if (!got.has(tool)) errors.push(`${locale} ${axis}: ${tool} is on the leaderboard (${want.get(tool)}%) but not on the home page`);
    }
    rows.forEach((r, i) => {
      checked += 1;
      if (!want.has(r.tool)) {
        errors.push(`${locale} ${axis}: ${r.tool} is on the home page but has no score on the leaderboard`);
        return;
      }
      const pct = Math.round(Number(r.shown) * 100);
      if (pct !== want.get(r.tool)) {
        errors.push(`${locale} ${axis}: ${r.tool} home ${r.shown} (${pct}%) != leaderboard ${want.get(r.tool)}%`);
      }
      if (Math.round(r.score * 100) !== pct) {
        errors.push(`${locale} ${axis}: ${r.tool} displayed ${r.shown} does not match data-score ${r.score}`);
      }
      if (i > 0 && r.score > rows[i - 1].score) {
        errors.push(`${locale} ${axis}: rows not sorted by score at ${r.tool}`);
      }
    });
  }
}

if (errors.length) {
  process.stderr.write(`home ranking does not match the leaderboard:\n${errors.map(e => `  ${e}`).join('\n')}\n`);
  process.exit(1);
}
process.stdout.write(`home ranking matches the leaderboard (${pairs.map(p => p[0]).join(', ')}; ${checked} values)\n`);
