# Phase 1: Quick wins · Roadmap Context

> Part of roadmap **AI Academy learning-page UX overhaul** (`specs/roadmaps/academy-ux-overhaul/ROADMAP.md`). This brief carries the roadmap's goal, constraints and decisions into this phase. Read the roadmap first.

| | |
|---|---|
| **Roadmap** | `academy-ux-overhaul` |
| **Phase** | 1 of 6 (phases 0 to 5) · Kind: code |
| **Started** | 2026-12-06 |

## Objective

Ship the two fixes Sam hit directly: formatted chat answers and a page review dashboard that lists all 110 learning pages.

## Entry Criteria

- [x] Phase 0 exit met (audit covers 110 routes × 3 widths × 2 themes, raw-markdown check exists, gate wired into `deploy.sh`).

## Context Inherited from the Roadmap

- Scope is the 110 learning pages in `LEARNING_ROUTES` (Agentic 35, GenAI 23, Executive 18, ML 34).
- The dashboard showed 71 because it read the expert-review status file, which skipped all ML pages and 5 Agentic pages.
- Every phase ships through `deploy/lightsail/deploy.sh` after tests pass; the UI gate must not rise.

## Key Decisions to Resolve

- [ ] Markdown library and how its styles match the chat bubble.
- [ ] Dashboard: grouped sections with headers, or one table with a section filter.

## Scope

- **In scope:** chat answer rendering on the five chat surfaces; the page review dashboard's page list.
- **Out of scope:** page layouts (Phases 2 to 4), the chat backend, the SME review agent.

## Success Criteria = Exit Gate

- [ ] Every chat surface renders headings, bold, lists, tables and code blocks, readable in both themes; the raw-markdown check passes.
- [ ] Rendering is safe: no raw HTML from model output executes.
- [ ] The dashboard lists all 110 learning pages grouped by section; pages never reviewed by the panel show as not reviewed; a test ties the count to `Navigation.tsx`.
- [ ] Deployed and verified in production.

## Decisions Made This Phase

-
