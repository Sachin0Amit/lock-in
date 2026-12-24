#!/usr/bin/env bash
# dev_up.sh — (re)start the dev server if dead, wait until :3000 answers, warm the lesson route.
# Usage: bash scripts/dev_up.sh [warm-url]
set -u
cd /home/z/my-project
URL="${1:-http://localhost:3000/}"
code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ --max-time 3 2>/dev/null || echo 000)
if [ "$code" != "200" ]; then
  echo "server dead (code $code) — restarting"
  setsid nohup bun run dev > dev.log 2>&1 &
  for i in $(seq 1 50); do
    sleep 3
    code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ --max-time 3 2>/dev/null || echo 000)
    if [ "$code" = "200" ]; then echo "UP after ~$((i*3))s"; break; fi
  done
else
  echo "already UP"
fi
if [ "$code" = "200" ]; then
  curl -s -o /dev/null -w "warm %{http_code} in %{time_total}s\n" "$URL" --max-time 180
else
  echo "SERVER FAILED TO COME UP"; exit 1
fi
