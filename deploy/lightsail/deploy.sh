#!/usr/bin/env bash
# One-command deploy of the AI Academy to the Lightsail server.
#   bash deploy/lightsail/deploy.sh             # test, build, ship, verify
#   bash deploy/lightsail/deploy.sh --skip-tests
#   bash deploy/lightsail/deploy.sh --rollback  # restore the previous image
# Never prints secrets. Fails loudly at the first broken step.
set -euo pipefail

HOST="ubuntu@54.200.31.76"
KEY="${LIGHTSAIL_KEY:-$HOME/.ssh/lightsail-us-west-2.pem}"
URL="https://academy.sammahdavian.ai"
SSH=(ssh -i "$KEY" -o ConnectTimeout=20 "$HOST")
cd "$(dirname "$0")/../.."

wait_healthy() {
  for _ in $(seq 1 30); do
    status=$("${SSH[@]}" "cd /opt/academy && sudo docker compose ps app --format '{{.Status}}'")
    case "$status" in *"(healthy)"*) echo "app: $status"; return 0 ;; esac
    sleep 5
  done
  echo "FAIL: app did not become healthy (last: $status)"; "${SSH[@]}" "cd /opt/academy && sudo docker compose logs app --tail 30 | cut -c1-200"; return 1
}

if [[ "${1:-}" == "--rollback" ]]; then
  "${SSH[@]}" "sudo docker image inspect ai-academy:previous >/dev/null && sudo docker tag ai-academy:previous ai-academy:latest && cd /opt/academy && sudo docker compose up -d --force-recreate app"
  wait_healthy
  "${SSH[@]}" "echo \"$(date -u +%FT%TZ) ROLLBACK to previous image\" | sudo tee -a /opt/academy/deploys.log >/dev/null"
  echo "Rolled back."; exit 0
fi

SHA=$(git rev-parse --short HEAD)
DIRTY=$([[ -n "$(git status --porcelain -- . ':!.github/prompts')" ]] && echo "+uncommitted" || echo "")
echo "== Deploying $SHA$DIRTY"

if [[ "${1:-}" != "--skip-tests" ]]; then
  echo "== Unit tests"
  npx vitest run --reporter=dot >/dev/null 2>&1 || { echo "FAIL: vitest (run: npx vitest run)"; exit 1; }
  echo "tests passed"
fi

echo "== Build image (linux/amd64)"
docker build --platform linux/amd64 -t ai-academy:latest . >/dev/null 2>&1 || { echo "FAIL: docker build (rerun it without output redirection to see why)"; exit 1; }

echo "== Ship and restart (current image kept as ai-academy:previous)"
docker save ai-academy:latest | gzip -1 | "${SSH[@]}" \
  "sudo docker tag ai-academy:latest ai-academy:previous 2>/dev/null || true; gunzip | sudo docker load >/dev/null && cd /opt/academy && sudo docker compose up -d --force-recreate app >/dev/null 2>&1"
wait_healthy

echo "== Verify"
code=$(curl -s -o /dev/null -m 30 -w "%{http_code}" "$URL/api/health")
[[ "$code" == "200" ]] || { echo "FAIL: $URL/api/health returned $code (rollback: bash deploy/lightsail/deploy.sh --rollback)"; exit 1; }
title=$(curl -s -m 30 "$URL/" | grep -o "<title>[^<]*</title>" || true)
[[ -n "$title" ]] || { echo "FAIL: home page has no title"; exit 1; }
echo "health 200; home $title"

"${SSH[@]}" "echo \"$(date -u +%FT%TZ) $SHA$DIRTY image=\$(sudo docker image inspect ai-academy:latest --format '{{.Id}}' | cut -c8-19)\" | sudo tee -a /opt/academy/deploys.log >/dev/null; sudo docker image prune -f >/dev/null"
echo "== Done: $SHA$DIRTY is live at $URL"
