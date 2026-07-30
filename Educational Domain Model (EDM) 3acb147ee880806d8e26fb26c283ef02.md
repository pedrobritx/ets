# Educational Domain Model (EDM)

# 1. Purpose

The Educational Domain Model defines every educational concept managed by the platform and the relationships between those concepts.

It is intentionally independent of:

- UI
- Database
- AI prompts
- Rendering
- Programming language

The EDM is the canonical semantic model.

---

# 2. Design Principles

## 2.1 Canonical

Every concept exists exactly once.

Example

There is only one definition of

```
Present Perfect
```

The lesson merely references it.

---

## 2.2 Atomic

Everything should be decomposable.

Instead of

```
Lesson
```

Store

```
Objectives

Activities

Vocabulary

Grammar

Resources

Assessments
```

---

## 2.3 Referential

Objects never duplicate knowledge.

Instead

```
Lesson

Grammar:
Present Perfect
```

not

```
Lesson

Explanation of Present Perfect...
```

---

## 2.4 Composable

Objects combine into larger objects.

```
Vocabulary
        │
        ▼
Activity
        │
        ▼
Lesson
        │
        ▼
Unit
        │
        ▼
Course
```

---

## 2.5 Renderer-independent

Nothing inside the EDM contains layout.

Never

```
font

colour

slide

page
```

Those belong to renderers.

---

# 3. Domain Hierarchy

```
Education

├── Institution

├── Teacher

├── Student

├── Course

├── Curriculum

├── Unit

├── Lesson

├── Activity

├── Assessment

├── Resource

├── Competency

├── Knowledge

├── Analytics

└── Rendering
```

Notice that Rendering is not educational.

It exists only because educational objects need presentation.

---

# 4. Core Entities

There are approximately 30 first-class entities.

---

# Student

Represents a learner.

Owns

```
Goals

Competencies

Progress

Portfolio

Attendance

Preferences

History
```

Never owns lessons.

Lessons belong to Courses.

Students participate in lessons.

---

# Teacher

Represents an instructor.

Owns

```
Methodology

Preferences

Templates

Feedback style

Assessment style
```

---

# Course

Represents the complete learning journey.

Contains

```
Curriculum

Students

Calendar

Units

Assessments

Policies
```

---

# Curriculum

Defines

```
Scope

Sequence

Dependencies

Objectives

Milestones
```

Curriculum does not contain activities.

---

# Unit

A thematic collection of lessons.

Example

```
Travel
```

Contains

```
Lessons

Vocabulary Sets

Grammar Topics

Projects

Assessments
```

---

# Lesson

The canonical instructional object.

Contains

```
Objectives

Activities

Resources

Assessments

Homework

Notes
```

---

# Activity

The smallest teachable interaction.

Examples

```
Roleplay

Discussion

Listening

Matching

Gap Fill

Debate

Presentation

Interview

Game
```

Activities never know

```
Slides

PDF

Worksheet
```

---

# Resource

External or internal learning material.

Examples

```
Article

Video

Podcast

Image

Audio

Book

Dialogue

Transcript
```

---

# Assessment

Measures competencies.

Contains

```
Questions

Rubrics

Evidence

Feedback
```

---

# Competency

Represents what a learner can do.

Based on

```
CEFR

Can-do statements
```

Examples

```
Can ask for directions.

Can write a complaint.

Can summarise a text.
```

---

# Knowledge Object

Represents teachable knowledge.

Includes

```
Grammar

Vocabulary

Pronunciation

Function

Culture

Strategy

Skill
```

---

# Analytics

Represents learning evidence.

Contains

```
Scores

Attempts

Mastery

Retention

Time

Confidence

Predictions
```

---

# Rendering

Represents output targets.

Examples

```
Slides

Worksheet

PDF

Teacher Guide

Homework

Quiz

Flashcards
```

---

# 5. Knowledge Model

Knowledge is independent from lessons.

```
Knowledge

├── Grammar

├── Vocabulary

├── Pronunciation

├── Function

├── Register

├── Genre

├── Strategy

├── Culture

└── Skill
```

---

## Grammar

Contains

```
Rules

Patterns

Examples

Exceptions

Prerequisites

Successors

Common Errors
```

---

## Vocabulary

Contains

```
Lemma

Definition

IPA

Frequency

Register

CEFR

Collocations

Examples

Derivatives
```

---

## Pronunciation

Contains

```
IPA

Stress

Weak Forms

Connected Speech

Minimal Pairs
```

---

## Function

Examples

```
Inviting

Apologising

Negotiating

Complaining

Clarifying

Interrupting
```

---

## Register

```
Formal

Neutral

Informal

Academic

Business

Technical
```

---

# 6. Pedagogical Model

Teaching methodology is data.

```
Methodology

├── PPP

├── ESA

├── TBLT

├── CLT

├── Lexical

├── Dogme

└── Flipped
```

Each defines

```
Lesson phases

Recommended activities

Teacher role

Student role

Timing

Interaction
```

---

# 7. Competency Model

Competencies are not grammar.

Grammar supports competencies.

```
Competency

├── Speaking

├── Listening

├── Reading

├── Writing

├── Interaction

├── Mediation

└── Learning Strategy
```

Each competency references

```
Knowledge

Activities

Assessments

Evidence
```

---

# 8. Assessment Model

Assessment measures competencies.

Not lessons.

```
Assessment

├── Diagnostic

├── Formative

├── Summative

├── Placement

├── Practice

└── Certification
```

---

Each contains

```
Questions

Rubrics

Feedback

Evidence
```

---

# 9. Resource Model

Resources never belong to lessons.

Lessons reference resources.

```
Resource

├── Article

├── Video

├── Podcast

├── Audio

├── Image

├── Book

├── Transcript

├── Dialogue

└── Dataset
```

Metadata

```
Topic

Level

Duration

Source

Licence

Language

Accent

Vocabulary

Grammar

Tags
```

---

# 10. Activity Model

Everything students do is an activity.

```
Activity

├── Warm-up

├── Controlled Practice

├── Semi-controlled

├── Production

├── Reflection

├── Homework

├── Assessment

└── Extension
```

Properties

```
Objective

Duration

Interaction

Materials

Instructions

Success Criteria

Variations
```

---

# 11. Relationships

```
Teacher

teaches

Course

Course

contains

Units

Unit

contains

Lessons

Lesson

contains

Activities

Activity

uses

Resources

Activity

teaches

Knowledge

Knowledge

supports

Competencies

Assessment

measures

Competencies

Student

demonstrates

Competencies

Analytics

evaluates

Progress
```

Notice

Knowledge never belongs to lessons.

Lessons only reference it.

---

# 12. Dependency Model

Everything has prerequisites.

Example

```
Past Perfect

↓

requires

↓

Past Simple

↓

requires

↓

Verb Be

↓

requires

↓

Subject Pronouns
```

This graph enables adaptive curriculum generation.

---

# 13. Difficulty Model

Difficulty exists at every level.

```
Course

Unit

Lesson

Activity

Question

Vocabulary

Grammar
```

Each independently stores:

- CEFR band
- cognitive load
- linguistic complexity
- communicative demand
- estimated study time
- prerequisite graph

This allows a lesson to be B1 overall while containing an A2 warm-up and a B2 extension.

---

# 14. Versioning Model

Every educational object is immutable once published.

```
Grammar

Present Perfect

v1

↓

v2

↓

v3
```

Lessons reference a specific version, ensuring reproducibility and auditability even if definitions evolve.

---

# 15. Extension Model

Every entity exposes an extension point.

```
Knowledge
├── Grammar
├── Vocabulary
├── Function
├── Idiom
├── Slang
├── AI Conversation Strategy
└── Future Types...
```

Likewise, Activities, Assessments, Resources, and Renderers can gain new subtypes without changing the core EDM.

---

# 16. Canonical Relationship Graph

```
Institution
    │
    ├───────────────┐
    ▼               ▼
Teacher         Student
    │               │
    └──────┬────────┘
           ▼
        Course
           │
           ▼
      Curriculum
           │
           ▼
         Unit
           │
           ▼
        Lesson
           │
    ┌──────┼──────────┐
    ▼      ▼          ▼
Activity Resource Assessment
    │         │         │
    ▼         ▼         ▼
Knowledge  Authentic   Evidence
    │      Materials      │
    ▼                     ▼
Competencies──────────▶Analytics
```

## Design Consequences

This model yields several important architectural properties:

- **Single source of truth**: Grammar, vocabulary, competencies, and resources are authored once and referenced everywhere.
- **Composable generation**: AI assembles lessons from existing domain objects instead of generating large, monolithic documents.
- **Renderer independence**: Slides, worksheets, PDFs, LMS exports, and quizzes all derive from the same lesson model.
- **Pedagogical consistency**: Learning objectives, activities, assessments, and feedback remain aligned because they all reference the same competency and knowledge graph.
- **Extensibility**: New methodologies, block types, assessment formats, or renderers can be added without redesigning the domain model.