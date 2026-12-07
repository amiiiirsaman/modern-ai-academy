# Phase 4 resolution: navigator on all learning pages

**Date:** 2026-12-07

## What changed

- **Section discovery** (`SectionNav.collectSections`) gained a third source. When a page has no markers and fewer than 3 `h2` headings, it uses the titled cards that sit directly in the page's vertical flow (not inside a grid or another card), labeled by their card title. `CardTitle` now carries `data-card-title`.
- **`SectionNavLayout`** gives pages outside `ContentPage` the same rail and selector. Kiro uses it.
- **Labels** strip badge text ("New · Dec 2026"). The step column shows only on pages that have step numbers.
- **The `missing-section-nav` audit check is enabled in the gate**, with a reviewed exemption list kept in the script. Tabbed pages are exempt, because the tab bar is their in-page navigation.

## Coverage

- 93 of 110 learning pages show the navigator (desktop count from the coverage probe).
- The other 17 are reviewed exemptions:

| Kind | Pages | Reason |
|---|---|---|
| Tabbed | `/advanced/planning`, `/advanced/specialized-agents`, `/development/playground`, `/development/builder`, `/implementation/evaluation`, `/implementation/security`, `/implementation/platforms`, `/advanced/trends`, `/services/bi-tools`, `/genai/executives`, `/genai/chatbots` | The tab bar is the navigation |
| Hub | `/genai`, `/executive`, `/executive/book1` | Section landing pages of cards |
| Short | `/genai/implementation`, `/genai/applications`, `/executive/frameworks` | Two natural sections |
| Accordion | `/genai/enterprise` | Chapters collapse in place; 2.4 screens at desktop |

## Decisions

- **Length threshold:** the audit's rule, more than 4 screens at the audited width. The navigator itself appears whenever a page has 3 or more sections, whatever its length.
- **ML pages** needed no adapter: they render through `ContentPage`.
- **Rollout:** automatic through the shared layout, rather than page by page. No page content or wording changed.

## Test results

- Full gate with `--update-baseline`, navigator check enabled: 660 audits, 0 errors. `missing-section-nav` 190 → 0, `off-center` 2 → 0, nothing rose.
- Coverage probe (110 pages at 1440 and 390 px): only the exempt pages lack a navigator.
- Unit tests: `sectionNav.test.ts` passes.
- Deploy: `deploy.sh --skip-ui` (gate had just passed), healthy, health 200. Production check: rail on `/development/kiro` (8), `/genai/production` (7), `/executive/book2` (6).
