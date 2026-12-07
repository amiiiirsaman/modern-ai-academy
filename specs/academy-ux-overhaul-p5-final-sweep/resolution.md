# Phase 5: final sweep, hostile review, release (state for Sam's morning review)

**Date:** 2026-12-07
**Status:** built, gated and deployed (uncommitted). Waiting on Sam for three exit criteria: agreeing to the deferrals below, a commit so the release has a clean SHA, and a production spot-check.

## Hostile review

Three independent reviewers read a stratified sample: 9 pages covering all four sections and every page type (hub, chapter, tabbed, tool, book), at 1440 px light, 768 px dark and 390 px dark, top and middle of each page (54 screenshots). They returned 45 findings, judged against Stripe, Vercel, Linear, MDN and Tailwind docs. I checked each high finding against the screenshots and the live DOM before acting.

### Fixed

| Finding (reviewer severity) | Fix |
|---|---|
| 768 px: top bar overflows; Login clipped, menu button off screen (high) | Section buttons show from 1280 px; below that the menu's track picker switches sections. New `topbar-clipped` audit check. Measured clean at 1024, 1100, 1280 and 1366 px. |
| 1440 px: the menu's logo, track picker and Dashboard scroll out of view (high; a regression from Phase 6) | That block is pinned; only the page list scrolls, and it scrolls to the current page. |
| Executive books, 390 px: call-to-action text cut off at both edges (high) | The button wraps on phones (5 books). Also removed the books' horizontal page overflow. |
| Kiro: one-off hero; title below the picker; three squeezed columns on phones (high) | Kiro uses the shared header: status badge, title, lede, then the picker. `SectionNavLayout` gained a header slot. |
| "Updated" badges inside sentences, with a stray colon (high) | 23 badges in Books 2 to 5 moved to the end of their item. |
| Tables cut off on phones with no cue (high) | Below 640 px a prose table scrolls in its own box, with columns at least 7.5rem wide and scroll shadows at the edges. |
| Tab bars squeezed on phones (audit `overflow`) | Below 640 px every tab bar is one scrollable row, whatever grid the page asks for. |
| Breadcrumb last item differs from the page title (medium, all 3 reviewers) | The last crumb is the page's own title. |
| Picker narrow, truncating, see-through (medium) | It fills the content width on a near-solid background. Before the first section it reads "Jump to section...", and a page still loading no longer marks the last section as current. |
| Floating chat button covers text (medium, all 3) | It slides away while the reader scrolls down and returns on scroll up; it now has an accessible name. |
| "New/Updated" badge wraps its icon above the text on phones (audit `icon-stacked`) | Badge stays on one line. |

### Not a defect

- "Book 2's picker shows the last section at the top": "Sustainable AI & Environmental Impact" is Book 2's first section. The picker now shows the neutral prompt until the reader reaches it, which removes the confusion.

### Proposed deferrals (need Sam's agreement)

These need design or content decisions, or more than one night's work. None of them blocks reading or navigation.

1. **One hub template.** `/genai` is a marketing hero; `/ml` uses the documentation layout; `/executive` differs again. Pick one.
2. **Freshness badges.** "New" and "Updated · Dec 2026" appear on most headings; reviewers suggest one per page, one style and one date format. This changes the Dec 2026 refresh's markup convention.
3. **One table style** (header color, container, sort icons) and **one eyebrow chip pattern** in the section's color.
4. **H2 icons:** three color treatments across pages; drop them or use one token.
5. **Secondary text size:** some card and callout text is 12 to 13 px; reviewers want a 14 px floor.
6. **Equal-height card grids** leave empty space on the GenAI hub and Book 2; hub chapter titles truncate.
7. **Section button colors** in the top bar (four hues; inactive Executive reads as active).
8. **Tabbed pages** (`/advanced/planning` and 10 others) have no rail, so their content starts further left. Exempt since Phase 4.

### Deferrals: accepted by Sam (2026-12-07) and built

| Item | What changed |
|---|---|
| 1. One hub template | `/genai` and `/executive` now use the same page component as `/ml`: breadcrumbs, eyebrow chip, title, lede, start buttons, then content. The marketing heroes are gone. `ContentPage` gained `actions` and `plain` props. |
| 2. Freshness badges | Inline "New/Updated · Dec 2026" badges are now a small dot in the section color (name on hover and for screen readers). The page header shows one "Updated Dec 2026" chip when anything on the page is marked. One date format. |
| 3. Tables and eyebrows | One table style on every learning page: framed container, muted header row, header text in the foreground color whatever color class the page set. One `.eyebrow` chip in the section color replaces the purple title badge. |
| 4. H2 icons | Every section heading icon uses the section's color token (`--section`, set per section on `<main data-section>`). |
| 5. 14 px floor | Paragraphs and lists set at 10 to 13 px render at 14 px on learning pages. |
| 6. Card grids | Hub part cards size per row instead of to the tallest card on the page, chapter titles wrap instead of truncating, and each chapter links to its page. Book 2's diagram pair no longer stretches the shorter card. |
| 7. Top-bar sections | One segmented switcher: neutral text with a section-color dot, the current section raised. Section colors are defined once in `client/src/lib/sections.ts` (GenAI cyan, Agentic violet, ML emerald, Executive amber) and the sidebar logo uses the same set. |
| 8. Tabbed pages | A page with no headings but a tab bar of three or more tabs uses the tabs as its "On this page" rail, so its content starts at the same place as every other page; choosing a rail item selects the tab. Phones keep the tab bar alone. |

## Audit and tests

- **UI gate** (660 audits, 0 errors). The self-test proves 11 checks, including the new `topbar-clipped`. It passed and ratcheted: `overflow` 140 → 84, `page-overflow` 22 → 14. `label-diagonal` is 4 and `icon-stacked` 94; every other check is 0.
- **`icon-stacked`:** most of the 94 were a false positive. In a heading like `[icon] Title [New badge]` the title is a bare text node, so the check took the badge for the icon's label. On phones the badge wraps under the heading, which is the intended placement. The check now skips freshness badges. Re-run (self-test still proves 11 checks): `icon-stacked` 94 → 8, locked into the baseline. The final baseline is `overflow` 84, `page-overflow` 14, `icon-stacked` 8 and `label-diagonal` 4; every other check is 0.
- **Audit widths.** The audit runs at 390, 768 and 1440 px. The top bar was also measured at 1024, 1100, 1280 and 1366 px: nothing clipped.
- **Unit tests:** 320 of 320 pass.
- **Deploy:** `deploy.sh --skip-ui` straight after the passing gate. Healthy, health 200, `fb2ec4f+uncommitted`.

- **After the accepted deferrals** (2026-12-07): the first gate run failed on one new light-mode contrast issue (the GenAI hub's cyan "Read the briefing" link, 2.4:1). Section text now uses a darker shade of each section color in light mode (`--section-text`). Re-run: gate passed, self-test proves 11 checks, `overflow` 84 → 38 locked into the baseline. Final baseline: `overflow` 38, `page-overflow` 14, `icon-stacked` 8, `label-diagonal` 4; every other check 0. Unit tests: 323 of 323 (two new tests for tab-bar sections).

## Still open for Sam

1. ~~Agree to the deferrals~~: accepted and built (uncommitted, not deployed).
2. ~~Commit and push Phases 2 to 6~~: done (24d68a6, 836e22e, de02fad), deployed as de02fad.
3. Commit, push and deploy the deferral work.
4. Spot-check production.
