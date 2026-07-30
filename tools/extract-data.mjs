#!/usr/bin/env node
/**
 * Extract the EFLL framework data out of app/lesson-framework.jsx into data/*.json.
 *
 * The framework originally existed only as constants inside a single 2,759-line React
 * component — including the 252-prompt library, which is the most labour-intensive asset in
 * the project and is not cheaply regenerable. This script lifts those constants into JSON so
 * they can be schema-validated, diffed, and imported by any consumer. See CANON.md D8.
 *
 * Extraction is done by rewriting the declarations into a temporary ES module and importing
 * it, rather than by pattern-matching the literals: the source is JavaScript, so let
 * JavaScript parse it.
 *
 *     node tools/extract-data.mjs
 *
 * Idempotent. Safe to re-run; it overwrites its own outputs and nothing else.
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname } from 'node:path';

const SOURCE = 'app/lesson-framework.jsx';
const TEMP = 'tools/.extracted-constants.mjs';
const WANTED = ['THEMES', 'LEVELS', 'MACRO', 'PHASES', 'ARCHETYPES', 'EXAMPLES'];

/**
 * Archetype names from the Course Syllabus, positionally aligned to the timing-bearing
 * names in the component. CANON.md D2 makes position the canonical identity and keeps both
 * vocabularies resolvable. Do not reorder — index is meaning.
 */
const ARCHETYPE_AKA = [
  'Introduction & Diagnostic',
  'Input-Rich Discovery',
  'First Form Focus',
  'Midpoint Consolidation',
  'Pushed Output',
  'Form Refinement',
  'Productive Stretch',
  'Synthesis & Assessment',
];

const source = readFileSync(SOURCE, 'utf8');

/** Source text of `const NAME = <literal>;`, found by balancing brackets rather than regex. */
function declarationBody(name) {
  const start = source.indexOf(`const ${name} = `);
  if (start === -1) throw new Error(`${SOURCE}: no declaration of ${name}`);
  let i = source.indexOf('=', start) + 1;
  while (/\s/.test(source[i])) i++;

  let depth = 0;
  let inString = null;
  const from = i;
  for (; i < source.length; i++) {
    const ch = source[i];
    if (inString) {
      if (ch === '\\') i++;
      else if (ch === inString) inString = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') { inString = ch; continue; }
    if (ch === '{' || ch === '[') depth++;
    else if (ch === '}' || ch === ']') {
      depth--;
      if (depth === 0) return source.slice(from, i + 1);
    }
  }
  throw new Error(`${SOURCE}: unbalanced literal in ${name}`);
}

// Icons are a presentation concern and are dropped: the Educational Domain Model requires
// canonical data to carry no layout information. The app keeps its own icon map keyed by id.
const declarations = WANTED.map(
  (name) => `export const ${name} = ${declarationBody(name).replace(/\n?\s*icon:\s*\w+,/g, '')};`,
).join('\n\n');

mkdirSync(dirname(TEMP), { recursive: true });
writeFileSync(TEMP, declarations + '\n');

let constants;
try {
  constants = await import(`../${TEMP}?t=${Date.now()}`);
} finally {
  rmSync(TEMP, { force: true });
}
const { THEMES, LEVELS, MACRO, PHASES, ARCHETYPES, EXAMPLES } = constants;

const write = (path, value) => {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(value, null, 2) + '\n');
};

const STRAND_KEYS = { i: 'meaningFocusedInput', o: 'meaningFocusedOutput', l: 'languageFocusedLearning', f: 'fluencyDevelopment' };

// ── themes ──────────────────────────────────────────────────────────────────────
write('data/themes.json', THEMES.map(({ id, name, num }) => ({ id, name, numeral: num })));

// ── levels, with Nation's four strands as named hours per 60-hour block (CANON.md D3) ──
write(
  'data/levels.json',
  LEVELS.map(({ id, name, desc, hours }) => ({
    id,
    name,
    description: desc,
    blockHours: 60,
    strandHours: Object.fromEntries(Object.entries(STRAND_KEYS).map(([k, v]) => [v, hours[k]])),
  })),
);

// ── the 7-phase micro template ──────────────────────────────────────────────────
write(
  'data/phases.json',
  PHASES.map(({ id, name, time, purpose, sla, activities }) => ({
    id,
    name,
    nominalTime: time,
    purpose,
    slaGrounding: sla,
    activities: activities.map(({ name: n, best, sla: s }) => ({ name: n, bestFor: best, slaGrounding: s })),
  })),
);

// ── the 8 archetypes (CANON.md D2: positional identity, both name sets retained) ──
write(
  'data/archetypes.json',
  ARCHETYPES.map(({ id, name, focus, times }) => ({
    id,
    name,
    aka: ARCHETYPE_AKA[id - 1],
    focus,
    phaseMinutes: times,
    totalMinutes: times.reduce((a, b) => a + b, 0),
  })),
);

// ── the 36-cell macro grid ──────────────────────────────────────────────────────
write(
  'data/macro-grid.json',
  LEVELS.flatMap(({ id: level }) =>
    THEMES.map(({ id: theme }) => ({
      level,
      theme,
      canDo: MACRO[level][theme].cando,
      informalInputBridge: MACRO[level][theme].bridge,
    })),
  ),
);

// ── the 252-prompt library, one file per level/theme cell ───────────────────────
let promptCount = 0;
for (const { id: level } of LEVELS) {
  for (const { id: theme } of THEMES) {
    const cell = EXAMPLES[level][theme];
    const prompts = PHASES.map(({ id }) => {
      promptCount++;
      return { phase: id, prompt: cell[id] };
    });
    write(`data/prompts/${level}/${theme}.json`, { level, theme, prompts });
  }
}

console.log(
  `✓ extracted ${THEMES.length} themes · ${LEVELS.length} levels · ${PHASES.length} phases · ` +
    `${ARCHETYPES.length} archetypes · ${LEVELS.length * THEMES.length} macro cells · ${promptCount} prompts`,
);
