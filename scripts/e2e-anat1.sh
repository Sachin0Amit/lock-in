#!/usr/bin/env bash
# e2e-anat1.sh — quick live battery for ANATOMY ch.1 (EXAM-GAP LANE RUN 4):
# quiz 5/5 on pinned keys + KaTeX + figures + solutions + overflow + console,
# desktop 1280 AND mobile 390 + dark mode. The full .page.js grid rides run 5.
set -u
run_lesson () { # $1 slug, $2 key, $3 label
  local SLUG="$1" KEY="$2" LABEL="$3"
  local OUT="/tmp/e2e-anat-$LABEL"; mkdir -p "$OUT"
  local PAGE_JS
  PAGE_JS=$(cat scripts/e2e-anat-$LABEL.page.js)
  agent-browser open "http://localhost:3000/book/anatomy/lesson/$SLUG" >/dev/null 2>&1
  agent-browser wait --load networkidle >/dev/null 2>&1
  agent-browser wait 2000 >/dev/null 2>&1
  local R
  R=$(agent-browser eval "$PAGE_JS" 2>/dev/null | tr -d '"')
  echo "lesson $LABEL: $R"
}
run_lesson anat-the-position-and-the-terms-by-drill 1 11
run_lesson anat-the-three-planes-with-the-imaging-correlate 1 12
run_lesson anat-the-nine-region-map-held 1 13
run_lesson anat-the-surgical-safety-honesty 1 14
agent-browser close >/dev/null 2>&1 || true
echo DONE
