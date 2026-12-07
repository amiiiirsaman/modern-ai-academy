# Phase 0: Verification harness · Roadmap Context

> Part of roadmap **AI Academy learning-page UX overhaul** (`specs/roadmaps/academy-ux-overhaul/ROADMAP.md`).
> This is the phase's roadmap-context brief: the durable handoff that carries the roadmap's goal, constraints and decisions into this phase. Read the roadmap first.

| | |
|---|---|
| **Roadmap** | `academy-ux-overhaul` |
| **Phase** | 0 of 6 (phases 0 to 5) · Kind: code |
| **Started** | 2026-12-06 |

## Objective

Build the checks before changing any page, so every later phase is measured against them and Sam's named layout bugs can never come back silently.

## Entry Criteria (confirm true before doing any work)

- [x] The current UI audit runs clean: 0 issues on 110 learning pages × 2 themes at 1280 px (run on 2026-12-06, `audit_full3.json`).

## Context Inherited from the Roadmap

- Scope is the 110 learning pages (Agentic 35, GenAI 23, Executive 18, ML 34) defined by `LEARNING_ROUTES` in `client/src/components/Navigation.tsx`.
- Layout must be responsive (390, 768, 1440 px) and use the empty side space; navigator at top left, Foundations-chapter-selector style.
- Every phase ships through `deploy/lightsail/deploy.sh` after tests pass (project skill `.claude/skills/deploy-academy`).
- Verification layers this phase installs (roadmap §3b): the deterministic layer (extended UI audit plus vitest) and its ratchets (route-count assertion, baseline that only goes down, one permanent check per reported bug).

## Key Decisions to Resolve (from the roadmap; foreseeable, non-exhaustive)

- [ ] Thresholds for "off center" and "below its number" that catch the reported bugs without flagging intentional layouts.
- [ ] Where the baseline lives and how a deploy is blocked by it (inside `deploy.sh` or a separate step).
- [ ] Whether to add screenshot capture now for the Phase 2 and Phase 5 reviews.

## Scope

- **In scope:** `scripts/ui-audit.cjs` (widths, new checks, route-count assertion), a baseline file and gate, deliberately broken fixtures proving each check fails, optional screenshot capture, wiring the gate into the deploy procedure.
- **Out of scope / non-goals:** fixing any page (Phases 1 to 4); content changes; new design system; backend or database changes; hosting changes.

## Deliverables

- Extended audit: 110 routes × 2 themes × 3 widths (390, 768, 1440), failing if it audits fewer.
- New checks: label or title below its step number or icon; centered block visibly off its container center; horizontal scroll per width; missing section navigator on a long page (present but disabled until Phase 4); raw markdown symbols in a rendered chat answer.
- Proof: each new check fails on a deliberately broken example and passes once reverted.
- Baseline counts recorded per check; a gate that fails when any count rises.

## Success Criteria = Exit Gate (verifiable)

- [ ] `scripts/ui-audit.cjs` audits all 110 learning routes at 390, 768 and 1440 px in both themes, and fails when it audits fewer.
- [ ] New checks exist for the five patterns above.
- [ ] Each new check is shown to fail on a deliberately broken example, then pass once reverted.
- [ ] Baseline issue counts are recorded, and the gate fails if any count rises.

**Verification method:** run the audit; show the broken-example failures; review of the script and baseline file.

## Decisions Made This Phase

-
