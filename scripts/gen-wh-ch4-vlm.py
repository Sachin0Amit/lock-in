#!/usr/bin/env python3
"""gen-wh-ch4-vlm.py — generate the ch.4 VLM sweep + audit scripts from the
ch.3 pattern (HSS RUN 7)."""

import os

ROOT = "/home/z/my-project/lock-in"

SWEEP = """#!/usr/bin/env bash
# sweep_vlm_wh_ch4.sh — HSS RUN 7 VLM crop collector (WORLD HISTORY ch.4 close):
# per lesson, element-screenshots every body figure + the first expanded
# solution figure, light and dark themes. On the sweep_vlm_wh3.sh pattern.
set -u
OUT=/tmp/vlm-wh-ch4
mkdir -p "$OUT"

if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  nohup bun run dev > /tmp/dev.log 2>&1 < /dev/null &
  for i in $(seq 1 30); do sleep 2; curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break; done
fi
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

LESSONS="wh-indian-ocean-world:41 wh-trans-saharan-caravans:42 wh-goods-technologies-religions-in-motion:43 wh-land-and-sea-route-comparison:44"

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

for PAIR in $LESSONS; do
  SLUG="${PAIR%%:*}"; CODE="${PAIR##*:}"
  BASE="http://localhost:3000/book/world-history/lesson/$SLUG"
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  for round in 1 2 3 4 5 6; do
    N=$(agent-browser eval "var b=Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(x){return /show solution/i.test(x.textContent||'')&&!/hide/i.test(x.textContent||'')});b.forEach(function(x){x.click()});b.length" 2>/dev/null | tr -d '"')
    [ -z "$N" ] || [ "$N" = "0" ] && break
    agent-browser wait 700 >/dev/null 2>&1 || true
  done
  agent-browser eval "var figs=Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function(x){return !x.closest('.katex')});figs.forEach(function(f,i){f.closest('figure').id='vlmfig'+i});var sol=Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).filter(function(x){return !x.closest('.katex')&&!x.closest('figure')});if(sol.length){var t=sol[0];while(t&&t.tagName!=='DIV'){t=t.parentElement}if(t){t.id='vlmsol0'}};figs.length+'/'+sol.length" 2>/dev/null | tr -d '"'
  for THEME in light dark; do
    if [ "$THEME" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.add('dark');'dark-on'" >/dev/null 2>&1 || true
      agent-browser wait 900 >/dev/null 2>&1 || true
    fi
    for SEL in vlmfig0 vlmfig1 vlmfig2 vlmfig3 vlmfig4 vlmfig5 vlmfig6 vlmfig7 vlmsol0; do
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
echo "DONE sweep_vlm_wh_ch4 — total $(ls $OUT/*.png 2>/dev/null | wc -l) crops in $OUT"
"""

AUDIT = """#!/usr/bin/env bash
# audit_vlm_wh_ch4.sh — HSS RUN 7 VLM figure audit (WORLD HISTORY ch.4 close):
# one z-ai vision call per lesson over its light+dark figure crops.
set -u
OUT=/tmp/vlm-wh-ch4
RES=/tmp/vlm-wh-ch4/verdicts
mkdir -p "$RES"

PROMPT='You are auditing figure crops captured from a world-history lesson web page (inline SVG teaching figures: maps, timelines, census panels, bar charts, wheel diagrams, comparison charts). The attached images are individual figure elements: first the light-theme crops in figure order, then the same figures in dark theme. For EACH image check: (1) no blank or broken SVG regions (missing strokes or fills, empty boxes, half-rendered shapes); (2) no text overlapping other text or strokes, no labels clipped at the edges; (3) every label legible against its background, especially in the dark-theme crops; (4) the drawing looks coherent (timeline ticks aligned with labels, map shapes plausible, bars proportional to their labels, arrows and dots sensible). Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

for CODE in 41 42 43 44; do
  IMGS=""
  for F in $OUT/$CODE-vlmfig*-light.png $OUT/$CODE-vlmsol0-light.png $OUT/$CODE-vlmfig*-dark.png $OUT/$CODE-vlmsol0-dark.png; do
    [ -f "$F" ] && IMGS="$IMGS -i $F"
  done
  [ -z "$IMGS" ] && { echo "no crops for $CODE"; continue; }
  echo "=== auditing lesson 4.$((CODE - 40)) ($CODE) ==="
  z-ai vision -p "$PROMPT" $IMGS > "$RES/$CODE.txt" 2>&1 || true
  grep -E "image [0-9]+:|OVERALL" "$RES/$CODE.txt" | head -30
done
echo "DONE audit_vlm_wh_ch4"
"""

for name, body in (("sweep_vlm_wh_ch4.sh", SWEEP), ("audit_vlm_wh_ch4.sh", AUDIT)):
    path = os.path.join(ROOT, "scripts", name)
    open(path, "w").write(body)
    os.chmod(path, 0o755)
    print("wrote", path)
