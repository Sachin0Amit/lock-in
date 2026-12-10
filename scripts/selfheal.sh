#!/usr/bin/env bash
# selfheal.sh — ensure the dev server is up and the lesson route returns 200;
# restart it (setsid nohup) when dead. Usage: bash scripts/selfheal.sh [path]
set -u
URL_PATH="${1:-/}"
URL="http://localhost:3000${URL_PATH}"
for attempt in 1 2 3; do
  CODE=$(curl -s -o /dev/null -w "%{http_code}" "$URL" --max-time 40 || echo 000)
  if [ "$CODE" = "200" ]; then echo "up (attempt $attempt)"; exit 0; fi
  echo "down ($CODE) — restarting (attempt $attempt)"
  pkill -f "next dev" 2>/dev/null || true
  pkill -f "bun run dev" 2>/dev/null || true
  sleep 2
  setsid nohup bun run dev > dev.log 2>&1 &
  sleep 16
done
echo "STILL DOWN after 3 attempts"; exit 1
