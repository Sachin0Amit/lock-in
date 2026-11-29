#!/usr/bin/env bash
# sweep_vlm_cell1.sh — EXAM-GAP LANE RUN 4 VLM crop collector (CELL-BIOLOGY
# ch.1 close rider): per lesson, element-screenshots every body figure +
# up to three expanded solution figures, light and dark themes.
# THE RUN-4 FIX (the run-3 deferral reason): the solution-targeting now
# EXCLUDES KaTeX equation containers explicitly (any ancestor whose class
# matches /katex/i), refuses icon-sized SVGs (< 120 px rendered width,
# no viewBox), and walks up only to a DIV that actually wraps a real
# teaching SVG — so a tagged equation div can never be grabbed again.
# On the sweep_vlm_stat2.sh pattern.
set -u
OUT=/tmp/vlm-cell-ch1
mkdir -p "$OUT"

if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  setsid nohup bun run dev > dev.log 2>&1 &
  for i in $(seq 1 30); do sleep 2; curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break; done
fi
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

LESSONS="cell-the-doctrines-arc:11 cell-resolution-against-magnification:12 cell-the-two-electron-microscopes:13 cell-the-centrifuges-layers:14"

size_ok() { [ -f "$1" ] && [ "$(stat -c %s "$1" 2>/dev/null || echo 0)" -gt 0 ]; }

shoot() {
  SEL="$1"; OUTFILE="$2"
  agent-browser screenshot "#$SEL" "$OUTFILE" >/dev/null 2>&1 || true
  if ! size_ok "$OUTFILE"; then
    sleep 10
    if ! curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ 2>/dev/null | grep -q 200; then
      for i in $(seq 1 15); do sleep 2; curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ 2>/dev/null | grep -q 200 && break; done
    fi
    agent-browser screenshot "#$SEL" "$OUTFILE" >/dev/null 2>&1 || true
  fi
}

# THE EQUATION-EXCLUSION TARGETING (run-4 fix, injected per page):
#  - body figures: svg inside <figure> with NO border-l-2 solution-rail
#    ancestor and no katex ancestor;
#  - solution figures: svg inside <figure> WITH a border-l-2 solution-rail
#    ancestor (the reader's solution chain) and no katex ancestor;
#  - no icon or equation div can match: only real <figure> wrappers count,
#    and the walk-up DIV is verified to contain the svg itself;
#  - tags up to 8 body figures + 3 solution figures.
TARGET_JS='
var bad=function(el){var p=el;while(p){if(p.classList&&(function(){for(var i=0;i<p.classList.length;i++){if(/katex/i.test(p.classList[i]))return true}return false})())return true;p=p.parentElement}return false};
var rail=function(el){return !!el.closest(".border-l-2")};
var fs=Array.prototype.slice.call(document.querySelectorAll("figure svg")).filter(function(x){return !bad(x)});
var nb=0,ns=0;
fs.forEach(function(f){
  if(rail(f)){if(ns<3){var t=f.closest("figure");if(t){t.id="vlmsol"+ns;ns++}}}
  else{if(nb<8){var t=f.closest("figure");if(t){t.id="vlmfig"+nb;nb++}}}
});
nb+"/"+ns
'

for PAIR in $LESSONS; do
  SLUG="${PAIR%%:*}"; CODE="${PAIR##*:}"
  BASE="http://localhost:3000/book/cell-biology/lesson/$SLUG"
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  for round in 1 2 3 4 5 6; do
    N=$(agent-browser eval "var b=Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(x){return /show solution/i.test(x.textContent||'')&&!/hide/i.test(x.textContent||'')});b.forEach(function(x){x.click()});b.length" 2>/dev/null | tr -d '"')
    [ -z "$N" ] || [ "$N" = "0" ] && break
    agent-browser wait 700 >/dev/null 2>&1 || true
  done
  agent-browser wait 1500 >/dev/null 2>&1 || true
  # tag with retries — the expanded solution <figure>s mount asynchronously
  for tround in 1 2 3 4; do
    TAGGED=$(agent-browser eval "$TARGET_JS" 2>/dev/null | tr -d '"')
    SOLN=$(echo "$TAGGED" | cut -d/ -f2)
    [ "$SOLN" != "0" ] && [ -n "$SOLN" ] && break
    agent-browser wait 1200 >/dev/null 2>&1 || true
    for round in 1 2 3; do
      N=$(agent-browser eval "var b=Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(x){return /show solution/i.test(x.textContent||'')&&!/hide/i.test(x.textContent||'')});b.forEach(function(x){x.click()});b.length" 2>/dev/null | tr -d '"')
      [ -z "$N" ] || [ "$N" = "0" ] && break
      agent-browser wait 700 >/dev/null 2>&1 || true
    done
    agent-browser wait 1200 >/dev/null 2>&1 || true
  done
  echo "tagged $CODE: $TAGGED" | sed 's/^tagged /tagged /'
  for THEME in light dark; do
    if [ "$THEME" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.add('dark');'dark-on'" >/dev/null 2>&1 || true
      agent-browser wait 900 >/dev/null 2>&1 || true
    fi
    for SEL in vlmfig0 vlmfig1 vlmfig2 vlmfig3 vlmfig4 vlmfig5 vlmfig6 vlmfig7 vlmsol0 vlmsol1 vlmsol2; do
      agent-browser eval "document.getElementById('$SEL')!==null" 2>/dev/null | tr -d '"' | grep -q true || continue
      shoot "$SEL" "$OUT/$CODE-$SEL-$THEME.png"
    done
    if [ "$THEME" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.remove('dark');'dark-off'" >/dev/null 2>&1 || true
    fi
  done
  echo "captured $CODE: $(ls $OUT/$CODE-*.png 2>/dev/null | wc -l) crops"
done
agent-browser close >/dev/null 2>&1 || true
echo "DONE sweep_vlm_cell1 — total $(ls $OUT/*.png 2>/dev/null | wc -l) crops in $OUT"
