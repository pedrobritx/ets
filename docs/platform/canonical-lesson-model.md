# Canonical Lesson Model

**Status:** Normative · **Schema version:** 0.1.0 · **Last updated:** 2026-07-30
**Schema:** [`schemas/clm.schema.json`](../../schemas/clm.schema.json)
**Supersedes:** [`superseded/clm-specification.md`](superseded/clm-specification.md), [`superseded/clm-philosophy.md`](superseded/clm-philosophy.md) — see [CANON.md](../../CANON.md) D4

---

## 1. Purpose

The Canonical Lesson Model (CLM) is a vendor-independent, renderer-independent representation
of one lesson.

A CLM document **shall**:

- represent exactly one complete lesson
- be human-readable and machine-readable
- be independently editable, object by object
- support versioning, validation, and extension
- remain stable over many years

A CLM document **shall not** contain presentation information. Fonts, colours, slide numbers,
page breaks, and layout belong to renderers. `renderingPreferences` is the single deliberate
exception, and it is advisory: a renderer may ignore it entirely.

**The AI never generates slides. The AI generates a lesson.** Everything else is presentation.

```
                        Pedagogy Layer          decides what should be taught
                              ↓
                  Canonical Lesson Model        describes what the lesson is
                              ↓
                      Presentation Layer        decides how it is experienced
```

Separating these three permanently is the most important architectural decision in the
project. Slides, worksheets, teacher guides, homework, quizzes, PDFs, and LMS packages are all
*computed views* over the same document.

---

## 2. Design principles

**P1 — Single source of truth.** Everything derives from the CLM. Never from slides, never
from a Word file, never from a PDF.

**P2 — Renderer independence.** One lesson becomes slides, worksheet, teacher guide, PDF,
HTML, DOCX, Keynote, PowerPoint, Markdown, quiz, or LMS package without its content changing.

**P3 — Composable.** Lessons are built from reusable blocks, not paragraphs.

**P4 — Immutable ids.** Every object carries an id that is never reused and never regenerated.

**P5 — Everything is metadata.** Nothing is hidden inside prose. Not "this activity takes ten
minutes" but `duration: 10`.

**P6 — Referential, not duplicative.** A lesson referencing `grammar.present-perfect` does not
restate what the present perfect is. The definition lives once, in the knowledge layer.

---

## 3. Document structure

| Section | Required | Purpose |
|---|---|---|
| `id`, `schemaVersion`, `lessonVersion` | ✓ | Identity and versioning |
| `metadata` | ✓ | Administrative information only — never pedagogy |
| `context` | ✓ | Who, what, where, why: CEFR, duration, delivery mode, pattern |
| `objectives` | | Atomic objectives, each with a CEFR level |
| `competencies` | | What the learner will be able to do; links to objectives |
| `languageFocus` | | References to canonical grammar, vocabulary, phonology, functions |
| `resources` | | Referenced by id, never embedded |
| `activities` | ✓ | The activity graph — the heart of the model |
| `assessments` | | Each referencing at least one objective |
| `homework` | | Independent object with its own estimated time |
| `reflection` | | Teacher, student, and AI reflection |
| `teacherNotes` | | Preparation, problems, differentiation, backup plan |
| `renderingPreferences` | | Advisory hints only |
| `analytics` | | Derived metrics; computed, not authored |
| `extensions` | | Namespaced additions requiring no schema change |

Field-level truth lives in [`schemas/clm.schema.json`](../../schemas/clm.schema.json). This
document explains intent; the schema is what runs.

---

## 4. The activity graph

A lesson is **not a list of activities. It is a graph.**

```
Warm-up → Input → Focus on Form → Controlled Practice → Task → Feedback → Bridge
```

is only the most common traversal — the canonical 7-phase EFLL template ([CANON.md](../../CANON.md) D1).
TBLT, ESA, and Dogme produce different graphs over the same model. `dependencies` on each
activity carries the edges; `phase` carries its position in whichever pattern
`context.pattern` names.

Every activity contains **blocks**, never raw text. Every block implements the same interface
regardless of type — header, metadata, content, properties, renderer hints, extensions. That
uniformity is what allows `EscapeRoomBlock`, `PronunciationLabBlock`, or `AIConversationBlock`
to be added later without touching the lesson engine. The engine orchestrates blocks; blocks
encapsulate pedagogy.

---

## 5. Validation

Rules are split by severity, because JSON Schema has no concept of a warning.

**Errors — enforced by [`schemas/clm.schema.json`](../../schemas/clm.schema.json):**

| Rule |
|---|
| Every lesson has an id |
| Every activity belongs to a phase |
| Every objective declares a CEFR level |
| Every assessment references at least one objective |
| Every activity contains at least one block |
| Grammar references match the canonical `grammar.*` id form |

**Errors — enforced by [`tools/validate.mjs`](../../tools/validate.mjs)**, because they are
cross-document: lesson ids are unique across the corpus, and every activity dependency
resolves to an activity in the same lesson.

**Warnings — reported by `tools/validate.mjs`, never fatal:** activity durations should sum to
the lesson duration; every resource should specify a license; every vocabulary item should
carry CEFR metadata.

Run both with `npm run validate`.

---

## 6. Versioning

The CLM is treated as a public protocol.

- Semantic versioning, `MAJOR.MINOR.PATCH`
- `schemaVersion` is independent of `lessonVersion`
- Extensions are forward-compatible
- Deprecated fields are retained for at least one major version
- Every released schema version stays published

A lesson also records the prompts and versions that produced it, in `metadata.generatedWith`,
so any generated lesson can be traced back to what generated it.

---

## 7. Renderer contract

```
Valid CLM → Validation → Transformation → Layout → Export → Artifact
```

Renderers **must never modify the CLM.** They are pure functions: the same lesson plus the
same renderer configuration always produces the same output. See
[`renderers.md`](renderers.md).

---

## Non-normative: rendering profiles

Profiles decide *what appears*; themes decide *how it looks*. Both live outside the CLM.

| | Slides | Worksheet | Teacher guide | Homework | Quiz | Student notes |
|---|---|---|---|---|---|---|
| Objectives | ✓ | ✓ | ✓ | ✓ | ✗ | ✓ |
| Vocabulary | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Grammar notes | ✓ | optional | ✓ | optional | ✗ | ✓ |
| Teacher notes | ✗ | ✗ | ✓ | ✗ | ✗ | ✗ |
| Answer keys | ✗ | teacher edition | ✓ | optional | ✓ | ✗ |
| Timing | ✗ | ✗ | ✓ | ✗ | ✗ | ✗ |

## Non-normative: the Lesson Studio

After generation, the teacher edits the *model*, not a document. Disabling pronunciation in
the objectives updates every renderer at once. Changing the lesson from 90 to 120 minutes
prompts for additional activities rather than stretching existing ones. Changing the pattern
from PPP to TBLT reorganises the activity graph. Changing the level regenerates vocabulary,
examples, and questions.

This is only possible because the lesson is data. It is the practical payoff of the entire
model, and it is the reason no renderer is permitted to write back.

## Non-normative: block lifecycle

Every block, of every type, moves through the same stages:

```
Input → Validation → AI enrichment → Teacher editing → Rendering
```

New block types join by implementing this lifecycle. Nothing else in the system needs to know
they exist.
