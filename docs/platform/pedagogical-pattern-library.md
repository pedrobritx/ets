> **Scope clarification.** This specification's *architecture* — patterns as data, with problem,
> forces, solution, consequences, composition rules, and quality metrics — stands as written.
>
> Its implied neutrality about which pattern this project teaches with does not. The canonical
> pedagogy is the 7-phase EFLL template, registered here as `pattern.efll.v2`
> ([docs/framework/overview.md](../framework/overview.md)). PPP, ESA, TBLT, CLT, Dogme and the
> Lexical Approach remain first-class library entries for comparison, adaptation, and teacher
> training — none of them is the default. See [CANON.md](../../CANON.md) **D1**.

# Pedagogical Pattern Library (PPL) Specification

v1.0

---

## Purpose

The **Pedagogical Pattern Library (PPL)** is the educational engine of the platform.

It does **not** store lessons.

It stores **instructional knowledge**.

Its purpose is to provide reusable pedagogical patterns that the Lesson Generator, Curriculum Engine, Canonical Lesson Model (CLM), AI agents, and renderers can compose into coherent lessons.

The library is inspired by Christopher Alexander's *Pattern Language*: every pattern describes a recurring teaching problem and a proven solution that can be adapted to different contexts.

---

# Design Principles

The PPL shall be:

- pedagogically neutral
- methodology-independent
- evidence-based
- reusable
- composable
- extensible
- machine-readable
- human-readable
- versioned
- AI-friendly

---

# Relationship with other specifications

```
Knowledge Graph
        │
        ▼
Pedagogical Pattern Library
        │
        ▼
Canonical Lesson Model
        │
        ▼
Renderers
```

The Pattern Library never generates documents.

It provides instructional structures.

---

# Library Hierarchy

```
Pedagogical Pattern Library

├── Methodologies
├── Lesson Architectures
├── Activity Patterns
├── Interaction Patterns
├── Feedback Patterns
├── Assessment Patterns
├── Classroom Management
├── Differentiation
├── Scaffolding
├── Error Correction
├── Motivation
├── Cognitive Strategies
├── Reflection
├── Projects
├── Digital Learning
└── Accessibility
```

---

# Pattern Categories

Every pattern belongs to one primary category.

```
METHODOLOGY

LESSON_STRUCTURE

ACTIVITY

INTERACTION

ASSESSMENT

FEEDBACK

SCAFFOLDING

CLASSROOM

MOTIVATION

ACCESSIBILITY

PROJECT

DIGITAL

REFLECTION
```

---

# Pattern Metadata

Every pattern must contain:

```yaml
id:

name:

version:

category:

status:

author:

created:

updated:

references:

license:
```

---

Example

```yaml
id: pattern.ppp

name: Presentation Practice Production

version: 1.0

category: LESSON_STRUCTURE

status: stable
```

---

# Educational Metadata

Every pattern must define

```yaml
recommended_cefr:

recommended_age:

recommended_group_size:

delivery:

estimated_duration:

teacher_experience:

preparation_level:
```

---

Example

```yaml
recommended_cefr:

- A1

- A2

- B1
```

---

# Learning Goals

Each pattern defines what it optimizes.

```yaml
supports:

grammar

vocabulary

fluency

accuracy

critical_thinking

collaboration

pronunciation

listening

writing

reading
```

---

# Pedagogical Problem

Every pattern begins with

```
Problem

↓

Context

↓

Solution

↓

Consequences
```

Exactly like software design patterns.

---

Example

```
Problem

Students understand grammar
but cannot use it communicatively.

Solution

PPP

Consequences

High accuracy

Moderate fluency

Teacher-centered.
```

---

# Pattern Structure

Every pattern follows the same schema.

```
Pattern

├── Metadata
├── Summary
├── Context
├── Problem
├── Forces
├── Solution
├── Structure
├── Flow
├── Variations
├── AI Rules
├── Renderer Hints
├── Evaluation
└── References
```

---

# Forces

One of the most important sections.

These describe competing constraints.

Example

PPP

```
Students need controlled practice.

↓

But

Need communicative output.

↓

Teacher has limited time.

↓

Mixed ability class.
```

---

# Instructional Flow

Every pattern defines a flow.

Example

PPP

```
Presentation

↓

Controlled Practice

↓

Semi-Controlled Practice

↓

Production

↓

Reflection
```

TBLT

```
Pre-task

↓

Task

↓

Planning

↓

Report

↓

Language Focus
```

ESA

```
Engage

↓

Study

↓

Activate
```

---

# AI Composition Rules

Patterns specify

```yaml
can_follow:

can_precede:

can_embed:

cannot_mix:

preferred_blocks:
```

Example

```yaml
can_follow:

Warm-up

Review

Lead-in

can_embed:

Quiz

Reflection
```

---

# Compatibility Matrix

Not every methodology fits every lesson.

Store

```
PPP

TBLT

ESA

Dogme

Lexical

CLT

Flipped
```

Matrix

```
PPP + ESA

Excellent

PPP + Dogme

Poor

Dogme + TBLT

Excellent
```

---

# Activity Slots

Instead of fixed activities

Patterns define slots.

PPP

```
Presentation

↓

ANY Presentation Activity

↓

Practice

↓

ANY Practice Activity

↓

Production

↓

ANY Production Activity
```

This allows infinite combinations.

---

# Pattern Constraints

Every pattern defines

Maximum duration

Minimum duration

Group size

Noise level

Preparation time

Technology requirements

Teacher workload

Student workload

---

# AI Generation Rules

Every pattern defines

```yaml
must_include:

should_include:

may_include:

must_not_include:
```

PPP

```yaml
must_include:

presentation

practice

production

must_not_include:

complex_project
```

---

# Assessment Strategy

Each methodology specifies

Suitable assessment

Example

PPP

```
Observation

↓

Controlled Exercise

↓

Communicative Task
```

Dogme

```
Continuous observation
```

---

# Feedback Strategy

Specify

Immediate

Delayed

Peer

Teacher

Self

Automatic

---

# Error Correction Strategy

Store

Timing

Technique

Severity

Priority

Example

```
Recast

Prompt

Clarification Request

Explicit

Delayed Board Feedback
```

---

# Differentiation

Each pattern defines

Support

Extension

Mixed ability

Learning difficulties

Gifted learners

---

# Accessibility

Store

Visual adaptations

Hearing adaptations

Motor

Dyslexia

ADHD

Autism

Screen reader compatibility

Colour independence

---

# Digital Compatibility

```yaml
supports_online:

supports_hybrid:

supports_async:

supports_lms:

supports_mobile:
```

---

# Renderer Hints

The pattern tells renderers

Slides

```yaml
prefer_visuals: true

show_timer: true
```

Worksheet

```yaml
large_writing_space: true
```

Teacher Guide

```yaml
show_teacher_notes: true
```

---

# AI Prompt Hooks

Each pattern provides prompts.

Example

PPP

Presentation Prompt

Practice Prompt

Production Prompt

Reflection Prompt

Homework Prompt

Assessment Prompt

---

# Evidence

Each pattern links to

Research

Books

Meta-analysis

Academic papers

CEFR

British Council

Cambridge

---

# Pattern Relationships

Patterns reference other patterns.

```
PPP

├── Warm-up

├── Controlled Practice

├── Pair Work

├── Reflection

└── Homework
```

This creates a graph.

---

# Example Pattern

```yaml
id: lesson_structure.ppp

name: Presentation Practice Production

category: LESSON_STRUCTURE

summary:
Introduce new language,
provide controlled practice,
finish with communicative production.

recommended_cefr:
- A1
- A2
- B1

teacher_centre:
0.65

student_centre:
0.35

requires:
Presentation Block

Practice Block

Production Block

flow:

- presentation

- practice

- production

preferred_assessment:
Observation

preferred_feedback:
Delayed

compatible_with:

Lead-in

Reflection

Exit Ticket

incompatible_with:

Dogme

maximum_duration:
120

minimum_duration:
30
```

---

# Versioning

Patterns evolve.

```
PPP

v1

↓

v2

↓

v3
```

Lessons always reference

```yaml
pattern_version:
```

ensuring reproducibility.

---

# Quality Metrics

Every pattern includes measurable indicators rather than only descriptive metadata.

```yaml
pedagogical_metrics:
  teacher_talk_target: 0.30–0.45
  student_talk_target: 0.55–0.70
  interaction_density: medium
  cognitive_load: moderate
  communicative_authenticity: high
  scaffolding_intensity: medium
  learner_autonomy: medium
  assessment_frequency: continuous
  expected_engagement: high
```

These metrics allow the Lesson Generator to compare patterns objectively, recommend alternatives, and validate generated lessons against pedagogical intentions.

---

# Extension Model

The library is designed as a plugin ecosystem rather than a fixed catalog.

```
Pedagogical Pattern Library
│
├── Core
│   ├── PPP
│   ├── ESA
│   ├── TBLT
│   ├── CLT
│   └── Lexical Approach
│
├── Assessment Pack
│
├── Young Learners Pack
│
├── Business English Pack
│
├── Exam Preparation Pack
│
├── Online Teaching Pack
│
├── Inclusive Education Pack
│
└── Community Patterns
```

Each extension contributes new patterns without modifying the core specification, provided it implements the same schema and validation rules. This allows researchers, teachers, or institutions to publish reusable pedagogical knowledge that can immediately participate in lesson generation, validation, rendering, and analytics. Over time, the Pedagogical Pattern Library becomes a living repository of instructional expertise rather than a static collection of lesson templates.