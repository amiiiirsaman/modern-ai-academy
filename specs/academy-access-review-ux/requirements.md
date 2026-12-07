# Academy: approval-gated sign-up, per-user review and flags, UI fixes, deploy to academy.sammahdavian.ai

## Introduction

Sam wants to share the AI Academy with selected people at academy.sammahdavian.ai. Today anyone who registers is in immediately, the review bar is global and appears on every page (even Settings), and several visual defects remain: opening the user menu makes the page jump left, some badges spill out of their cards, some text is white in light mode, some left-menu labels are cut off, and changing pages keeps the old scroll position.

After this change, new sign-ups wait for Sam's approval (Sam gets an in-app alert and an email), every user can mark a learning page as reviewed or flag it with a note for themselves, and only the super admin can run the page agent. The visual defects are fixed across the app, "VP of AI" wording is removed from the Executive section, and the playbook gets a generic, shareable title. The current build is deployed to AWS on the existing stack and served over HTTPS at academy.sammahdavian.ai.

## Investigation Summary

- **Sign-up:** `server/api/auth.ts` creates users with role `user` and returns a token at once; login checks only the password. The `users` table has no approval status.
- **Review bar:** `PageReviewBar` (added today) shows for admins on every route and stores one global status in `docs/review/page-status.json`, a file that would not persist in a container.
- **Menu jump:** the user menu is a Radix modal dropdown; modal mode locks body scroll and removes the scrollbar, shifting the page.
- **Overflow:** the shared `Badge` forces `whitespace-nowrap`, so long badge text cannot wrap (screenshot: "HIPAA eligible: Connect Customer and Connect Health").
- **Light mode:** 64 page files use `text-white`; several use it on light backgrounds.
- **Navigation:** Executive labels such as "Operations, Cost & Operating Model" exceed the sidebar width and truncate. No scroll reset on route change.
- **"VP of AI":** appears on about 15 Executive pages and in the playbook title and route (`/executive/vp-ai-health-plans`).
- **AWS:** Terraform state in `infra/terraform` shows a live stack in us-west-2 (ECS Fargate 0.5 vCPU/1 GB, ALB with HTTP only, RDS db.t3.micro, NAT, ECR, Secrets Manager). Running image dated 2026-02-18. November cost for these services was about $103. No HTTPS listener or certificate. DNS for sammahdavian.ai is hosted at Squarespace. SES is in sandbox with no verified identities. The container does not run schema migrations.

## Affected Areas & Files

| Area | Files |
|---|---|
| Auth and users | `shared/schema.ts`, `server/api/auth.ts`, `server/api/admin/users.ts`, `server/db.ts` (idempotent schema setup on boot), new `server/notify.ts` (SES email) |
| Per-user marks | new `server/api/pageMarks.ts`, `server/api/pageReview.ts`, `client/src/components/PageReviewBar.tsx`, new `client/src/pages/MyFlags.tsx`, `client/src/pages/PageReviewDashboard.tsx` |
| Admin approvals | `client/src/pages/admin/UserManagement.tsx` (or admin dashboard), `client/src/components/Navigation.tsx` (badge), `client/src/contexts/AuthContext.tsx`, `client/src/pages/Register.tsx`, `client/src/pages/Login.tsx` |
| UI | `client/src/components/ui/badge.tsx`, `client/src/components/Navigation.tsx`, `client/src/App.tsx`, page files with overflow, white text or misaligned icons |
| Wording | Executive pages, playbook page and route |
| Deploy | `infra/terraform/main.tf` (ACM certificate, HTTPS listener, redirect, SES permission, env vars), ECR image, ECS service |

## Requirements

### R1. Sign-up requires approval
1. WHEN a person registers THEN the system SHALL create the account as pending, SHALL NOT sign them in, and SHALL show "Thanks. Your account is waiting for approval."
2. IF a pending or rejected user tries to log in THEN the system SHALL refuse with a clear message and no token.
3. WHEN a registration is created THEN the system SHALL show super admins a pending count badge (user menu and admin area) and SHALL send an email to the address in `ADMIN_ALERT_EMAIL` (the admin alert address). IF the email fails THEN registration SHALL still succeed and the failure SHALL be logged.
4. WHEN a super admin opens Pending approvals THEN they SHALL see name, email and date and SHALL be able to Approve or Reject; approved users can log in at once.
5. Existing accounts SHALL remain approved. An approved account SHALL exist for Mahdiyar (mahdiyar@example.com, temporary password given to Sam) locally and in production.

### R2. No page jump when opening menus
1. WHEN the user opens the user menu (or any dropdown) THEN the page content SHALL NOT shift horizontally.

### R3. No text outside its box
1. Badges and labels SHALL wrap inside their container. WHEN any in-scope page is viewed at 1280 px and 1920 px wide THEN no text SHALL overflow its card, badge or table cell.

### R4. Readable in light mode
1. WHEN light mode is on THEN no text SHALL be white (or near white) on a light background on any page.

### R5. Per-user review and flags; agent for super admin only
1. The review bar SHALL appear only on GenAI, Agentic AI, ML and Executive learning pages, and SHALL NOT appear on Settings, Profile, Dashboard, Login, admin or other pages.
2. Every logged-in user SHALL be able to Mark reviewed, and to Flag a page with a note. Marks and flags SHALL be stored per user in the database; one user's marks SHALL NOT affect another's.
3. WHEN a user opens "My flagged pages" from the user menu THEN they SHALL see their flagged pages with notes and links, and SHALL be able to unflag.
4. "Agent: check and update" SHALL be visible only to super admins, and only where the agent is available (local machine). The admin page review dashboard SHALL keep showing SME verdicts plus the super admin's own marks.

### R6. Consistent, aligned UI
1. Card and section titles SHALL show the icon on the same line as the title, vertically centered; buttons SHALL have icon and label on one line. This SHALL hold across all in-scope pages in light and dark mode.

### R7. Generic wording
1. Executive pages SHALL NOT say "VP of AI". The playbook SHALL be titled "AI Playbook for Health Plans" with no VP wording, at `/executive/ai-playbook-health-plans`; the old route SHALL redirect.

### R8. Left menu labels fit
1. Every left-menu label SHALL fit the sidebar without truncation. Executive labels SHALL be short (for example "Tech Hub", "Architecture", "Security & Compliance", "Ops & Cost", "Cloud Guide", "Health Plan Playbook").

### R9. Pages open at the top
1. WHEN the user navigates to another page THEN the new page SHALL open scrolled to the top (links to an anchor on a page still jump to that anchor).

### R10. Live at academy.sammahdavian.ai
1. The current build SHALL run on the existing AWS stack, with the schema (including R1 and R5 tables) created automatically on start.
2. The site SHALL be served over HTTPS at academy.sammahdavian.ai with HTTP redirected to HTTPS, once Sam adds the DNS records given to him.
3. Before any infrastructure change is applied, Sam SHALL see the Terraform plan and the cost change. Expected change: about $0 a month (the certificate is free; SES costs cents); the existing stack costs about $103 a month.
4. Sam's production account SHALL be super admin.

## Implementation Plan

**Approach.** Add an approval `status` to users (default approved for existing rows) and a `page_marks` table; create both with idempotent SQL on server start so local and production need no manual migration. Rework the review bar to read and write per-user marks through a new API, limited to the four learning sections; keep the agent endpoint super-admin only. Fix the UI defects at their shared source first (Badge, dropdown modality, scroll reset, nav labels), then sweep pages for white text, overflow and icon alignment, verified by screenshots. Deploy by building the image, pushing to ECR and updating the ECS service, then add the certificate and HTTPS listener in Terraform after Sam sees the plan.

**Planned changes.**
1. Schema and boot SQL (`shared/schema.ts`, `server/db.ts`); approval logic in register, login and admin users API; SES email helper.
2. Pending approvals UI and badge; register and login messages.
3. `page_marks` API and the reworked `PageReviewBar`, `MyFlags` page and menu link; restrict agent to super admin.
4. Badge wrapping, `modal={false}` on dropdowns, `ScrollToTop`, short nav labels, playbook rename and redirect, wording sweep.
5. Page sweep (white text, overflow, icon alignment) using Playwright screenshots in both themes.
6. Deploy: image to ECR, ECS update, one-off ECS task to set Sam's role and create Mahdiyar's account; Terraform plan for ACM, HTTPS and SES permission, shown to Sam before apply; DNS values handed to Sam.

**Risks and unknowns.** The production database may lack tables the app expects; boot SQL covers the new ones only. Page agent cannot run in the container (no Claude CLI), so it stays local. HTTPS waits on Sam's Squarespace DNS records and on SES verification of the admin alert address.

## Test Plan

**Environment:** local (http://localhost:5000), then production ALB URL after deploy. Test accounts are created by the tester and deleted afterward (see `specs/test-context.local.md`, section `academy-access-review-ux`).

1. **Approval:** register a new user, confirm the waiting message and no sign-in; login refused; as super admin see the pending badge and list, approve; login now succeeds. Reject path: rejected user cannot log in. Email attempt logged (SES result recorded).
2. **Menu jump:** open the user menu; page width and content position unchanged (compare screenshots).
3. **Overflow:** screenshots of every in-scope page at 1280 and 1920 px; no text outside its box (includes the Cloud Guide badge from the screenshot).
4. **Light mode:** screenshots of every in-scope page in light mode; no invisible white text.
5. **Review bar scope:** bar present on /genai/models, /agentic/whats-new, /ml, /executive/tech; absent on /settings, /profile, /dashboard, /admin.
6. **Per-user marks:** user A marks reviewed and flags with a note; user B sees neither; A's "My flagged pages" lists the flag with note and link; unflag removes it.
7. **Agent visibility:** regular user sees no agent button; super admin sees it locally.
8. **Wording and nav:** no "VP of AI" on Executive pages; playbook title generic; old playbook URL redirects; every left-menu label fully visible.
9. **Scroll:** scroll halfway down /executive/tech/architecture, click Technical Literacy; new page opens at top.
10. **Regression:** login, assistant chat, playgrounds load; vitest suite and typecheck pass.
11. **Production:** ALB health 200; register and approve flow works in production; Sam's account is super admin; after DNS, https://academy.sammahdavian.ai loads and http redirects.
