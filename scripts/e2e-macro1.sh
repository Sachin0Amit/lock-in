#!/usr/bin/env bash
# e2e-macro1.sh — MACROECONOMICS ch.1 live battery (EXAM-GAP LANE RUN 6 riders,
# the run-5 deferral): quiz 5/5 on the pinned keys + KaTeX + figures + solutions
# + overflow, on the e2e-anat1.sh pattern.
set -u
run_lesson () { # $1 slug, $2 key, $3 label
  local SLUG="$1" KEY="$2" LABEL="$3"
  local OUT="/tmp/e2e-macro-$LABEL"; mkdir -p "$OUT"
  local PAGE_JS
  PAGE_JS=$(cat scripts/e2e-macro-$LABEL.page.js)
  agent-browser open "http://localhost:3000/book/macroeconomics/lesson/$SLUG" >/dev/null 2>&1
  agent-browser wait --load networkidle >/dev/null 2>&1
  agent-browser wait 2000 >/dev/null 2>&1
  local R
  R=$(agent-browser eval "$PAGE_JS" 2>/dev/null | tr -d '"')
  echo "lesson $LABEL: $R"
}
run_lesson macro-nia-three-lenses 1 11
run_lesson macro-nia-deflator-arithmetic 1 12
run_lesson macro-nia-gdp-honest-limits 1 13
run_lesson macro-nia-indian-register 1 14
agent-browser close >/dev/null 2>&1 || true
echo DONE
