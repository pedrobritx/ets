#!/usr/bin/env node
/**
 * One-shot: build tools/rename-map.json from the original Notion export filenames.
 *
 * Notion exports every page as "<Page Title> <32-hex-page-id>.md" and writes internal
 * links as "<Parent%20Title>/<Child%20Title>%20<32-hex-page-id>.md". The page id is the
 * only stable key across both forms, so the map is keyed by page id.
 *
 * Run from the repo root BEFORE the git mv pass:
 *     node tools/build-rename-map.mjs
 */
import { readdirSync, writeFileSync } from 'node:fs';

const PAGE_ID = /\s([0-9a-f]{32})\.md$/;

/** Title-keyed destinations for everything that is not a numbered unit. */
const EXPLICIT = {
  // ── Body B — the canonical framework
  'efll-framework-v2-spec': 'docs/framework/efll-v2-spec.md',
  'lesson-framework': 'app/lesson-framework.jsx',

  // ── Body C — the A2→C1 programme
  'Course Syllabus': 'docs/programme/syllabus.md',
  'Bridge term — Cambridge B2 First': 'docs/programme/bridge-b2-first.md',
  'Bridge term — Cambridge C1 Advanced': 'docs/programme/bridge-c1-advanced.md',
  'Appendix A — L1 transfer curriculum map': 'docs/programme/appendices/l1-transfer.md',
  'Appendix B — Assessment timeline': 'docs/programme/appendices/assessment-timeline.md',
  'Appendix C — Vocabulary band progression': 'docs/programme/appendices/vocabulary-bands.md',

  // ── Body A — platform specifications
  'Educational Domain Model (EDM)': 'docs/platform/educational-domain-model.md',
  'Knowledge Graph Specification (KGS)': 'docs/platform/knowledge-graph.md',
  'Pedagogical Pattern Library (PPL) Specification': 'docs/platform/pedagogical-pattern-library.md',
  'Activity Library Specification (ALS)': 'docs/platform/activity-library.md',
  'Assessment Schema Specification (ASS)': 'docs/platform/assessment-schema.md',
  'Resource Catalog Specification (RCS)': 'docs/platform/resource-catalog.md',
  'Student Competency Model (SCM) Specification': 'docs/platform/student-competency-model.md',
  'AI Prompt Library Specification (APL)': 'docs/platform/ai-prompt-library.md',
  'Renderer Specifications': 'docs/platform/renderers.md',
  'Evaluation & Benchmark Suite Specification (EBS)': 'docs/platform/evaluation-benchmark-suite.md',
  'Architecture': 'docs/platform/architecture.md',
  'Automation': 'docs/platform/automation.md',
  'Knowledge Base': 'docs/platform/knowledge-base.md',
  'Roadmap': 'docs/platform/roadmap.md',
  'MVP v1 — AI Teacher Assistant': 'docs/platform/mvp-v1.md',

  // Superseded by the merged docs/platform/canonical-lesson-model.md — see CANON.md D4
  'Canonical Lesson Model (CLM)': 'docs/platform/superseded/clm-philosophy.md',
  'Canonical Lesson Model Specification': 'docs/platform/superseded/clm-specification.md',

  // ── Body D — research foundation
  'sla-esl-research-reference': 'docs/research/sla-reference.md',
  'Annotated Bibliography for ELT, SLA, and English-L': 'docs/research/annotated-bibliography.md',
  'SLA ESL Research, Thesis Framework & Lesson Framew': 'docs/research/thesis-framework.md',

  // ── Notes: idea stubs kept as-is, plus provenance and the misfiled page
  'English Teaching System': 'docs/notes/original-notion-index.md',
  'Project Source Artifact': 'docs/notes/misfiled-bsdl-runtime-vision.md',
  'Teaching Knowledge Base': 'docs/notes/teaching-knowledge-base.md',
  'Grammar Ontology': 'docs/notes/grammar-ontology.md',
  'Vocabulary Ontology': 'docs/notes/vocabulary-ontology.md',
  'Error Corpus': 'docs/notes/error-corpus.md',
  'Teaching Strategy Library': 'docs/notes/teaching-strategy-library.md',
  'Rich Resource Metadata': 'docs/notes/rich-resource-metadata.md',
  'CEFR Knowledge Graph': 'docs/notes/cefr-knowledge-graph.md',
  'Corpus of Real Lessons': 'docs/notes/corpus-of-real-lessons.md',
  'Assessment Item Bank': 'docs/notes/assessment-item-bank.md',
  'Student Model Dynamics': 'docs/notes/student-model-dynamics.md',
  'Teaching Decision Engine': 'docs/notes/teaching-decision-engine.md',
  'Evidence Base': 'docs/notes/evidence-base.md',
};

/** "Unit 13 — Who I'm Becoming (Identity & Belonging, " → docs/programme/units/unit-13-who-im-becoming.md */
function unitDestination(title) {
  const m = title.match(/^Unit (\d+) — (.+)$/);
  if (!m) return null;
  const number = String(m[1]).padStart(2, '0');
  const slug = m[2]
    .replace(/\(.*$/, '')            // drop the trailing "(Theme, Nth appearance" fragment
    .trim()
    .toLowerCase()
    .replace(/['’]/g, '')            // who i'm → whoim
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `docs/programme/units/unit-${number}-${slug}.md`;
}

const map = {};
const unmapped = [];

for (const file of readdirSync('.')) {
  if (!file.endsWith('.md') || file === 'README.md') continue;
  const m = file.match(PAGE_ID);
  if (!m) { unmapped.push(file); continue; }
  const pageId = m[1];
  const title = file.slice(0, m.index);
  const to = EXPLICIT[title] ?? unitDestination(title);
  if (!to) { unmapped.push(file); continue; }
  map[pageId] = { from: file, to, title };
}

if (unmapped.length) {
  console.error(`✗ ${unmapped.length} file(s) had no destination:`);
  for (const f of unmapped) console.error(`    ${f}`);
  process.exit(1);
}

const sorted = Object.fromEntries(
  Object.entries(map).sort(([, a], [, b]) => a.to.localeCompare(b.to)),
);
writeFileSync('tools/rename-map.json', JSON.stringify(sorted, null, 2) + '\n');

const destinations = new Set(Object.values(sorted).map((e) => e.to));
if (destinations.size !== Object.keys(sorted).length) {
  console.error('✗ duplicate destination paths — refusing to write a lossy map');
  process.exit(1);
}
console.log(`✓ tools/rename-map.json — ${Object.keys(sorted).length} pages mapped`);
