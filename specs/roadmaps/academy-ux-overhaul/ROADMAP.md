# Roadmap: AI Academy learning-page UX overhaul

> Every learning page (110 across GenAI, Agentic, ML and Executive) is easy to read and move around in: formatted chat answers, a slick in-page section navigator, a wider responsive layout, no misaligned blocks, and all of it live at academy.sammahdavian.ai.

| | |
|---|---|
| **Slug** | `academy-ux-overhaul` |
| **Created** | 2026-12-06 |
| **Status** | active |
| **Last updated** | 2026-12-06 |

## 1. Goal & Motivation

Sam reviews and learns from the Academy page by page, and the pages fight back. Long pages (Executive Architecture is 1,127 lines of code with no section structure) have no way to jump between sections. Content sits in a narrow 5xl column with unused space on both sides. Several pages have broken layouts: four odd columns on Strands, step titles under their numbers on Agent Lifecycle and AgentCore, an off-center GenAI home, Emerging Techniques boxes skewed down, "Effort before hardware" detached from its icon, and a vertical chapter list on Future Leadership. The assistant shows raw markdown (`#`, `**`). The review dashboard lists 71 pages when the four sections hold 110.

Done means:
- every chat surface renders formatted answers;
- the dashboard lists all 110 learning pages;
- every learning page has a sticky in-page section navigator at top left, built from its sections;
- content uses a wider layout that stays readable at phone, tablet and desktop widths;
- the named layout bugs are fixed;
- the automated UI audit passes on all 110 pages in light and dark mode at three widths, and a hostile UX review finds no open issue;
- the result is deployed and verified in production.

## 2. Non-Goals (out of scope)

- No content rewrite. Wording, facts and page order stay as they are, except headings added or split to give long pages clear sections.
- No new pages and no removal of existing pages (the 3 dead ML links were already removed).
- No changes to non-learning areas (admin portal, settings, login, landing page) beyond shared layout pieces they inherit.
- No new design system or component library; keep Tailwind and shadcn, and the existing colors and fonts.
- No backend or database changes beyond what the chat rendering or dashboard list strictly needs (expected: none).
- No change to hosting, cost or the deploy pipeline.

## 3. Guiding Constraints

- **The project's rule layer is authoritative.** The repo has no `CLAUDE.md`; the project skill `.claude/skills/deploy-academy` governs testing and deployment, and the user-level rules (US English, no em dashes, git only on request, data-guard scan before pushing to this public repo) apply.
- **No database changes expected.** If one appears, it is additive via `ensureSchema()` only.
- **Shared component first, pages second (Strangler Fig).** The section navigator and wider layout land in the shared `ContentPage` / `PageLayout` (used by about 123 pages), proven on one page, then rolled out. Pages that do not use the shared layout are migrated one at a time.
- **Every phase leaves the app shippable** and ends with a deploy through `deploy/lightsail/deploy.sh`, so Sam sees progress live.
- **Readable line length wins over filling the screen.** Prose stays at a readable measure; the side space goes to the navigator and to wide elements (tables, diagrams, card grids).
- **Responsive is part of done:** each change is checked at 390 px (phone), 768 px (tablet) and 1440 px (desktop).

## 3b. Verification Architecture (decided now, not later)

| Layer | What it catches | Where it lives | Phase it arrives |
|---|---|---|---|
| **Deterministic:** unit tests and the automated UI audit | Overflow, low contrast, icons detached from labels, titles under step numbers, off-center blocks, horizontal scroll at each width, missing section navigator, raw markdown in chat | `tests/` (vitest), `scripts/ui-audit.cjs` (extended) | Phase 0 |
| **Oracle / independent derivation** | N/A: this initiative asserts no numbers or figures. The only count (110 learning pages) is checked against `Navigation.tsx` by a test. | n/a | n/a |
| **Semantic** | N/A as a separate layer: no generated prose changes. Readability is judged in the adversarial layer below. | n/a | n/a |
| **Adversarial:** hostile UX readers looking at real screenshots (my-red-team lenses: first-time reader, mobile user, skeptical executive) | What an audit script cannot see: awkward hierarchy, confusing navigation, pages that pass checks but still read badly | Screenshot set under `.page-review/ux/`, findings in the phase resolution | Phase 2 (pilot page), full run Phase 5 |
| **Approval-anchored:** Sam signs off on the pilot page before rollout | Building 110 pages in a direction Sam does not like | Sam reviews the deployed pilot page (Executive Architecture) | End of Phase 2 |

**Ratchets** (installed in Phase 0, only ever tighten):
- The UI audit asserts how many routes it audited (110 pages × 2 themes × 3 widths). A run that audits fewer fails rather than passes.
- The issue baseline per check may only go down. A deploy is blocked if any check's count rises.
- Every layout bug Sam reports becomes a permanent audit check or test, registered against that report (the six named bugs are the first entries).

## 4. Phases

> Phase specs live in `specs/academy-ux-overhaul-pN-<slug>/`, not inside this roadmap directory.

| # | Phase | Kind | Spec | Status |
|---|-------|------|------|--------|
| 0 | Verification harness: extended UI audit and baselines | code | [p0](../../academy-ux-overhaul-p0-verification-harness/) ([resolution](../../academy-ux-overhaul-p0-verification-harness/resolution.md)) | ✅ done |
| 1 | Quick wins: formatted chat answers, full 110-page dashboard | code | [p1](../../academy-ux-overhaul-p1-quick-wins/) ([resolution](../../academy-ux-overhaul-p1-quick-wins/resolution.md)) | ✅ done |
| 2 | Layout shell and section navigator, piloted on Executive Architecture | code | (pending) | ⬜ not-started |
| 3 | Named layout bugs | code | (pending) | ⬜ not-started |
| 4 | Roll out navigator and sectioning to all learning pages | code | (pending) | ⬜ not-started |
| 5 | Full sweep, hostile UX review, production release | code | (pending) | ⬜ not-started |

No investigation (`docs`) phase: the layout code is already mapped (shared `ContentPage`, `PageLayout`, the audit script). No closing revision phase either: no published investigation covers page layout.

---

### Phase 0: Verification harness (extended UI audit and baselines)

- **Kind:** code
- **Intent:** Build the checks before changing anything, so every later phase is measured against them, and so Sam's named bugs can never come back silently.
- **Depends on:** none.
- **Entry criteria:** the current audit runs clean (0 issues on 110 pages × 2 themes at 1280 px; true as of 2026-12-06).
- **Exit criteria:**
  - `scripts/ui-audit.cjs` audits all 110 learning routes at 390, 768 and 1440 px in both themes, and fails when it audits fewer.
  - New checks exist for:
    - a title or label sitting below its step number or icon;
    - a centered block or grid visibly off its container center;
    - horizontal scroll at each width;
    - a missing section navigator on a long page (off until Phase 4 turns it on);
    - raw markdown symbols in a rendered chat answer.
  - Each new check is shown to fail on a deliberately broken example, then pass once it is reverted.
  - The baseline issue counts are recorded, and the gate fails if any count rises.
- **Verification method:** run the audit; show the broken-example failures; review of the script and baseline file.
- **Key decisions to resolve:**
  - Thresholds for "off center" and "below its number" that catch the reported bugs without flagging intentional layouts.
  - Where the baseline lives and how a deploy is blocked by it (inside `deploy.sh` or as a separate step).
  - Whether to add screenshot capture now for the Phase 2 and Phase 5 reviews.
- **Spec:** `specs/academy-ux-overhaul-p0-verification-harness/`

### Phase 1: Quick wins (formatted chat answers, full 110-page dashboard)

- **Kind:** code
- **Intent:** Two small, independent fixes Sam hit directly; ship them early.
- **Depends on:** Phase 0 (the raw-markdown check and the 110-route count).
- **Entry criteria:** Phase 0 exit met.
- **Exit criteria:**
  - Every chat surface (AI Assistant page, chat sidebar, GenAI and Agent playgrounds, Agent Builder test chat) renders headings, bold, lists, tables and code blocks, readable in both themes. The raw-markdown check passes.
  - Rendering is safe: no raw HTML from model output executes.
  - The page review dashboard lists all 110 learning pages, grouped by section (Agentic 35, GenAI 23, Executive 18, ML 34). Pages never reviewed by the expert panel show as "not reviewed". A test ties the count to `Navigation.tsx`.
  - Deployed and verified in production.
- **Verification method:** vitest and the audit; ask the live assistant "Explain the difference between GenAI and ML" and confirm formatted output; dashboard count in the running app.
- **Key decisions to resolve:**
  - Markdown library (for example react-markdown with GFM) and how its styles match the chat bubble.
  - Whether the dashboard groups by section with collapsible headers, or keeps one table with a section filter.
- **Spec:** `specs/academy-ux-overhaul-p1-quick-wins/`

### Phase 2: Layout shell and section navigator, piloted on Executive Architecture

- **Kind:** code
- **Intent:** Design and build the shared pieces once, prove them on the worst page, and get Sam's sign-off before rolling out to 110 pages.
- **Depends on:** Phase 0 (width checks), Phase 1 (shipped baseline).
- **Entry criteria:** Phases 0 and 1 done.
- **Exit criteria:**
  - **Section navigator.** A shared navigator in the style of the Foundations chapter selector, placed at top left:
    - sticky on desktop;
    - highlights the current section;
    - jumps smoothly to a section and updates the URL hash;
    - collapses to a compact "On this page" menu on tablet and phone.
  - **Layout.** The shared layout uses the side space: navigator on the left, prose at a readable width, tables and grids allowed wider. No horizontal scroll at 390, 768 or 1440 px.
  - **Pilot page.** Executive Architecture is split into clearly divided sections (headings, spacing, optional section cards) that drive the navigator.
  - **Reviews.** A hostile UX review of the pilot's screenshots at three widths has no open finding.
  - **Approval.** Deployed. **Sam has approved the pilot page in production.** The approval is recorded in the Decision Log and binds to that deployed version.
- **Verification method:** audit plus screenshot review; Sam's approval.
- **Key decisions to resolve:**
  - Navigator source: build it automatically from page headings (works across all 123 shared-layout pages) or from an explicit section list per page.
  - Navigator form: a sidebar list, a chapter dropdown, or both depending on width.
  - Exact content width and how it interacts with the existing collapsible left app menu.
  - How deep the navigator goes (sections only, or sections and subsections).
- **Spec:**

### Phase 3: Named layout bugs

- **Kind:** code
- **Intent:** Fix every specific defect Sam reported, each with a permanent check.
- **Depends on:** Phase 2 (fixes use the new layout so they are not redone).
- **Entry criteria:** Phase 2 approved by Sam.
- **Exit criteria:**
  - **Fixes.** Each is verified at three widths and in both themes, and each has an audit check or test that failed before the fix:
    - Strands no longer shows four odd columns;
    - Agent Lifecycle and AgentCore step titles sit beside or under their numbers as intended, not stranded below;
    - GenAI home content is centered;
    - Emerging Techniques boxes are centered and evenly aligned;
    - "Effort before hardware" sits next to its icon;
    - Future Leadership chapters are laid out horizontally and wrap on small screens.
  - **Look-alikes.** The same bug patterns found on other pages by the new checks are fixed too.
  - **Release.** Deployed.
- **Verification method:** audit plus before and after screenshots of each named page.
- **Key decisions to resolve:**
  - Strands: 2 columns, a comparison table, or stacked cards for the four-column block.
  - Future Leadership: horizontal tabs, a scrollable chapter strip, or a card row.
- **Spec:**

### Phase 4: Roll out navigator and sectioning to all learning pages

- **Kind:** code
- **Intent:** Apply the approved pattern to every learning page, so every page has clear sections and the navigator.
- **Depends on:** Phase 2 (approved pattern), Phase 3 (bug fixes in place).
- **Entry criteria:** Phases 2 and 3 done.
- **Exit criteria:**
  - **Navigator everywhere.** All 110 learning pages show the section navigator, or are explicitly listed as too short to need one (fewer than 3 sections), with the list reviewed.
  - **Sections.** Long pages are divided into clear sections, by adding or splitting headings only.
  - **Holdouts.** Pages that bypass the shared layout are migrated or listed with a reason.
  - **Checks.** The "missing navigator" check is turned on and passes.
  - **Release.** Deployed.
- **Verification method:** audit; spot-check a sample from each section in the running app.
- **Key decisions to resolve:**
  - The length threshold for "long page needs a navigator".
  - Whether ML pages (built differently, 34 pages) share the same component or need an adapter.
  - Rollout order: by section, or longest pages first.
- **Spec:**

### Phase 5: Full sweep, hostile UX review, production release

- **Kind:** code
- **Intent:** Prove the whole set is right before calling it done.
- **Depends on:** Phase 4.
- **Entry criteria:** Phase 4 done.
- **Exit criteria:**
  - **Audit.** The full audit passes: 110 pages × 2 themes × 3 widths, every count at or below baseline (target 0).
  - **Hostile review.** Run on a screenshot sample from each section at three widths. Every verified finding is fixed or explicitly deferred with Sam's agreement.
  - **Release.** vitest passes; deployed with a clean committed SHA in the deploy log; production spot-check by Sam.
- **Verification method:** audit run, red-team findings and resolutions, production check.
- **Key decisions to resolve:**
  - Sample size for the screenshot review (all 110 pages or a stratified sample).
  - Which findings, if any, become follow-up work rather than blockers.
- **Spec:**

---

## 5. Decision Log (append-only)

| Date | Phase | Decision | Why |
|------|-------|----------|-----|
| 2026-12-06 | all | Scope is the 110 learning pages in the four sections (Agentic 35, GenAI 23, Executive 18, ML 34) as defined by `LEARNING_ROUTES` in `Navigation.tsx`. | The dashboard showed 71 because it read the expert-review status file, which skipped all ML pages and 5 Agentic pages. |
| 2026-12-06 | all | The section navigator sits at top left, in the style of the Foundations chapter selector: slick, modern, nothing flashy. | Sam's direction. |
| 2026-12-06 | all | Layout must be responsive (phone, tablet, desktop) and use the empty side space. | Sam's direction. |
| 2026-12-06 | all | Each phase ships through `deploy/lightsail/deploy.sh` after tests pass. | Sam asked to fix, test, then redeploy; the deploy-academy skill is the procedure. |
| 2026-12-06 | 0 | Audit thresholds: label-diagonal = first text line at or below icon middle + 2 px and > 6 px right; off-center = > 48 px and > 4%, or centered text under a fixed left menu; cramped-columns = 4+ items under 260 px averaging > 60 chars. | Tuned until every named offender was caught; the 160-char draft missed Strands. |
| 2026-12-06 | 0 | Baseline lives in `scripts/ui-baseline.json` and only goes down; `--update-baseline` refuses filtered or errored runs. | Ratchet must be committed with the fix that earns it. |
| 2026-12-06 | 0 | The UI gate runs inside `deploy.sh` before the image build; `--skip-ui` is explicit; `--check` runs gates only. | No deploy can skip it silently; `--check` makes the script safe to test. |
| 2026-12-06 | 0 | Screenshot capture (`--shots <dir>`) added now. | Needed for the Phase 2 pilot review and the Phase 5 hostile read. |
| 2026-12-06 | 0 | Overflow ignores text inside scroll containers; off-center also detects fixed side menus. | Phone-width false positives fell from 2,888 to 140; GenAI home's skew comes from the fixed menu. |
| 2026-12-06 | 1 | Chat answers render through one shared `ChatMarkdown` (react-markdown + remark-gfm, no raw HTML) on all five chat surfaces. | Safe by default, handles tables, styled by the existing typography plugin; one component keeps the surfaces consistent. |
| 2026-12-06 | 1 | The dashboard lists pages from `LEARNING_SECTIONS` in `Navigation.tsx`, grouped as the menu's four sections; panel status is merged in, never the source of the list. | The status file was the reason 39 pages were missing. |
| 2026-12-06 | 1 | `CodeBlock` copy button uses `!absolute`. | The `hover-elevate` utility forces `position: relative`, which put the icon under the code on every page. |

## 6. Open Questions

- [ ] Should the existing collapsible left app menu stay as is, or narrow automatically when the section navigator is present, to free more width?
- [ ] Does Sam want the same navigator on non-learning pages later (follow-up, not this roadmap)?
