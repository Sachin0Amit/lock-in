#!/usr/bin/env bash
# sweep_vlm_geo135.sh — maths RUN 135 VLM re-audit crop collector (FIX_QUEUE_135
# items 1-4): targeted re-shoot of ONLY the five fixed figures, light + dark.
# Output: /tmp/vlm-geo135/<code>-<sel>-<theme>.png
set -u
OUT=/tmp/vlm-geo135
mkdir -p "$OUT"

if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  setsid nohup bun run dev > dev.log 2>&1 &
  for i in $(seq 1 30); do sleep 2; curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break; done
fi
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

# lesson-slug:code:figure-indices — the five FIXED figures only
TARGETS="geo-dilations-scale-factors-and-similarity-re-read:52:1,3 geo-composing-transformations-and-the-isometry-idea:51:5 geo-the-midpoint-theorem-and-the-trapezium:62:1 geo-polygons-vertex-side-angle-sums-convexity:63:4"

size_ok() { [ -f "$1" ] && [ "$(stat -c %s "$1" 2>/dev/null || echo 0)" -gt 0 ]; }

shoot() {
  SEL="$1"; OUTFILE="$2"
  agent-browser screenshot "#$SEL" "$OUTFILE" >/dev/null 2>&1 || true
  if ! size_ok "$OUTFILE"; then
    sleep 10
    agent-browser screenshot "#$SEL" "$OUTFILE" >/dev/null 2>&1 || true
  fi
}

for TRIPLE in $TARGETS; do
  SLUG="${TRIPLE%%:*}"; REST="${TRIPLE#*:}"; CODE="${REST%%:*}"; IDXS="${REST##*:}"
  BASE="http://localhost:3000/book/geometry/lesson/$SLUG"
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  # tag every body figure svg's parent figure with vlmfig<i> (DOM order)
  agent-browser eval "var figs=Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function(x){return !x.closest('.katex')});figs.forEach(function(f,i){f.closest('figure').id='vlmfig'+i});figs.length" 2>/dev/null | tr -d '"'
  for THEME in light dark; do
    if [ "$THEME" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.add('dark');'dark-on'" >/dev/null 2>&1 || true
      agent-browser wait 900 >/dev/null 2>&1 || true
    fi
    for IDX in ${IDXS//,/ }; do
      SEL="vlmfig$IDX"
      agent-browser eval "document.getElementById('$SEL')!==null" 2>/dev/null | tr -d '"' | grep -q true || { echo "MISSING $CODE $SEL"; continue; }
      shoot "$SEL" "$OUT/$CODE-$SEL-$THEME.png"
    done
    if [ "$THEME" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.remove('dark');'dark-off'" >/dev/null 2>&1 || true
    fi
  done
  echo "captured $CODE: $(ls $OUT/$CODE-* 2>/dev/null | wc -l) crops"
done
echo "DONE sweep_vlm_geo135 — total $(ls $OUT/*.png 2>/dev/null | wc -l) crops in $OUT"
