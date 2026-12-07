---
name: deploy-academy
description: Make a change to the AI Academy and redeploy it to production (academy.sammahdavian.ai on Lightsail) correctly - pre-flight checks, one-command deploy, verification, rollback, server settings changes, database changes, and commit/push hygiene for this public repo. Use whenever the user asks to deploy, redeploy, ship, release, push live, update production, roll back, change a production setting (model, email, secrets), or says a change "is not showing on the site".
---

# Deploy the AI Academy

Production is one Lightsail instance (54.200.31.76, $7/month) running Docker Compose: `app` (this repo's image), `db` (Postgres 16) and `caddy` (HTTPS for academy.sammahdavian.ai). Pushing to GitHub does NOT deploy; only `deploy/lightsail/deploy.sh` does. Background and first-time setup: `deploy/lightsail/README.md`.

## 1. Make and check the change locally

1. Run the app: `npm run dev` (port 5000). The backend does not hot-reload; restart after server edits. If port 5000 is held by a stale node process, stop it first.
2. Gates before any deploy (all must pass):
   - `npx vitest run` passes.
   - `npx tsc --noEmit` shows no new errors (one known baseline error at `server/storage.ts:32`).
   - UI gate (deploy.sh runs it for you before building): `node scripts/ui-audit.cjs --self-test` passes, and `MSYS_NO_PATHCONV=1 node scripts/ui-audit.cjs http://localhost:5000 <out.json> --gate` audits all 110 learning pages at 390, 768 and 1440 px in both themes and fails if any check's count rises above `scripts/ui-baseline.json` or fewer routes are audited. While iterating, add a route filter (e.g. `/genai`) and drop `--gate`; a filtered run cannot pass the gate by design.
   - When a fix lowers counts, ratchet the baseline down: rerun the full audit with `--update-baseline` (it refuses filtered runs and runs with errors) and commit `scripts/ui-baseline.json` with the fix. Never raise the baseline to make a deploy pass; fix the regression instead. `--shots <dir>` saves full-page screenshots for review.
   - For assistant/Bedrock changes: call `/api/academy-chat` locally and confirm a real answer.
3. Current Claude models on Bedrock reject `temperature`/`top_p` and always think: keep `inferenceFor()` and `replyText()` in `server/routes.ts` when touching Bedrock calls.

## 2. Deploy

```bash
bash deploy/lightsail/deploy.sh              # tests, UI gate, build linux/amd64 image, ship, wait healthy, verify HTTPS
bash deploy/lightsail/deploy.sh --check      # run the pre-flight gates only; builds and ships nothing
bash deploy/lightsail/deploy.sh --skip-tests # only when tests were just run
bash deploy/lightsail/deploy.sh --skip-ui    # skip the UI gate (server-only change; say so in the report)
```

The UI gate needs the local app running on port 5000 (`npm run dev`; override with `LOCAL_URL=...`); the script stops with a clear message if it is not. A full gate run takes several minutes. To test the script itself, use `--check`: never stub binaries on PATH, since a `C:/` path in PATH breaks on the colon and the real build runs.

The script keeps the running image as `ai-academy:previous`, fails loudly at the first broken step, and appends the git SHA to `/opt/academy/deploys.log` on the server (marked `+uncommitted` when the tree is dirty; prefer deploying committed code).

If verification fails: `bash deploy/lightsail/deploy.sh --rollback`, then read `ssh -i ~/.ssh/lightsail-us-west-2.pem ubuntu@54.200.31.76 "cd /opt/academy && sudo docker compose logs app --tail 50"`. Minified crash lines are huge; if the reason is hidden, run the app once with handlers that print it (see the README).

## 3. Changes that need more than a redeploy

- **Database:** add additive changes (new column/table, `IF NOT EXISTS`) to `ensureSchema()` in `server/db.ts`; they run on every start, locally and in production. Destructive or renaming changes need a written SQL plan, a backup first (`sudo docker compose exec -T db pg_dump -U academy ai_academy | gzip > backup.sql.gz`), and the user's go-ahead.
- **Server settings** (`/opt/academy/.env`: model ID, alert email, secrets): edit in place over SSH with `sed`, never print values, then `sudo docker compose up -d --force-recreate app`. Change the matching local `.env` too. Secrets are generated on the server (`openssl rand`), never typed into chat or committed.
- **Compose or Caddy changes:** `scp deploy/lightsail/{docker-compose.yml,Caddyfile}` to `/opt/academy/`, then `sudo docker compose up -d`.
- **Accounts:** sign-ups need approval (user menu, Users and approvals). Promote to admin only on the user's explicit request; never automate first-user promotion.

## 4. After deploying

1. Spot-check https://academy.sammahdavian.ai: log in, open a learning page, mark or flag it, and ask the assistant one question.
2. Commit and push only when the user asks (`/my-commit`, `/my-push`). The GitHub repo is PUBLIC: run the my-data-guard scan first, and grep `.ts`/`.tsx` for real email addresses and keys too, because the scanner skips code files. Leave `.github/prompts/` uncommitted (unrelated tool files).
3. Tell the user what changed, the deployed SHA, and anything that still needs them (DNS, email verification, approvals).

## Known traps

- In production the app trusts one proxy hop (`trust proxy`), so rate limits apply per visitor. Without it every visitor shares Caddy's IP and hits "Too many requests".
- The container healthcheck must use `127.0.0.1`; `localhost` resolves to IPv6 inside the container and fails.
- The per-page "Agent: check and update" runs Claude Code on the dev machine only; production shows it disabled.
- Git Bash rewrites arguments that start with `/` (for example `/genai/chat`); prefix such commands with `MSYS_NO_PATHCONV=1`.
- A privacy hook blocks commands containing the owner's personal email; refer to that account by name in SQL.
