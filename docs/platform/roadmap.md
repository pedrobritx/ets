> **Longer-horizon target, not a build queue.** Phases 0–13 describe a system far larger than
> what exists, and they are not sequenced against current capacity. Several phases are already
> partly satisfied: Phase 0's scope is settled, Phase 3's pedagogical patterns are canon, and
> Phases 12–13 are what `schemas/` and `tools/validate.mjs` began.
>
> Read this for the shape of the destination. For what to build next, see
> [docs/framework/efll-v2-spec.md](../framework/efll-v2-spec.md) and
> [CANON.md](../../CANON.md) **D7**.

# Roadmap

# Phase 0 — Define the Educational Scope

Before collecting anything, define exactly what the platform is expected to teach.

## Domains

```
English Teaching

├── General English
├── Business English
├── Academic English
├── English for Young Learners
├── ESP
│   ├── IT
│   ├── Medicine
│   ├── Law
│   ├── Aviation
│   ├── Tourism
│   └── Engineering
├── Conversation
├── Exam Preparation
│   ├── Cambridge
│   ├── IELTS
│   ├── TOEFL
│   ├── TOEIC
│   └── PTE
└── Pronunciation
```

---

# Phase 1 — Educational Standards

These become the "constitution" of the platform.

Nothing generated should contradict them.

---

## CEFR

Purpose

- competency descriptors
- level progression
- can-do statements

Extract

- levels
- descriptors
- mediation
- interaction
- production
- reception

Model

```
CEFR

Level

Skill

Descriptor

Source

Example
```

---

## English Vocabulary Profile

Extract

- vocabulary
- CEFR mapping
- meaning
- frequency

This becomes the vocabulary database.

---

## English Grammar Profile

Extract

- grammar point
- level
- learner evidence

This becomes grammar progression.

---

## Cambridge

Collect

- assessment criteria
- speaking rubrics
- writing descriptors
- examiner comments

---

## IELTS

Collect

- public descriptors
- scoring

---

## British Council

Collect

- teaching methodology
- classroom activities
- lesson organization

---

# Phase 2 — Linguistic Resources

---

## Grammar

Sources

Grammar books

Academic papers

Reference grammars

Store

```
Grammar Point

Description

Rules

Exceptions

Examples

Typical Errors

CEFR

Prerequisites

Successors
```

---

## Vocabulary

Need

lemma

POS

pronunciation

definition

example

synonyms

antonyms

collocations

register

frequency

CEFR

---

## Pronunciation

Store

IPA

stress

connected speech

minimal pairs

audio

---

## Functional Language

Examples

agreeing

disagreeing

suggesting

interrupting

asking politely

apologising

complaining

negotiating

---

## Discourse

Store

cohesion

paragraphs

genre

text organisation

---

# Phase 3 — Pedagogical Patterns

This is one of the most important databases.

Instead of storing lessons...

Store teaching strategies.

---

Example

PPP

```
Presentation

Purpose

Teacher actions

Student actions

Suitable activities

Timing

Advantages

Limitations
```

---

ESA

Store

Engage

Study

Activate

---

Task-Based Learning

Store

Pre-task

Task

Planning

Report

Language Focus

---

Lexical Approach

---

Dogme

---

Communicative Language Teaching

---

Flipped Classroom

---

Each methodology becomes reusable.

---

# Phase 4 — Activity Library

Don't store lessons.

Store activities.

---

Example

Information Gap

```
Activity

Purpose

Level

Skills

Time

Preparation

Instructions

Variation

Digital Version

Printable Version
```

---

Examples

Roleplay

Running Dictation

Board Race

Find Someone Who

Jigsaw Reading

Problem Solving

Interview

Debate

Speed Dating

Story Cubes

Guessing Games

Think Pair Share

---

Eventually

Thousands.

---

# Phase 5 — Resource Catalog

Every external resource becomes metadata.

Never hardcode.

---

Videos

```
Title

Duration

Level

Accent

Grammar

Vocabulary

Topic

URL

Transcript

License
```

---

Podcasts

Same.

---

Articles

Need

topic

difficulty

word count

genre

publisher

reading time

---

Books

Need

extract permissions

themes

chapter

level

---

Images

Need

license

description

tags

---

# Phase 6 — Authentic Content Pipeline

This becomes mostly automated.

---

RSS

BBC

Reuters

AP

DW

NPR

VOA

National Geographic

Science News

---

YouTube

TED

BBC Learning English

VOA Learning English

English with Lucy

Rachel's English

---

Podcasts

ESLPod

Luke's English Podcast

6 Minute English

The Daily

Short Wave

---

Store

Transcript

Vocabulary

Estimated CEFR

Topics

---

# Phase 7 — Assessment Database

Store every question individually.

Never entire tests.

---

Question

```
Question

Skill

Difficulty

Topic

Grammar

Vocabulary

Answer

Distractors

Explanation

Source
```

Then generate tests dynamically.

---

# Phase 8 — Student Model

Store

Not grades.

Competencies.

---

Grammar

```
Present Perfect

Status

Mastered

Confidence

Evidence

Last Practised
```

---

Vocabulary

Each word

```
Known

Unknown

Review

Forgotten

Mastered
```

---

Pronunciation

Each sound.

---

Writing

Every rubric score.

---

Speaking

Every recording.

---

# Phase 9 — Lesson Components

Instead of lessons...

Store blocks.

Example

```
Grammar Block

Input

Output

Renderer

Dependencies

Difficulty

Alternatives
```

Everything becomes Lego.

---

# Phase 10 — Renderer Specifications

Before coding renderers...

Document them.

---

Slides

Needs

```
Title

Subtitle

Speaker notes

Images

Animations

Timing
```

---

Worksheet

Needs

Margins

Writing space

Answers

Student version

Teacher version

---

PDF

Needs

Fonts

Accessibility

Print mode

QR codes

---

Quiz

Needs

Shuffle

Randomisation

Scoring

Feedback

---

# Phase 11 — Prompt Library

Rather than one enormous prompt.

Store hundreds.

---

Example

Grammar Explanation Prompt

Discussion Prompt

Vocabulary Prompt

Reading Prompt

Homework Prompt

Speaking Prompt

Correction Prompt

Feedback Prompt

Rubric Prompt

Rendering Prompt

---

# Phase 12 — AI Evaluation Dataset

One overlooked asset is a **benchmark dataset** for the AI itself. You need a way to objectively measure whether the system is improving or regressing.

Create a collection of representative teaching tasks:

- Generate a B1 lesson on travel.
- Adapt a B2 lesson to A2.
- Create a speaking assessment for C1.
- Explain the Present Perfect to a false beginner.
- Produce a worksheet from a BBC article.
- Generate teacher feedback for a student's essay.

For each task, store:

- input specification,
- expected structural output,
- quality criteria,
- human review,
- revision history.

This becomes your regression suite. Every change to prompts, models, or renderers can be evaluated against the same dataset.

---

# Phase 13 — Knowledge Graph

Ultimately, treat all educational content as a connected graph rather than isolated documents.

```
CEFR B1
   │
   ├── Grammar
   │     ├── Present Perfect
   │     ├── First Conditional
   │     └── Passive Voice
   │
   ├── Vocabulary
   │     ├── Travel
   │     ├── Work
   │     └── Technology
   │
   ├── Functions
   │     ├── Giving advice
   │     ├── Making requests
   │     └── Expressing opinions
   │
   ├── Activities
   │     ├── Debate
   │     ├── Roleplay
   │     └── Information Gap
   │
   └── Authentic Resources
         ├── BBC Article #142
         ├── TED Talk #58
         └── Podcast #311
```

When a teacher requests "Generate a B1 lesson about sustainable tourism using authentic materials and communicative activities," the system traverses this graph to assemble an appropriate Canonical Lesson Model rather than inventing content from scratch.

---

# Final Deliverables Before Development

Before writing the first line of application code, I would aim to complete a set of durable specifications:

| Artifact | Purpose |
| --- | --- |
| Educational Domain Model | Defines all educational entities and relationships |
| Canonical Lesson Model Specification | JSON schema and validation rules for lessons |
| Knowledge Graph Specification | Relationships between grammar, vocabulary, skills, activities, and resources |
| Pedagogical Pattern Library | Teaching methodologies and reusable instructional patterns |
| Activity Library | Atomic teaching activities with metadata |
| Assessment Schema | Question types, rubrics, scoring models, and evidence tracking |
| Resource Catalog Specification | Metadata model for articles, videos, podcasts, images, and audio |
| Student Competency Model | Longitudinal learner profile and mastery tracking |
| Renderer Specifications | Contract for generating slides, worksheets, PDFs, quizzes, and teacher guides |
| AI Prompt Library | Modular prompts for generation, adaptation, assessment, and feedback |
| Evaluation & Benchmark Suite | Standardized tasks and quality metrics for continuous AI validation |