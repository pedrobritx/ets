#!/usr/bin/env node
/**
 * Extract the EwP flagship programme (A2→C1, 48 units) out of docs/programme/ into
 * data/programme/*.json.
 *
 * Two sources are combined, because neither is complete on its own:
 *   - docs/programme/syllabus.md   — the master unit map: level, term, theme, grammar target
 *   - docs/programme/units/*.md    — per-unit detail: can-do, language strands, lesson
 *                                    sequence, portfolio piece, informal-input bridge
 *
 * The lesson-sequence tables in the unit pages use the Course Syllabus archetype names.
 * Those are mapped to canonical positional ids and cross-checked against the `aka` field in
 * data/archetypes.json, so a unit page that deviates from the expected sequence fails loudly
 * rather than silently mis-assigning a lesson. See CANON.md D2.
 *
 *     node tools/extract-programme.mjs
 */
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';

const THEME_IDS = {
  'Identity & Belonging': 'identity',
  'Daily Life & Routines': 'daily',
  'Work & Study': 'work',
  'Travel & Place': 'travel',
  'Media & Story': 'media',
  'Society & Ideas': 'society',
};

const archetypes = JSON.parse(readFileSync('data/archetypes.json', 'utf8'));
const akaToId = new Map(archetypes.map((a) => [a.aka, a.id]));

const errors = [];
const fail = (msg) => errors.push(msg);

// ── the master unit map in syllabus.md ──────────────────────────────────────────
// | Lvl | Term | # | Unit title | Theme | Primary grammar target | L1 transfer focus |
const syllabus = readFileSync('docs/programme/syllabus.md', 'utf8');
const master = new Map();
for (const line of syllabus.split('\n')) {
  const cells = line.split('|').map((c) => c.trim());
  if (cells.length !== 9) continue; // leading + trailing empties around 7 columns
  const [, level, term, number, title, theme, grammar, transfer] = cells;
  if (!/^(A2|B1|B2|C1)$/.test(level) || !/^\d+$/.test(number)) continue;
  master.set(Number(number), {
    level,
    term: Number(term),
    title,
    theme: THEME_IDS[theme] ?? fail(`unit ${number}: unknown theme "${theme}"`),
    primaryGrammarTarget: grammar,
    l1TransferFocus: transfer,
  });
}
if (master.size !== 48) fail(`master unit map: expected 48 rows, parsed ${master.size}`);

// ── per-unit detail pages ───────────────────────────────────────────────────────
const bullet = (text, label) => {
  const m = text.match(new RegExp(`^- \\*\\*${label}:\\*\\* (.+)$`, 'm'));
  return m ? m[1].trim() : null;
};

/** A "| Key | Value |" row from the language-focus table. */
const strandRow = (text, key) => {
  const m = text.match(new RegExp(`^\\s*\\| ${key} \\| (.+?) \\|\\s*$`, 'm'));
  return m ? m[1].trim() : null;
};

const units = [];
for (const file of readdirSync('docs/programme/units').sort()) {
  const path = `docs/programme/units/${file}`;
  const text = readFileSync(path, 'utf8');

  const heading = text.match(/^# Unit (\d+) — (.+)$/m);
  if (!heading) { fail(`${path}: no "# Unit N — Title" heading`); continue; }
  const id = Number(heading[1]);

  const base = master.get(id);
  if (!base) { fail(`${path}: unit ${id} is not in the master unit map`); continue; }

  // Lesson sequence: rows are "| N | Archetype name | Target |" for N = 1..8.
  const lessons = [];
  for (const [, n, name, target] of text.matchAll(/^\s*\| ([1-8]) \| (.+?) \| (.+?) \|\s*$/gm)) {
    const position = Number(n);
    const archetypeId = akaToId.get(name.trim());
    if (archetypeId === undefined) {
      fail(`${path}: lesson ${position} names an unknown archetype "${name.trim()}"`);
    } else if (archetypeId !== position) {
      fail(`${path}: lesson ${position} is "${name.trim()}", which is archetype ${archetypeId}`);
    }
    lessons.push({ lesson: position, archetype: archetypeId ?? null, target: target.trim() });
  }
  if (lessons.length !== 8) fail(`${path}: expected 8 lessons, parsed ${lessons.length}`);

  units.push({
    id,
    level: base.level,
    term: base.term,
    title: base.title,
    theme: base.theme,
    canDoFocus: bullet(text, 'Can-do focus') ?? fail(`${path}: no can-do focus`),
    primaryGrammarTarget: base.primaryGrammarTarget,
    languageFocus: {
      grammar: strandRow(text, 'Grammar'),
      lexis: strandRow(text, 'Lexis'),
      phonology: strandRow(text, 'Phonology'),
      discourse: strandRow(text, 'Discourse'),
    },
    l1TransferFocus: base.l1TransferFocus,
    l1TransferTreated: bullet(text, 'L1 transfer treated'),
    lessons,
    portfolioPiece: bullet(text, 'Portfolio piece'),
    informalInputBridge: bullet(text, 'Informal-input bridge'),
    source: path,
  });
}

units.sort((a, b) => a.id - b.id);
if (units.length !== 48) fail(`expected 48 unit pages, parsed ${units.length}`);

// ── L1 transfer curriculum map ──────────────────────────────────────────────────
// | # | Pain point | Primary unit | Revisited at |
const appendixA = readFileSync('docs/programme/appendices/l1-transfer.md', 'utf8');
const UNIT_REF = /\b(?:A2|B1|B2|C1) Unit (\d+)/g;
const painPoints = [];
for (const line of appendixA.split('\n')) {
  const cells = line.split('|').map((c) => c.trim());
  if (cells.length !== 6) continue;
  const [, number, painPoint, primary, revisited] = cells;
  if (!/^\d+$/.test(number)) continue;
  painPoints.push({
    id: Number(number),
    painPoint: painPoint.replace(/\*/g, ''),
    primaryUnits: [...primary.matchAll(UNIT_REF)].map((m) => Number(m[1])),
    revisitUnits: [...revisited.matchAll(UNIT_REF)].map((m) => Number(m[1])),
    primaryRaw: primary,
    revisitedRaw: revisited,
  });
}
if (painPoints.length !== 12) fail(`L1 transfer map: expected 12 pain points, parsed ${painPoints.length}`);

// ── outputs ─────────────────────────────────────────────────────────────────────
if (errors.length) {
  console.error(`✗ ${errors.length} problem(s) extracting the programme:`);
  for (const e of errors) console.error(`    ${e}`);
  process.exit(1);
}

mkdirSync('data/programme', { recursive: true });
const write = (p, v) => writeFileSync(p, JSON.stringify(v, null, 2) + '\n');

write('data/programme/units.json', {
  programme: 'EwP flagship — A2 to C1',
  levels: ['A2', 'B1', 'B2', 'C1'],
  termsPerLevel: 3,
  unitsPerTerm: 4,
  lessonsPerUnit: 8,
  totalLessons: units.length * 8,
  units,
});
write('data/programme/l1-transfer.json', painPoints);

const byLevel = Object.fromEntries(
  ['A2', 'B1', 'B2', 'C1'].map((l) => [l, units.filter((u) => u.level === l).length]),
);
console.log(
  `✓ extracted ${units.length} units (${JSON.stringify(byLevel)}) · ` +
    `${units.length * 8} lessons · ${painPoints.length} L1 transfer pain points`,
);
