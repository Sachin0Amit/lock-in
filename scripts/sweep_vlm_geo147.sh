#!/usr/bin/env bash
# sweep_vlm_geo147.sh — maths RUN 147 VLM crop collector: the GEOMETRY ch.12
# close (the book's final chapter). Visits each of the three lessons, expands
# every exercise solution (so the solution figures mount), tags EVERY figure
# svg's parent <figure> with vlmfig<i> (DOM order), and screenshots every
# figure in LIGHT + DARK.
# Output: /tmp/vlm-geo147/<code>-vlmfig<i>-<theme>.png
# (121: 14 figs, 122: 9, 123: 13 = 36 figures x 2 themes = 72 crops.)
set -u
OUT=/tmp/vlm-geo147
mkdir -p "$OUT"

if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  setsid nohup bun run dev > dev.log 2>&1 &
  for i in $(seq 1 30); do sleep 2; curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break; done
fi
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

TARGETS="geo-competition-geometry-the-craft:121 geo-the-book-in-one-page-the-theorem-map:122 geo-the-doorstep-figures-acquire-addresses:123"

size_ok() { [ -f "$1" ] && [ "$(stat -c %s "$1" 2>/dev/null || echo 0)" -gt 0 ]; }

shoot() {
  SEL="$1"; OUTFILE="$2"
  agent-browser screenshot "#$SEL" "$OUTFILE" >/dev/null 2>&1 || true
  if ! size_ok "$OUTFILE"; then
    sleep 8
    agent-browser screenshot "#$SEL" "$OUTFILE" >/dev/null 2>&1 || true
  fi
}

for PAIR in $TARGETS; do
  SLUG="${PAIR%%:*}"; CODE="${PAIR##*:}"
  BASE="http://localhost:3000/book/geometry/lesson/$SLUG"
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  # settle the KaTeX render
  PREV=""
  for _ in 1 2 3 4 5 6; do
    CUR=$(agent-browser eval "document.querySelectorAll('.lesson-body .katex').length" 2>/dev/null | tr -d '"' || true)
    if [ -n "$CUR" ] && [ "$CUR" = "$PREV" ]; then break; fi
    PREV="$CUR"
    agent-browser wait 900 >/dev/null 2>&1 || true
  done
  # expand every exercise solution so the solution figures mount
  agent-browser eval "Array.from(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'')}).forEach(function(b){b.click()}); 'expanded'" >/dev/null 2>&1 || true
  agent-browser wait 900 >/dev/null 2>&1 || true
  NF=$(agent-browser eval "var figs=Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function(x){return !x.closest('.katex');});figs.forEach(function(f,i){f.closest('figure').id='vlmfig'+i});figs.length" 2>/dev/null | tr -d '"')
  echo "lesson $CODE ($SLUG): $NF figures tagged"
  for THEME in light dark; do
    if [ "$THEME" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.add('dark');'dark-on'" >/dev/null 2>&1 || true
      agent-browser wait 900 >/dev/null 2>&1 || true
    fi
    IDX=0
    while [ "$IDX" -lt "${NF:-0}" ]; do
      SEL="vlmfig$IDX"
      # re-tag before every shot — React re-renders wipe injected ids
      agent-browser eval "var figs=Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function(x){return !x.closest('.katex');});figs.forEach(function(f,i){f.closest('figure').id='vlmfig'+i});document.getElementById('$SEL')!==null" 2>/dev/null | tr -d '"' | grep -q true || { echo "MISSING $CODE $SEL"; IDX=$((IDX+1)); continue; }
      shoot "$SEL" "$OUT/$CODE-$SEL-$THEME.png"
      IDX=$((IDX+1))
    done
    if [ "$THEME" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.remove('dark');'dark-off'" >/dev/null 2>&1 || true
    fi
  done
  echo "captured $CODE: $(ls $OUT/$CODE-* 2>/dev/null | wc -l) crops"
done
echo "DONE sweep_vlm_geo147 — total $(ls $OUT/*.png 2>/dev/null | wc -l) crops in $OUT"
