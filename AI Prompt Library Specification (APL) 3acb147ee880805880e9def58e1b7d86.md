# AI Prompt Library Specification (APL)

**Version:** 1.0

**Status:** Core Architecture Specification

---

# 1. Purpose

The AI Prompt Library (APL) is the **instructional intelligence layer** of the platform.

It defines:

- every prompt
- every prompt template
- every system instruction
- every validation rule
- every expected output
- every input schema
- every prompt dependency

The Prompt Library is **not a collection of text prompts**.

It is a **structured prompt framework**.

Its responsibilities are to:

- guarantee deterministic outputs
- maximize reuse
- minimize prompt duplication
- allow versioning
- allow testing
- support multiple LLM providers
- separate pedagogy from prompt engineering

---

# 2. Philosophy

Prompts are software components.

Not strings.

Each prompt behaves like a function.

```
Prompt

Input

↓

Validation

↓

Pre-processing

↓

Prompt Template

↓

Model

↓

Post-processing

↓

Validation

↓

Structured Output
```

---

# 3. Design Principles

## Modular

One responsibility.

Never:

```
Generate an entire course.
```

Instead

```
Generate Objectives

Generate Vocabulary

Generate Reading

Generate Quiz

Generate Homework

Generate Slides
```

---

## Stateless

Every prompt receives everything it needs.

No hidden memory.

---

## Composable

```
Lesson Generator

↓

Objectives Prompt

↓

Grammar Prompt

↓

Vocabulary Prompt

↓

Activity Prompt

↓

Assessment Prompt

↓

Renderer
```

---

## Deterministic

Given identical inputs

↓

Identical structure.

---

## Structured Output

Never

```
Write a lesson.
```

Always

```json
{
 "objectives":[...],
 "activities":[...]
}
```

---

## Provider Independent

The library must support

GPT

Claude

Gemini

Llama

Mistral

DeepSeek

Future models

---

# 4. Architecture

```
Prompt Library

├── Metadata
├── Input Schema
├── Validation
├── Prompt Template
├── Output Schema
├── Examples
├── Tests
├── Metrics
├── Version
└── Dependencies
```

---

# 5. Prompt Metadata

Every prompt contains

```yaml
id:
name:
category:
subcategory:
description:
version:
author:
created:
updated:
status:
tags:
difficulty:
cost:
latency:
providerCompatibility:
```

Example

```yaml
id: lesson.objectives.generate

name: Generate Lesson Objectives

category: lesson

subcategory: objectives

version: 1.0

status: stable

tags:

- objectives
- cefr
- lesson
```

---

# 6. Prompt Categories

```
Course

Student

Lesson

Activities

Grammar

Vocabulary

Reading

Listening

Speaking

Writing

Pronunciation

Assessment

Feedback

Adaptation

Translation

Rendering

Utilities

Evaluation

Administration
```

---

# 7. Prompt Hierarchy

```
Course

├── Generate Course
├── Update Course
├── Validate Course
├── Sequence Units
├── Generate Syllabus

Lesson

├── Objectives
├── Vocabulary
├── Grammar
├── Activities
├── Homework
├── Reflection

Assessment

├── Quiz
├── Speaking
├── Writing
├── Rubric
├── Feedback

Rendering

├── Slides
├── Worksheet
├── PDF
├── DOCX
├── HTML
```

---

# 8. Prompt Contract

Every prompt has a contract.

```
Input

↓

Output

↓

Validation

↓

Error Conditions
```

Example

## Vocabulary Prompt

Input

```json
{
 "cefr":"B1",
 "topic":"Travel",
 "quantity":12
}
```

Output

```json
{
 "vocabulary":[...]
}
```

Nothing else.

---

# 9. Input Schemas

Every prompt owns a JSON Schema.

Example

```json
{
 "type":"object",

 "required":[
   "cefr",
   "topic"
 ]
}
```

No free-form inputs.

---

# 10. Output Schemas

Never allow raw prose.

Always

```json
{
 "activities":[]
}
```

or

```json
{
 "questions":[]
}
```

Schemas validate

- required fields
- types
- enums
- limits

---

# 11. Prompt Families

## Generation

Creates new objects.

Examples

Lesson

Activity

Quiz

Homework

---

## Transformation

Converts.

Example

```
Lesson

↓

Worksheet
```

---

## Adaptation

Changes

Level

Age

Duration

Methodology

Accent

Culture

---

## Evaluation

Scores

Writing

Speaking

Lesson quality

Assessment quality

---

## Retrieval

Searches

Knowledge Base

Resource Library

Vocabulary

Grammar

---

## Validation

Checks

Schema

Pedagogy

Consistency

CEFR

Duplicates

---

# 12. Prompt Lifecycle

```
Draft

↓

Internal Review

↓

Testing

↓

Benchmark

↓

Approved

↓

Stable

↓

Deprecated

↓

Archived
```

---

# 13. Prompt Dependencies

Example

```
Generate Lesson

depends on

↓

Generate Objectives

↓

Generate Grammar

↓

Generate Vocabulary

↓

Generate Activities
```

Prompt dependency graph.

---

# 14. Variable System

Never concatenate text manually.

Variables

```
{{student}}

{{course}}

{{duration}}

{{grammar}}

{{methodology}}

{{cefr}}

{{topic}}
```

Nested variables allowed.

---

# 15. Context Providers

Prompt receives context from providers.

Example

```
Student Provider

↓

Student Profile
```

```
Grammar Provider

↓

Grammar Database
```

```
Vocabulary Provider

↓

Vocabulary Database
```

Prompt never searches databases itself.

---

# 16. Prompt Parameters

Every prompt accepts parameters.

Example

```
verbosity

creativity

strictness

language

outputFormat

temperature

reasoningDepth

examples
```

These are abstract settings that are mapped to provider-specific capabilities rather than exposing provider-specific APIs directly.

---

# 17. Prompt Examples

Every prompt stores

Positive examples

Negative examples

Edge cases

Failure cases

---

# 18. Prompt Testing

Every prompt has tests.

Example

Input

```
A2

Shopping

Vocabulary
```

Expected

- exactly 10 words
- all A2
- no B2 vocabulary
- valid JSON

---

# 19. Prompt Metrics

Track

```
Latency

Cost

Token usage

Validation failures

Retries

Success rate

Hallucination rate

Human edits

Reuse rate
```

---

# 20. Prompt Versioning

```
lesson.objectives.generate

1.0

↓

1.1

↓

2.0
```

Every lesson stores

```
Generated with

lesson.objectives.generate

v1.3
```

Reproducibility.

---

# 21. Prompt Registry

Central registry.

```
Prompt ID

Owner

Version

Dependencies

Status

Schema

Tests

Metrics
```

Searchable.

---

# 22. Prompt Templates

Every prompt consists of layered templates rather than one monolithic instruction.

```
System Layer
      │
Pedagogical Layer
      │
Task Layer
      │
Context Layer
      │
Formatting Layer
      │
Validation Layer
```

This allows you to update pedagogical guidance without changing rendering instructions, or change formatting without affecting instructional behavior.

---

# 23. Prompt Composition Engine

Rather than storing entire prompts, compose them dynamically.

Example:

```
Generate Lesson

↓

System Template

+

CEFR Rules

+

PPP Methodology

+

Student Profile

+

Lesson Objective

+

JSON Schema

↓

Final Prompt
```

This dramatically reduces duplication and ensures consistent behavior across related generators.

---

# 24. Provider Adaptation Layer

Different models excel at different tasks. The library should expose a provider-agnostic interface while allowing provider-specific optimizations.

Example routing policy:

| Task | Preferred Model Characteristics |
| --- | --- |
| Curriculum planning | Long-context reasoning |
| Lesson generation | Strong instructional reasoning |
| Vocabulary generation | High consistency |
| Reading adaptation | Accurate rewriting |
| Assessment creation | Deterministic structured output |
| Feedback | Nuanced evaluation and explanation |

The orchestration layer chooses the provider based on capabilities and availability, not hardcoded prompt text.

---

# 25. Human-in-the-Loop Hooks

Every prompt should define where teacher intervention is allowed.

```
Generate Objectives
        │
Teacher Review
        │
Approve / Edit
        │
Generate Activities
        │
Teacher Review
        │
Generate Assessment
```

This keeps the teacher in control of pedagogical decisions while allowing AI to automate production.

---

# 26. Prompt Quality Rubric

Every generated artifact can be automatically scored before it reaches the user.

Dimensions:

| Criterion | Description |
| --- | --- |
| Schema Compliance | Valid structured output |
| Pedagogical Alignment | Matches selected methodology |
| CEFR Accuracy | Appropriate language level |
| Objective Coverage | Activities support stated objectives |
| Internal Consistency | Vocabulary, grammar, and assessment align |
| Diversity | Avoids repetitive activity patterns |
| Accessibility | Suitable for intended learners |
| Renderability | Compatible with all target renderers |

If the quality score falls below a configurable threshold, the orchestration engine can regenerate, repair, or flag the output for manual review.

---

# 27. Prompt Library Directory

```
prompt-library/
│
├── registry/
│   ├── prompts.json
│   ├── versions.json
│   └── providers.json
│
├── system/
│
├── course/
│   ├── syllabus/
│   ├── sequencing/
│   └── planning/
│
├── lesson/
│   ├── objectives/
│   ├── grammar/
│   ├── vocabulary/
│   ├── activities/
│   ├── homework/
│   └── reflection/
│
├── assessment/
│   ├── quizzes/
│   ├── writing/
│   ├── speaking/
│   ├── listening/
│   └── rubrics/
│
├── feedback/
│
├── adaptation/
│
├── rendering/
│   ├── slides/
│   ├── worksheet/
│   ├── pdf/
│   ├── html/
│   └── docx/
│
├── validation/
│
├── evaluation/
│
├── schemas/
│
├── templates/
│
├── examples/
│
├── benchmarks/
│
└── tests/
```

---

# 28. Relationship to the Canonical Lesson Model

The Prompt Library should **never generate final presentation artifacts directly**. Its sole responsibility is to generate, enrich, validate, transform, or evaluate **structured educational objects**—primarily the Canonical Lesson Model and its constituent components.

In architectural terms:

```
Knowledge Base
        │
        ▼
Prompt Library
        │
        ▼
Canonical Lesson Model
        │
        ▼
Lesson Studio (teacher customization)
        │
        ▼
Renderer Pipeline
        ├── Slides
        ├── Worksheets
        ├── Teacher Guide
        ├── Homework
        ├── Quiz
        ├── PDF
        └── HTML
```

This separation of concerns ensures that prompt engineering, pedagogy, lesson editing, and document rendering evolve independently while remaining fully interoperable.