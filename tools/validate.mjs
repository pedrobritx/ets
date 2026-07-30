#!/usr/bin/env node
/**
 * Validate everything under data/ against schemas/, then check the cross-file invariants
 * that JSON Schema cannot express on its own.
 *
 * The specifications in docs/platform/ have always demanded canonical ids, schema
 * conformance, and validation rules. This is where those demands become executable
 * (CANON.md D8). Errors fail the run; warnings are reported and do not.
 *
 *     npm run validate
 */
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';

const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);

const errors = [];
const warnings = [];
const notes = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

const read = (p) => JSON.parse(readFileSync(p, 'utf8'));
const files = (dir, ext = '.json') =>
  existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(ext)).sort() : [];

// ── load schemas ────────────────────────────────────────────────────────────────
for (const file of files('schemas')) ajv.addSchema(read(join('schemas', file)));

const BASE = 'https://github.com/pedrobritx/ets/schemas/';
const compile = (ref) => {
  const validate = ajv.getSchema(ref);
  if (!validate) throw new Error(`cannot resolve schema ${ref}`);
  return validate;
};

function checkAgainst(ref, path, data) {
  const validate = compile(ref);
  if (validate(data)) return true;
  for (const e of validate.errors ?? []) {
    err(path, `${e.instancePath || '/'} ${e.message}${e.params?.allowedValues ? ` (${e.params.allowedValues.join(', ')})` : ''}`);
  }
  return false;
}

// ── framework layer ─────────────────────────────────────────────────────────────
const themes = read('data/themes.json');
const levels = read('data/levels.json');
const phases = read('data/phases.json');
const archetypes = read('data/archetypes.json');
const macroGrid = read('data/macro-grid.json');

checkAgainst(`${BASE}framework.schema.json#/$defs/themes`, 'data/themes.json', themes);
checkAgainst(`${BASE}framework.schema.json#/$defs/levels`, 'data/levels.json', levels);
checkAgainst(`${BASE}framework.schema.json#/$defs/phases`, 'data/phases.json', phases);
checkAgainst(`${BASE}framework.schema.json#/$defs/archetypes`, 'data/archetypes.json', archetypes);
checkAgainst(`${BASE}framework.schema.json#/$defs/macroGrid`, 'data/macro-grid.json', macroGrid);

const themeIds = themes.map((t) => t.id);
const levelIds = levels.map((l) => l.id);
const phaseIds = phases.map((p) => p.id);

// Archetype minute budgets are load-bearing: efll-v2-spec §6 derives the handout tier from
// them, so a budget that does not sum to 60 silently mis-tiers every handout in that slot.
for (const a of archetypes) {
  const sum = a.phaseMinutes.reduce((x, y) => x + y, 0);
  if (sum !== 60) err('data/archetypes.json', `archetype ${a.id} (${a.name}) sums to ${sum} min, expected 60`);
  if (sum !== a.totalMinutes) err('data/archetypes.json', `archetype ${a.id} totalMinutes ${a.totalMinutes} ≠ phaseMinutes sum ${sum}`);
  if (a.phaseMinutes.length !== phases.length) {
    err('data/archetypes.json', `archetype ${a.id} has ${a.phaseMinutes.length} phase budgets, expected ${phases.length}`);
  }
}
const archetypeIds = archetypes.map((a) => a.id);
if (new Set(archetypeIds).size !== 8 || Math.min(...archetypeIds) !== 1 || Math.max(...archetypeIds) !== 8) {
  err('data/archetypes.json', 'ids must be exactly 1–8, each once');
}
// CANON.md D2 warns that "Productive Stretch" is both a canonical name and a different
// archetype's aka. Surface every such collision so nobody resolves archetypes by string.
const nameOwner = new Map(archetypes.map((a) => [a.name, a.id]));
for (const a of archetypes) {
  const clash = nameOwner.get(a.aka);
  if (clash !== undefined && clash !== a.id) {
    notes.push(`archetype ${a.id} aka "${a.aka}" is also the canonical name of archetype ${clash} — resolve archetypes by id, never by name (CANON.md D2)`);
  }
}

for (const l of levels) {
  const sum = Object.values(l.strandHours).reduce((x, y) => x + y, 0);
  if (sum !== l.blockHours) {
    err('data/levels.json', `${l.id} strand hours sum to ${sum}, expected blockHours ${l.blockHours}`);
  }
}

if (new Set(phaseIds).size !== 7 || Math.min(...phaseIds) !== 1 || Math.max(...phaseIds) !== 7) {
  err('data/phases.json', 'ids must be exactly 1–7, each once');
}

// ── macro grid completeness ─────────────────────────────────────────────────────
const seenCells = new Set();
for (const cell of macroGrid) {
  const key = `${cell.level}/${cell.theme}`;
  if (seenCells.has(key)) err('data/macro-grid.json', `duplicate cell ${key}`);
  seenCells.add(key);
  if (!levelIds.includes(cell.level)) err('data/macro-grid.json', `${key}: unknown level`);
  if (!themeIds.includes(cell.theme)) err('data/macro-grid.json', `${key}: unknown theme`);
}
for (const level of levelIds) {
  for (const theme of themeIds) {
    if (!seenCells.has(`${level}/${theme}`)) err('data/macro-grid.json', `missing cell ${level}/${theme}`);
  }
}

// ── the 252-prompt library ──────────────────────────────────────────────────────
let promptTotal = 0;
for (const level of levelIds) {
  const dir = `data/prompts/${level}`;
  if (!existsSync(dir)) { err('data/prompts', `missing directory for level ${level}`); continue; }
  for (const theme of themeIds) {
    const path = `${dir}/${theme}.json`;
    if (!existsSync(path)) { err('data/prompts', `missing ${path}`); continue; }
    const cell = read(path);
    checkAgainst(`${BASE}framework.schema.json#/$defs/promptCell`, path, cell);
    if (cell.level !== level || cell.theme !== theme) {
      err(path, `declares ${cell.level}/${cell.theme} but is filed under ${level}/${theme}`);
    }
    const covered = new Set(cell.prompts.map((p) => p.phase));
    for (const id of phaseIds) if (!covered.has(id)) err(path, `no prompt for phase ${id}`);
    const texts = new Set(cell.prompts.map((p) => p.prompt));
    if (texts.size !== cell.prompts.length) warn(path, 'two phases share the same prompt text');
    promptTotal += cell.prompts.length;
  }
}
const expectedPrompts = levelIds.length * themeIds.length * phaseIds.length;
if (promptTotal !== expectedPrompts) {
  err('data/prompts', `${promptTotal} prompts, expected ${expectedPrompts} (${levelIds.length} levels × ${themeIds.length} themes × ${phaseIds.length} phases)`);
}

// ── programme layer ─────────────────────────────────────────────────────────────
const programme = read('data/programme/units.json');
const l1Transfer = read('data/programme/l1-transfer.json');
const timeline = read('data/programme/assessment-timeline.json');

checkAgainst(`${BASE}programme.schema.json#/$defs/units`, 'data/programme/units.json', programme);
checkAgainst(`${BASE}programme.schema.json#/$defs/l1Transfer`, 'data/programme/l1-transfer.json', l1Transfer);
checkAgainst(`${BASE}programme.schema.json#/$defs/assessmentTimeline`, 'data/programme/assessment-timeline.json', timeline);

const units = programme.units;
const unitIds = new Set(units.map((u) => u.id));
if (unitIds.size !== units.length) err('data/programme/units.json', 'duplicate unit ids');

const perLevelTerm = new Map();
for (const u of units) {
  if (!levelIds.includes(u.level)) err('data/programme/units.json', `unit ${u.id}: level ${u.level} is not in data/levels.json`);
  if (!themeIds.includes(u.theme)) err('data/programme/units.json', `unit ${u.id}: theme ${u.theme} is not in data/themes.json`);
  if (!programme.levels.includes(u.level)) err('data/programme/units.json', `unit ${u.id}: level ${u.level} is outside the declared programme levels`);

  const key = `${u.level}/T${u.term}`;
  perLevelTerm.set(key, (perLevelTerm.get(key) ?? 0) + 1);

  // Archetype identity is positional (CANON.md D2). Lesson n must be archetype n.
  for (const lesson of u.lessons) {
    if (!archetypeIds.includes(lesson.archetype)) {
      err('data/programme/units.json', `unit ${u.id} lesson ${lesson.lesson}: unknown archetype ${lesson.archetype}`);
    } else if (lesson.archetype !== lesson.lesson) {
      err('data/programme/units.json', `unit ${u.id} lesson ${lesson.lesson} uses archetype ${lesson.archetype}; archetype identity is positional`);
    }
  }
  const positions = u.lessons.map((l) => l.lesson).sort((a, b) => a - b);
  if (positions.join() !== [1, 2, 3, 4, 5, 6, 7, 8].join()) {
    err('data/programme/units.json', `unit ${u.id}: lesson positions are ${positions.join(',')}, expected 1–8`);
  }

  // Every programme unit needs the macro cell for its level and theme to exist, or the
  // framework has nothing to say about it.
  if (!seenCells.has(`${u.level}/${u.theme}`)) {
    err('data/programme/units.json', `unit ${u.id}: no macro-grid cell for ${u.level}/${u.theme}`);
  }
  if (!u.portfolioPiece) warn('data/programme/units.json', `unit ${u.id} has no portfolio piece`);
  if (!u.l1TransferTreated) warn('data/programme/units.json', `unit ${u.id} names no L1 transfer point treated`);
}

for (const level of programme.levels) {
  for (let term = 1; term <= programme.termsPerLevel; term++) {
    const count = perLevelTerm.get(`${level}/T${term}`) ?? 0;
    if (count !== programme.unitsPerTerm) {
      err('data/programme/units.json', `${level} term ${term} has ${count} units, expected ${programme.unitsPerTerm}`);
    }
  }
}
const declaredTotal = units.length * programme.lessonsPerUnit;
if (declaredTotal !== programme.totalLessons) {
  err('data/programme/units.json', `totalLessons ${programme.totalLessons} ≠ ${units.length} units × ${programme.lessonsPerUnit}`);
}

for (const p of l1Transfer) {
  for (const [field, list] of [['primaryUnits', p.primaryUnits], ['revisitUnits', p.revisitUnits]]) {
    for (const id of list) {
      if (!unitIds.has(id)) err('data/programme/l1-transfer.json', `pain point ${p.id} ${field} references unit ${id}, which does not exist`);
    }
  }
}
// A pain point every unit revisits but none treats first is a curriculum gap, not a typo.
const treatedUnits = new Set(l1Transfer.flatMap((p) => p.primaryUnits));
if (treatedUnits.size === 0) err('data/programme/l1-transfer.json', 'no pain point has a primary unit');

// Assessment cadence must agree with the unit arithmetic it describes.
const lessonsPerLevel = (programme.units.length / programme.levels.length) * programme.lessonsPerUnit;
for (const c of timeline.cadence) {
  const implied = lessonsPerLevel / c.everyNLessons;
  if (Number.isInteger(implied) && implied !== c.perLevel) {
    warn('data/programme/assessment-timeline.json', `"${c.type}" claims ${c.perLevel}/level but every ${c.everyNLessons} lessons across ${lessonsPerLevel} implies ${implied}`);
  }
}

// ── Student Handout content ─────────────────────────────────────────────────────
/** Item counts the spec calls for per tier, by phase. Advisory: authoring has latitude. */
const TIER_GUIDANCE = {
  2: { note: [2, 3], brief: [5, 5], full: [7, 7] },
  4: { note: [3, 3], brief: [5, 5], full: [8, 10] },
  6: { note: [3, 3], brief: [4, 4], full: [6, 6] },
};

let contentCells = 0;
const contentRoot = 'data/content';
if (existsSync(contentRoot)) {
  for (const level of readdirSync(contentRoot).sort()) {
    const dir = join(contentRoot, level);
    if (!statSync(dir).isDirectory()) continue;
    for (const file of files(dir)) {
      const path = join(dir, file);
      const cell = read(path);
      contentCells++;
      if (!checkAgainst(`${BASE}handout-content.schema.json`, path, cell)) continue;

      if (cell.level !== level) err(path, `declares level ${cell.level} but is filed under ${level}`);
      if (`${cell.theme}.json` !== file) err(path, `declares theme ${cell.theme} but is filed as ${file}`);
      if (!seenCells.has(`${cell.level}/${cell.theme}`)) {
        err(path, `no macro-grid cell for ${cell.level}/${cell.theme}`);
      }

      const covered = cell.phases.map((p) => p.phase).sort((a, b) => a - b);
      if (covered.join() !== phaseIds.join()) err(path, `covers phases ${covered.join(',')}, expected ${phaseIds.join(',')}`);

      for (const entry of cell.phases) {
        const guidance = TIER_GUIDANCE[entry.phase];
        if (!guidance) continue;
        for (const [tier, [min, max]] of Object.entries(guidance)) {
          const items = entry.handout?.[tier]?.items;
          if (!Array.isArray(items)) continue;
          if (items.length < min || items.length > max) {
            warn(path, `phase ${entry.phase} ${tier} tier has ${items.length} items; the spec calls for ${min === max ? min : `${min}–${max}`}`);
          }
        }
        // Phase 4 and 6 keys are per-item; a key shorter than its tier leaves items unanswered.
        for (const tier of ['note', 'brief', 'full']) {
          const items = entry.handout?.[tier]?.items;
          const key = entry.handout?.answerKey?.[tier];
          if (Array.isArray(items) && Array.isArray(key) && key.length < items.length) {
            warn(path, `phase ${entry.phase} ${tier} tier: ${items.length} items but only ${key.length} answers`);
          }
        }
      }
    }
  }
}

// ── Canonical Lesson Model instances ────────────────────────────────────────────
// The schema itself is compiled above via addSchema; this checks any authored lessons and
// applies the §22 rules that are warnings rather than errors.
const lessonRoot = 'data/lessons';
let lessonCount = 0;
const lessonIds = new Set();
for (const file of files(lessonRoot)) {
  const path = join(lessonRoot, file);
  const lesson = read(path);
  lessonCount++;
  if (!checkAgainst(`${BASE}clm.schema.json`, path, lesson)) continue;

  if (lessonIds.has(lesson.id)) err(path, `lesson id "${lesson.id}" is not unique across the corpus`);
  lessonIds.add(lesson.id);

  const activityMinutes = lesson.activities.reduce((sum, a) => sum + a.duration, 0);
  if (activityMinutes !== lesson.context.duration) {
    warn(path, `activity durations sum to ${activityMinutes} min, lesson duration is ${lesson.context.duration} (CLM §22)`);
  }
  for (const r of lesson.resources ?? []) {
    if (!r.license) warn(path, `resource "${r.id}" specifies no license (CLM §22)`);
  }
  for (const v of lesson.languageFocus?.vocabulary ?? []) {
    if (!v.cefr) warn(path, `vocabulary item "${v.lemma}" has no CEFR metadata (CLM §22)`);
  }
  const activityIds = new Set(lesson.activities.map((a) => a.id));
  for (const a of lesson.activities) {
    for (const dep of a.dependencies ?? []) {
      if (!activityIds.has(dep)) err(path, `activity "${a.id}" depends on "${dep}", which is not in this lesson`);
    }
  }
}
if (lessonCount === 0) notes.push('no Canonical Lesson Model instances yet — schemas/clm.schema.json compiles and is ready for the first authored lesson');

// ── Activity Library entries ────────────────────────────────────────────────────
let activityCount = 0;
for (const file of files('data/activities')) {
  const path = join('data/activities', file);
  const activity = read(path);
  activityCount++;
  if (!checkAgainst(`${BASE}activity.schema.json`, path, activity)) continue;
  if (!activity.slaGrounding) warn(path, `activity "${activity.activityId}" cites no SLA grounding`);
}
if (activityCount === 0) notes.push('no Activity Library entries yet — schemas/activity.schema.json compiles and is ready for the first authored activity');

// ── report ──────────────────────────────────────────────────────────────────────
console.log('Framework');
console.log(`  ${themes.length} themes · ${levels.length} levels · ${phases.length} phases · ${archetypes.length} archetypes`);
console.log(`  ${macroGrid.length} macro cells · ${promptTotal} prompts`);
console.log(`  archetype budgets: ${archetypes.map((a) => a.phaseMinutes.reduce((x, y) => x + y, 0)).join(' ')} min`);
console.log(`  strand budgets:    ${levels.map((l) => Object.values(l.strandHours).reduce((x, y) => x + y, 0)).join(' ')} h`);
console.log('Programme');
console.log(`  ${units.length} units · ${declaredTotal} lessons · ${l1Transfer.length} L1 transfer pain points`);
console.log(`  ${timeline.cadence.length} assessment tiers · ${timeline.vocabularyBands.length} vocabulary bands`);
console.log('Content');
console.log(`  ${contentCells} authored handout cell(s) of ${macroGrid.length} · ${lessonCount} CLM lesson(s) · ${activityCount} activity entry/entries`);

if (notes.length) {
  console.log(`\n${notes.length} note(s):`);
  for (const n of notes) console.log(`  · ${n}`);
}
if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  for (const w of warnings) console.log(`  ! ${w}`);
}
if (errors.length) {
  console.error(`\n${errors.length} error(s):`);
  for (const e of errors) console.error(`  ✗ ${e}`);
  process.exit(1);
}
console.log('\n✓ all data valid');
