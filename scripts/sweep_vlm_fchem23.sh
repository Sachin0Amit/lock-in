#!/usr/bin/env bash
# sweep_vlm_fchem23.sh — CHEMISTRY LANE RUN 7 rider-2: the joint figure VLM sweep
# for FOUNDATION-CHEMISTRY ch.2 + ch.3, light + dark (the resweep_vlm_cs18.sh pattern;
# z-ai vision CLI batched 6 crops/call). Every `.lesson-body figure` element (body
# figures, solution figures, rasters) of all 13 lessons is scrolled into view and
# screenshot in both modes; verdicts parsed by vlm_adjudicate_fchem23.py.
# The fchem-35 halo fix (label 'n = 1, 2, 3 — fixed tracks' baseline y=79 + paper
# halo rect 105,67,220x17) rides this sweep — its 3.5 crop must PASS live.
set -u
OUT=/tmp/vlm-fchem23
RES=/tmp/vlm-fchem23/verdicts
rm -rf "$OUT"; mkdir -p "$OUT" "$RES"

if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
  setsid nohup bun run dev > dev.log 2>&1 &
  for i in $(seq 1 40); do sleep 2; curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null && break; done
fi

agent-browser close >/dev/null 2>&1 || true
sleep 2
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

sweep_lesson () {  # $1 chapter-tag (2/3), $2 label (21..3R), $3 slug
  local TAG="$1" LABEL="$2" SLUG="$3"
  local BASE="http://localhost:3000/book/foundation-chemistry/lesson/$SLUG"
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  agent-browser eval "Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'');}).forEach(function(b){b.click();});'expanded'" >/dev/null 2>&1 || true
  agent-browser wait 1500 >/dev/null 2>&1 || true
  local NF
  NF=$(agent-browser eval "document.querySelectorAll('.lesson-body figure').length" 2>/dev/null | tr -d '"' || true)
  NF=$(echo "$NF" | rg -o '[0-9]+' | head -1)
  [ -z "$NF" ] && NF=0
  echo "lesson $TAG/$LABEL ($SLUG): $NF figures"
  local i
  for ((i=0; i<NF; i++)); do
    agent-browser eval "var els=Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure')); var f=els[$i]; if(f){f.scrollIntoView({block:'center'});} 'ok'" >/dev/null 2>&1 || true
    agent-browser wait 900 >/dev/null 2>&1 || true
    agent-browser screenshot "$OUT/${TAG}${LABEL}-f${i}-light.png" >/dev/null 2>&1 || true
  done
  agent-browser eval "document.documentElement.classList.add('dark');'on'" >/dev/null 2>&1 || true
  agent-browser wait 1100 >/dev/null 2>&1 || true
  for ((i=0; i<NF; i++)); do
    agent-browser eval "var els=Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure')); var f=els[$i]; if(f){f.scrollIntoView({block:'center'});} 'ok'" >/dev/null 2>&1 || true
    agent-browser wait 900 >/dev/null 2>&1 || true
    agent-browser screenshot "$OUT/${TAG}${LABEL}-f${i}-dark.png" >/dev/null 2>&1 || true
  done
  agent-browser eval "document.documentElement.classList.remove('dark');'off'" >/dev/null 2>&1 || true
  agent-browser wait 500 >/dev/null 2>&1 || true
}

sweep_lesson 2 21 fchem-unit-discipline
sweep_lesson 2 22 fchem-combination-laws
sweep_lesson 2 23 fchem-mole-ledger
sweep_lesson 2 24 fchem-first-stoichiometry
sweep_lesson 2 25 fchem-concentration-ledger
sweep_lesson 2 26 fchem-reaction-census
sweep_lesson 2 2R fchem-unit-2-review
sweep_lesson 3 31 fchem-model-ladder
sweep_lesson 3 32 fchem-bohr-spectrum
sweep_lesson 3 33 fchem-electron-address
sweep_lesson 3 34 fchem-isotopes-counted
sweep_lesson 3 35 fchem-bohr-limits
sweep_lesson 3 3R fchem-unit-3-review

CROPS=$(ls "$OUT"/*.png 2>/dev/null | wc -l)
echo "crops captured: $CROPS"

PROMPT='You are auditing figure screenshots captured from chemistry lesson web pages (inline computed-SVG teaching figures and raster images). For EACH image check: (1) no blank or broken SVG regions; (2) no text overlapping other text or strokes, no labels clipped at any edge; (3) every label legible against its background (both light and dark rendering are expected to be legible); (4) the drawing is coherent (arrows, curves and marks agree with what the captions and labels claim); (5) any photo/raster is clean — no watermark, site logo, overlaid credit text or semi-transparent overlay mark. Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

BATCH=6
FILES=("$OUT"/*.png)
N=${#FILES[@]}
CALL=0
for ((s=0; s<N; s+=BATCH)); do
  ARGS=""
  for ((k=s; k<s+BATCH && k<N; k++)); do ARGS="$ARGS -i ${FILES[$k]}"; done
  CALL=$((CALL+1))
  z-ai vision -p "$PROMPT" $ARGS > "$RES/batch-$(printf '%02d' $CALL).txt" 2>&1 || true
  echo "batch $CALL done ($(rg -c 'image [0-9]+:' "$RES/batch-$(printf '%02d' $CALL).txt" 2>/dev/null || echo 0) verdicts)"
done

agent-browser close >/dev/null 2>&1 || true
python3 scripts/vlm_adjudicate_fchem23.py "$OUT" "$RES"
echo DONE
