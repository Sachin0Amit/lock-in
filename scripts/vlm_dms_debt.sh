#!/usr/bin/env bash
# vlm_dms_debt.sh — RUN 15 DEBT-FIRST: the DBMS VLM light+dark samples
# (the RUN-14 honest deferral — one lesson per chapter, ch.1-7).
# Pattern: scripts/vlm-sample.sh (agent-browser screenshots light+dark)
# + z-ai vision audit per shot.
set -u
cd /home/z/my-project
BASE=http://localhost:3000/book/database-management-systems/lesson
OUT=/tmp/vlm-dms-debt
mkdir -p "$OUT"
PROMPT='This is a screenshot of a lesson page from a learning library (light or dark theme). Report ONLY real rendering defects: (1) text overflowing or clipped by its container, (2) overlapping elements, (3) raw unrendered markup visible to the reader such as $...$ LaTeX source, ** asterisks, backticks, (4) unreadable low-contrast text for the theme shown, (5) broken/blank images or SVG areas, (6) horizontal page overflow. If none, reply exactly CLEAN. Otherwise list each defect in one short line with its location.'

pass=0; fail=0; findings=0
for pair in "$@"; do
  SLUG=${pair%%|*}; TAG=${pair##*|}
  echo "=== $TAG $SLUG ==="
  CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 120 "$BASE/$SLUG" 2>/dev/null)
  if [ "$CODE" != "200" ]; then
    for i in 2 3; do sleep 5; CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 120 "$BASE/$SLUG" 2>/dev/null); [ "$CODE" = "200" ] && break; done
  fi
  echo "route: $CODE"
  if [ "$CODE" != "200" ]; then fail=$((fail+1)); echo "  FAIL route $TAG ($CODE)"; continue; fi
  agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
  agent-browser open "$BASE/$SLUG" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  agent-browser screenshot "$OUT/light-$TAG.png" >/dev/null 2>&1 || true
  agent-browser eval "document.documentElement.classList.add('dark');'on'" >/dev/null 2>&1 || true
  agent-browser wait 1800 >/dev/null 2>&1 || true
  agent-browser screenshot "$OUT/dark-$TAG.png" >/dev/null 2>&1 || true
  agent-browser eval "document.documentElement.classList.remove('dark');'off'" >/dev/null 2>&1 || true
  ok=y
  for f in "$OUT/light-$TAG.png" "$OUT/dark-$TAG.png"; do
    if [ ! -s "$f" ]; then echo "  FAIL no-shot $(basename $f)"; ok=n; continue; fi
    RES=$(z-ai vision -p "$PROMPT" -i "$f" 2>/dev/null | tr -d '\000' | head -c 600)
    if echo "$RES" | grep -qi '^CLEAN'; then
      echo "  VLM PASS $(basename $f)"
    else
      echo "  VLM FINDING $(basename $f): $RES"
      findings=$((findings+1))
    fi
  done
  [ "$ok" = y ] && pass=$((pass+1)) || fail=$((fail+1))
done
echo "VLM DEBT PASS: lessons-ok=$pass lessons-fail=$fail findings=$findings"
