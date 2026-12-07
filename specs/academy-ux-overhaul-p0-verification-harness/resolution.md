# Phase 0 resolution: verification harness

**Status:** done; every test below passed.
**Date:** 2026-12-06

## What was built

- `scripts/ui-audit.cjs` now audits every learning route parsed from `Navigation.tsx` (110) at 390, 768 and 1440 px in light and dark mode (660 page audits per run, 3 at a time). Flags: `--widths`, `--concurrency`, `--update-baseline`, `--gate`, `--self-test`, `--shots <dir>`, `--no-chat`.
- New checks: `label-diagonal` and `label-below-number` (a title stranded by its icon or step number), `off-center`, `page-overflow` (horizontal scroll per width), `stranded-card`, `cramped-columns`, `missing-section-nav` (counted, disabled in the gate until Phase 4), `chat-raw-markdown`.
- `scripts/ui-audit-fixtures/`: 8 broken and fixed HTML pairs; `--self-test` fails if any check misses its broken page or flags its fixed one.
- `scripts/ui-baseline.json`: per-check counts, route count, widths and themes.
- `deploy/lightsail/deploy.sh`: runs the self-test and the gate against the local app before building. New flags: `--skip-ui` and `--check` (pre-flight gates only, nothing built or shipped). It stops with a clear message if the local app is not running. Flags can now be combined.
- `client/src/components/AIChatSidebar.tsx`: `data-testid` on chat bubbles (no visual change).
- Deploy skill and README updated.

## Oracle

How do we know the checks are right, by a path that does not trust the checks themselves?

1. Each check is proven against hand-written fixtures whose expected answer is known by construction (broken must flag, fixed must not).
2. Sam's named offenders are an external list written before the checks existed. The full run catches every one of them:
   - Emerging Techniques: `label-diagonal` and `cramped-columns`.
   - AgentCore lifecycle steps: `label-diagonal`.
   - GenAI home: `off-center`.
   - Future Leadership, Ch 70: `stranded-card`.
   - Strands: `cramped-columns`.
   - Chat sidebar: `chat-raw-markdown`.
3. Repeatability: two consecutive full runs gave identical counts, so the gate does not fail by chance.

## Baseline (2026-12-06)

| Check | Count | In gate |
|---|---|---|
| label-diagonal | 1700 | yes |
| missing-section-nav | 600 | no (Phase 4) |
| overflow | 140 | yes |
| icon-stacked | 94 | yes |
| page-overflow | 28 | yes |
| cramped-columns | 28 | yes |
| stranded-card | 4 | yes |
| off-center | 4 | yes |
| chat-raw-markdown | 1 | yes |

Each check stores at most 80 issues per page audit, so very noisy checks are counted with a cap per page. Counts are for ratcheting, not a census of unique defects. One defect is counted once per width and theme it appears in.

## Decisions

- **Thresholds.**
  - `label-diagonal`: the first text line starts at or below the icon's middle + 2 px and more than 6 px to its right.
  - `off-center`: offset over 48 px and over 4% of the container, or centered text overlapped by a fixed left menu.
  - `cramped-columns`: 4 or more items per row, all under 260 px, averaging over 60 characters. The 160-character value in the requirements missed Strands, so it was lowered.
  - `stranded-card`: a single card under half the row width that is much taller than wide.
- **Overflow excludes scroll containers.** Text inside an `overflow-x: auto|scroll|hidden` ancestor is not flagged. Without this, phone-width overflow reported 2,888 false issues; with it, 140.
- **Off-center detection includes fixed side menus.** GenAI home is skewed because its hero ignores the fixed left menu, which the generic block-offset rule alone missed.
- **Baseline location.** `scripts/ui-baseline.json`, committed beside the script. It only goes down: `--update-baseline` refuses filtered runs or runs with errors.
- **Gate location.** Inside `deploy.sh`, before the image build, so no deploy can skip it silently; `--skip-ui` is explicit.
- **Screenshots now.** `--shots <dir>` was added in this phase for the Phase 2 pilot review and the Phase 5 hostile read.
- **Per-check cap.** At most 80 issues per check per page audit, instead of 80 in total. Before, one noisy check could crowd out the others' counts.
- **`--check` flag.** Added after a test of `--skip-ui` with a stubbed `docker` on PATH ran the real build. The stub was ignored because a `C:/` path in PATH breaks on the colon. The build was stopped before shipping, and production was confirmed unchanged on f35f04d. `--check` is now the safe way to exercise the script.

## Test results (2026-12-06)

| Test | Result |
|---|---|
| T1 Self-test | Pass: 8 checks proven on broken and fixed fixtures. |
| T2 Coverage | Pass: 110 routes × 3 widths × 2 themes = 660 page audits, 0 errors. |
| T3 Named offenders | Pass: all six caught (see Oracle). |
| T4 Route ratchet | Pass: `/genai` filter plus `--gate` failed with "audited 23 routes, baseline requires 110", exit 1. |
| T5 Gate | Pass: an unchanged full run passed twice with identical counts. With `stranded-card` lowered to 3 in the baseline, the gate failed with "stranded-card: 4 (baseline 3)", exit 1. The baseline was restored afterwards. |
| T6 Deploy wiring | Pass: with the local URL pointed at a dead port, it stopped with "the local app is not running … pass --skip-ui", exit 1. `--check --skip-tests --skip-ui` skipped the gate and stopped before building, exit 0. An unknown flag gives exit 2. The full `deploy.sh --check` ran vitest, the self-test and the gate, and stopped before building, exit 0. |
| Regression | `npx vitest run` passes (inside `deploy.sh --check`). |

**Known limits.**
- A filtered run prints "improved" lines for checks that the filter simply did not cover (for example, the chat check). They are informational only; the gate still fails on the route count.
- The first full `--check` failed its local health probe once, while the dev server was busy straight after a full audit. The probe now retries 3 times with a 20-second timeout.
