# English Teaching System — archived

**This repository is finished. Nothing here is current. Its contents moved to the two
repositories below in July 2026, and this one is read-only.**

ETS was a specifications repository: an export of a Notion workspace containing a lesson
framework, a 48-unit course syllabus, a set of platform designs, and the research behind
all three. It was never an application. Everything it specified now lives with the code
that implements it.

There is also a name problem, which is a good enough reason on its own not to revive this
repository under this name: **ETS** is Educational Testing Service, who administer TOEFL
and the GRE. A language-teaching product is squarely in their trade.

---

## Where everything went

| What was here | Where it is now |
|---|---|
| The lesson framework — themes, phases, archetypes, strand budgets, macro grid | [`efl-lesson-framework`](https://github.com/pedrobritx/efl-lesson-framework) · `src/data/` |
| The 252 teacher prompts, the JSON Schemas, the validator | [`efl-lesson-framework`](https://github.com/pedrobritx/efl-lesson-framework) · `src/data/examples.js`, `schemas/`, `tools/` |
| The research base — SLA reference, annotated bibliography, thesis framework | [`efl-lesson-framework`](https://github.com/pedrobritx/efl-lesson-framework/tree/main/docs/research) · `docs/research/` |
| The pedagogical half of `CANON.md` | [`efl-lesson-framework`](https://github.com/pedrobritx/efl-lesson-framework/blob/main/docs/CANON.md) · `docs/CANON.md` |
| The EwP course — 48 units, A2→C1, syllabus, Cambridge bridge terms | `lexis` · `docs/pedagogy/programme/` *(private)* |
| The platform specifications | `lexis` · `docs/pedagogy/superseded/` *(private)* |
| The platform half of `CANON.md`, and the idea notes | `lexis` · `docs/pedagogy/` *(private)* |

The framework repository is public. Lexis is private — it is the commercial platform.

## What was deliberately not carried over

The `data/` directory here was a JSON mirror of the framework, extracted from an earlier
single-file version of the app. It turned out to be the mistake it was trying to fix: a
second copy of data the application already held, which drifted to 49 activity options
against the app's 60. `src/data/` in the framework repository is now the single source,
validated by its own `npm run validate`, which imports those modules directly rather than
through a generated copy.

Before deletion, every value in the mirror was checked for containment in `src/data/` —
all 252 prompts, all 36 macro grid cells, all 49 activity options, and all 8 archetype
minute budgets are present there, identical after whitespace and smart-quote normalisation.

The migration tooling (`tools/extract-*.mjs`, the Notion page-id rename map) went with it.
It was one-shot: it existed to get a Notion export into a repository, and that job is done.
The generic half of the link checker survives as
[`tools/check-links.mjs`](https://github.com/pedrobritx/efl-lesson-framework/blob/main/tools/check-links.mjs)
in the framework repository, where it now runs in CI.

## Why the split went the way it did

One test decided every file: **if it is true for every teacher, it went to the framework;
if it is true for one teacher's students, it went to Lexis.**

So the seven-phase template, the archetypes, and the evidence base are public and free —
they are the pedagogy, and the framework is only credible if a teacher who will never pay
for anything can read and use it. The 48-unit syllabus is not: that is the course itself,
and it stays with the commercial product.

The reasoning is recorded in full in ADR 0001 in the `lexis` repository.

---

*The full history of this repository is preserved — `git log` still works and nothing was
rewritten. If you are looking for something that was here, it is in one of the two
repositories above; and if it is not, it was a duplicate of something that is.*
