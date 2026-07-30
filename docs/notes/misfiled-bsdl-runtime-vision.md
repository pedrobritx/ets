> **This document does not belong to the English Teaching System.**
>
> It describes BSDL (Britx Software Design Language) and its Runtime — a declarative
> language for *software engineering workflows*, unrelated to English teaching. It was
> filed in the same Notion workspace and rode along in the export.
>
> It is kept here for provenance rather than deleted. Its proper home is the BSDL project;
> see the `bsdl` and `britx-software-framework` skills. Nothing in the ETS specifications
> depends on it. See [CANON.md](../../CANON.md) decision **D6**.

# Project Source Artifact

## Toward a Declarative Software Engineering Language and Runtime

**Status:** Living Design Document

**Version:** Draft 0.1

**Authors:** Pedro Henrique Bahia Brito & ChatGPT

**Last Updated:** July 2026

---

# Abstract

This document captures the architectural vision developed through a series of design discussions around BSDL and a complementary execution platform.

The original idea began as an AI-powered GitHub project manager. Through iterative refinement, it evolved into a broader concept:

> **A declarative language capable of describing how software should be conceived, planned, developed, reviewed, and evolved—independent of tools, programming languages, AI providers, or project management platforms.**
> 

Within this vision:

- **BSDL** becomes the language.
- **The Runtime** becomes its interpreter.
- GitHub, Figma, Notion, Linear, and AI models become integrations.

---

# Vision

Software development currently lacks a universal language describing *how software itself is created*.

Today we have:

- HTML → documents
- CSS → presentation
- SQL → data
- Terraform → infrastructure
- OpenAPI → APIs

Yet there is no equivalent specification for software engineering itself.

This project aims to define that missing layer.

---

# Mission

Create an open specification that allows both humans and AI systems to understand and execute software engineering workflows consistently.

---

# Core Philosophy

Separate **knowledge** from **execution**.

Knowledge changes slowly.

Execution changes constantly.

Therefore:

- methodologies must not depend on tooling
- tooling must interpret methodologies

---

# Design Principles

## Declarative First

Describe *what* should happen.

Avoid prescribing *how* it happens.

---

## Provider Agnostic

No workflow should require:

- Codex
- Claude
- Gemini
- DeepSeek

Instead:

```
Capability
↓

Provider Selection
```

Providers are interchangeable.

---

## Tool Agnostic

GitHub is not the source of truth.

Neither is Jira.

Neither is Linear.

The Runtime owns execution.

External platforms visualize it.

---

## Human-Centered

Humans remain responsible for:

- architectural decisions
- approvals
- releases
- strategic changes

AI assists execution rather than replacing judgment.

---

## Methodology Independent

BSDL is only one possible methodology.

Future methodologies may include:

- Scrum
- Kanban
- Shape Up
- Custom enterprise methodologies

The Runtime should interpret all of them.

---

# Ecosystem

```
Britx Ecosystem
│
├── BSDL
│     Software Engineering Language
│
├── Runtime
│     Language Interpreter
│
├── Templates
│     Organizational Blueprints
│
├── SDK
│     Extension APIs
│
├── CLI
│     User Interface
│
├── Integrations
│     GitHub
│     Figma
│     Notion
│     Linear
│
└── Providers
      Codex
      Claude Code
      Gemini
      DeepSeek
      Future Models
```

---

# Component Responsibilities

## BSDL

Defines:

- lifecycle
- terminology
- workflow
- artifacts
- policies
- review rules
- completion criteria

Contains no implementation logic.

---

## Runtime

Responsible for:

- parsing methodology
- creating workflows
- scheduling work
- routing providers
- emitting events
- synchronizing integrations

---

## Templates

Reusable organizational models.

Examples:

- Solo Developer
- Startup
- Open Source
- Agency
- Enterprise

---

## Providers

Execution engines.

Examples:

- AI models
- Human contributors
- External automation

---

## Integrations

Visualization and persistence.

Examples:

- GitHub
- Figma
- Notion
- CI/CD
- Issue trackers

---

# Ontology

The system should begin with a stable vocabulary.

Core concepts include:

- Organization
- Project
- Methodology
- Template
- Workflow
- Phase
- Task
- Artifact
- Role
- Capability
- Provider
- Policy
- Event
- Memory
- Integration
- Decision
- Review

Each concept should have one canonical definition before implementation begins.

---

# Meta-Model

```
Organization
│
├── uses → Methodology
├── loads → Template
└── creates → Project

Project
│
├── Workflow
├── Artifacts
├── Memory
└── Events

Workflow
│
├── Phases
└── Tasks

Task
│
├── Role
├── Capability
├── Provider
├── Artifact
└── Event
```

---

# Workflow Language

The Runtime should interpret a declarative workflow.

Example:

```yaml
workflow:

  id: software-project

phases:

  - discovery

  - planning

  - architecture

  - implementation

  - review

  - release
```

The Runtime determines execution.

---

# Task Definition

Tasks should describe intent.

Not implementation.

Example:

```yaml
task:

  title: Authentication Architecture

  phase: architecture

  role: architect

  outputs:

    - adr.md

    - diagram.svg
```

No provider is hardcoded.

---

# Capability Routing

Instead of assigning:

```
Claude
```

or

```
Codex
```

the Runtime evaluates:

```
Required Capability

↓

Provider Selection
```

Capabilities become stable.

Providers evolve independently.

---

# Policy System

Behavior should be configurable rather than coded.

Example:

```yaml
policies:

  require_review:

    architecture

    release

  auto_merge:

    false

  approval:

    required
```

Organizations differ by policy rather than implementation.

---

# Event Model

Everything communicates through events.

Example:

```yaml
event:

  type: task.completed

  task:

    ARCH-001
```

Components react rather than directly invoking one another.

---

# Runtime Architecture

The Runtime should remain intentionally small.

Suggested core engines:

## Discovery Engine

Transforms ideas into structured project definitions.

---

## Planning Engine

Generates workflows and task graphs.

---

## Execution Engine

Routes work to appropriate providers.

---

## Observation Engine

Tracks progress, blockers, quality, and metrics.

---

## Learning Engine

Captures reusable knowledge and improves future projects.

---

# GitHub Relationship

GitHub is not the execution engine.

GitHub represents execution.

Mapping:

| Runtime | GitHub |
| --- | --- |
| Project | Project |
| Task | Issue |
| Workflow | Project View |
| Phase | Milestone |
| Artifact | Pull Request / Wiki |
| Event | Timeline |
| Status | Issue State |

---

# Repository Strategy

Recommended repositories:

```
bsdl/
runtime/
templates/
sdk/
integrations/
cli/
```

Responsibilities remain clearly separated.

---

# MVP

Version 1 proves only one complete lifecycle.

Input:

Project definition.

Output:

- workflow
- GitHub Project
- milestones
- issues
- status synchronization

No autonomous coding required.

---

# Six-Month Roadmap

## Month 1

- Vision
- Ontology
- Language research
- Core concepts

---

## Month 2

- BSDL specification
- Workflow schema
- Policy schema
- Template schema

---

## Month 3

- Runtime parser
- Planner
- Scheduler
- Event system

---

## Month 4

- GitHub integration
- Issue generation
- Synchronization

---

## Month 5

- Provider abstraction
- AI integrations
- Review gates

---

## Month 6

- End-to-end implementation
- Validation using real projects
- Language refinement

---

# Research Topics

Before implementation, investigate:

- BPMN
- Temporal
- LangGraph
- Kubernetes reconciliation
- Terraform
- OpenAPI
- GitHub Projects
- Linear
- Jira
- Backstage

The objective is to distinguish solved engineering problems from genuinely novel contributions.

---

# Open Questions

- Should BSDL define syntax, semantics, or both?
- Should the Runtime support multiple methodology versions simultaneously?
- How should organization templates evolve over time?
- What constitutes the minimum viable workflow language?
- Should capabilities be standardized across providers?
- What level of autonomy is appropriate before requiring human review?

---

# Long-Term Vision

The ambition is not merely to orchestrate AI agents.

The ambition is to establish a declarative language for software engineering that can be interpreted by:

- AI systems
- human teams
- IDEs
- project management platforms
- future execution environments

Just as HTML became a universal language for documents, BSDL aspires to become a universal language for software creation, with the Runtime serving as its first interpreter rather than its definition.