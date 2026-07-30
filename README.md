# English Teaching System

A pedagogical framework for adult EFL teaching, a concrete course built on it, and the software
specifications for a system that generates materials from both.

Developed for the Brazilian context — Portuguese-speaking adult learners, translanguaging
permitted, informal digital input treated as curriculum rather than as a supplement.

```
npm install
npm run check      # validate data against schemas, then check documentation links
```

---

## Start here

| If you want to… | Read |
|---|---|
| Know what was decided and why | **[CANON.md](CANON.md)** |
| Understand the pedagogy | [`docs/framework/overview.md`](docs/framework/overview.md) |
| See the course it produced | [`docs/programme/syllabus.md`](docs/programme/syllabus.md) |
| Build the next thing | [`docs/framework/efll-v2-spec.md`](docs/framework/efll-v2-spec.md) |
| Write handout content | [`docs/framework/authoring-guide.md`](docs/framework/authoring-guide.md) |
| Know the eventual architecture | [`docs/platform/canonical-lesson-model.md`](docs/platform/canonical-lesson-model.md) |

**[CANON.md](CANON.md) is normative.** The material here grew out of several independent working
sessions that produced internally coherent documents disagreeing with each other. CANON.md
resolves those conflicts and outranks every other document in the repository.

---

## The four layers

They are related but not interchangeable, and conflating them is what produced most of the
contradictions CANON.md had to resolve.

### Framework — [`docs/framework/`](docs/framework/overview.md)

The **EFLL framework**: canonical pedagogy, spanning A1–C2.

Six durable themes × six CEFR levels gives 36 macro cells, each with can-do statements and a
level-calibrated informal-input bridge naming specific content. A 7-phase 60-minute lesson
template, each phase grounded in named SLA research. Eight lesson archetypes per unit, each
shifting time across the phases and summing to 60 minutes. Nation's four strands budgeted per
level. A 252-prompt library.

### Programme — [`docs/programme/`](docs/programme/syllabus.md)

The **EwP flagship course**: one concrete instance of the framework, A2 → C1.

4 levels × 3 terms × 4 units × 8 lessons = 384 lessons, plus optional Cambridge B2 First and C1
Advanced bridge terms of 32 lessons each. Twelve Brazilian-Portuguese L1 transfer pain points
mapped to the units that treat them. A portfolio-based assessment timeline.

Other programmes could be built on the same framework with a different level span. A1 and C2 are
first-class in the framework and simply unused by this course.

### Platform — [`docs/platform/`](docs/platform/canonical-lesson-model.md)

Software specifications for a system that generates materials from the framework: the Canonical
Lesson Model, a knowledge graph, activity and assessment libraries, a resource catalogue, a
student competency model, a prompt library, renderers, and an evaluation suite.

This is a **longer-horizon target, not a build queue** ([CANON.md](CANON.md) D7). It earns its
keep by constraining near-term choices — renderer independence, canonical ids, evidence-based
competency tracking — so that later work does not have to undo earlier work.

### Research — [`docs/research/`](docs/research/sla-reference.md)

The evidence base: an annotated SLA/ESL reference across twelve themes, a bibliography covering
CEFR, IPA, Cambridge and IELTS in both official and academic sources, and the thesis framework
the pedagogy came out of — *"I Learned English from Netflix"*, on informal digital exposure and
formal instruction in Brazilian EFL.

Grounding, not specification.

---

## Data

Everything the framework asserts numerically lives in [`data/`](data/) as JSON, validated
against [`schemas/`](schemas/). Prose in `docs/` explains; `data/` is what runs. Where they
disagree, `data/` wins ([CANON.md](CANON.md) D8).

| Path | Contents |
|---|---|
| `data/themes.json` · `levels.json` · `phases.json` · `archetypes.json` | The framework's structural constants |
| `data/macro-grid.json` | 36 cells — can-do statements and informal-input bridges |
| `data/prompts/{level}/{theme}.json` | 252 concrete lesson prompts |
| `data/programme/units.json` | 48 units, 384 lessons |
| `data/programme/l1-transfer.json` | 12 pain points mapped to units |
| `data/programme/assessment-timeline.json` | Assessment cadence and vocabulary bands |
| `data/content/{level}/{theme}.json` | Student Handout content — 1 of 36 authored |

`data/` is **generated** from `app/lesson-framework.jsx` and `docs/programme/`. Do not hand-edit
it; edit the source and re-run:

```
npm run extract
```

CI fails if `data/` has drifted from its sources.

### Schemas

[`schemas/clm.schema.json`](schemas/clm.schema.json) is the Canonical Lesson Model v0.1 — the
first executable form of a model the project had described only in prose. The validation rules
its source specification listed as *errors* are enforced structurally; the ones listed as
*warnings* are enforced by [`tools/validate.mjs`](tools/validate.mjs), which also checks the
cross-file invariants JSON Schema cannot express: archetype budgets summing to 60, strand hours
summing to 60, macro-grid completeness, prompt-library completeness, positional archetype
identity across all 384 lessons, and L1-transfer references resolving to real units.

---

## Application

[`app/lesson-framework.jsx`](app/lesson-framework.jsx) is the working reference implementation —
a single React component covering the macro grid, the micro timeline, and a Compose-a-Lesson
builder with Markdown export and print styles.

The next build is the `/compose` workspace and the printable Student Handout specified in
[`docs/framework/efll-v2-spec.md`](docs/framework/efll-v2-spec.md): decisions already locked,
on a stack that already exists. Vite + HashRouter + `localStorage`, static-hostable.

---

## Repository layout

```
CANON.md                  normative decisions — read first
docs/framework/           the EFLL framework (canonical pedagogy)
docs/programme/           the EwP A2→C1 course: syllabus, 48 units, appendices
docs/platform/            platform specifications; superseded/ holds retired drafts
docs/research/            SLA reference, bibliography, thesis framework
docs/notes/               idea stubs and provenance
data/                     generated JSON — the framework as machine-readable data
schemas/                  JSON Schema, including CLM v0.1
tools/                    extractors, validator, link checker
app/                      the React reference implementation
```

Every document here began as a Notion export. Filenames have been normalised, internal links
rewritten, and the whole set reorganised into the four layers above;
[`tools/rename-map.json`](tools/rename-map.json) records the original page ids, and
`docs/notes/original-notion-index.md` preserves the export's original shape.
