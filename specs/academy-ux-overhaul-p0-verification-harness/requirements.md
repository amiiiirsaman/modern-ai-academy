# Phase 0: Verification harness for the UX overhaul

## Introduction

Before any page is redesigned, the Academy needs checks that can see the problems Sam reported. Today's automated audit looks at one screen width and three kinds of defect, and it passed every page, yet Sam found pages that are clearly broken: a title stranded below and to the right of its icon or step number, content pushed left of center, a single narrow card stranded in a wide row, four cramped columns, and raw markdown in the assistant's answers.

This phase extends the audit so those defects are caught automatically at phone, tablet and desktop widths in both themes, on all 110 learning pages. It also records how many issues exist today (the baseline) and blocks a deploy if any count goes up. Nothing on the pages is fixed in this phase; the known defects must show up in the baseline so later phases can drive the counts down.

## Investigation Summary

- `scripts/ui-audit.cjs` parses the learning routes from `Navigation.tsx`, opens each at 1280 × 900 in light and dark mode, and checks overflow, contrast and icons stacked directly above their label. Its stacked-icon check needs the label to overlap the icon horizontally, so a label that starts below and to the right of the icon (Emerging Techniques cards, AgentCore lifecycle steps) slips through.
- GenAI home: the hero is centered in the main area, but the content block below it sits left of center (about 100 px at 1440 px).
- Future Leadership: Chapter 70 renders as a narrow, very tall card occupying about a third of its row, with the rest empty.
- Strands and the Emerging Techniques summary cards use four narrow columns of long text.
- Chat answers render as plain text (`whitespace-pre-wrap`) in the chat sidebar, GenAI Playground, Agent Playground and Agent Builder; the AI Assistant page uses its own formatter.

## Affected Areas & Files

| Area | Files |
|---|---|
| Audit script | `scripts/ui-audit.cjs` |
| Baseline and self-test fixtures | `scripts/ui-baseline.json`, `scripts/ui-audit-fixtures/` (new) |
| Deploy gate | `deploy/lightsail/deploy.sh`, `.claude/skills/deploy-academy/SKILL.md` |
| Test hooks only (no visual change) | `client/src/components/AIChatSidebar.tsx` (stable `data-testid` on the assistant message) |

## Requirements

### R1. Coverage and route-count ratchet
1. WHEN the audit runs without a route filter THEN it SHALL audit every learning route in `LEARNING_ROUTES` at 390, 768 and 1440 px in light and dark mode.
2. IF it audits fewer routes than the baseline records THEN it SHALL exit with a failure, even when no issues are found.

### R2. New checks
1. **Label stranded by its icon or number:** WHEN a label starts below its icon or step-number badge AND starts to the right of the icon's left edge (diagonal), OR sits directly below a step-number badge THEN the audit SHALL report it.
2. **Off-center block:** WHEN a content block is visibly off its container's center (more than 48 px and more than 4% of the container) while a sibling block in the same container is centered THEN the audit SHALL report it.
3. **Horizontal scroll:** WHEN a page is wider than the window at any audited width THEN the audit SHALL report it for that width.
4. **Stranded narrow card:** WHEN a grid or flex row holds a single card under half the row's width that is much taller than it is wide, leaving the rest of the row empty, THEN the audit SHALL report it.
5. **Cramped columns:** WHEN cards in a row of four or more columns are narrow (under 240 px) and hold long text (over 160 characters) at desktop width THEN the audit SHALL report it.
6. **Missing section navigator:** WHEN a page is longer than four screens and has no element marked as the section navigator THEN the audit SHALL count it, but this check SHALL NOT affect the gate until Phase 4 enables it.
7. **Raw markdown in chat:** WHEN a chat answer containing markdown (heading, bold, list) is shown in the chat sidebar THEN the audit SHALL report any raw markdown symbols visible in the rendered answer. The chat answer is supplied by a stubbed API response, so no model call is made.

### R3. Proof that each check works
1. WHEN the self-test runs THEN each new check SHALL report an issue on a deliberately broken example page and report none on the corrected version of the same page; any mismatch SHALL fail the self-test.

### R4. Baseline and gate
1. WHEN run with `--update-baseline` THEN the audit SHALL write per-check issue counts, the route count, widths and themes to `scripts/ui-baseline.json`.
2. WHEN run with `--gate` THEN it SHALL fail if any enabled check's count is above the baseline or the route count is below it, and print which counts rose.
3. WHEN `deploy/lightsail/deploy.sh` runs THEN it SHALL run the self-test and the gate against the local app before building, unless `--skip-ui` is given; IF the local app is not running THEN it SHALL stop with a clear message.

### R5. Screenshots for review
1. WHEN run with `--shots <dir>` THEN the audit SHALL save a full-page screenshot per route, width and theme, for the human and hostile reviews in Phases 2 and 5.

## Implementation Plan

**Approach.** Extend the existing in-page `audit()` function with the new geometric checks, loop over three widths, and audit pages concurrently so the larger run stays fast. Add a self-test mode that loads small static HTML fixtures (broken and fixed pairs) into the browser and runs the same `audit()` on them. Store the baseline as JSON next to the script; the gate compares counts. The chat check stubs `/api/academy-chat` with a markdown answer, opens the sidebar and inspects the rendered bubble.

**Planned changes.**
1. `scripts/ui-audit.cjs`: CLI flags (`--widths`, `--gate`, `--update-baseline`, `--self-test`, `--shots`, `--concurrency`); new checks; per-width horizontal scroll; route-count ratchet; summary by check.
2. `scripts/ui-audit-fixtures/`: one broken and one fixed HTML file per new check.
3. `client/src/components/AIChatSidebar.tsx`: `data-testid="chat-message-assistant"` on the assistant bubble.
4. Run the full audit, inspect the counts and the named offenders, tune thresholds, write `scripts/ui-baseline.json`.
5. `deploy/lightsail/deploy.sh` and the deploy-academy skill: self-test plus gate before build; `--skip-ui` flag.

**Risks.** Geometric checks can flag intentional layouts; thresholds are tuned so the named offenders are caught, and remaining flags are recorded in the baseline rather than treated as failures.

## Test Plan

- **Environment:** local dev server at http://localhost:5000, no login needed (learning pages are public).
- **T1 Self-test:** `node scripts/ui-audit.cjs --self-test` passes; every new check fires on its broken fixture and not on its fixed one.
- **T2 Coverage:** a full run reports 110 routes × 3 widths × 2 themes = 660 page audits, 0 errors.
- **T3 Named offenders caught:** the full run reports: a stranded label on `/genai/emerging` ("Effort Before Hardware") and `/services/agentcore` (lifecycle steps); an off-center block on `/genai`; a stranded narrow card on `/executive/book5`; cramped columns on `/services/strands`; raw markdown in the chat sidebar.
- **T4 Route ratchet:** a run with a route filter plus `--gate` fails on the route count.
- **T5 Gate:** after `--update-baseline`, `--gate` passes; with one fixture-induced extra issue (or a lowered baseline count) it fails and names the check.
- **T6 Deploy wiring:** `deploy.sh` with the dev server stopped stops with the message; with `--skip-ui` it skips the UI steps.
- **Regression:** `npx vitest run` still passes; the existing checks still report 0 overflow and 0 contrast issues at 1440 px.
