# Resource Catalog Specification (RCS)

**Version:** 1.0

**Status:** Canonical Specification

---

# 1. Purpose

The **Resource Catalog Specification (RCS)** defines a canonical metadata model for every external or internally generated educational resource used by the platform.

The Resource Catalog **does not store lessons**.

Instead, it stores educational assets that can be referenced by the Canonical Lesson Model.

Resources may include:

- articles
- books
- podcasts
- videos
- audio
- images
- infographics
- diagrams
- websites
- worksheets
- quizzes
- presentations
- games
- AI-generated content
- teacher-created content
- student submissions

Every resource must be discoverable, reusable, searchable, versioned and objectively described.

---

# 2. Design Principles

## Resource-first

Lessons reference resources.

Resources never belong to lessons.

---

## Immutable Identity

Every resource receives

```
Resource ID
```

which never changes.

Example

```
bbc.article.2026.001284
```

---

## Metadata over Content

The catalog stores metadata.

Large assets remain in object storage.

---

## Renderer Independent

The catalog contains zero layout information.

No

- font
- colour
- slide number
- worksheet formatting

---

## Extensible

Every resource type inherits from a common schema.

---

# 3. Resource Lifecycle

```
Acquire

↓

Validate

↓

Normalize

↓

Enrich

↓

Review

↓

Publish

↓

Use

↓

Archive
```

---

# 4. Resource Classification

## Primary Categories

```
Article

Video

Podcast

Audio

Image

Book

Book Chapter

Worksheet

Presentation

Quiz

Game

Conversation

Dialogue

Transcript

Dataset

Grammar Note

Vocabulary List

Infographic

Diagram

Teacher Note

Student Submission

Project

Assessment

Interactive Activity

Simulation

External Link
```

---

# 5. Core Resource Schema

Every resource contains

```yaml
id
type
title
description
language
status
version
author
publisher
license
created_at
updated_at
source
```

---

# 6. Identity

```yaml
id:
type: string
immutable: true
globally_unique: true
```

Example

```
resource.video.bbc.001294
```

---

# 7. Versioning

```yaml
version:
major
minor
patch
```

Example

```
2.4.1
```

---

# 8. Resource Status

Allowed values

```
Draft

Imported

Validated

Reviewed

Published

Deprecated

Archived
```

---

# 9. Educational Metadata

Every educational resource contains

```yaml
cefr_min

cefr_max

estimated_age

estimated_duration

difficulty

skill_focus

learning_objectives

grammar

vocabulary

functions

pronunciation

topics

keywords
```

---

Example

```yaml
cefr_min: B1

cefr_max: B2

duration: 12

skills:

- Listening
- Speaking

grammar:

- Present Perfect

topics:

- Travel
- Tourism

functions:

- Giving advice
```

---

# 10. Language Metadata

```yaml
language

dialect

accent

register

formality

variety
```

Example

```yaml
language: English

dialect: British

accent: RP

register: Neutral

formality: Informal
```

---

# 11. Topic Taxonomy

Every topic belongs to a hierarchy.

Example

```
Travel

├── Airports

├── Hotels

├── Backpacking

├── Tourism

├── Business Travel

└── Immigration
```

Never free text.

---

# 12. Grammar Mapping

Grammar references the Grammar Database.

Never strings.

```yaml
grammar:

- grammar.present-perfect

- grammar.modals-obligation
```

---

# 13. Vocabulary Mapping

References Vocabulary Database.

```yaml
vocabulary

- vocab.airport

- vocab.luggage

- vocab.boarding-pass
```

---

# 14. Functional Language

References Function Library.

```yaml
functions

- asking_permission

- requesting_information

- making_suggestions
```

---

# 15. Skills

Allowed values

```
Reading

Listening

Writing

Speaking

Grammar

Vocabulary

Pronunciation

Interaction

Mediation
```

---

# 16. Resource Quality

Every imported resource receives scores.

```yaml
accuracy

clarity

educational_value

engagement

difficulty_accuracy

linguistic_quality

appropriateness

authenticity
```

Scale

```
1–5
```

---

# 17. Licensing

```yaml
license_type

copyright_owner

redistribution

commercial_use

modification

attribution_required

expiration
```

---

Possible

```
Public Domain

Creative Commons

Licensed

Purchased

Internal

Generated

Restricted
```

---

# 18. Source Metadata

```yaml
publisher

publication

publication_date

retrieval_date

url

doi

isbn
```

---

# 19. Accessibility

```yaml
captions

transcript

alt_text

screen_reader

high_contrast

large_print

dyslexia_friendly
```

---

# 20. Search Metadata

Every resource becomes searchable.

Fields

```yaml
keywords

synonyms

tags

entities

topics

grammar

skills

level

duration

resource_type
```

---

# 21. Content Types

---

## Article

Additional fields

```yaml
word_count

reading_time

genre

headline

subheading

author

publisher

images

references
```

---

## Video

```yaml
duration

resolution

subtitles

captions

speaker_count

visual_complexity

transcript

thumbnail

platform

channel
```

---

## Podcast

```yaml
duration

episode

series

host

guest

transcript

audio_quality

noise_level
```

---

## Image

```yaml
width

height

dominant_colors

objects

scene

people_count

ocr

description
```

---

## Audio

```yaml
duration

sample_rate

channels

transcript

noise

accent
```

---

## Worksheet

```yaml
pages

activities

answer_key

editable

print_ready
```

---

## Quiz

```yaml
question_count

question_types

time_limit

pass_score

feedback
```

---

## Book

```yaml
isbn

edition

publisher

publication_year

chapters
```

---

# 22. Transcript Specification

Every transcript is timestamped.

```yaml
start

end

speaker

text

confidence
```

---

# 23. Vocabulary Extraction

Automatically generated.

Each entry

```yaml
lemma

surface

frequency

cefr

ipa

definition

example

collocations
```

---

# 24. Grammar Extraction

```yaml
grammar_point

frequency

examples

complexity
```

---

# 25. AI Enrichment

Automatically produced.

```yaml
summary

key_points

discussion_questions

possible_activities

lesson_ideas

common_errors

assessment_opportunities
```

---

# 26. Pedagogical Annotation

Every resource includes teacher-oriented metadata.

```yaml
warmup_possible

presentation_possible

practice_possible

production_possible

homework_possible

assessment_possible
```

---

# 27. Classroom Constraints

```yaml
internet_required

printing_required

projector_required

audio_required

group_work

pair_work

individual
```

---

# 28. Difficulty Metrics

Store measurable values.

```yaml
reading_grade

lexical_density

sentence_length

speech_rate

idea_density

grammar_complexity

vocabulary_complexity
```

---

# 29. Relationship Graph

Resources relate to other resources.

```
Video

↓

Transcript

↓

Vocabulary

↓

Worksheet

↓

Quiz

↓

Lesson
```

Relationships

```yaml
parent

children

references

derived_from

translation

adaptation

duplicate
```

---

# 30. Renderer Metadata

Renderers may request

```yaml
preferred_thumbnail

preview_image

preview_text

icon

colour
```

Only preview information.

Never layout.

---

# 31. Storage Architecture

```
Resource
│
├── Metadata
├── Educational Metadata
├── AI Metadata
├── Search Metadata
├── Relationships
├── Analytics
└── Assets
```

Assets stored separately

```
S3

Cloud Storage

Supabase Storage

Dropbox

Git LFS
```

---

# 32. Analytics

Track usage independently from lesson content.

```yaml
times_used

teachers

students

average_rating

completion_rate

average_duration

average_success

last_used

favorite_count
```

---

# 33. Review Workflow

```
Imported

↓

AI Analysis

↓

Metadata Extraction

↓

Quality Validation

↓

Human Review

↓

Published
```

---

# 34. Validation Rules

Mandatory

- ID must be globally unique.
- Resource type must exist in the controlled vocabulary.
- License metadata is required.
- At least one supported language.
- At least one CEFR range.
- At least one skill mapping.
- At least one topic reference.
- Educational objectives must reference the Educational Domain Model.
- Grammar and vocabulary references must resolve to canonical IDs.
- Accessibility metadata must be present, even if values are `false` or `unknown`.
- Relationships cannot create circular dependencies for derived resources.
- Every external URL must have a retrieval timestamp.

---

# 35. Indexes

To support efficient retrieval, maintain indexes on:

### Identity

- Resource ID
- Version
- Status

### Educational

- CEFR
- Skills
- Grammar
- Vocabulary
- Functions
- Topics
- Estimated duration
- Resource type

### Technical

- Language
- Accent
- License
- Publisher
- File format
- Transcript availability

### Search

- Full-text title
- Description
- Transcript
- AI summary
- Keywords
- Entities

---

# 36. Canonical Resource Object

```yaml
Resource
├── Identity
├── Version
├── Status
├── Technical Metadata
├── Educational Metadata
├── Linguistic Metadata
├── Pedagogical Metadata
├── Accessibility Metadata
├── AI Enrichment
├── Search Metadata
├── Analytics
├── Relationships
├── Validation
├── Assets
└── Provenance
```

---

# 37. Integration Contracts

The Resource Catalog acts as a shared service for the entire platform. It exposes immutable resources while allowing metadata enrichment and analytics to evolve independently.

| Consumer | Reads | Writes |
| --- | --- | --- |
| Curriculum Builder | Topics, CEFR coverage, resource availability | — |
| Lesson Generator | Educational metadata, AI annotations, relationships | Resource references only |
| Canonical Lesson Model | Resource IDs and rendering hints | Resource references only |
| Renderer Pipeline | Assets, previews, accessibility metadata | — |
| Assessment Generator | Vocabulary, grammar, transcripts, AI enrichment | Derived assessment resources |
| Vocabulary Engine | Vocabulary mappings, frequency, collocations | Vocabulary mastery analytics |
| Grammar Engine | Grammar mappings and examples | Grammar usage analytics |
| Student Model | Resource consumption history | Learning evidence |
| Recommendation Engine | Topics, analytics, relationships | Recommendation scores |
| Analytics Service | Usage metrics and completion data | Aggregated analytics |

The Resource Catalog is therefore a **canonical repository of educational assets**, not a content management system for lessons. It provides stable, richly annotated resources that every other subsystem can reference, ensuring consistency, reuse, traceability, and extensibility across the entire teaching platform.