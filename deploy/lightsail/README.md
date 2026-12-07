# AI Academy on Lightsail (runbook)

One Lightsail instance (`ai-academy`, us-west-2a, bundle micro_3_0, $7/month, 1 GB RAM + 1 GB swap) runs three containers: the app, Postgres 16 and Caddy (automatic HTTPS).

- Static IP: 54.200.31.76
- Hostname: academy.sammahdavian.ai (DNS A record `academy` -> 54.200.31.76, set in Squarespace)
- SSH: `ssh -i ~/.ssh/lightsail-us-west-2.pem ubuntu@54.200.31.76`
- Files on the server: `/opt/academy/{docker-compose.yml,Caddyfile,.env}`. `.env` is mode 600 and never leaves the server.
- AWS access from the app: IAM user `ai-academy-lightsail`, inline policy `academy-bedrock-ses` (Bedrock InvokeModel, SES SendEmail only).

## Deploy a new version (from the repo root, on the dev machine)

```bash
bash deploy/lightsail/deploy.sh             # tests, UI gate, build, ship, wait healthy, verify HTTPS, log the SHA
bash deploy/lightsail/deploy.sh --check     # pre-flight gates only (needs the local app on port 5000)
bash deploy/lightsail/deploy.sh --skip-ui   # skip the UI gate
bash deploy/lightsail/deploy.sh --rollback  # restore the previous image
```

The full procedure (pre-flight gates, settings and database changes, commit hygiene) is the project skill `.claude/skills/deploy-academy/SKILL.md`.

If `docker-compose.yml` or `Caddyfile` changed, `scp` them to `/opt/academy/` first, then `sudo docker compose up -d`.

## First-time database setup (fresh volume only)

The base tables come from the Drizzle schema. On an empty database, load the schema (structure only) from a local database that is up to date:

```bash
docker exec ai-academy-pg sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" --schema-only --no-owner --no-privileges' > schema.sql
ssh -i ~/.ssh/lightsail-us-west-2.pem ubuntu@54.200.31.76 \
  "cd /opt/academy && sudo docker compose exec -T db psql -v ON_ERROR_STOP=1 -U academy -d ai_academy" < schema.sql
```

Later additive changes run automatically at startup (`ensureSchema` in `server/db.ts`).

## Approving users

Sign-ups wait for approval. Approve in the app (user menu -> Users and approvals). From the server, if needed:

```bash
sudo docker compose exec db psql -U academy -d ai_academy -c "update users set approval_status='approved' where email='someone@example.com';"
```

Email alerts need the SES identity in `ADMIN_ALERT_EMAIL` to be verified (SES sandbox).

## Backups

None are configured (cheapest setup). For a manual backup: `sudo docker compose exec -T db pg_dump -U academy ai_academy | gzip > backup.sql.gz`. Lightsail snapshots cost about $0.05 per GB per month if wanted.

## Not available in production

The per-page "Agent: check and update" button runs Claude Code on the dev machine only; production shows it disabled.
