# Phase 2: Layout shell and section navigator (pilot: Executive Architecture)

> Roadmap `academy-ux-overhaul`, Phase 2 of 0 to 5. Brief: the Phase 2 block in `specs/roadmaps/academy-ux-overhaul/ROADMAP.md`.

## Introduction

Long learning pages have no way to move between sections. Executive Architecture runs 36 screens on a desktop and 74 on a phone, and its only aid is a row of small link chips under the title that scrolls away. The page also sits in a narrow column with empty space on both sides.

After this phase, every page built on the shared page layout shows an "On this page" navigator once it has three or more sections:

- **Desktop:** the navigator sits at top left beside the content and stays in view while scrolling. It highlights the section being read, and clicking an entry glides to that section and updates the address bar, so the link can be shared.
- **Tablet and phone:** the navigator becomes a compact selector pinned under the top bar, styled like the Foundations "Jump to Chapter" selector, and it shows the current section.

The side space holds the navigator and lets content run wider. Executive Architecture is the pilot.

## Investigation Summary

- 123 pages, including 106 of the 110 learning pages, render through `ContentPage`. It has a `max-w-5xl` column and no in-page navigation. The 4 learning pages outside it are `/genai`, `/executive` (section hubs), `/genai/playground` (a tool) and `/development/kiro`.
- The Executive Tech pages mark sections with `SectionHeading` cards (id, step label, title) and list them again as jump-link chips in `TechPageIntro`.
- Most long pages have no `h2` headings at all; their sections are cards or `h3` titles. Phase 4 adds section markers to those pages.
- On Executive Architecture at 390 px, `RefTable` cards grew 121 px wider than the screen. They sit in grid cells, and a grid item will not shrink below its table's content width.

## Requirements

### R1. Section navigator
1. WHEN a `ContentPage` holds three or more sections THEN it SHALL show a navigator listing them in page order. Sections come from elements marked `data-section` (label from `data-section-label`, step from `data-section-step`), or from visible `h2` headings when there are no markers.
2. WHEN the window is at least 1280 px wide THEN the navigator SHALL be a sticky list in a left column, with the current section highlighted.
3. WHEN the window is narrower THEN the navigator SHALL be a compact selector pinned under the top bar, showing the current section.
4. WHEN a reader picks a section THEN the page SHALL scroll smoothly so the section starts just below the fixed bars, and the URL hash SHALL become that section's id. Opening a URL with a section hash SHALL land on that section.
5. Pages with fewer than three sections SHALL keep the current single-column layout.

### R2. Layout
1. With the navigator, the content column SHALL widen to use the side space (container up to 84rem: navigator 13.5rem, content the rest), with no horizontal scroll at 390, 768 or 1440 px.

### R3. Pilot page
1. Executive Architecture SHALL show its 8 sections (walk-through and steps 1, 2, 4, 5, 6, 7 and 13) in the navigator, with step numbers. The duplicate jump-link chips SHALL be removed from `TechPageIntro`.
2. It SHALL have no horizontal scroll at 390 px.

### R4. No regression
1. The UI gate SHALL pass, with no check's count rising.

## Implementation Plan

- New `client/src/components/SectionNav.tsx`:
  - `collectSections`, which reads the sections from the page;
  - `usePageSections`, which re-reads them when the page changes, tracks the current section, and honors a hash in the URL;
  - `scrollToSection`, which scrolls to a section and updates the hash;
  - `SectionRail`, the desktop list;
  - `SectionSelect`, the compact selector.
- `ContentPage`: watches its content, switches to the two-column grid when it has three or more sections, and shows the rail on wide screens or the selector otherwise.
- `TechKit`: `SectionHeading` carries the `data-section` markers, the jump-link chips are removed, and `RefTable` cards get `min-w-0` so they can shrink.

**Decisions.**
- **Source of sections:** read from the page (markers, else `h2`) rather than a hand-written list per page. One change covers all 123 shared-layout pages, and a page only needs a marker added.
- **Form:** both, depending on width (a list on desktop, a selector on smaller screens).
- **Depth:** sections only, no subsections, to keep it light.
- **Width:** an 84rem container, with the navigator column at 13.5rem.

## Test Plan

- **T1:** `npx vitest run`, including `sectionNav.test.ts` (markers preferred; `h2` fallback with unique ids; hidden headings skipped; no sections means no list).
- **T2 (browser, `/executive/tech/architecture`):**
  - At 1440 px in light and dark: the rail is visible with 8 entries; clicking entry 5 lands section `step-5` 80 px from the top, highlights "5 Compute and orchestration", and sets `#step-5`.
  - At 768 and 390 px: the compact selector stays pinned at 64 px from the top while scrolling, shows the current section, and picking an entry jumps there.
  - No horizontal scroll at any of the three widths.
- **T3:** the full UI gate passes.
- **T4:** a hostile review of the pilot screenshots at three widths, with findings resolved.
- **T5:** deploy, then a production check of the pilot page.
