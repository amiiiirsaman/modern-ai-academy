# Phase 3: Named layout bugs

> Roadmap `academy-ux-overhaul`, Phase 3. Brief: the Phase 3 block in the roadmap.

## Introduction

Sam reported six layout bugs. Each is fixed at its root, and the same pattern is fixed wherever the audit finds it elsewhere. Each bug already has a permanent audit check from Phase 0. Once a check's count reaches zero in the baseline, the gate blocks any page from bringing the bug back.

## Investigation Summary (root causes)

| Bug | Root cause | Check |
|---|---|---|
| "Effort Before Hardware" not next to its icon; AgentCore step titles below their numbers | Prose styles give every `h4` and `p` a top margin, even when it opens a card or flex column. The title drops below the icon's center line. The same cause sits behind most of the 1,700 `label-diagonal` counts. | `label-diagonal` |
| Strands four odd columns, plus look-alikes on 11 other pages | `lg:grid-cols-4` grids holding long text, now narrower beside the navigator | `cramped-columns` |
| GenAI home skewed left | The page rendered `Navigation` directly instead of `PageLayout`, so it never shifted right to clear the fixed 256 px menu | `off-center` |
| Future Leadership, Chapter 70 vertical | A single card inside a `md:grid-cols-3` grid | `stranded-card` |

## Requirements

1. WHEN a heading, paragraph or list opens its own box inside prose THEN it SHALL have no top margin, unless a class on the page sets one.
2. Grids flagged as cramped SHALL show at most two columns.
3. GenAI home SHALL render inside `PageLayout`.
4. Chapter 70 SHALL span the full row, with its topics in columns (2 at tablet width, 3 at desktop), each icon aligned with its first line of text.
5. All named pages SHALL be verified at three widths in both themes, and the `label-diagonal`, `cramped-columns`, `off-center` and `stranded-card` counts SHALL fall, with none rising.

## Test Plan

- Full UI gate with `--update-baseline`: no count rises, and each named page's issues are gone.
- Screenshots of each named page at 1440 px, plus a 390 px spot check.
- `npx vitest run`; deploy; production spot check.
