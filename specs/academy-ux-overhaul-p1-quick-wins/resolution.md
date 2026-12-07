# Phase 1 resolution: formatted chat answers and the full dashboard

**Date:** 2026-12-06

## What changed

- **New `client/src/components/ChatMarkdown.tsx`.**
  - Built on `react-markdown` 10 with `remark-gfm` 4.
  - Uses `prose prose-sm` styles sized for a chat bubble.
  - Fenced code renders through the existing `CodeBlock`.
  - Tables sit in a horizontal scroll wrapper.
  - Links open in a new tab with `rel="noopener noreferrer"`.
  - No `rehype-raw`, so HTML in an answer is shown as text and never inserted.
- **Assistant answers render through it on all five surfaces:** the chat sidebar, the AI Assistant page (`/assistant`; its home-made `formatMarkdown` was removed), the GenAI Playground, the Agent Playground and the Agent Builder test chat. User messages stay plain text.
- **`Navigation.tsx` exports `LEARNING_SECTIONS`:** the four menu sections with page names.
- **The dashboard builds its rows from `LEARNING_SECTIONS`** (`buildRows`) and merges in the panel status and the user's marks by route.
  - It shows the page name and route.
  - A page with no panel record shows "Not reviewed by panel".
  - The Agent button is disabled for pages the agent has no file for.
- **Pre-existing bug fixed in `CodeBlock`:** the `hover-elevate` utility forced `position: relative` on the copy button, overriding `absolute`. On every page that uses `CodeBlock` the copy icon therefore sat under the code instead of in its corner. It now uses `!absolute`.

## Oracle

- **Chat:** the expected output is known by construction. A fixed markdown sample must produce `h1`, `strong`, `em`, two `ul li`, two `ol li` and three table cells, with no `#`, `**` or `|---|` in the visible text. An HTML sample must produce no `script`, `img` or `b` element.
- **Dashboard:** `Navigation.tsx` is the independent source. The test asserts that the sections equal `LEARNING_ROUTES` and have sizes 35, 23, 18 and 34, the figures recorded in the roadmap before this phase.

## Decisions

- **Markdown library:** react-markdown with GFM. It is safe by default, handles tables, and the existing typography plugin styles it.
- **Dashboard layout:** grouped cards per menu section, with the existing filter box (now also matching page names). No new table design.

## Test results (2026-12-06)

| Test | Result |
|---|---|
| T1 Unit | `npx vitest run`: 309 passed, including the new `chatMarkdown.test.tsx` (3 tests) and `learningSections.test.ts` (4 tests). |
| T3 Each surface | Pass on all 5 surfaces in light and dark mode, with a stubbed answer containing a heading, bold, a list, a table, code and a `<script>` tag. Each one rendered formatted, with no raw symbols. The script was shown as text and never ran. The heading was 16 px, the bubble did not overflow, and contrast was dark on light or white on dark. Screenshots: session scratchpad `p1shots/`. |
| T4 Dashboard | Pass with a stubbed super-admin session and a status list holding only one learning page. Counters read "1 / 110". Sections: Agentic 35, Generative AI 23, Executive 18, Machine Learning 34. 109 pages show "Not reviewed by panel", and `/admin` is not listed. |
| T2 Audit | Pass: full gate, 660 audits, 0 errors; `chat-raw-markdown` 1 → 0, every other count unchanged. Baseline ratcheted (`--update-baseline`), so the gate now fails if raw markdown returns. |
| Deploy | `deploy.sh` (tests, UI gate, build, ship): healthy, health 200, logged as `f35f04d+uncommitted` (Phase 0 and 1 changes are not yet committed). |
| T5 Production | Pass: asked the live assistant (Opus 5.5) "Explain the difference between GenAI and ML" in the chat sidebar, dark mode. The 2,147-character answer rendered 5 headings, 23 bold spans, 12 list items and 1 table, with no raw `#` or `**`. |

**Follow-up noted for Phase 5:** the chat sidebar is 384 px wide, so a three-column table in an answer wraps into narrow cells. Widening the sidebar on desktop would help.
