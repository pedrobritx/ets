> **Superseded.** This is one of two overlapping Canonical Lesson Model documents in the
> original export. Both are merged into
> [docs/platform/canonical-lesson-model.md](../canonical-lesson-model.md), which is the
> normative specification. This copy supplied the normative structure carried forward there,
> and its §22 validation rules are now executable in
> [schemas/clm.schema.json](../../../schemas/clm.schema.json).
>
> Kept for provenance. Do not cite it as authority. See [CANON.md](../../../CANON.md)
> decision **D4**.

# Canonical Lesson Model Specification

# 1. Purpose

The Canonical Lesson Model defines a vendor-independent, renderer-independent representation of a lesson.

The model SHALL:

- represent one complete lesson
- be human-readable
- be machine-readable
- be AI-editable
- be renderer-independent
- support versioning
- support validation
- support extensions
- remain stable over many years

The CLM SHALL NOT contain presentation information.

---

# 2. Design Principles

## P1

Single Source of Truth

Everything derives from the CLM.

Never from slides.

Never from Word.

Never from PDF.

---

## P2

Renderer Independence

This:

```
Lesson
```

can become

```
Slides

Worksheet

Teacher Guide

PDF

HTML

DOCX

Keynote

PowerPoint

Canva

Markdown

Quiz

LMS Package
```

without changing lesson content.

---

## P3

Composable

Lessons are built from reusable components.

Not paragraphs.

Blocks.

---

## P4

Immutable IDs

Every object receives a UUID.

Never reused.

Never regenerated.

---

## P5

Everything is metadata

Nothing is hidden inside text.

Instead of

```
This activity takes ten minutes.
```

Store

```
duration = 10
```

---

## P6

AI Friendly

Every object should be independently editable.

---

# 3. Document Structure

```
Lesson

├── Header

├── Metadata

├── Context

├── Objectives

├── Competencies

├── Language Focus

├── Resources

├── Activity Graph

├── Assessment

├── Homework

├── Reflection

├── Teacher Notes

├── Rendering Preferences

├── Analytics

├── Extensions
```

---

# 4. Root Object

Every lesson begins with

```
Lesson
```

Required fields

```
id

schemaVersion

lessonVersion

metadata

context

activities
```

Everything else is optional.

---

# 5. Metadata

Purpose

Administrative information.

Never pedagogy.

Contains

```
ID

Version

Author

Created

Modified

Language

License

Source

Repository

Tags
```

---

# 6. Context

Defines

WHO

WHAT

WHERE

WHY

Example

```
Student

Course

Unit

Lesson

CEFR

Duration

Delivery Mode

Online

Hybrid

Face-to-face
```

---

# 7. Objectives

Objectives are atomic.

Never paragraphs.

Each objective contains

```
ID

Description

CEFR

Bloom

Priority

Evidence

Assessment Mapping
```

---

# 8. Competencies

Separate from objectives.

Example

```
Speaking

Interaction

Turn-taking

Negotiation

Pronunciation

Writing

Listening
```

Each competency links to objectives.

---

# 9. Language Focus

Divided into

Grammar

Vocabulary

Pronunciation

Functions

Discourse

Culture

Each category references independent language objects.

---

Grammar object

Contains

```
Concept

Rule

Exceptions

Examples

Prerequisites

Dependencies

CEFR

Frequency

Common Errors
```

---

Vocabulary object

Contains

```
Lemma

POS

Definition

IPA

Frequency

Register

Collocations

Synonyms

Antonyms

Example

CEFR

Status
```

---

# 10. Resources

Resources are never embedded.

Referenced only.

Every resource

```
ID

Type

License

Source

URL

Duration

Language

Transcript

Tags

Accessibility
```

Possible types

```
Video

Audio

Image

Article

Book

Website

Document

Podcast

Interactive

Dataset
```

---

# 11. Activity Graph

The heart.

The lesson is NOT a list.

It is a graph.

```
Warm-up

↓

Presentation

↓

Practice

↓

Production

↓

Reflection
```

is merely one possible graph.

TBLT

ESA

Dogme

all produce different graphs.

---

Each Activity

Contains

```
ID

Type

Phase

Title

Duration

Interaction

Difficulty

Objectives

Resources

Blocks

Outputs

Dependencies
```

---

# 12. Blocks

Activities contain blocks.

Never raw text.

Examples

```
Text

Image

Video

Vocabulary

Grammar

Question

Discussion

Exercise

Roleplay

Table

Diagram

Timeline

Audio

Transcript

Poll

Reflection

Assessment
```

Blocks are the atomic building units of the lesson.

---

# 13. Block Contract

Every block SHALL implement the same interface.

```
Header

Metadata

Content

Properties

Validation

Renderer Hints

Extensions
```

Regardless of block type.

---

Example

DiscussionBlock

```
Prompt

Duration

Grouping

Expected Outcomes

Teacher Notes

Follow-up Questions

Difficulty
```

---

# 14. Assessment

Assessment exists independently.

Activities reference assessments.

Assessment object

Contains

```
ID

Type

Rubric

Questions

Scoring

Feedback

Competencies

Objectives

Passing Criteria
```

---

Question

Contains

```
Question

Options

Correct Answer

Explanation

Difficulty

Bloom

CEFR

Grammar

Vocabulary

Time
```

---

# 15. Homework

Independent object.

Contains

```
Objectives

Activities

Estimated Time

Resources

Submission

Assessment
```

---

# 16. Reflection

Stores

Teacher Reflection

Student Reflection

AI Reflection

Future Recommendations

---

# 17. Teacher Notes

Contains

```
Preparation

Classroom Setup

Warnings

Possible Problems

Alternative Activities

Timing Notes

Differentiation

Fast Finishers

Backup Plan
```

---

# 18. Rendering Preferences

Important.

NOT mandatory.

They are merely hints.

Example

```
Slides

Theme

Dark

Show Animations

Show Images
```

The renderer may ignore them.

---

# 19. Analytics

Stores

Estimated Talk Time

Teacher Talking Time

Student Talking Time

Skill Distribution

Vocabulary Count

Grammar Density

Reading Time

Listening Time

Interaction Balance

Bloom Distribution

CEFR Coverage

---

# 20. Extensions

Every object accepts

```
extensions
```

Example

```
AIConversation

VRActivity

ARSimulation

EscapeRoom

Kahoot

Quizlet
```

without changing the specification.

---

# 21. Relationships

The specification should define explicit references instead of embedding duplicate content:

```
Lesson
│
├── Objectives
│      │
│      └────► Activities
│                   │
│                   └────► Blocks
│
├── Resources
│      │
│      └────► Activities
│
├── Competencies
│      │
│      ├────► Objectives
│      └────► Assessment
│
└── Assessment
       │
       └────► Objectives
```

This keeps the lesson normalized, avoids duplication, and allows analytics to traverse the graph efficiently.

---

# 22. Validation Rules

The specification should define conformance requirements, not just structure.

Examples:

| Rule | Severity |
| --- | --- |
| Every lesson MUST have a unique ID | Error |
| Every activity MUST belong to a phase | Error |
| Every objective MUST have a CEFR level | Error |
| Every assessment MUST reference at least one objective | Error |
| Every resource SHOULD specify a license | Warning |
| Activity durations SHOULD sum to lesson duration | Warning |
| Every vocabulary item SHOULD include CEFR metadata | Warning |

---

# 23. Versioning Strategy

Treat the CLM as a public protocol.

- Semantic Versioning (`MAJOR.MINOR.PATCH`)
- Schema version independent from lesson version
- Forward-compatible extensions
- Migration scripts between schema versions
- JSON Schema published for every released version
- Deprecated fields retained for at least one major version

---

# 24. Renderer Contract

Every renderer (Slides, Worksheet, PDF, HTML, DOCX, LMS package, etc.) implements the same interface:

```
Input:
    Valid Canonical Lesson Model

↓

Validation

↓

Transformation

↓

Layout

↓

Export

↓

Artifact
```

Renderers **must never modify the CLM**. They are pure functions: given the same lesson and renderer configuration, they should always produce the same output.

---

# 25. Future-Proofing

The most important architectural decision is to separate three layers permanently:

```
Pedagogy Layer
    ↓
Canonical Lesson Model
    ↓
Presentation Layer
```

- The **Pedagogy Layer** decides *what* should be taught.
- The **Canonical Lesson Model** describes *what the lesson is*.
- The **Presentation Layer** decides *how that lesson is experienced* (slides, worksheet, PDF, LMS, app, mobile, etc.).