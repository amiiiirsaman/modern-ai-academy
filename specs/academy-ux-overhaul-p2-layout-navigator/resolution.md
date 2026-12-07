# Phase 2 resolution: layout shell and section navigator

**Date:** 2026-12-07

## What changed

- **New `client/src/components/SectionNav.tsx`:**
  - Section discovery (`data-section` markers first, then visible `h2` headings, with badge text stripped from labels and unique ids added).
  - Current-section tracking.
  - Smooth scroll that updates the URL hash.
  - Landing on a section from a URL with a hash.
  - The desktop rail and the compact selector.
- **`ContentPage`:**
  - Switches to an 84rem two-column grid (13.5rem navigator plus content) when a page has 3 or more sections.
  - The compact selector sits under the top bar below 1280 px.
  - Top padding is reduced from `pt-24` to `pt-10`, so the first screen is no longer mostly empty.
- **`TechKit`:**
  - `SectionHeading` carries the section markers.
  - The duplicate jump-link chips are removed.
  - `RefTable` cards get `min-w-0`, which ends the 121 px phone overflow on Executive Tech pages.
- **Top bar:** below 768 px the four track buttons are hidden, so Login is reachable on phones. Tracks stay available from the menu's track picker.
- **Audit script:** `--gate --update-baseline` now runs the gate first and lowers the baseline only if the gate passed. Before this fix, the combined flags wrote the new baseline first, so the gate always passed.

## Decisions

- **Sections come from the page itself** (markers, else `h2`), not from a list kept per page. One change reached every shared-layout page: the missing-navigator count fell from 600 to 198 before any page was edited.
- **Form:** a rail on screens 1280 px and wider; a compact selector in the "Jump to Chapter" style below that.
- **Depth:** sections only.
- **Width:** an 84rem container with a 13.5rem navigator column.
- **Sam's approval gate:** replaced by Sam's instruction on 2026-12-07 to finish all phases overnight. The hostile review stood in, and Sam reviews the result in the morning.

## Hostile review (subagent, 8 screenshots, 3 widths)

| # | Finding | Severity | Resolution |
|---|---|---|---|
| 1 | Top bar cut off at 390 px; Login unreachable | high | Fixed (track buttons hidden below 768 px). Page scroll width measured at 375 px, so the page itself does not scroll sideways. |
| 2 | Step lists disagree (chip says "1.6"; subtitle and navigator differ) | medium | Deferred: page text, which is out of scope (no content rewrite). Logged for Sam. |
| 3 | Compact selector sits between the subtitle and the intro chips | medium | Deferred: moving it needs a per-page slot; low reader cost. |
| 4 | Two items look highlighted at once | low | Not a defect: only one item carries `aria-current`. The second was the mouse hovering after the click. |
| 5 | Step "13" pushes its label out of line | low | Fixed: fixed-width, tabular step column. |
| 6 | Too much empty space above the page | low | Fixed: top padding reduced. |

## Test results

| Test | Result |
|---|---|
| T1 Unit | `sectionNav.test.ts`: 3 passed. Full suite in deploy. |
| T2 Pilot in browser | 1440 px (light and dark): rail with 8 entries. Clicking entry 5 lands `step-5` 80 px from the top, highlights "5 Compute and orchestration" and sets `#step-5` (the smooth scroll takes about 1.5 s over 15,000 px). 768 and 390 px: the compact selector stays pinned at 64 px, shows the current section, and jumps. No horizontal scroll at any width. |
| T3 Gate | First run failed honestly. `contrast` 9 turned out to be flaky (theme timing on `/development/kiro`; two re-runs clean). `icon-stacked` +2 was real: a wrapped badge on `/genai/rft`, fixed. Final gate: see the Phase 3 resolution (one combined run). |
| T5 Production | See the Phase 3 resolution (combined deploy). |
