# Phase 3 resolution: named layout bugs

**Date:** 2026-12-07 (deployed together with Phase 2)

## Fixes

| Sam's bug | Fix | Check, before → after |
|---|---|---|
| "Effort Before Hardware" detached from its icon; AgentCore lifecycle titles under the numbers | One global rule in `index.css`: inside prose, a heading, paragraph or list that opens its own box gets no top margin (zero specificity, so page classes still win) | `label-diagonal` 1700 → 1408 across the site; 0 on both named pages |
| Strands four odd columns | 2 columns; the same fix on 11 look-alike grids (Bedrock ×2, Foundation, Multi-Agent, RFT, Emerging, Evaluation, Advanced, Safety, Production, Economics, Exec Tech hub) | `cramped-columns` 28 → 0 |
| GenAI home skewed left | Moved onto `PageLayout`, so content clears the fixed menu | `off-center` 4 → 2 (the remaining 2 are on Kiro, a different pattern) |
| Future Leadership chapter 70 vertical | Full-width card, topics in 2 or 3 columns, icons aligned to the first line | `stranded-card` 4 → 0 |
| Look-alikes | RFT heading badges kept inline (`icon-stacked`); `RefTable` cards shrink (`page-overflow` 28 → 22) | |

Screenshots: session scratchpad `p3shots/`.

## Test results

- **Full gate with `--update-baseline`:** 660 audits, 0 errors, no count rose. Baseline lowered as listed in the table above.
- **Deploy:** `deploy.sh --skip-ui` (the gate had just run on the same code). Tests passed, healthy, health 200.
- **Production:** the navigator probe on `/executive/tech/architecture` passed at 1440 px (light and dark), 768 px and 390 px. The rail or selector showed as expected, the jump set the hash, and there was no horizontal scroll.

## Decisions

- **Strands:** 2 columns of cards (not a table), because the content is short bullet lists.
- **Future Leadership:** one full-width card with topics in columns, not tabs, because it is a single chapter.
- **Root causes are fixed globally:** the prose margin rule, and `PageLayout` for every page that renders the menu.
