#!/usr/bin/env bash
# sweep_vlm_geo141.sh — maths RUN 142 VLM crop collector:
# the GEOMETRY chapter-10 five-lesson figure sweep. Visits each of the five
# new lessons, tags EVERY non-KaTeX svg's nearest container (figure or parent
# div — the SOLUTION figures render outside <figure>, the RUN 142 e2e
# calibration lesson) with vlmfig<i> (DOM order), and screenshots every one
# in LIGHT + DARK.
# Output: /tmp/vlm-geo141/<code>-vlmfig<i>-<theme>.png
set -u
OUT=/tmp/vlm-geo141
mkdir -p "$OUT"

if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  setsid nohup bun run dev > dev.log 2>&1 &
  for i in $(seq 1 30); do sleep 2; curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break; done
fi
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

# lesson-slug:code — ALL non-KaTeX svgs of the lesson are swept
TARGETS="geo-cross-sections-and-solids-of-revolution:101 geo-prisms-and-cylinders:102 geo-pyramids-cones-and-frustums:103 geo-spheres-hemispheres-and-combinations-of-solids:104 geo-half-angle-and-solid-angle-at-the-vertex:105"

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
  # settle the KaTeX render, then tag every non-KaTeX svg's container
  PREV=""
  for _ in 1 2 3 4 5 6; do
    CUR=$(agent-browser eval "document.querySelectorAll('.lesson-body .katex').length" 2>/dev/null | tr -d '"' || true)
    if [ -n "$CUR" ] && [ "$CUR" = "$PREV" ]; then break; fi
    PREV="$CUR"
    agent-browser wait 900 >/dev/null 2>&1 || true
  done
  NF=$(agent-browser eval "var svgs=Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).filter(function(x){return !x.closest('.katex');});svgs.forEach(function(s,i){var p=s.closest('figure')||s.parentElement;if(p){p.id='vlmfig'+i;}});svgs.length" 2>/dev/null | tr -d '"')
  echo "lesson $CODE ($SLUG): $NF svgs tagged"
  for THEME in light dark; do
    if [ "$THEME" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.add('dark');'dark-on'" >/dev/null 2>&1 || true
      agent-browser wait 1200 >/dev/null 2>&1 || true
    fi
    N=$(agent-browser eval "document.querySelectorAll('[id^=vlmfig]').length" 2>/dev/null | tr -d '"' || true)
    for i in $(seq 0 $((N - 1))); do
      shoot "vlmfig$i" "$OUT/$CODE-vlmfig$i-$THEME.png"
    done
    if [ "$THEME" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.remove('dark');'dark-off'" >/dev/null 2>&1 || true
      agent-browser wait 800 >/dev/null 2>&1 || true
    fi
  done
  echo "lesson $CODE swept: $(ls $OUT/$CODE-vlmfig*-light.png 2>/dev/null | wc -l) light + $(ls $OUT/$CODE-vlmfig*-dark.png 2>/dev/null | wc -l) dark crops"
done
echo "DONE sweep_vlm_geo141 — crops at $OUT"
