# Assessment Schema Specification (ASS)

v1.0

This specification defines the **canonical assessment model** for the platform.

It is intentionally **renderer-independent**, **exam-independent**, and **pedagogically neutral**.

The goal is that every assessment—whether a Cambridge-style exam, an IELTS speaking interview, a classroom quiz, or a homework assignment—is represented by the same data model.

---

# Design Principles

## Assessment is Evidence

The system does **not** measure grades.

It measures evidence of competence.

```
Student
        ↓
Evidence
        ↓
Competencies
        ↓
Mastery
```

---

## Assessments are Atomic

Never store an entire test.

Store:

- items
- rubrics
- criteria
- evidence
- attempts

Tests are assembled dynamically.

---

## Competency-Based

Everything maps to competencies.

```
Question

↓

Grammar

↓

Present Perfect

↓

B1

↓

Writing

↓

Accuracy
```

---

# Domain Model

```
Assessment

├── Metadata
├── Blueprint
├── Sections
├── Items
├── Resources
├── Rubrics
├── Attempts
├── Results
├── Analytics
└── Evidence
```

---

# Core Entities

```
Assessment

Assessment Blueprint

Assessment Section

Assessment Item

Response

Attempt

Rubric

Criterion

Evidence

Competency

Score

Feedback
```

---

# Assessment

Represents one complete assessment.

Fields

```
Assessment ID

Version

Title

Description

Purpose

Type

CEFR

Duration

Total Score

Passing Score

Visibility

Status

Tags

Created

Modified
```

---

Purpose

```
Diagnostic

Placement

Progress

Formative

Summative

Mock Exam

Homework

Practice

Certification

Exit Test
```

---

Type

```
Quiz

Test

Exam

Assignment

Portfolio

Presentation

Interview

Observation

Project
```

---

# Blueprint

Defines what the assessment measures.

```
Blueprint

Grammar

Vocabulary

Reading

Listening

Writing

Speaking

Pronunciation

Interaction

Mediation
```

Example

```
Reading

30%

Writing

40%

Speaking

20%

Vocabulary

10%
```

---

# Sections

```
Section

ID

Title

Duration

Instructions

Order

Randomizable

Required

Weight
```

Example

```
Reading

Writing

Listening

Speaking
```

---

# Assessment Item

Every question is an item.

Never store formatted documents.

Fields

```
Item ID

Version

Type

Difficulty

CEFR

Skill

Competency

Topic

Estimated Time

Weight

Status
```

---

# Item Types

Closed

```
Multiple Choice

True False

Matching

Ordering

Gap Fill

Dropdown

Label Image

Dictation

Listening Selection

Reading Selection
```

---

Open

```
Short Answer

Paragraph

Essay

Email

Review

Article

Story

Dialogue

Translation

Summary
```

---

Performance

```
Speaking

Roleplay

Presentation

Interview

Debate

Picture Description

Problem Solving

Simulation
```

---

Interactive

```
Drag Drop

Sequencing

Recording

Pronunciation

Conversation

Video Response
```

---

# Prompt

Each item has a prompt.

```
Prompt

Instructions

Stimulus

Constraints

Hints

Success Criteria
```

---

# Stimulus

Can reference resources.

```
Text

Image

Audio

Video

Chart

Table

Conversation

Transcript
```

---

# Resources

```
Resource

ID

Type

URL

License

Transcript

Caption

Accessibility
```

---

# Expected Response

```
Response Type

Text

Audio

Video

Selection

Multiple Selection

Drawing

Ordering

File Upload
```

---

# Answer Key

For objective questions.

```
Correct Answer

Alternative Answers

Tolerance

Case Sensitivity

Regex

Explanation
```

---

# Distractors

For multiple choice.

```
Distractor

Reason

Common Mistake

Difficulty
```

---

# Rubrics

Used for subjective tasks.

```
Rubric

ID

Name

Scale

Criteria

Descriptors
```

---

# Criterion

Example

```
Grammar Accuracy

Scale

0-5

Descriptors

Evidence Required
```

---

Example Criteria

```
Accuracy

Range

Vocabulary

Coherence

Cohesion

Pronunciation

Interaction

Task Achievement

Fluency

Organization

Register
```

---

# Descriptor

```
Score

Descriptor

Examples

Common Errors
```

---

# CEFR Alignment

Each criterion aligns with CEFR.

```
Criterion

↓

Descriptor

↓

Can-do Statement

↓

Evidence
```

---

# Attempts

Student submission.

```
Attempt

ID

Student

Assessment

Started

Submitted

Duration

Status
```

---

Status

```
Started

Paused

Submitted

Reviewed

Returned

Archived
```

---

# Response

Each item response.

```
Item

Response

Timestamp

Time Spent

Confidence

Revision Count
```

---

# Scoring

```
Raw Score

Weighted Score

Scaled Score

Normalized Score

Percentage
```

---

# Evidence

The most important entity.

```
Evidence

ID

Competency

Source

Confidence

Timestamp

Reviewer

Score
```

---

Evidence Sources

```
Quiz

Writing

Speaking

Teacher Observation

Homework

Portfolio

Conversation

Project
```

---

# Competency Mapping

Every item maps to competencies.

```
Item

↓

Grammar

↓

Present Perfect

↓

Accuracy

↓

Evidence
```

---

One item may measure multiple competencies.

```
Writing Task

↓

Grammar

Vocabulary

Coherence

Organization

Task Achievement
```

---

# Feedback

Generated separately from scoring.

```
Strengths

Weaknesses

Recommendations

Next Steps

Resources

Homework
```

---

# AI Feedback

Structure

```
Grammar

Vocabulary

Fluency

Pronunciation

CEFR Estimate

Evidence

Confidence

Recommended Activities
```

---

# Analytics

```
Completion Rate

Average Score

Median

Percentile

Time

Difficulty

Discrimination Index

Reliability

Item Statistics
```

---

# Item Metadata

Every question stores educational metadata.

```
Grammar

Vocabulary

Functions

Topic

Skills

CEFR

Bloom Level

ACTFL

Cambridge Domain
```

---

# Taxonomies

## Skills

```
Reading

Listening

Writing

Speaking

Interaction

Mediation
```

---

## Grammar

Links to Grammar Database.

```
Present Perfect

Modal Verbs

Conditionals

Passive Voice
```

---

## Vocabulary

Links to Vocabulary Database.

---

## Communicative Functions

```
Requesting

Apologising

Negotiating

Inviting

Complaining

Agreeing

Disagreeing
```

---

## Topics

```
Travel

Health

Technology

Education

Business

Culture

Environment
```

---

# Difficulty

```
A1

A2

B1

B2

C1

C2
```

---

Plus

```
Easy

Medium

Hard
```

---

# Bloom Mapping

Every item stores cognitive demand.

```
Remember

Understand

Apply

Analyze

Evaluate

Create
```

---

# Evidence Accumulation

Instead of

```
Student scored

82%
```

Store

```
Grammar Accuracy

83 observations

Confidence

96%

Trend

Improving
```

---

# Versioning

Every assessment entity is immutable.

```
Assessment

v1

↓

v2

↓

v3
```

Student attempts always reference the exact version used, preserving historical validity.

---

# Renderer Independence

The schema never contains layout instructions.

Instead, renderers interpret the same data:

| Renderer | Output |
| --- | --- |
| Slides | Interactive classroom quiz |
| Worksheet | Printable exercises |
| PDF | Formal exam booklet |
| Web | Online assessment |
| Mobile | Adaptive quiz |
| LMS | SCORM/xAPI package |
| Teacher Guide | Answer key, rubric, scoring notes |

---

# Validation Rules

Every assessment must satisfy structural and pedagogical validation before it can be published.

## Structural Validation

- Every assessment has at least one section.
- Every section has at least one assessment item.
- Every item has exactly one response type.
- Every item is mapped to at least one competency.
- Every item declares a CEFR level.
- Every resource reference is valid.
- All rubrics reference existing criteria.
- All answer keys are internally consistent.

## Pedagogical Validation

- Skills measured match the assessment blueprint.
- Difficulty progression is coherent.
- Estimated completion time matches the declared duration.
- Blueprint weights total 100%.
- Competency coverage meets the lesson objectives.
- Distractors represent plausible learner errors rather than arbitrary wrong answers.
- Writing and speaking tasks include explicit success criteria and scoring rubrics.

---

# Future Extensions

The schema is designed to support future capabilities without breaking compatibility:

- Computer Adaptive Testing (CAT)
- Item Response Theory (IRT)
- Automatic distractor generation
- AI-assisted rubric scoring
- Speech recognition and pronunciation analysis
- Writing revision history and draft comparison
- Peer assessment workflows
- Self-assessment and reflection journals
- Learning analytics dashboards
- xAPI/LTI/SCORM interoperability
- Multi-rater moderation and calibration
- Portfolio-based competency evidence
- Longitudinal mastery prediction

---

# Position Within the Overall Architecture

```
Student Profile
        │
        ▼
Curriculum Model
        │
        ▼
Canonical Lesson Model
        │
        ▼
Assessment Schema
        │
        ├──────────────┐
        │              │
        ▼              ▼
Assessment Engine   Feedback Engine
        │              │
        └──────┬───────┘
               ▼
      Competency Tracker
               ▼
      Student Mastery Model
```

The Assessment Schema is therefore not simply a test definition. It is the evidence collection layer of the entire platform, connecting lesson objectives to observable learner performance and feeding the long-term competency model that drives personalized instruction, remediation, and future lesson generation.