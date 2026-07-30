# Knowledge Graph Specification (KGS)

**Version:** 1.0

## Purpose

The Knowledge Graph (KG) represents every educational concept and every relationship between concepts.

The graph is **descriptive**, not procedural.

It stores knowledge.

It never stores documents.

A lesson is simply a temporary traversal of the graph.

---

# Design Principles

## 1. Everything is a node.

Grammar.

Vocabulary.

Videos.

Activities.

Objectives.

Assessments.

Students.

Lessons.

Everything.

---

## 2. Everything is connected.

Nothing exists alone.

Present Perfect

↓

requires

↓

Past Participle

↓

appears in

↓

Travel

↓

recommended by

↓

Lesson 42

---

## 3. Lessons are graph traversals.

A lesson is **not**

```
Grammar
Vocabulary
Worksheet
Homework
```

Instead

```
Student

↓

Needs

↓

Present Perfect

↓

Requires

↓

Travel Vocabulary

↓

Suitable Activity

↓

Suitable Assessment

↓

Homework
```

---

## 4. AI never invents pedagogy.

AI selects

AI combines

AI adapts

AI explains

The graph defines pedagogy.

---

# Layered Architecture

```
Knowledge Graph

├── Educational Layer
├── Linguistic Layer
├── Resource Layer
├── Pedagogical Layer
├── Assessment Layer
├── Student Layer
├── Rendering Layer
└── Metadata Layer
```

---

# Node Taxonomy

Everything inherits

```
Node

├── id
├── type
├── title
├── description
├── metadata
├── tags
├── relationships
└── provenance
```

---

# Educational Layer

Represents curriculum.

## Course

Example

```
General English B1
```

Fields

```
id

title

description

cefr

duration

version
```

---

## Unit

```
Travel

Technology

Health

Food
```

---

## Lesson Objective

Not lesson.

Objective.

```
Describe experiences

Give advice

Express obligation

Negotiate
```

---

# Linguistic Layer

Largest section.

---

## Grammar

Node

```
Grammar

id

title

cefr

category

difficulty

frequency

description
```

Example

```
Present Perfect
```

Relationships

```
requires

extends

contrasts

confusedWith

appearsIn

assessedBy

explainedBy

practisedBy
```

---

## Vocabulary

Each lemma.

Example

```
achievement
```

Fields

```
lemma

POS

IPA

Frequency

CEFR

Register

Origin
```

Relationships

```
belongsToTopic

collocatesWith

synonymOf

antonymOf

derivedFrom

appearsWith

exampleSentence

taughtBy
```

---

## Functional Language

Example

```
Making Requests

Giving Opinions

Interrupting

Complaining
```

---

## Pronunciation

Nodes

```
Sound

Stress

Intonation

Connected Speech

Weak Forms

Minimal Pair
```

---

## Skill

```
Reading

Listening

Speaking

Writing

Interaction

Mediation
```

---

# Pedagogical Layer

---

## Activity

Node

```
Information Gap

Roleplay

Debate

Running Dictation
```

Properties

```
duration

materials

difficulty

grouping

noiseLevel

movement

digitalFriendly
```

Relationships

```
teaches

requires

recommendedFor

alternativeTo

variationOf
```

---

## Methodology

Nodes

```
PPP

ESA

TBLT

CLT

Dogme

Lexical
```

Relationships

```
uses

prefers

avoids

organises
```

---

## Teaching Strategy

Examples

```
Scaffolding

Guided Discovery

Eliciting

Concept Checking

Delayed Error Correction
```

---

# Resource Layer

---

## Article

Properties

```
publisher

topic

difficulty

license

wordCount

readingTime

URL
```

---

## Video

```
duration

transcript

subtitle

accent

speed

speaker
```

---

## Podcast

---

## Image

---

## Audio

---

Relationships

```
illustrates

explains

containsVocabulary

containsGrammar

recommendedFor

alternativeTo
```

---

# Assessment Layer

---

## Question

Properties

```
type

difficulty

correctAnswer

distractors

feedback

estimatedTime
```

Relationships

```
tests

requires

generatedFrom

belongsTo
```

---

## Rubric

Example

```
Cambridge Writing B2
```

---

## Criterion

```
Grammar

Vocabulary

Task Achievement

Coherence

Fluency
```

---

# Student Layer

Probably the most dynamic layer.

---

## Student

Relationships only.

Never duplicate knowledge.

Instead

```
Pedro

mastered

↓

Present Perfect

learning

↓

First Conditional

strugglesWith

↓

Listening
```

---

## Competency

Stores

```
confidence

evidence

lastSeen

masteryScore
```

---

## Learning Goal

```
IELTS

Conversation

Business English
```

---

# Rendering Layer

Important.

Lessons do not point to PDFs.

They point to renderers.

Example

```
Lesson

renderedBy

↓

PowerPoint Renderer

renderedBy

↓

Worksheet Renderer
```

---

# Metadata Layer

Everything

has

```
author

source

license

quality

reviewer

creationDate

revisionDate

AIModel

confidence
```

---

# Relationship Taxonomy

Instead of random strings.

Define controlled vocabulary.

## Educational

```
requires

extends

precedes

follows

belongsTo

partOf

covers
```

---

## Linguistic

```
uses

contains

contrasts

confusedWith

derivedFrom

collocatesWith

pronouncedLike
```

---

## Pedagogical

```
teaches

practises

assesses

explains

introduces

reviews

reinforces
```

---

## Difficulty

```
tooEasy

appropriateFor

challengingFor
```

---

## Resources

```
illustratedBy

explainedBy

demonstratedBy

supportedBy
```

---

## Assessment

```
testedBy

evaluatedBy

measuredBy
```

---

# Example Traversal

Student

↓

B1

↓

Needs

↓

Present Perfect

↓

Requires

↓

Past Participle

↓

Vocabulary

↓

Travel

↓

Resources

↓

BBC Video

↓

Activities

↓

Information Gap

↓

Assessment

↓

Speaking Task

↓

Homework

Automatically generated.

---

# Graph Domains

```
Educational

Grammar

Vocabulary

Functions

Pronunciation

Skills

Methodologies

Activities

Assessments

Resources

Students

Courses

Lessons

Renderers

AI Prompts
```

---

# Canonical IDs

Everything gets immutable IDs.

Example

```
GRM-PRESENT-PERFECT

VOC-ACHIEVEMENT

ACT-ROLEPLAY

RES-YOUTUBE-1452

Q-MCQ-3421

SKILL-SPEAKING

CEFR-B1
```

Never rename IDs.

---

# Versioning

Nodes

```
version

status

deprecated

supersededBy
```

Lessons generated in 2032 should still work.

---

# Provenance

Every node stores where it came from.

```
Cambridge

British Council

Oxford

Teacher Authored

AI Generated

Student Generated
```

Nothing becomes "truth" without provenance.

---

# Inference Rules

The graph should support rule-based reasoning independently of AI. Examples include:

```
IF
Student mastered X

AND

X prerequisiteOf Y

THEN

Y becomes available
```

```
IF

Vocabulary CEFR > Student CEFR + 1

THEN

Mark as unsuitable
```

```
IF

Activity requires groups

AND

Class size = 1

THEN

Suggest variation
```

```
IF

Lesson duration < Total activity duration

THEN

Flag scheduling conflict
```

These rules make lesson generation deterministic where possible and reserve AI for adaptation rather than decision-making.

---

# Knowledge Graph API

The graph should expose semantic queries instead of SQL-oriented endpoints.

Examples:

```
FindGrammarByCEFR(level)

FindActivitiesForGrammar(grammarId)

FindResources(topic, level)

FindAssessments(skill, level)

FindVocabularyByTopic(topic)

FindAlternativeActivities(activityId)

FindPrerequisites(nodeId)

FindDependents(nodeId)

GenerateLearningPath(studentId)

GenerateLessonGraph(studentId, objectiveId)

FindWeakCompetencies(studentId)

RecommendReviewNodes(studentId)
```

AI agents should consume these graph queries rather than raw database tables.

---

# Future Domains

The schema should be extensible without structural redesign. Potential future domains include:

- Classroom management
- Learning analytics
- Teacher competencies
- Cultural references
- Idioms and figurative language
- Corpus frequency data
- Error taxonomy
- Accessibility accommodations
- Learning styles and preferences
- Gamification
- CEFR Companion Volume mediation descriptors
- AI conversation scenarios
- VR/AR learning objects
- National curricula (BNCC, Common Core, etc.)
- Multi-language support

---

## Guiding Principle

The Knowledge Graph is **not a database of lessons**. It is a **semantic model of language teaching**.

Lessons, courses, worksheets, quizzes, slides, homework, and feedback are all *computed views* over this graph. That distinction is what allows the system to remain consistent, reusable, explainable, and extensible as it grows from a lesson generator into a complete educational platform.