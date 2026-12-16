#!/usr/bin/env bash
# sweep_vlm_alg1_dark2.sh — CS RUN 66 VLM round 2: PROPER dark captures.
# Round 1's manual classList.add('dark') was wiped by reader re-renders on
# scroll (the run-43 ritual: dark rides localStorage.theme='dark' + reload),
# so the round-1 "dark" crops were light. This pass re-captures every
# figure in true dark + re-captures the tall flowchart with the sticky nav
# hidden (the round-1 sticky-nav occlusion was a capture artifact).
set -u
OUT=/tmp/vlm-alg1
RES=/tmp/vlm-alg1/verdicts2
mkdir -p "$RES"

if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
  echo "(server down — aborting)" >&2; exit 1
fi
agent-browser close >/dev/null 2>&1 || true
sleep 2
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

size_ok() { [ -f "$1" ] && [ "$(stat -c %s "$1" 2>/dev/null || echo 0)" -gt 0 ]; }

TARGETS="alg-what-an-algorithm-owes alg-correctness-induction-invariants alg-expressing-algorithms alg-modeling-story-to-structure alg-computational-thinking alg-unit-1-completion-review"

for SLUG in $TARGETS; do
  BASE="http://localhost:3000/book/algorithms/lesson/$SLUG"
  # dark via localStorage + reload (survives reader re-renders on scroll)
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser eval "try{localStorage.setItem('theme','dark')}catch(e){}; 'theme-set'" >/dev/null 2>&1
  agent-browser reload >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  DARK_OK=$(agent-browser eval "document.documentElement.classList.contains('dark')" 2>/dev/null | tr -d '"')
  echo "lesson $SLUG: dark-class=$DARK_OK"
  # settle KaTeX
  PREV=""
  for _ in 1 2 3 4 5 6; do
    CUR=$(agent-browser eval "document.querySelectorAll('.lesson-body .katex').length" 2>/dev/null | tr -d '"' || true)
    if [ -n "$CUR" ] && [ "$CUR" = "$PREV" ]; then break; fi
    PREV="$CUR"
    agent-browser wait 900 >/dev/null 2>&1 || true
  done
  # expand solutions (ONE pass — the label does not toggle)
  agent-browser eval "Array.from(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'')}).forEach(function(b){b.click()}); 'expanded'" >/dev/null 2>&1 || true
  agent-browser wait 900 >/dev/null 2>&1 || true
  NF=$(agent-browser eval "var figs=Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function(x){return !x.closest('.katex');});figs.forEach(function(f,i){f.closest('figure').id='vlmfig'+i});figs.length" 2>/dev/null | tr -d '"')
  echo "  $NF figures tagged"
  for ((K=0; K<NF; K++)); do
    agent-browser eval "var f=document.getElementById('vlmfig$K'); if(f){f.scrollIntoView({block:'center'});} 'aimed'" >/dev/null 2>&1 || true
    agent-browser wait 700 >/dev/null 2>&1 || true
    agent-browser eval "document.documentElement.classList.contains('dark') ? 'still-dark' : 'DARK-LOST'" 2>/dev/null | tr -d '"'
    agent-browser screenshot "#vlmfig$K" "$OUT/$SLUG-vlmfig$K-dark2.png" >/dev/null 2>&1 || true
    if ! size_ok "$OUT/$SLUG-vlmfig$K-dark2.png"; then
      sleep 5
      agent-browser screenshot "#vlmfig$K" "$OUT/$SLUG-vlmfig$K-dark2.png" >/dev/null 2>&1 || true
    fi
  done
done

# the tall flowchart re-captured with the sticky nav hidden (refutation of the occlusion claim)
agent-browser eval "try{localStorage.setItem('theme','light')}catch(e){}; 'theme-light'" >/dev/null 2>&1 || true
agent-browser open "http://localhost:3000/book/algorithms/lesson/alg-expressing-algorithms" >/dev/null 2>&1 || true
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 2500 >/dev/null 2>&1 || true
agent-browser eval "Array.from(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'')}).forEach(function(b){b.click()}); 'expanded'" >/dev/null 2>&1 || true
agent-browser wait 900 >/dev/null 2>&1 || true
agent-browser eval "var h=document.querySelector('header'); if(h){h.style.display='none';} var figs=Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function(x){return !x.closest('.katex');});figs.forEach(function(f,i){f.closest('figure').id='vlmfig'+i}); 'nav-hidden-tagged'" >/dev/null 2>&1 || true
agent-browser eval "var f=document.getElementById('vlmfig0'); if(f){f.scrollIntoView({block:'center'});} 'aimed'" >/dev/null 2>&1 || true
agent-browser wait 800 >/dev/null 2>&1 || true
agent-browser screenshot "#vlmfig0" "$OUT/alg-expressing-algorithms-vlmfig0-light-navhidden.png" >/dev/null 2>&1 || true
sleep 3
agent-browser screenshot "#vlmfig0" "$OUT/alg-expressing-algorithms-vlmfig0-light-navhidden.png" >/dev/null 2>&1 || true
agent-browser eval "var h=document.querySelector('header'); if(h){h.style.display='';} 'nav-restored'" >/dev/null 2>&1 || true

echo "=== AUDIT ROUND 2 (true-dark crops) ==="
PROMPT='You are auditing figure crops captured from an algorithms lesson web page in DARK theme (inline SVG teaching figures: definition tollgate pipelines, shelf hunt lanes, courier maps, flowcharts, trace tables, exam clash graphs, film timelines, pattern galleries). For EACH image check: (1) no blank or broken SVG regions; (2) no text overlapping other text, strokes, dots or arrowheads; (3) no labels clipped at the edges; (4) every label legible against its background IN DARK THEME — the figure cards may keep light fills with dark ink, which is fine; report only genuinely illegible or low-contrast text; (5) diagrams coherent. Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

for SLUG in $TARGETS; do
  IMGS=""
  for F in $OUT/$SLUG-vlmfig*-dark2.png; do
    [ -f "$F" ] && IMGS="$IMGS -i $F"
  done
  [ -z "$IMGS" ] && { echo "no dark2 crops for $SLUG"; continue; }
  echo "=== auditing $SLUG dark2 — $(ls $OUT/$SLUG-*dark2.png 2>/dev/null | wc -l) crops ==="
  z-ai vision -p "$PROMPT" $IMGS > "$RES/$SLUG.txt" 2>&1 || true
  grep -E "image [0-9]+:|OVERALL" "$RES/$SLUG.txt" | tail -12
done
echo "DONE sweep_vlm_alg1_dark2"
