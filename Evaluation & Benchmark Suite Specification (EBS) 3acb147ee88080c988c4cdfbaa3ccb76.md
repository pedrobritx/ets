# Evaluation & Benchmark Suite Specification (EBS)

**Version:** 1.0

---

# 1. Purpose

The Evaluation & Benchmark Suite (EBS) provides an objective, repeatable, and measurable framework for evaluating every AI component in the English Teaching System.

Its goals are to:

- measure generation quality
- detect regressions
- compare AI models
- compare prompts
- compare renderer outputs
- validate pedagogical correctness
- validate CEFR alignment
- measure consistency
- support continuous improvement

The benchmark suite is **model-agnostic**.

It should work with GPT, Claude, Gemini, Llama, Mistral, DeepSeek, etc.

---

# 2. Design Principles

The suite should be

- deterministic
- reproducible
- objective
- measurable
- versioned
- extensible
- explainable

Every benchmark must produce exactly the same expected evaluation regardless of AI model.

---

# 3. Architecture

```
Evaluation Suite

├── Test Cases
├── Gold Standards
├── Metrics
├── Validators
├── Human Review
├── Benchmark Reports
├── Regression Tests
├── Leaderboards
└── Continuous Evaluation
```

---

# 4. Evaluation Levels

The system evaluates seven independent layers.

```
L1 Structural

L2 Linguistic

L3 Pedagogical

L4 Educational

L5 Rendering

L6 User Experience

L7 AI Behaviour
```

---

# 5. Benchmark Categories

---

## A. Curriculum Generation

Measures curriculum quality.

Tasks

- build syllabus
- sequence units
- choose grammar progression
- choose vocabulary progression
- estimate duration
- assign assessments

Metrics

- logical order
- prerequisite satisfaction
- CEFR alignment
- pacing
- completeness

---

## B. Lesson Planning

Measures lesson quality.

Metrics

- objectives
- timing
- transitions
- balance
- interaction
- progression
- closure

---

## C. Grammar Accuracy

Measures

- explanations
- examples
- exceptions
- terminology
- misconceptions

---

## D. Vocabulary

Measures

- CEFR correctness
- frequency
- usefulness
- collocations
- context

---

## E. Activities

Measures

appropriateness

engagement

difficulty

interaction

variation

---

## F. Assessment

Measures

validity

reliability

difficulty

coverage

fairness

---

## G. Feedback

Measures

accuracy

constructiveness

tone

specificity

actionability

---

## H. Rendering

Measures

layout

missing information

format consistency

accessibility

---

# 6. Test Case Specification

Every benchmark is a JSON document.

```json
{
  "id":"lesson_b1_023",

  "version":"1.0",

  "category":"lesson",

  "description":"Generate a B1 lesson on travelling.",

  "input":{

  },

  "expected":{

  },

  "metrics":[...]

}
```

---

# 7. Input Specification

Inputs include

Student

Teacher

Institution

Preferences

Resources

Constraints

Example

```
Student

Age

28

Level

B1

Goal

Conversation

Lesson

90 min

PPP

Topic

Travel
```

---

# 8. Gold Standard

Each benchmark stores an expert solution.

Not necessarily one lesson.

But

acceptable characteristics.

Example

```
Must include

Warm-up

Presentation

Controlled Practice

Production

Reflection

Homework
```

NOT

exact wording.

---

# 9. Output Validator

Instead of comparing text...

Compare structure.

Example

```
Lesson

Objectives

✓

Vocabulary

✓

Grammar

✓

Practice

✓

Production

✓
```

---

# 10. Metric Categories

## Structural

Required fields

Missing fields

Hierarchy

Ordering

Dependencies

---

## Pedagogical

Learning progression

Bloom's Taxonomy

PPP correctness

Scaffolding

Cognitive load

---

## Linguistic

Grammar

Vocabulary

Naturalness

Register

Accuracy

---

## CEFR

Vocabulary level

Grammar level

Task level

Listening level

Reading level

---

## Assessment

Validity

Coverage

Difficulty

Distractor quality

Rubric completeness

---

## Rendering

No overflow

No duplicate

Images present

Teacher notes hidden

Answer keys hidden

---

# 11. Scoring

Every metric

0–5

```
0

Failed

1

Poor

2

Weak

3

Acceptable

4

Good

5

Excellent
```

---

Overall

```
Weighted Mean

↓

Quality Score

↓

0–100
```

---

# 12. Metric Weights

Example

```
Pedagogy

30%

Structure

20%

CEFR

20%

Language

15%

Assessment

10%

Rendering

5%
```

Configurable.

---

# 13. Human Review

Some things require experts.

Reviewers score

Teaching quality

Creativity

Flow

Engagement

Naturalness

Motivation

---

Inter-rater agreement

should also be measured.

---

# 14. Regression Suite

Every bug

becomes a benchmark.

Example

```
Bug

Present Perfect

generated before

Past Simple.

↓

Create benchmark.

↓

Never allow regression.
```

Regression database grows forever.

---

# 15. Benchmark Collections

```
Beginner

Elementary

Intermediate

Upper Intermediate

Advanced

Business

IELTS

Cambridge

Children

Teenagers

Online

One-to-one

Group

ESP
```

---

# 16. Benchmark Difficulty

```
Easy

Medium

Hard

Expert
```

---

# 17. Stress Tests

Very long lesson

Very short lesson

Mixed levels

Very young learners

No projector

No internet

Last-minute lesson

Substitute teacher

Limited materials

---

# 18. Robustness Tests

Conflicting instructions

Missing student data

Wrong CEFR

Impossible timing

Duplicate objectives

Missing vocabulary

---

# 19. Prompt Benchmark

Store

```
Prompt A

↓

Result

↓

Metrics
```

vs

```
Prompt B

↓

Metrics
```

Find

best prompt.

---

# 20. Model Benchmark

Same benchmark

runs through

GPT

Claude

Gemini

etc.

Produces

comparison.

---

# 21. Renderer Benchmark

Same lesson.

Generate

PowerPoint

Worksheet

PDF

Teacher Guide

Quiz

Compare.

---

# 22. AI Behaviour Tests

Measure

hallucination

consistency

instruction following

creativity

verbosity

determinism

---

# 23. Educational Validation

Experts verify

Grammar correctness

Vocabulary

CEFR

Methodology

Assessment

---

# 24. Benchmark Metadata

Each benchmark stores

```json
{
"id":"",
"title":"",
"domain":"",
"level":"",
"difficulty":"",
"created":"",
"author":"",
"reviewedBy":"",
"tags":[]
}
```

---

# 25. Reporting

Each execution generates

```
Overall

92%

Pedagogy

95

Grammar

97

CEFR

88

Rendering

100

Assessment

81
```

Trend charts.

---

# 26. Leaderboards

Track

Best AI

Best Prompt

Fastest Renderer

Highest Pedagogy

Highest CEFR Accuracy

---

# 27. Continuous Integration

Every change triggers:

```
Git Commit

↓

Unit Tests

↓

Benchmark Suite

↓

Regression Tests

↓

Renderer Tests

↓

Quality Report

↓

Deploy

or

Reject
```

No release proceeds if critical benchmarks fail.

---

# 28. Quality Gates

Every component must meet minimum thresholds before release.

| Component | Minimum Score |
| --- | --- |
| JSON Schema Validation | 100% pass |
| Canonical Lesson Model Integrity | 100% pass |
| Renderer Completeness | 100% pass |
| CEFR Classification Accuracy | ≥ 95% |
| Grammar Accuracy | ≥ 99% |
| Vocabulary CEFR Accuracy | ≥ 95% |
| Pedagogical Quality | ≥ 90% |
| Lesson Flow & Sequencing | ≥ 90% |
| Assessment Validity | ≥ 90% |
| Accessibility Compliance | 100% |
| Benchmark Regression | 0 critical regressions |
| Average Overall Benchmark Score | ≥ 92/100 |

Quality gates should be configurable per release channel (development, beta, production).

---

# 29. Canonical Benchmark Repository

The benchmark suite should be versioned as a first-class repository, independent of the application itself.

```
benchmark-suite/
│
├── benchmark-spec/
│   ├── schema/
│   ├── metric-definitions/
│   ├── scoring-models/
│   └── validator-rules/
│
├── benchmark-cases/
│   ├── curriculum/
│   ├── lessons/
│   ├── assessments/
│   ├── feedback/
│   ├── renderers/
│   └── edge-cases/
│
├── gold-standards/
│   ├── curriculum/
│   ├── lessons/
│   ├── assessments/
│   └── renderings/
│
├── regression/
│   ├── bug-0001/
│   ├── bug-0002/
│   └── ...
│
├── datasets/
│   ├── cefr/
│   ├── grammar/
│   ├── vocabulary/
│   └── authentic-resources/
│
├── reports/
│   ├── historical/
│   └── release/
│
└── changelog.md
```

Keeping benchmarks in a dedicated repository ensures they evolve under version control, can be shared across implementations, and remain stable even as the application architecture changes.

---

# 30. Future Evolution

The Evaluation & Benchmark Suite should ultimately function as an independent **Educational AI Evaluation Framework** rather than merely a testing subsystem. It should support:

- benchmarking any large language model against standardized English-teaching tasks;
- comparing prompting strategies, retrieval pipelines, and agent orchestration methods;
- validating renderer fidelity across presentation formats;
- measuring longitudinal improvements to generated curricula and lessons;
- publishing reproducible benchmark reports for every platform release.

In this form, the EBS becomes a scientific evaluation layer for the entire ecosystem. Every curriculum, lesson, assessment, renderer, or AI model can be measured against the same canonical benchmarks, ensuring that improvements are evidence-based rather than subjective.