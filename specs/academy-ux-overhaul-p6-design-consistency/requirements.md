# Phase 6 requirements: design consistency and navigation polish

**Roadmap:** [academy-ux-overhaul](../roadmaps/academy-ux-overhaul/ROADMAP.md), Phase 6 (code)
**Date:** 2026-12-07

## Introduction

Sam asked that the Academy look and feel like a top-tier modern app, be consistent on every page, and be easy to navigate. Phases 1 to 4 fixed the reported defects and gave long pages a section navigator. Pages still differed in how they open and end. Some had breadcrumbs typed by hand, some had none. No page linked to the next one. There was no way to jump to a page by name. Light-theme audits also flickered between themes.

This phase makes every learning page open and end the same way, and adds the two navigation aids people expect from documentation apps: previous and next links, and a quick search.

## Investigation summary

- Breadcrumbs existed only inside `ContentPage`, and only when a page passed them. `SectionNavLayout` pages (Kiro) and the hubs had none.
- Nothing linked a page to its neighbors. The menu order already lives in `LEARNING_SECTIONS` (Phase 1).
- `cmdk` and the shadcn `Command` component are already installed, so a command palette needs no new dependency.
- The section navigator is computed one animation frame after the first paint, so desktop pages shift sideways once on load.
- `index.html` starts with `class="dark"`. Badges carry `transition-colors`, so light-theme audits sometimes measured colors mid-transition (the "Kiro contrast flake").

## Affected areas and files

| Area | Files |
|---|---|
| Page shell | `components/ContentPage.tsx`, `components/SectionNav.tsx`, `components/Breadcrumbs.tsx` (new), `components/PageFooterNav.tsx` (new) |
| Top bar | `components/Navigation.tsx`, `components/QuickSearch.tsx` (new) |
| Hubs and app pages | `pages/GenAIHome.tsx`, `pages/ExecutiveHome.tsx`, `pages/GenAIPlayground.tsx` |
| Global styles | `index.css` (focus ring, reduced motion, prose margins in icon rows) |
| Audit | `scripts/ui-audit.cjs` (page-anatomy check, theme hardening), `scripts/ui-audit-fixtures/page-anatomy.*` |
| Tests | `tests/unit/pageNavigation.test.tsx` |

## Requirements

### R1. One page anatomy
- WHEN any learning page that uses the shared layout loads THEN the system SHALL show breadcrumbs (section, group, page) above exactly one visible `h1`, and previous and next links at the end.
- IF a page does not pass its own breadcrumbs THEN the system SHALL derive them from the menu.
- WHEN the page is a section hub THEN breadcrumbs MAY be omitted (the hub is the top of its section).

### R2. Previous and next links
- WHEN a learning page ends THEN the system SHALL link to the previous and next pages in menu order within the same section, with no link past either end of the section.

### R3. Quick search
- WHEN the user presses Ctrl+K or Cmd+K, or clicks the search button in the top bar, THEN the system SHALL open a search listing all 110 learning pages, grouped by section, and go to the chosen page.
- WHEN the viewport is 390 px wide THEN the search button SHALL remain reachable.

### R4. Polish
- The system SHALL show a visible keyboard focus ring on every focusable element and SHALL respect reduced-motion settings.
- WHEN a page with a section navigator loads THEN the layout SHALL NOT shift sideways after the first paint.
- Text beside an icon SHALL start level with the icon.

### R5. Gate
- The UI audit SHALL include a `page-anatomy` check, proven on broken and fixed fixtures, at 0 in the baseline.
- The UI audit SHALL include a `type-scale` check: on shared-layout pages the page title is 36 px below 768 px and 48 px from 768 px, and cards use the 12 px radius. Baseline 0.
- The left menu SHALL mark the current page (`aria-current`), keep its group open and scroll it into view.
- The audit SHALL measure each theme only after the theme is applied and color transitions are frozen.

## Implementation plan

Extract breadcrumbs into a shared component with a menu-derived fallback, add a footer-navigation component driven by `LEARNING_SECTIONS`, and render both from `ContentPage` and `SectionNavLayout` so every shared-layout page gets them with no content edits. Add a `cmdk` palette to the top bar. Hubs and the playground get the footer links directly. Collect navigator sections in a layout effect so the first paint already has the final layout. Harden the audit's theme handling and add the anatomy check.

## Test plan

- Unit: prev/next order across all four sections; quick search lists all 110 pages; breadcrumb group casing.
- Probe: every one of the 110 routes at 1440 px has footer links, one visible `h1`, and breadcrumbs (hubs excepted).
- Full UI gate at 390, 768 and 1440 px in both themes, self-test proving every check, `page-anatomy` at 0, no count rising.
- Screenshots: quick search open, page top and bottom at 1440 light and 390 dark.
- Production: footer links, breadcrumbs and search present after deploy.
