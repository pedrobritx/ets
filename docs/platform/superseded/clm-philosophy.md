> **Superseded.** This is one of two overlapping Canonical Lesson Model documents in the
> original export. Both are merged into
> [docs/platform/canonical-lesson-model.md](../canonical-lesson-model.md), which is the
> normative specification. This copy contributed the Rendering Profiles, Lesson Studio,
> and block-lifecycle material, retained there as non-normative sections.
>
> Kept for provenance. Do not cite it as authority. See [CANON.md](../../../CANON.md)
> decision **D4**.

# Canonical Lesson Model (CLM)

# Philosophy

```
AI
 │
 ▼
Canonical Lesson Model (JSON)
 │
 ├──────────────┬─────────────┬─────────────┬──────────────┐
 ▼              ▼             ▼             ▼              ▼
Slides     Worksheet     Teacher      Student PDF     Homework
Renderer    Renderer       Guide        Renderer      Renderer
                                              │
                                              ▼
                                            Quiz
```

The AI never generates slides.

The AI generates **a lesson**.

Everything else is presentation.

---

# Canonical Lesson Model

Instead of a document...

```
Lesson.docx
```

...the lesson is data.

```
Lesson
│
├── metadata
├── objectives
├── language
├── resources
├── activities
├── assessments
├── homework
├── notes
└── settings
```

---

# Metadata

```
{
  "id":"lesson-001",
  "version":"1.0",
  "author":"AI",
  "teacher":"Pedro",
  "student":"John",
  "course":"General English",
  "cefr":"B1",
  "duration":90,
  "created":"..."
}
```

---

# Learning objectives

Instead of text.

```
Students will...

...
```

Store them as objects.

```
[
 {
   "id":"obj1",
   "type":"grammar",
   "cefr":"B1",
   "text":"Use the Present Perfect to describe experiences."
 }
]
```

---

# Vocabulary

Not a paragraph.

A database.

```
{
 "word":"achievement",
 "phonemic":"əˈtʃiːvmənt",
 "partOfSpeech":"noun",
 "frequency":"high",
 "example":"She achieved her dream."
}
```

Now renderers decide whether to show IPA.

Slides?

Yes.

Worksheet?

Yes.

Quiz?

Maybe.

---

# Activities

This is the heart.

Everything becomes an activity.

```
Warm-up

Presentation

Practice

Production

Reflection
```

becomes

```
{
 "id":"activity-07",

 "phase":"practice",

 "duration":15,

 "interaction":"pairs",

 "type":"matching",

 "teacher":[...],

 "student":[...],

 "resources":[...],

 "answers":[...]
}
```

Notice there is no worksheet.

No slide.

No PDF.

Only learning activities.

---

# Resources

Every resource is independent.

```
{
 "type":"youtube",
 "title":"BBC Learning English",
 "url":"...",
 "start":"01:20",
 "end":"03:45"
}
```

or

```
{
 "type":"image",
 "caption":"Busy airport"
}
```

or

```
{
 "type":"audio"
}
```

---

# Grammar

```
{
 "topic":"Present Perfect",

 "rules":[...],

 "examples":[...],

 "commonMistakes":[...],

 "timeline":true
}
```

Slides may display the timeline.

Worksheet may omit it.

---

# Quiz

Again...

Not formatted.

Structured.

```
{
 "type":"multiple-choice",

 "question":"Choose the correct answer.",

 "options":[...],

 "answer":2,

 "feedback":"..."
}
```

---

# Homework

```
{
 "estimatedTime":20,

 "activities":[...]
}
```

---

# Teacher notes

```
{
 "beforeClass":[...],

 "duringClass":[...],

 "possibleProblems":[...],

 "solutions":[...]
}
```

---

# The lesson is NOT fixed

Instead...

It becomes editable.

Think Figma.

---

## Lesson Builder

```
□□□□□□□□□□□□□□□□□□□□□□□□

Objectives

□□□□□□□□□□□□□□□□□□□□□□□□

Vocabulary

□□□□□□□□□□□□□□□□□□□□□□□□

Activities

□□□□□□□□□□□□□□□□□□□□□□□□

Assessment

□□□□□□□□□□□□□□□□□□□□□□□□
```

Every block can be edited.

---

# Block system

Everything is a block.

```
Lesson

├── Text

├── Vocabulary

├── Grammar

├── Timeline

├── Image

├── Video

├── Discussion

├── Roleplay

├── Exercise

├── Quiz

├── Homework

├── Reflection
```

Very similar to Notion.

---

Each block has properties.

Example

```
Discussion Block

Title

Prompt

Duration

Pair

Groups

Whole Class

Teacher Tips

Expected Output
```

---

# Drag-and-drop

Teacher can

Move

Duplicate

Delete

Merge

Collapse

Convert

Example

```
Discussion

↓

Convert to

↓

Debate
```

Same content.

Different renderer.

---

# Themes

Rendering becomes

```
Lesson

↓

PowerPoint Theme

↓

Modern Slides
```

or

```
Lesson

↓

Worksheet Theme

↓

Black and White
```

No AI involved.

---

# Rendering Profiles

Each output has rules.

## Slides

Show

✓ Images

✓ Big fonts

✓ Animations

Hide

✗ Teacher notes

✗ Answer key

---

## Teacher Guide

Show

✓ Everything

✓ Notes

✓ Timing

✓ Answers

---

## Student Worksheet

Hide

✓ Answers

✓ Teacher notes

Show

✓ Exercises

✓ Space to write

---

## Homework

Show

Only

Homework blocks

---

## Quiz

Collect

Every assessment block.

Automatically generate

```
Quiz
```

---

# Customization Before Rendering

This is where the CLM really shines.

After AI generates the lesson, the teacher enters a **Lesson Studio**.

Instead of editing a Word document, they're editing the lesson model.

For example:

```
Objectives

☑ Grammar

☑ Speaking

☑ Vocabulary

☐ Pronunciation
```

Disable pronunciation.

Every renderer updates automatically.

---

Increase lesson length.

```
90 min

↓

120 min
```

AI suggests

- one discussion
- one game
- extra practice

---

Change methodology

```
PPP

↓

Task-Based Learning
```

The activities reorganize.

---

Difficulty

```
B1

↓

B2
```

Vocabulary

Examples

Questions

Reading

all regenerate.

---

Homework

```
None

Short

Medium

Long

Project
```

---

Assessment

```
Formative

Diagnostic

Summative

Cambridge

IELTS

TOEFL
```

---

Teaching style

```
Teacher-centred

Balanced

Student-centred
```

---

Interaction

```
Pairs

Groups

Whole class

Individual
```

---

Technology

```
Digital

Paper

Hybrid
```

Renderers adapt accordingly.

---

# Extension System

One design choice I'd make from day one is to make every block extensible.

A `GrammarBlock`, `DiscussionBlock`, or `QuizBlock` should expose the same lifecycle:

```
Input
   ↓
Validation
   ↓
AI enrichment
   ↓
Teacher editing
   ↓
Rendering
```

That means later you can add entirely new block types—`EscapeRoomBlock`, `DebateBlock`, `PronunciationLabBlock`, `AIConversationBlock`, `VRActivityBlock`—without changing the lesson engine itself. The engine orchestrates blocks; blocks encapsulate pedagogy.

---

# Long-term Architecture

```
                 Student Profile
                        │
                        ▼
              Curriculum Engine
                        │
                        ▼
                 Lesson Generator
                        │
                        ▼
          Canonical Lesson Model (JSON)
                        │
        ┌───────────────┼────────────────┐
        │               │                │
   Lesson Studio   Validation Engine   AI Assistant
        │               │                │
        └───────────────┼────────────────┘
                        ▼
                 Render Pipeline
        ┌──────┬────────┬────────┬────────┬────────┐
        ▼      ▼        ▼        ▼        ▼
     Slides Worksheet Teacher  Student  Assessment
                        Guide     PDF
```