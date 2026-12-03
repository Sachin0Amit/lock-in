#!/usr/bin/env bash
# e2e-fm-42.sh — per-lesson E2E for FM lesson 4.2 'Equivalent Fractions and
# Simplification' (figures-lane run 15): desktop 1280 + mobile 390 + dark mode;
# quiz interactivity + KaTeX + console-error capture + screenshots + overflow
# checks + solution-figure render checks.
set -u
SLUG="fm-equivalent-fractions-simplification"
PAGE_JS_PATH="scripts/e2e-fm-42.page.js"
BASE=http://localhost:3000/book/foundation-mathematics/lesson/$SLUG
OUT=/tmp/e2e-fm-42
mkdir -p "$OUT"
PAGE_JS=$(cat "$PAGE_JS_PATH")

# one-shell server guard (the sandbox reaps the dev server between calls)
if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  setsid nohup bun run dev > dev.log 2>&1 &
  for i in $(seq 1 30); do
    sleep 2
    curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break
  done
fi

nav_and_load () {  # $1 = width, $2 = height, $3 = dark 0/1
  agent-browser set viewport "$1" "$2" >/dev/null 2>&1
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 1500 >/dev/null 2>&1 || true
  if [ "$3" = "1" ]; then
    agent-browser eval "document.documentElement.classList.add('dark'); 'dark-on'" >/dev/null 2>&1
    agent-browser wait 500 >/dev/null 2>&1 || true
  fi
}

console_errs () {
  agent-browser console 2>/dev/null | grep -ci "error" || true
}

run_checks () {  # $1 = label, $2 = dark 0/1
  local LABEL="$1" DARK="$2"
  local LOC
  LOC=$(agent-browser eval "location.pathname" 2>/dev/null | tr -d '"' || true)
  if ! printf '%s' "$LOC" | grep -q "$SLUG"; then
    echo "[$LABEL] NAV FAIL (on $LOC)"; return 1
  fi
  local RES
  RES=$(agent-browser eval "$PAGE_JS" 2>/dev/null | tail -1)
  echo "[$LABEL] $RES"
  agent-browser screenshot "$OUT/$LABEL.png" --full >/dev/null 2>&1 || true
}

echo "== fm-equivalent-fractions-simplification E2E =="

# --- desktop light ---
nav_and_load 1280 900 0
run_checks "desktop-1280-light" 0

# --- desktop dark (fresh page, dark before interactions) ---
nav_and_load 1280 900 1
run_checks "desktop-1280-dark" 1

# --- mobile light ---
nav_and_load 390 844 0
run_checks "mobile-390-light" 0

# --- mobile dark ---
nav_and_load 390 844 1
run_checks "mobile-390-dark" 1

# --- console errors on a fresh desktop session ---
nav_and_load 1280 900 0
sleep 3
echo "[console-errors] $(console_errs)"

echo "== DONE — screenshots in $OUT/ =="
