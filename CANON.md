# CANON

**Status:** Normative · **Version:** 1.0 · **Last updated:** 2026-07-30

This document resolves the contradictions that accumulated across the source material.
The English Teaching System grew out of several independent working sessions, each of
which produced internally coherent documents that disagreed with the others. None of them
cross-referenced the rest, so the disagreements were invisible until the whole corpus was
read end to end.

**Where any document in this repository conflicts with this one, this one wins.** Superseded
material is retained rather than deleted, annotated with a pointer back to the decision that
retired it, so the reasoning stays auditable.

---

## Layer map

Four bodies of work, related but not interchangeable. Confusing them is what produced most
of the contradictions below.

| Layer | What it is | Lives in | Scope |
|---|---|---|---|
| **Framework** | The EFLL pedagogical framework — themes, phases, archetypes, strands, prompts | `docs/framework/`, `data/` | A1–C2 |
| **Programme** | One concrete course built on the framework: the EwP flagship syllabus | `docs/programme/` | A2→C1, 48 units |
| **Platform** | Longer-horizon software specifications for a teaching system | `docs/platform/` | Aspirational |
| **Research** | The SLA/ELT evidence base and the thesis framework | `docs/research/` | Reference |

The Framework is canonical pedagogy. The Programme is an *instance* of it. The Platform
describes software that does not exist yet. The Research grounds the first two and must not
be treated as specification.

---

## D1 — The 7-phase EFLL template is the canonical pedagogy

**The contradiction.** Three incompatible answers to "what is the shape of a lesson?"

- `docs/platform/mvp-v1.md` — "PPP by default, with support for TBLT or ESA later."
- `docs/platform/pedagogical-pattern-library.md` — explicitly methodology-neutral; treats
  PPP, ESA, TBLT, CLT, Dogme and the Lexical Approach as interchangeable peers.
- `docs/framework/` and `docs/programme/` — a specific research-grounded 7-phase hybrid
  that is not PPP and is not neutral.

A fourth exists outside this repository: the `ewp-lesson-pack` skill runs a 10-stage flow
(Goal · Context · Input · Noticing · Controlled practice · Pair work · Checking · Production ·
Feedback · Homework).

**Resolution.** The 7-phase template is canon:

| # | Phase | Minutes (nominal) | SLA grounding |
|---|---|---|---|
| 1 | Warm-up & Schema Activation | 5–8 | Krashen (affective filter); schema theory |
| 2 | Input & Noticing | 10–12 | Krashen (comprehensible input); Schmidt (noticing) |
| 3 | Focus on Form | 8–10 | Ellis (explicit instruction); Lantolf (concept-based) |
| 4 | Controlled Practice | 8–10 | Swain (hypothesis testing); DeKeyser (automatization) |
| 5 | Communicative Task | 12–15 | Ellis (TBLT); Long (interaction) |
| 6 | Feedback & Reflection | 5–7 | Lyster & Ranta; Aljaafreh & Lantolf (ZPD) |
| 7 | Informal-Input Bridge | 3–5 | Schmidt; Nation (strand 1); Norton (investment) |

Consequences:

- **PPP, ESA, TBLT, CLT, Dogme, Lexical** remain in the Pedagogical Pattern Library as
  patterns available for comparison, adaptation, and teacher training. None is the default.
  The library's methodology-neutral *architecture* is preserved; its implied neutrality about
  *which pattern this project teaches with* is not.
- **The 10-stage EwP flow is a delivery profile**, not a rival pedagogy. It is the shape the
  7 phases take in an online 1-to-1 session where checking and answer-reveal need their own
  screen-shared stages. Mapping: stage 1 → phase 1 framing; 2 → phase 1; 3–4 → phase 2;
  5 → phase 4 (with phase 3 preceding it as noticing-to-rule); 6 → phase 4/5 boundary;
  7 → phase 6; 8 → phase 5; 9 → phase 6; 10 → phase 7.
- `docs/platform/mvp-v1.md`'s "PPP by default" is **withdrawn**.

**Why.** The 7-phase template is the only one of the four that is (a) grounded phase by phase
in named research, (b) already implemented in working software, (c) already carried through a
48-unit syllabus, and (d) already encoded in the `lesson-composer` skill. The others are
either a passing default in a planning sketch, or a deliberate abstention from choosing.

---

## D2 — Archetype identity is positional, not nominal

**The contradiction.** Two archetype name sets, and the newer one has no timing data.

`docs/research/thesis-framework.md` and `app/lesson-framework.jsx` agree on eight archetypes
*with* per-phase minute budgets. `docs/programme/syllabus.md` uses five different names for
positions 2, 5, 6, 7 and 8, carries no minute budgets, and heads a table of eight rows with
the words "Seven archetypes that structure every 8-lesson unit."

This blocks work: `docs/framework/efll-v2-spec.md` §6 derives which handout tier to render
(`note` / `brief` / `full`) from `ARCHETYPES[n].times[phase]`. Without the budgets there is no
tier.

**Resolution.** Canonical identity is the **position in the unit**, `archetype.1` through
`archetype.8`. Both name sets resolve to it — `name` is the timing-bearing set, `aka` is the
syllabus set.

| id | `name` (canonical) | `aka` (syllabus) | `times` P1–P7 | Σ |
|---|---|---|---|---|
| 1 | Introduction & Diagnostic | Introduction & Diagnostic | 10 · 15 · 5 · 8 · 10 · 7 · 5 | 60 |
| 2 | Input Saturation | Input-Rich Discovery | 5 · 18 · 8 · 10 · 10 · 5 · 4 | 60 |
| 3 | First Form Focus | First Form Focus | 6 · 10 · 14 · 12 · 10 · 5 · 3 | 60 |
| 4 | Midpoint Consolidation | Midpoint Consolidation | 6 · 10 · 10 · 10 · 14 · 6 · 4 | 60 |
| 5 | Productive Stretch | Pushed Output | 5 · 8 · 8 · 12 · 18 · 6 · 3 | 60 |
| 6 | Second Form Focus | Form Refinement | 6 · 10 · 12 · 10 · 14 · 5 · 3 | 60 |
| 7 | Performance Rehearsal | Productive Stretch | 5 · 8 · 6 · 10 · 20 · 7 · 4 | 60 |
| 8 | Unit Task & Reflection | Synthesis & Assessment | 5 · 5 · 4 · 8 · 25 · 10 · 3 | 60 |

> ⚠ **Name collision — do not match archetypes by name.** "Productive Stretch" is the
> canonical name of **archetype 5** and simultaneously the syllabus name for **archetype 7**.
> Any code or person resolving archetypes by string will silently mis-assign a lesson with a
> 20-minute Phase 5 to a slot budgeted for 18, or vice versa. Resolve by `id`.

The "Seven archetypes" heading is a counting error and reads **eight**.

**Why not adopt the syllabus names, which describe the pedagogy better?** They arguably do —
"Pushed Output" is a more honest label than "Productive Stretch", and "Synthesis & Assessment"
beats "Unit Task & Reflection". But the timing-bearing names are the ones in the code, in the
252-prompt library keys, and in the `lesson-composer` skill. Renaming is a cosmetic change
that can be made later by editing one `name` field per archetype; the `aka` field means
nothing is lost in the meantime. Positional IDs make the choice reversible, which is the
point.

---

## D3 — Strand budgets come from the per-level hour allocation

**The contradiction.** Three different accounts of how Nation's four strands are budgeted.

1. `app/lesson-framework.jsx` (`LEVELS`) and `docs/research/thesis-framework.md` Part IV give
   per-level hours per 60-hour block.
2. `docs/programme/syllabus.md` overview states a flat 25% per strand per unit.
3. The same file's per-level overviews then give percentages that match neither (1) nor (2).

**Resolution.** The per-level hours are canon. All four strands sum to 60 hours at every level.

| Level | Meaning-focused input | Meaning-focused output | Language-focused learning | Fluency development |
|---|---|---|---|---|
| A1 | 18 h (30%) | 12 h (20%) | 18 h (30%) | 12 h (20%) |
| A2 | 18 h (30%) | 15 h (25%) | 15 h (25%) | 12 h (20%) |
| B1 | 18 h (30%) | 18 h (30%) | 12 h (20%) | 12 h (20%) |
| B2 | 18 h (30%) | 18 h (30%) | 10 h (16.7%) | 14 h (23.3%) |
| C1 | 20 h (33.3%) | 18 h (30%) | 8 h (13.3%) | 14 h (23.3%) |
| C2 | 22 h (36.7%) | 20 h (33.3%) | 4 h (6.7%) | 14 h (23.3%) |

Withdrawn: the flat 25%-per-strand-per-unit claim, and every per-level percentage in the
syllabus level overviews. The shape of the progression they were reaching for — form work
declining and input rising as level increases — is preserved by the canonical table, which
states it more steeply and more precisely.

**Note on granularity.** The budget is a **per-level** allocation across 60 contact hours, not
a per-unit one. Individual units and lessons deviate freely; the archetype sequence within a
unit is precisely how that deviation is organised. An 8-hour unit does not owe 2 hours to each
strand.

---

## D4 — One Canonical Lesson Model

**The contradiction.** Two documents named for the same artifact, roughly 70% overlapping,
structurally incompatible.

- *Canonical Lesson Model (CLM)* — 9 sections; a Notion-block-flavoured document structure
  (`metadata / objectives / language / resources / activities / assessments / homework /
  notes / settings`); strong on rendering profiles, the Lesson Studio, and block lifecycle.
- *Canonical Lesson Model Specification* — 25 sections; an RFC-flavoured structure that adds
  Context, Competencies, an Activity **Graph** rather than a list, Analytics and Extensions;
  carries the validation-rule table, versioning strategy, and renderer contract.

**Resolution.** Merged into [`docs/platform/canonical-lesson-model.md`](docs/platform/canonical-lesson-model.md).
The Specification supplies the normative structure. The philosophy document contributes
Rendering Profiles, the Lesson Studio editing model, and the block lifecycle, carried forward
as explicitly non-normative sections.

Both originals move to `docs/platform/superseded/` with banners. The Specification's §22
validation rules become executable in [`schemas/clm.schema.json`](schemas/clm.schema.json) —
the first machine-readable form of a model this project has described in prose since the
beginning.

---

## D5 — Framework spans A1–C2; the programme spans A2–C1

**The contradiction.** The macro grid and the 252-prompt library cover six levels, A1 through
C2. The Course Syllabus covers four, A2 through C1, in 48 units. Nothing said how they relate,
so it read like one of them was simply wrong.

**Resolution.** Neither is wrong; they are different layers.

- **The framework is A1–C2.** 6 themes × 6 levels = 36 macro cells; 36 × 7 phases = 252
  prompts. This is the reusable grid, and it is complete.
- **The EwP flagship programme is A2→C1.** 4 levels × 3 terms × 4 units × 8 lessons = 384
  lessons, plus two optional Cambridge bridge terms of 32 lessons each. This is one concrete
  course *instantiating* the framework, and it deliberately starts above absolute beginner and
  stops below Mastery, because that is the band the practice actually serves.

Other programmes may be built on the same framework with different level spans. A1 and C2 are
first-class in the framework and simply unused by this programme.

---

## D6 — The BSDL/Runtime document is not part of this project

`Project Source Artifact` describes a declarative language for software-engineering workflows.
It has nothing to do with English teaching; it shared a Notion workspace and rode along in the
export. Moved to [`docs/notes/misfiled-bsdl-runtime-vision.md`](docs/notes/misfiled-bsdl-runtime-vision.md)
with a banner. Its proper home is the BSDL project. Retained, not deleted.

---

## D7 — The MVP is the Compose workspace, not the platform

**The contradiction.** `docs/platform/` specifies roughly 30 first-class entities, an 8-layer
knowledge graph, "thousands" of activities, "hundreds of subcompetencies", 13 renderer output
formats, SCORM/xAPI/LTI interoperability, and 12 quality gates at ≥95%. `docs/platform/mvp-v1.md`
proposes Next.js + Django REST + PostgreSQL with six AI agents as the *minimum*. The only
working software in the project is a single 2,759-line React component using `localStorage`.

**Resolution.** The next thing built is the `/compose` workspace and the Student Handout
artifact specified in [`docs/framework/efll-v2-spec.md`](docs/framework/efll-v2-spec.md) — a
spec whose decisions are already locked, on a stack that already exists.

`docs/platform/` is retained as a **longer-horizon target**, not a build queue. It is genuinely
good architecture and it earns its keep by constraining near-term choices: the Canonical Lesson
Model shape, renderer independence, canonical IDs, and evidence-based competency tracking are
all decisions worth honouring now so that later work does not have to undo them.

`docs/platform/mvp-v1.md` is **not** the MVP and is relabelled accordingly.

---

## D8 — `data/` is the single source of truth for framework data

**The contradiction.** Every platform specification demands canonical IDs, JSON Schema,
semantic versioning, and validation. The repository contained no `.json`, no `.yaml`, and no
schema. The 252 prompts — the single most labour-intensive asset, explicitly noted in the
handoff as not cheaply regenerable — existed only as a constant inside a JSX file. The 48 units
existed only as prose tables.

**Resolution.** `data/` holds the framework as machine-readable JSON, validated against
`schemas/` by `npm run validate`. It was extracted once from `app/lesson-framework.jsx` by
`tools/extract-data.mjs` and is now authoritative; the application imports from `data/` rather
than embedding its own copy.

Prose documents in `docs/framework/` remain the human-readable rationale. Where prose and
`data/` disagree about a value, `data/` wins, because it is the copy that is tested.

---

## Flagged, not resolved

**The BSDL Constitution is not loadable.** The `bsdl` skill's own instructions direct a reader
to `references/CONSTITUTION.md` and `references/ADOPTION_GUIDE.md` before making architecture
or governance decisions, and describe BSDL as supreme over the Britx Software Framework. Only
`SKILL.md` is installed — neither reference file exists. So the document that is supposed to
govern how this repository is structured could not be consulted while structuring it.

Nothing here contradicts what the skill's summary does say. But if the Constitution has
opinions about repository layout, canonical-document conventions, or compliance tiers, this
structure was chosen without them and may need revisiting once the file is available.

---

## Change log

| Version | Date | Change |
|---|---|---|
| 1.0 | 2026-07-30 | Initial reconciliation. D1–D8 resolved; BSDL Constitution gap flagged. |
