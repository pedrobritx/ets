# Activity Library Specification (ALS)

---

**Version:** 1.0

## Purpose

The Activity Library defines every instructional activity available to the platform.

Activities are atomic instructional components that can be combined into lessons.

Activities are:

- reusable
- parameterised
- searchable
- versioned
- renderer-independent
- AI-expandable
- pedagogically classified

Activities are **not** lesson plans.

---

# Design Principles

## Atomic

Activities should solve one instructional objective.

Good

```
Information Gap
```

Bad

```
Complete 90-minute lesson
```

---

## Reusable

One activity should appear in thousands of lessons.

---

## Configurable

Every parameter should be editable.

```
Pairs

↓

Groups
```

without changing the activity identity.

---

## Renderer Independent

Activities never contain

- PowerPoint formatting
- PDF formatting
- HTML
- CSS

Only instructional data.

---

## AI Expandable

The AI may

expand

shorten

adapt

simplify

contextualise

translate

but never alter the canonical definition.

---

# High-Level Structure

```
Activity Library

├── Activity Types
├── Templates
├── Variants
├── Resources
├── Constraints
├── Learning Objectives
├── Assessment Links
├── CEFR Mapping
├── Metadata
└── Rendering Rules
```

---

# Entity Model

```
Activity

├── Identity
├── Metadata
├── Pedagogy
├── Objectives
├── Inputs
├── Procedure
├── Resources
├── Outputs
├── Adaptation
├── Assessment
├── Accessibility
├── Rendering
└── Analytics
```

---

# Identity

Every activity has a permanent identifier.

```
activity_id

ACT-ROLEPLAY-001
```

Never changes.

---

```
name

Role Play
```

---

```
slug

role-play
```

---

```
version

2.3.0
```

---

```
status

Draft

Experimental

Stable

Deprecated
```

---

# Metadata

```
title

Role Play
```

---

```
summary

Students assume roles to complete a communicative task.
```

---

```
description

Long description.
```

---

```
keywords

communication

fluency

interaction

speaking

pairwork
```

---

# Classification

Multiple classifications.

```
Primary Skill

Speaking
```

---

```
Secondary

Listening
```

---

```
Integrated

Vocabulary

Grammar
```

---

```
Mode

Controlled

Semi-controlled

Free Practice
```

---

```
Interaction

Individual

Pair

Group

Whole Class
```

---

```
Energy

Low

Medium

High
```

---

```
Noise

Low

Medium

High
```

---

```
Movement

Stationary

Walking

Physical
```

---

```
Preparation

None

Low

Medium

High
```

---

```
Teacher Workload

Low

Medium

High
```

---

# CEFR Mapping

Supported levels

```
Pre-A1

A1

A2

B1

B2

C1

C2
```

For each level

```
recommended

yes/no

adaptation_notes

...
```

---

# Age Groups

```
Children

Teenagers

Adults

Mixed
```

---

# Class Size

```
1

2

3–6

6–12

12–20

20–40

40+
```

---

# Time

Minimum

```
5
```

Maximum

```
45
```

Recommended

```
15
```

---

# Objectives

Structured.

```
Objective

type

Speaking
```

```
description

Develop fluency.
```

```
Bloom

Apply
```

---

Multiple objectives allowed.

---

# Language Targets

Grammar

Vocabulary

Pronunciation

Functions

Discourse

Culture

Exam Skills

Soft Skills

---

# Prerequisites

```
Students know

Present Simple

Basic travel vocabulary
```

---

Dependencies.

```
Requires

Vocabulary Block
```

---

# Materials

Required

```
Cards
```

Optional

```
Projector
```

Digital

```
Tablets
```

---

# Procedure

Instead of paragraphs.

Store steps.

```
Step

Number

1
```

---

```
Actor

Teacher
```

---

```
Instruction

Explain roles.
```

---

```
Duration

3 minutes
```

---

```
Expected Outcome

Students understand task.
```

---

Repeat.

---

# Resources

Each activity references resources.

Never embeds them.

```
Image

ID
```

```
Worksheet

ID
```

```
Audio

ID
```

---

# Parameters

Every configurable aspect.

Example

Role Play

```
Scenario

Restaurant
```

↓

```
Airport
```

---

```
Difficulty

Easy

Medium

Hard
```

---

```
Time

5–20
```

---

```
Random Roles

True
```

---

```
Feedback

Immediate

Delayed
```

---

Everything editable.

---

# AI Variables

Instead of hardcoded text.

```
{{topic}}

{{grammar}}

{{cefr}}

{{student_name}}

{{country}}

{{profession}}

{{interests}}
```

The AI fills these variables before rendering.

---

# Variants

One activity

Many implementations.

```
Role Play

├── Travel

├── Hotel

├── Business

├── Medical

├── Shopping

└── Job Interview
```

Same activity.

Different context.

---

# Differentiation

Support

```
Lower Level

Higher Level

Fast Finishers

Special Needs

Large Classes

Online Classes

One-to-One
```

---

# Accessibility

Support

Visual impairment

Colour blindness

Dyslexia

ADHD

Autism

Hearing impairment

Motor impairment

Low vision

Language processing disorders

---

# Assessment

Links

Rubrics

Observation

Checklist

Peer

Self

Teacher

AI

---

Evidence

```
Speaking

Vocabulary

Pronunciation

Confidence
```

---

# Success Criteria

Observable.

```
Student

asks

at least

five

follow-up questions.
```

Not

```
Student communicates better.
```

---

# Common Problems

Store

```
Students use L1 excessively.
```

Solution

```
Provide sentence starters.
```

---

# Teacher Tips

```
If class is shy...

...
```

---

# Extensions

```
Homework

Debate

Writing

Presentation

Research
```

---

# Cross References

Activities know similar activities.

```
Information Gap

↓

Related

Running Dictation

Find Someone Who

Role Play
```

---

# Analytics

Track

```
Usage

Average Rating

Completion Time

Teacher Satisfaction

Student Engagement

Learning Gain
```

---

# Rendering Rules

Every renderer decides what to display.

Slides

```
Show

Instructions

Images

Examples
```

---

Worksheet

```
Show

Exercises

Writing Space
```

---

Teacher Guide

```
Show

Everything
```

---

Student PDF

```
Hide

Teacher Notes

Answers
```

---

# Validation Rules

Every activity must satisfy:

- ≥1 learning objective.
- ≥1 supported CEFR level.
- ≥1 supported interaction mode.
- At least one procedural step.
- Estimated duration > 0.
- At least one measurable success criterion.
- Accessibility metadata present.
- Renderer compatibility declared.
- No presentation-specific formatting.
- External resources referenced by ID only.
- Version number following semantic versioning.

Activities failing validation cannot be published to the library.

---

# Canonical JSON Skeleton

```json
{
  "activityId": "ACT-ROLEPLAY-001",
  "version": "1.0.0",
  "name": "Role Play",
  "category": "Communicative",
  "summary": "",
  "cefr": ["A2", "B1", "B2"],
  "skills": {
    "primary": ["Speaking"],
    "secondary": ["Listening"]
  },
  "parameters": {},
  "objectives": [],
  "prerequisites": [],
  "procedure": [],
  "resources": [],
  "assessment": {},
  "differentiation": {},
  "accessibility": {},
  "extensions": [],
  "analytics": {},
  "rendering": {}
}
```

---

# Activity Taxonomy

Rather than maintaining a flat catalogue, the library should organize activities into a hierarchical taxonomy that supports semantic search and AI reasoning.

```
Activity
├── Presentation
│   ├── Explicit Instruction
│   ├── Discovery Learning
│   ├── Guided Observation
│   └── Language Noticing
│
├── Controlled Practice
│   ├── Gap Fill
│   ├── Matching
│   ├── Sentence Transformation
│   ├── Multiple Choice
│   ├── Drilling
│   └── Substitution
│
├── Semi-Controlled Practice
│   ├── Information Gap
│   ├── Find Someone Who
│   ├── Board Game
│   ├── Interview
│   ├── Picture Description
│   └── Running Dictation
│
├── Communicative Production
│   ├── Role Play
│   ├── Debate
│   ├── Presentation
│   ├── Storytelling
│   ├── Problem Solving
│   ├── Project
│   └── Simulation
│
├── Assessment
│   ├── Quiz
│   ├── Observation
│   ├── Portfolio
│   ├── Self Assessment
│   └── Peer Assessment
│
└── Reflection
    ├── Exit Ticket
    ├── Learning Journal
    ├── Goal Setting
    └── Self Reflection
```

This taxonomy should become part of the platform's ontology, enabling the curriculum engine, lesson generator, and renderer pipeline to reason about activities at both the category and instance levels. It also provides a stable foundation for future extensions—new activity types can be added within the hierarchy without changing the underlying data model or rendering architecture.