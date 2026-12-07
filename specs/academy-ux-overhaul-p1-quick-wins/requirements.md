# Phase 1: Formatted chat answers and the full 110-page dashboard

## Introduction

The assistant writes its answers in markdown: headings with `#`, bold with `**`, bullet lists, tables and code. Four of the five chat windows in the Academy show that text exactly as written, so readers see the symbols instead of formatting. The fifth (the AI Assistant page) has a home-made formatter that handles headings and bold but not lists or tables. After this phase every chat window shows answers formatted, in light and dark mode, and anything that looks like HTML in an answer is shown as text, never run.

The page review dashboard lists 71 pages, but the Academy has 110 learning pages. The dashboard builds its list from a file of expert-review results, and that file never covered the 34 Machine Learning pages or 5 of the Agentic pages. After this phase the dashboard lists every learning page, grouped into the four sections Sam sees in the menu, and a page the expert panel has not reviewed shows as "not reviewed by panel".

## Investigation Summary

- Chat surfaces: `AIChatSidebar.tsx`, `GenAIPlayground.tsx`, `AgentPlayground.tsx` and `AgentBuilder.tsx` render `message.content` inside a `whitespace-pre-wrap` paragraph. `AIAssistant.tsx` uses its own `formatMarkdown()` (code blocks, headings, inline bold and code; no lists or tables).
- No markdown library is installed. `@tailwindcss/typography` is, so `prose` styles are available.
- `PageReviewDashboard.tsx` maps over `data.pages` from `/api/page-review/status` filtered by `LEARNING_ROUTES`, so any learning page missing from the status file never appears. Its section rules are route prefixes that do not match the menu's four sections.

## Affected Areas & Files

| Area | Files |
|---|---|
| Shared renderer (new) | `client/src/components/ChatMarkdown.tsx` |
| Chat surfaces | `AIChatSidebar.tsx`, `pages/AIAssistant.tsx`, `pages/GenAIPlayground.tsx`, `pages/AgentPlayground.tsx`, `pages/AgentBuilder.tsx` |
| Dashboard | `pages/PageReviewDashboard.tsx`, `components/Navigation.tsx` (export the four sections) |
| Tests | `tests/unit/chat-markdown.test.tsx`, `tests/unit/learning-sections.test.ts` (new) |
| Dependencies | `react-markdown`, `remark-gfm` |

## Requirements

### R1. Formatted chat answers
1. WHEN an assistant answer contains markdown headings, bold, italics, bullet or numbered lists, tables, links, inline code or fenced code THEN every chat surface SHALL render them as formatted text, with no `#`, `**` or list markers visible.
2. The formatting SHALL fit the chat bubble (small type, no oversized headings, wide tables and code scroll inside the bubble) and be readable in light and dark mode.
3. User messages SHALL stay plain text.

### R2. Safe rendering
1. IF an answer contains HTML (for example `<script>` or `<img onerror>`) THEN it SHALL be shown as text or dropped, never executed or inserted as HTML.
2. Links in answers SHALL open in a new tab with `rel="noopener noreferrer"`.

### R3. Full dashboard
1. WHEN a super admin opens the page review dashboard THEN it SHALL list every route in `LEARNING_ROUTES` exactly once, grouped under Agentic AI, Generative AI, Executive and Machine Learning, using the menu's page names.
2. IF a page has no expert-panel record THEN it SHALL still be listed and show "Not reviewed by panel".
3. A unit test SHALL assert that the four sections together contain exactly the routes in `LEARNING_ROUTES`, and their sizes (35, 23, 18, 34).

## Implementation Plan

**Approach.** One shared `ChatMarkdown` component built on `react-markdown` with `remark-gfm`, which never renders raw HTML by default. It uses `prose prose-sm` styles sized for a bubble, keeps `CodeBlock` for fenced code, and puts tables in a horizontal scroll wrapper. Each chat surface renders assistant messages through it. For the dashboard, `Navigation.tsx` exports `LEARNING_SECTIONS` (the four nav group lists, flattened to label and route), and the dashboard builds its rows from that, merging in status and marks by route.

**Decisions.** react-markdown with GFM: it is the standard, safe by default, and handles tables. The dashboard keeps its current grouped cards (now the four menu sections) rather than a new table design; it already has a filter box.

**Planned changes.**
1. Install `react-markdown` and `remark-gfm`.
2. Add `ChatMarkdown.tsx`; use it in the five surfaces; remove `formatMarkdown` from `AIAssistant.tsx`.
3. Export `LEARNING_SECTIONS` from `Navigation.tsx`; rebuild the dashboard rows from it.
4. Unit tests for rendering and safety, and for the section counts.
5. Full UI gate, then `--update-baseline` to ratchet `chat-raw-markdown` to 0, then deploy.

## Test Plan

- **Environment:** local dev server at http://localhost:5000; production at https://academy.sammahdavian.ai after deploy.
- **T1 Unit:** `npx vitest run` passes, including:
  - markdown renders to `h*`, `strong`, `ul/li`, `table` and `code` with no raw symbols;
  - `<script>` and `<img onerror>` in an answer produce no such elements;
  - the four sections equal `LEARNING_ROUTES`, with sizes 35, 23, 18, 34.
- **T2 Audit:** the full gate passes, and `chat-raw-markdown` is 0; no other count rises.
- **T3 Each surface (browser):** with `/api/academy-chat` and `/api/chat` stubbed to return the audit's sample markdown, open the chat sidebar, `/genai/playground`, the Agent Playground, the Agent Builder test chat and `/ai-assistant`. Each shows a heading, bold, a list and a table formatted, in light and dark mode.
- **T4 Dashboard:** as super admin, open `/admin/page-review`; the counter reads `0 / 110` or higher out of 110, and an ML page such as one under `/ml/` is listed as "Not reviewed by panel".
- **T5 Production:** after deploy, ask the live assistant "Explain the difference between GenAI and ML" in the chat sidebar and confirm formatted output.
- **Regression:** user messages remain plain; the AI Assistant page's code blocks still render with `CodeBlock`.
