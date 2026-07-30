# Student Competency Model (SCM) Specification

**Version:** 1.0

**Status:** Canonical Specification

---

# 1. Purpose

The Student Competency Model (SCM) is the permanent learner representation used by the platform.

It is **not** a gradebook.

It is **not** a report card.

It is a dynamic competency graph describing everything the system currently knows about a learner.

Every lesson generation, assessment, recommendation, feedback report and curriculum decision should originate from this model.

The SCM answers questions such as:

- What can this student currently do?
- What evidence supports this conclusion?
- Which competencies are mastered?
- Which competencies are deteriorating?
- What should be taught next?
- Which activities work best for this learner?
- What mistakes recur most frequently?

---

# 2. Design Principles

## Evidence-based

No competency exists without evidence.

Never infer mastery simply because content was taught.

---

## Longitudinal

The SCM represents months or years of learning.

Nothing is overwritten.

Everything is versioned.

---

## Explainable

Every score must answer

> Why does the system think this student is B1?
> 

Every competency links to evidence.

---

## Granular

Never store

> Speaking = 82%
> 

Instead

```
Speaking

Conversation

Turn-taking

Repair strategies

Pronunciation

Fluency

Vocabulary range

Accuracy

Coherence

Interaction
```

---

## Independent

Skills evolve independently.

Vocabulary may be C1.

Grammar B1.

Listening B2.

Pronunciation A2.

---

## Continuous

No "pass/fail."

Competencies evolve continuously.

---

# 3. Top-Level Structure

```
Student

├── Identity
├── Learning Profile
├── Competencies
├── Knowledge
├── Performance
├── Preferences
├── Learning History
├── Evidence
├── Analytics
└── Recommendations
```

---

# 4. Identity

Purpose

Administrative information only.

Fields

```
Student ID

Name

Birthdate

Timezone

Native Language

Other Languages

Occupation

Country

Teacher

Course
```

---

# 5. Learning Profile

Represents learning context.

```
Current CEFR

Target CEFR

Target Exam

Study Frequency

Preferred Lesson Length

Preferred Homework

Learning Goals

Motivation

Learning Constraints

Accessibility

Learning Style Preferences
```

Example

```
Current Level

B1

Goal

IELTS Academic

Target

Band 7

Deadline

6 months
```

---

# 6. Competency Domains

Top layer

```
Competencies

├── Grammar
├── Vocabulary
├── Reading
├── Listening
├── Speaking
├── Writing
├── Pronunciation
├── Interaction
├── Functional Language
├── Pragmatics
├── Fluency
├── Accuracy
├── Strategic Competence
└── Cultural Competence
```

Each contains hundreds of subcompetencies.

---

# 7. Grammar Model

Not one score.

Graph.

Example

```
Grammar

Present Simple

Past Simple

Present Perfect

Present Perfect Continuous

Future Forms

Modals

Passive Voice

Reported Speech

Conditionals

Relative Clauses

Articles

Prepositions

Word Order

Question Formation

Gerunds

Infinitives

Phrasal Verbs
```

Each grammar point contains

```
Status

Confidence

Retention

Accuracy

Automaticity

Evidence

Common Errors

Last Practiced

Next Review
```

---

Status

```
Unknown

Introduced

Practicing

Developing

Competent

Mastered

Needs Review

Forgotten
```

---

# 8. Vocabulary Model

Each word is an object.

Example

```
Word

Lemma

CEFR

Frequency

POS

Meaning

Register

Topic

Collocations

Phrasal Forms

Pronunciation
```

Learning state

```
Recognition

Recall

Production

Pronunciation

Spelling

Confidence

Retention

Last Seen

Next Review

Evidence
```

---

Vocabulary collections

```
Travel

Business

Health

Technology

Politics

Science

Education

Law

Medicine
```

---

# 9. Speaking Model

Split into measurable competencies.

```
Fluency

Pronunciation

Interaction

Repair

Accuracy

Vocabulary

Grammar

Coherence

Discourse

Turn-taking
```

Each stores

```
Confidence

Trend

Evidence

Teacher Notes

AI Notes

Recording References
```

---

# 10. Writing Model

Separate dimensions.

```
Task Achievement

Organization

Cohesion

Grammar

Vocabulary

Register

Mechanics

Accuracy

Complexity
```

Each linked to rubrics.

---

# 11. Listening Model

```
Global Understanding

Detail

Inference

Numbers

Dates

Accent Adaptation

Speed Adaptation

Authentic Speech

Reduced Forms
```

---

# 12. Reading Model

```
Scanning

Skimming

Inference

Reference

Vocabulary Guessing

Critical Reading

Genre Recognition

Speed
```

---

# 13. Pronunciation Model

```
Individual Sounds

Word Stress

Sentence Stress

Rhythm

Intonation

Connected Speech

Weak Forms

Linking

Reduction

Elision
```

Each phoneme

```
Correctness

Consistency

Evidence

Audio Samples
```

---

# 14. Functional Language

Examples

```
Giving Advice

Making Requests

Complaining

Negotiating

Apologising

Interrupting

Agreeing

Disagreeing

Persuading

Clarifying
```

---

# 15. Pragmatic Competence

```
Politeness

Formality

Indirectness

Humour

Conversation Management

Email Etiquette

Meeting Behaviour

Academic Register
```

---

# 16. Knowledge State

Every educational item has its own state.

```
Unknown

Seen

Practiced

Retrieved

Applied

Generalised

Mastered

Needs Review
```

---

# 17. Evidence Model

Every competency references evidence.

Evidence types

```
Speaking Recording

Writing

Quiz

Teacher Observation

Homework

Reading

Listening

Conversation

Exam

Self Assessment
```

Each evidence object

```
Timestamp

Activity

Lesson

Competency

Result

Confidence

Teacher

AI

Weight
```

---

# 18. Error Model

Errors are first-class entities.

Example

```
Incorrect

I have went

Correct

I have gone
```

Store

```
Category

Grammar

Frequency

Severity

Resolved

First Seen

Last Seen

Occurrences

Example

Correction

Lesson Introduced

Lesson Resolved
```

Patterns become visible.

---

# 19. Learning Analytics

Automatically computed.

Examples

```
Learning Velocity

Retention Rate

Vocabulary Growth

Grammar Growth

Attendance

Homework Completion

Speaking Time

Writing Volume

Review Success

Estimated CEFR
```

---

# 20. Trend Analysis

Every competency stores history.

Example

```
Past Perfect

Jan

42

Feb

51

Mar

61

Apr

69

May

81
```

Trend

Improving.

---

# 21. Recommendation Engine

Generated automatically.

Example

```
Needs

Past Perfect

Reason

Low retention.

Suggested Activities

Timeline

Gap Fill

Speaking

Storytelling
```

---

# 22. Learning Preferences

Discovered over time.

```
Likes

Debates

Roleplays

Videos

Technology

News

Games
```

Avoids

```
Translation

Long Reading

Grammar Lectures
```

---

# 23. Review Scheduler

Every competency receives

```
Review Priority

Next Review

Review Interval

Review Success

Spacing Interval
```

Supports SRS.

---

# 24. Competency Relationships

Everything is connected.

Example

```
Present Perfect

depends on

Past Participle

↓

Past Participle

depends on

Irregular Verbs

↓

Irregular Verbs

depends on

Verb Recognition
```

Knowledge graph.

---

# 25. Mastery Formula

Mastery should never be a single test score. It should be a derived state calculated from multiple evidence streams.

Suggested components:

| Component | Description |
| --- | --- |
| Accuracy | Correct performance across tasks |
| Consistency | Stability across multiple sessions |
| Retention | Performance after increasing review intervals |
| Transfer | Successful use in new contexts |
| Automaticity | Speed and fluency without prompting |
| Complexity | Ability to use the competency in increasingly complex language |
| Recency | Weighting favoring recent evidence while preserving history |

Each component contributes to an overall mastery index, while remaining independently inspectable.

---

# 26. Competency Lifecycle

Every competency follows the same lifecycle regardless of whether it is a grammar point, vocabulary item, pronunciation feature, or communicative function.

```
Not Introduced
        │
        ▼
Introduced
        │
        ▼
Guided Practice
        │
        ▼
Controlled Production
        │
        ▼
Freer Production
        │
        ▼
Independent Use
        │
        ▼
Mastered
        │
        ▼
Maintenance
        │
        ├──────────────┐
        ▼              │
Needs Review ◄─────────┘
        │
        ▼
Recovered
```

This standardized lifecycle enables every curriculum planner, lesson generator, assessment engine, and recommendation engine to reason about competencies in exactly the same way.

---

# 27. Integration with the Canonical Lesson Model

The Student Competency Model is not an isolated database. It is one of the primary inputs to lesson generation.

```
Student Competency Model
           │
           ├── Current strengths
           ├── Current weaknesses
           ├── Learning goals
           ├── Review priorities
           ├── Learning preferences
           ├── Recent evidence
           └── Recommended next competencies
                    │
                    ▼
          Curriculum Planner
                    │
                    ▼
          Canonical Lesson Model
                    │
                    ▼
 Renderers (Slides, Worksheets, Homework, Quizzes, Teacher Guide, PDF)
```

This creates a closed feedback loop: lessons generate evidence, evidence updates the Student Competency Model, and the updated model drives the next lesson. Over time, the platform evolves from delivering a fixed syllabus to delivering a genuinely adaptive learning experience tailored to each learner.