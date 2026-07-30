> **This is not the MVP.** Despite the name, this document describes a Next.js + Django +
> PostgreSQL platform with six AI agents — a far larger build than anything currently working.
> The actual next build is the `/compose` workspace and Student Handout in
> [docs/framework/efll-v2-spec.md](../framework/efll-v2-spec.md). See
> [CANON.md](../../CANON.md) **D7**.
>
> Its "PPP by default" lesson structure is **withdrawn**: the canonical pedagogy is the 7-phase
> EFLL template ([CANON.md](../../CANON.md) **D1**). Read the rest as a longer-horizon sketch of
> module boundaries and agent responsibilities, which is where its value is.

# MVP v1 — AI Teacher Assistant

## Goal

Given a student profile, produce everything needed to teach the next lesson.

---

# Core workflow

```
Student Profile
      │
      ▼
Curriculum Builder
      │
      ▼
Lesson Planner
      │
      ▼
Material Generator
      │
      ▼
Assessment Generator
      │
      ▼
Export
```

---

# Module 1 — Student Profiles

Stores everything.

## Fields

Personal

- Name
- Age
- Native language
- Occupation

Learning

- CEFR
- Goal
- Deadline
- Weekly hours

Preferences

- Interests
- Likes
- Dislikes

Teaching

- Homework
- Attendance
- Notes

Progress

- Grammar completed
- Vocabulary
- Listening
- Speaking
- Reading
- Writing

---

# Module 2 — Curriculum Builder

Input

```
Pedro

Current Level:
B1

Goal:
IELTS 7

Time:
6 months

2 lessons/week
```

Output

```
24 Units

96 Lessons

Grammar progression

Vocabulary progression

Assessment schedule

Projects

Milestones
```

---

# Module 3 — Lesson Planner

Input

Unit 8

Lesson 2

Output

```
Objectives

Warm-up

Presentation

Practice

Production

Homework

Extension

Teacher Notes
```

PPP by default, with support for TBLT or ESA later.

---

# Module 4 — Material Generator

Automatically creates

- Slides
- Worksheet
- Teacher notes
- Student handout
- Homework
- Answer key

---

# Module 5 — Assessment Builder

Creates

Diagnostic

Quiz

Writing

Speaking

Listening

Rubric

---

# Module 6 — Feedback

Given student work

Returns

```
Grammar

Vocabulary

Pronunciation

Fluency

Task Achievement

CEFR estimate

Suggested homework

Next lesson recommendations
```

---

# Module 7 — Content Finder

Searches

- BBC
- Reuters
- VOA
- British Council
- TED
- YouTube

Returns

```
Suitable resources

Difficulty

Vocabulary

Discussion questions

Estimated lesson duration
```

---

# Database

I'd start with JSON because it's easy to version and inspect.

```
/students

/pedro.json

/maria.json
```

Example

```
{
  "name":"Pedro",
  "level":"B1",
  "goal":"IELTS",
  "completed_units": [1,2,3],
  "grammar": {
    "present_perfect":"mastered",
    "conditionals":"learning"
  }
}
```

---

# Lesson schema

```
Lesson

├── Metadata
├── Objectives
├── Vocabulary
├── Grammar
├── Warm-up
├── Presentation
├── Practice
├── Production
├── Homework
├── Teacher Notes
├── Resources
└── Assessment
```

Everything uses this structure.

---

# Technology

## Frontend

- Next.js
- Tailwind
- shadcn/ui

---

## Backend

- Django + Django REST Framework

Reason:

- Excellent admin interface
- Mature ORM
- Easy document generation
- Strong authentication
- Python AI ecosystem

---

## Database

PostgreSQL

---

## Storage

Markdown + JSON

Generated files

```
lesson.md

worksheet.md

slides.md

quiz.json
```

This makes version control straightforward.

---

# AI layer

Rather than one large prompt, use specialized agents.

## 1. Curriculum Agent

Produces the syllabus.

---

## 2. Lesson Agent

Creates the lesson.

---

## 3. Material Agent

Produces classroom resources.

---

## 4. Assessment Agent

Generates evaluations.

---

## 5. Feedback Agent

Corrects student work.

---

## 6. Resource Agent

Finds authentic materials.

---

# UI

```
Dashboard

├── Students
├── Courses
├── Lessons
├── Resources
├── Assessments
├── Generator
├── Library
└── Settings
```

---

# Lesson screen

```
Student

CEFR

Current Unit

━━━━━━━━━━━━━━

Generate Lesson

━━━━━━━━━━━━━━

Objectives

Slides

Worksheet

Homework

Assessment

Teacher Notes

Export PDF

Export DOCX

Export PPTX
```

---

# File structure

```
teacher-ai/

apps/
    web/
    api/

agents/
    curriculum/
    lesson/
    materials/
    assessment/
    feedback/
    resources/

core/
    cefr/
    grammar/
    vocabulary/

templates/
    worksheets/
    slides/
    quizzes/

students/

courses/

generated/

docs/
```

---

# Future versions

## v2

- Spaced repetition
- Vocabulary tracking
- Attendance
- Gradebook
- Learning analytics

---

## v3

- Speech recognition
- Pronunciation scoring
- Live transcription
- Classroom assistant
- AI role-play partner

---

## v4

- Automatic weekly planning
- Cambridge exam mode
- IELTS mode
- TOEFL mode
- Business English mode
- Kids mode
- ESP modules (Medicine, Aviation, Law, IT, etc.)