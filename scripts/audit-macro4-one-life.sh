#!/usr/bin/env bash
# audit-macro4-one-life.sh — the OOM law: one server life per lesson.
# For each lesson: fresh dev server -> warm route -> audit-svg-overlaps on ONE lesson -> kill server.
set -u
cd /home/z/my-project
LESSONS=("${@:-}")
[ ${#LESSONS[@]} -eq 0 ] && LESSONS=(macro-isl-is-derived macro-isl-lm-derived macro-isl-comparative-statics macro-isl-crowding-out-priced)
for L in "${LESSONS[@]}"; do
  # fresh server
  pkill -f "next-server" 2>/dev/null || true
  pkill -f "bun run dev" 2>/dev/null || true
  sleep 3
  (setsid nohup bun run dev > dev-audit.log 2>&1 < /dev/null &)
  UP=0
  for i in $(seq 1 45); do
    code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ 2>/dev/null)
    [ "$code" = "200" ] && UP=1 && break
    sleep 2
  done
  if [ "$UP" != "1" ]; then echo "== $L == SERVER FAILED TO START"; continue; fi
  curl -s -o /dev/null --max-time 60 "http://localhost:3000/book/macroeconomics/lesson/$L"
  sleep 2
  echo "== $L =="
  LESSON_BASE="http://localhost:3000/book/macroeconomics/lesson" bash scripts/audit-svg-overlaps.sh "$L" 2>&1 | rg -v "issues=0"
  pkill -f "next-server" 2>/dev/null || true
  pkill -f "bun run dev" 2>/dev/null || true
done
echo "AUDIT PASS COMPLETE"
