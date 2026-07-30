# Renderer Specifications

**Version:** 1.0

**Status:** Canonical Specification

**Depends on:** Canonical Lesson Model (CLM)

---

# 1. Purpose

A renderer transforms a **Canonical Lesson Model (CLM)** into a target output format without changing its pedagogical meaning.

The renderer **must never invent educational content** unless explicitly authorized by the rendering profile.

Therefore:

```
Lesson Model
        ↓
Renderer
        ↓
Output
```

not

```
Lesson Model
        ↓
AI creates new lesson
        ↓
Output
```

The renderer is deterministic.

---

# 2. Renderer Principles

Every renderer must follow these principles.

## Fidelity

The rendered output must preserve the instructional intent.

---

## Determinism

Given the same

- Lesson
- Theme
- Settings

the renderer must always produce the same output.

---

## Separation of Concerns

Pedagogy belongs to the Lesson Model.

Presentation belongs to the Renderer.

---

## Statelessness

A renderer never stores lesson data.

It only transforms.

---

## Extensibility

Renderers may define additional presentation options but may never require changes to the CLM.

---

# 3. Rendering Pipeline

```
Canonical Lesson Model
            │
            ▼
Schema Validation
            │
            ▼
Dependency Resolution
            │
            ▼
Rendering Profile
            │
            ▼
Theme
            │
            ▼
Layout Engine
            │
            ▼
Output Adapter
            │
            ▼
Export
```

---

# 4. Renderer Architecture

```
Renderer

├── Parser
├── Validator
├── Resolver
├── Theme Engine
├── Layout Engine
├── Asset Manager
├── Accessibility Engine
├── Export Engine
└── Post Processor
```

---

# 5. Renderer Interface

Every renderer implements exactly the same interface.

```tsx
interface Renderer {

    id: string

    version: string

    accepts: Lesson

    validate()

    preprocess()

    render()

    postprocess()

    export()

}
```

---

# 6. Rendering Profiles

Profiles define *what* should appear.

Themes define *how* it looks.

```
Lesson

↓

Profile

↓

Theme

↓

Renderer

↓

Output
```

---

Example

```
Teacher Profile

+

Minimal Theme

↓

Teacher Guide
```

---

# 7. Standard Profiles

## Presentation

Audience

Teacher + Students

Purpose

Visual support

---

Includes

✓ Images

✓ Activities

✓ Vocabulary

✓ Timers

✓ Questions

---

Excludes

✗ Teacher commentary

✗ Rubrics

✗ Assessment answers

---

## Worksheet

Audience

Student

Includes

✓ Exercises

✓ Writing space

✓ Images

✓ Reading texts

---

Excludes

✗ Answers

✗ Teacher notes

---

## Teacher Guide

Includes

Everything

Objectives

Estimated timing

Solutions

Notes

Alternative activities

Expected answers

Difficulty warnings

Common errors

Extensions

---

## Homework

Only blocks tagged

```
homework
```

---

## Quiz

Only blocks tagged

```
assessment
```

---

## Student Notes

Includes

Grammar

Vocabulary

Examples

Summaries

---

## Printable Lesson

Includes

Everything necessary for classroom delivery.

---

# 8. Rendering Themes

Theme controls appearance.

Never content.

---

Example

```
Modern

Corporate

Kids

Minimal

Dark

Cambridge

British Council

Apple

Google

Black & White
```

Theme specifies

Fonts

Spacing

Icons

Colours

Borders

Animation

Illustrations

---

# 9. Renderer Inputs

Mandatory

```
Lesson

Profile

Theme
```

Optional

```
Teacher Preferences

Student Preferences

Locale

Accessibility Settings

Brand Kit

School Template
```

---

# 10. Renderer Outputs

Supported outputs

```
HTML

PDF

DOCX

PPTX

Keynote

Google Slides

Markdown

JSON

XML

LaTeX

EPUB

SCORM

IMS Common Cartridge
```

---

# 11. Block Rendering

Each lesson block knows how it should be rendered.

Example

```
Vocabulary Block

↓

Presentation

↓

Flashcards
```

Worksheet

↓

Table

Teacher Guide

↓

Vocabulary + Notes

Quiz

↓

Gap Fill

Same block.

Different representation.

---

# 12. Block Renderer Registry

```
Text

Image

Video

Audio

Vocabulary

Grammar

Timeline

Dialogue

Reading

Listening

Roleplay

Discussion

Quiz

Homework

Reflection

Project

Assessment

Rubric

Teacher Note

Speaking Prompt

Writing Prompt

Pronunciation

Game

Flashcards

Mind Map

Infographic

Chart
```

Every block has its own renderer.

---

# 13. Layout Engine

Layout is independent.

Example

```
A4 Portrait

Letter

Landscape

16:9

4:3

Mobile

Tablet

Desktop
```

---

Rules

Avoid orphan titles.

Avoid broken tables.

Keep activities together.

Split intelligently.

Maintain reading order.

---

# 14. Asset Manager

Responsible for

Images

Icons

Videos

Audio

QR Codes

SVG

Charts

Tables

---

Responsibilities

Compression

Caching

Deduplication

Licensing

Resolution

Cropping

Alt Text

---

# 15. Accessibility Engine

Must support

WCAG

PDF/UA

Screen Readers

High Contrast

Large Fonts

Dyslexia Fonts

Captions

Subtitles

Alternative Text

Reading Order

Semantic Headings

Keyboard Navigation

Accessible Tables

Colour Contrast

Language Metadata

---

# 16. Localization

Every renderer must support

```
Language

Date format

Units

Spelling

RTL languages

Fonts

Paper size

Quotation style
```

---

# 17. Conditional Rendering

Every block has conditions.

Example

```
Visible

Teacher

Student

Both

Assessment

Homework

Presentation
```

or

```
Minimum CEFR

Maximum CEFR

Requires Audio

Requires Projector

Requires Internet
```

---

# 18. Dynamic Rendering Rules

Example

Vocabulary

```
Presentation

↓

Image
↓

Definition
↓

Example
```

Worksheet

↓

Definition

↓

Gap Fill

↓

Writing Space

Teacher Guide

↓

Definition

↓

Teaching Tips

↓

Expected Problems

---

# 19. Pagination Engine

Responsibilities

Page breaks

Keep tables together

Keep questions together

Avoid splitting dialogues

Prevent isolated headings

Widow/orphan control

Automatic numbering

---

# 20. Numbering Engine

Supports

```
Activities

Exercises

Objectives

Vocabulary

Grammar

Questions

Figures

Tables

Pages
```

Automatic.

---

# 21. Cross References

Automatically resolve

```
See Activity 4

See Page 12

Vocabulary #8

Homework Exercise 2

Appendix A
```

---

# 22. Versioning

Every rendered file stores

```
Lesson ID

Renderer Version

Theme Version

Render Date

Profile

Build Number

Language

Teacher

Student

Hash
```

---

# 23. Export Adapters

Each format has its own adapter.

```
HTML Adapter

↓

DOM

↓

Browser
```

```
PDF Adapter

↓

PDF Engine

↓

PDF
```

```
Slides Adapter

↓

Slide Objects

↓

PPTX
```

---

# 24. Validation

Before rendering

Validate

Missing objectives

Broken references

Missing assets

Duplicate IDs

Circular references

Missing answers

Missing vocabulary

Invalid durations

Broken dependencies

---

# 25. Error Handling

Severity

```
INFO

WARNING

ERROR

FATAL
```

Example

```
WARNING

Activity has no estimated duration.
```

---

# 26. Performance Targets

```
Lesson

<100 ms validation

<300 ms preprocessing

<2 s HTML

<5 s PDF

<5 s PPTX

<2 s DOCX
```

Large courses

Incremental rendering.

---

# 27. Plugin System

Every renderer supports plugins.

Example

```
Mermaid

MathJax

IPA Renderer

QR Generator

Timeline Renderer

Mindmap Renderer

Cambridge Rubric Renderer

Speech Bubble Renderer

Comic Renderer
```

---

# 28. Renderer Manifest

Every renderer publishes a manifest.

```json
{
  "id": "pptx-renderer",
  "version": "2.1",
  "name": "PowerPoint Renderer",
  "profiles": [
    "presentation"
  ],
  "formats": [
    "pptx"
  ],
  "supportsAnimations": true,
  "supportsAudio": true,
  "supportsVideo": true,
  "supportsInteractive": false,
  "supportsAccessibility": true,
  "themeEngine": "v3",
  "layoutEngine": "v2"
}
```

---

# 29. Rendering Profiles Matrix

| Feature | Slides | Worksheet | Teacher Guide | Homework | Quiz | Student Notes | PDF |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Objectives | ✓ | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ |
| Vocabulary | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Grammar Notes | ✓ | Optional | ✓ | Optional | ✗ | ✓ | ✓ |
| Teacher Notes | ✗ | ✗ | ✓ | ✗ | ✗ | ✗ | Optional |
| Answer Keys | ✗ | Optional (teacher edition) | ✓ | Optional | ✓ | ✗ | Configurable |
| Images | ✓ | ✓ | ✓ | Optional | Optional | ✓ | ✓ |
| Audio Links | ✓ | QR/Link | ✓ | QR/Link | Optional | QR/Link | QR/Link |
| Video Links | ✓ | QR/Link | ✓ | Optional | ✗ | QR/Link | QR/Link |
| Assessment Blocks | Optional | Optional | ✓ | Optional | ✓ | ✗ | Optional |
| Timing | ✗ | ✗ | ✓ | ✗ | ✗ | ✗ | Optional |

---

# 30. Renderer Roadmap

## Phase 1 (Core)

- HTML
- Markdown
- PDF
- DOCX

## Phase 2 (Teaching)

- PPTX
- Keynote
- Google Slides
- Printable Worksheet
- Teacher Guide

## Phase 3 (LMS)

- SCORM 1.2
- SCORM 2004
- IMS Common Cartridge
- Moodle XML
- Canvas Package

## Phase 4 (Interactive)

- Interactive HTML lessons
- Mobile lesson viewer
- Student web portal
- Live presentation mode
- Adaptive digital worksheet

---

## Future Extension: Multi-Pass Rendering

Instead of rendering in a single step, adopt a compiler-inspired pipeline:

```
Canonical Lesson Model
        │
        ▼
Validation Pass
        ▼
Pedagogical Resolution Pass
        ▼
Asset Resolution Pass
        ▼
Accessibility Enrichment Pass
        ▼
Layout Planning Pass
        ▼
Target Rendering Pass
        ▼
Post-processing Pass
        ▼
Output Artifact
```

Each pass has a single responsibility, is independently testable, and produces an intermediate representation. This makes the rendering system easier to debug, optimize, and extend. New formats (e.g., Apple Keynote, Canva, Genially, H5P, or future interactive standards) can reuse the same upstream pipeline while implementing only the final rendering stage. This separation mirrors mature compiler architectures and will make the platform significantly more maintainable as it grows.