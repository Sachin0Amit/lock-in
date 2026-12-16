#!/usr/bin/env bash
# sweep_vlm_alg2.sh — CS RUN 67 VLM crop collector + audit for ALGORITHMS
# ch.2 'Analysis' (the four assembled lessons). Visits each lesson,
# expands every exercise solution, tags every figure svg's parent
# <figure> with vlmfig<i> (DOM order), screenshots every figure in
# LIGHT + TRUE DARK (localStorage.theme + reload — the RUN 66 ritual),
# then runs one z-ai vision call per lesson.
# Output: /tmp/vlm-alg2/<slug>-vlmfig<i>-<theme>.png + verdicts/
set -u
OUT=/tmp/vlm-alg2
RES=/tmp/vlm-alg2/verdicts
mkdir -p "$RES"

if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
  echo "(server down — aborting; start it in the same call)" >&2
  exit 1
fi
agent-browser close >/dev/null 2>&1 || true
sleep 2
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

size_ok() { [ -f "$1" ] && [ "$(stat -c %s "$1" 2>/dev/null || echo 0)" -gt 0 ]; }

shoot() {
  SEL="$1"; OUTFILE="$2"
  agent-browser eval "var f=document.getElementById('$SEL'); if(f){f.scrollIntoView({block:'center'});} 'aimed'" >/dev/null 2>&1 || true
  agent-browser wait 700 >/dev/null 2>&1 || true
  agent-browser screenshot "#$SEL" "$OUTFILE" >/dev/null 2>&1 || true
  if ! size_ok "$OUTFILE"; then
    sleep 5
    agent-browser screenshot "#$SEL" "$OUTFILE" >/dev/null 2>&1 || true
  fi
}

TARGETS="alg-ram-model-counting alg-asymptotic-notation-priced alg-growth-rates-census alg-logarithms-slow-miracle"

for SLUG in $TARGETS; do
  BASE="http://localhost:3000/book/algorithms/lesson/$SLUG"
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
  # expand every exercise solution so the solution figures mount (ONE pass — the label does not toggle)
  agent-browser eval "Array.from(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'')}).forEach(function(b){b.click()}); 'expanded'" >/dev/null 2>&1 || true
  agent-browser wait 900 >/dev/null 2>&1 || true
  NF=$(agent-browser eval "var figs=Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function(x){return !x.closest('.katex');});figs.forEach(function(f,i){f.closest('figure').id='vlmfig'+i});figs.length" 2>/dev/null | tr -d '"')
  echo "lesson $SLUG: $NF figures tagged"
  # LIGHT crops
  for ((K=0; K<NF; K++)); do
    shoot "vlmfig$K" "$OUT/$SLUG-vlmfig$K-light.png"
  done
  # TRUE DARK crops (localStorage + reload — the classList wipe proved light at RUN 66)
  agent-browser eval "try{localStorage.setItem('theme','dark');localStorage.setItem('color-theme','dark');}catch(e){}'dark-set'" >/dev/null 2>&1 || true
  agent-browser reload >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  agent-browser eval "Array.from(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'')}).forEach(function(b){b.click()}); 'expanded-dark'" >/dev/null 2>&1 || true
  agent-browser wait 900 >/dev/null 2>&1 || true
  for ((K=0; K<NF; K++)); do
    shoot "vlmfig$K" "$OUT/$SLUG-vlmfig$K-dark.png"
  done
  agent-browser eval "try{localStorage.setItem('theme','light');localStorage.setItem('color-theme','light');}catch(e){}'light-restored'" >/dev/null 2>&1 || true
  agent-browser reload >/dev/null 2>&1 || true
  agent-browser wait 1500 >/dev/null 2>&1 || true
done

PROMPT='You are auditing figure crops captured from an algorithms-analysis lesson web page (inline SVG teaching figures: RAM instruction bands with a clock tick panel, three-case ladder rows of counted cells, line-by-line cost tables with bracketed sums, sorted-versus-reversed lane cell rows, bounds-proof ceiling/floor panels, curve-sandwich plots with dashed bound curves and a vertical witness line, three-band O/Omega/Theta panels, verification bar pairs, duality mirror panels, census tables with six numeric columns, doubling multiplier panels, log-scale capacity bars, gap-ratio bars, cross-over strip bar rows, log-law three-panel strips, halving-interval ladders, base-change bars, factorial-log climb bar pairs, drift comparison bars). The attached images are individual figure elements: first the light-theme crops in figure order, then the same figures in dark theme. For EACH image check: (1) no blank or broken SVG regions (missing strokes or fills, empty boxes, half-rendered shapes); (2) no text overlapping other text, strokes, dots or arrowheads — every label clear of ink by a visible margin; (3) no labels clipped at the crop or viewBox edges; (4) every label legible against its background, especially in the dark-theme crops; (5) the diagrams coherent (table rows aligned, bars rooted on their axes, curve labels beside their curves, brackets under their columns). Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

for SLUG in $TARGETS; do
  IMGS=""
  for F in $OUT/$SLUG-vlmfig*-light.png $OUT/$SLUG-vlmfig*-dark.png; do
    [ -f "$F" ] && IMGS="$IMGS -i $F"
  done
  [ -z "$IMGS" ] && { echo "no crops for $SLUG"; continue; }
  echo "=== auditing $SLUG — $(ls $OUT/$SLUG-*.png 2>/dev/null | wc -l) crops ==="
  z-ai vision -p "$PROMPT" $IMGS > "$RES/$SLUG.txt" 2>&1 || true
  grep -E "image [0-9]+:|OVERALL" "$RES/$SLUG.txt" | tail -40
done
echo "DONE sweep_vlm_alg2"
