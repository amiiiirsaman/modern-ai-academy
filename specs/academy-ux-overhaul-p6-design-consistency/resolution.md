# Phase 6 resolution: design consistency and navigation polish

**Date:** 2026-12-07

## What changed

- **One page anatomy.** `Breadcrumbs` (new) derives Section > Group > Page from the menu. `ContentPage` and `SectionNavLayout` render it above the title and render `PageFooterNav` (new) at the end. Learning pages now always use the menu trail; 86 pages had passed their own, mostly "Home > Section > Page" (that change ships with the Phase 5 release). Group names keep their acronyms (GenAI, RAG, ML, BI).
- **Previous and next links** at the end of all 110 learning pages, in menu order within each section. The hubs and the GenAI playground get them directly.
- **Quick search.** Ctrl+K or Cmd+K, or the search button in the top bar (visible at 390 px), lists all 110 pages grouped by section. Built on the existing `cmdk` Command component, so no new dependency.
- **Left menu.** The current page carries `aria-current="page"`, its group opens, and it scrolls into view.
- **Polish.**
  - Visible focus ring everywhere, and reduced motion honored.
  - The section navigator is collected in a layout effect: measured layout shift is at most 0.004 on five sampled pages.
  - On phones the compact section picker no longer runs past the right edge.
  - Text beside an icon in a flex row no longer inherits prose margins. This one rule took `label-diagonal` from 1408 to 4, mostly the takeaway rows on the 34 ML pages.
  - Kiro's title now uses the shared scale.
- **Audit.**
  - New `page-anatomy` check: breadcrumbs, exactly one title and footer links on shared-layout pages.
  - New `type-scale` check: title 36 px below 768 px and 48 px from 768 px; card radius 12 px.
  - The audit now waits for the theme class, matches the browser color scheme and freezes transitions. This removed the light-theme contrast flake (the app boots with `class="dark"` and badges fade).

## Oracle

Navigation order is checked against `LEARNING_SECTIONS` by unit tests that do not render the components. Presence of breadcrumbs, links and a single title was measured in a real browser on every route, and style values were measured from computed styles.

## Reviewed exceptions

| Page | Differs in | Reason |
|---|---|---|
| `/genai`, `/executive` | No breadcrumbs; 60 px hero title | Section hubs: top of their section |
| `/genai/playground` | 30 px title, wider tool layout | Interactive tool page, not a reading page |
| GenAI Part pages | 16 px padding on summary cards | Deliberate compact summary-card variant |

## Test results

- UI gate, 660 audits, 0 errors, self-test proving 10 checks. Baseline now: `overflow` 140, `icon-stacked` 94, `page-overflow` 22, `label-diagonal` 4. Every other check is 0, including `page-anatomy` and `type-scale`.
- Unit tests: 320 of 320 pass, including prev/next order, search coverage of all 110 pages, and breadcrumb casing.
- Route probe at 1440 px: 110 of 110 pages have footer links and one title. 108 have breadcrumbs (the two hubs are excepted).
- Deployed (`deploy.sh --skip-ui`, straight after the passing gate), health 200. In production: breadcrumbs, footer links, search with 110 items, the current page marked in the menu and a 48 px title, on `/genai/production`, `/development/kiro`, `/ml/svm` and `/executive`.

## Carried to Phase 5

- The hostile UX screenshot review (a Phase 6 exit criterion) runs in Phase 5 on the finished design, per the 2026-12-07 sequencing decision.
- The remaining `overflow`, `icon-stacked` and `page-overflow` counts.
- A wider chat sidebar.
