#!/usr/bin/env bash
# sweep_vlm_pf2.sh — PHYSICS LANE RUN 5 debt-first rider 2: the figure VLM sweep
# for FOUNDATION-PHYSICS ch.2, light + dark (the sweep_vlm_fchem23.sh pattern;
# z-ai vision CLI batched 6 crops/call). Every `.lesson-body figure` element
# (body figures + solution figures after expansion) of all six lessons is
# scrolled into view and screenshot in both modes; verdicts parsed by
# scripts/vlm_adjudicate_pf2.py (the fchem23 adjudicator pattern).
# The RUN-5 white-halo fix (label stroke now conditional on fill != #ffffff,
# the chem-run-7 smear class) rides this sweep — those crops must PASS live.
set -u
OUT=/tmp/vlm-pf2
RES=/tmp/vlm-pf2/verdicts
rm -rf "$OUT"; mkdir -p "$OUT" "$RES"

if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
  setsid nohup bun run dev > dev.log 2>&1 &
  for i in $(seq 1 40); do sleep 2; curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null && break; done
fi

agent-browser close >/dev/null 2>&1 || true
sleep 2
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

sweep_lesson () {  # $1 label, $2 slug
  local LABEL="$1" SLUG="$2"
  local BASE="http://localhost:3000/book/foundation-physics/lesson/$SLUG"
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  agent-browser eval "Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'');}).forEach(function(b){b.click();});'expanded'" >/dev/null 2>&1 || true
  agent-browser wait 1500 >/dev/null 2>&1 || true
  local NF
  NF=$(agent-browser eval "document.querySelectorAll('.lesson-body figure').length" 2>/dev/null | tr -d '"' || true)
  NF=$(echo "$NF" | grep -o '[0-9]*' | head -1)
  [ -z "$NF" ] && NF=0
  echo "lesson $LABEL ($SLUG): $NF figures"
  local i
  for ((i=0; i<NF; i++)); do
    agent-browser eval "var els=Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure')); var f=els[$i]; if(f){f.scrollIntoView({block:'center'});} 'ok'" >/dev/null 2>&1 || true
    agent-browser wait 900 >/dev/null 2>&1 || true
    agent-browser screenshot "$OUT/${LABEL}-f${i}-light.png" >/dev/null 2>&1 || true
  done
  agent-browser eval "document.documentElement.classList.add('dark');'on'" >/dev/null 2>&1 || true
  agent-browser wait 1100 >/dev/null 2>&1 || true
  for ((i=0; i<NF; i++)); do
    agent-browser eval "var els=Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure')); var f=els[$i]; if(f){f.scrollIntoView({block:'center'});} 'ok'" >/dev/null 2>&1 || true
    agent-browser wait 900 >/dev/null 2>&1 || true
    agent-browser screenshot "$OUT/${LABEL}-f${i}-dark.png" >/dev/null 2>&1 || true
  done
  agent-browser eval "document.documentElement.classList.remove('dark');'off'" >/dev/null 2>&1 || true
  agent-browser wait 500 >/dev/null 2>&1 || true
}

sweep_lesson 21 pf-the-dimensional-census
sweep_lesson 22 pf-homogeneity-and-conversions
sweep_lesson 23 pf-significant-figures
sweep_lesson 24 pf-absolute-and-relative-error
sweep_lesson 25 pf-checking-of-connections
sweep_lesson 26 pf-dimensions-of-constants

CROPS=$(ls "$OUT"/*.png 2>/dev/null | wc -l)
echo "crops captured: $CROPS"

PROMPT='You are auditing figure screenshots captured from physics lesson web pages (inline computed-SVG teaching figures). For EACH image check: (1) no blank or broken SVG regions; (2) no text overlapping other text or strokes, no labels clipped at any edge; (3) every label legible against its background (both light and dark rendering are expected to be legible; watch for smeared or ballooning text where a white outline stroke sits on a white-filled label); (4) the drawing is coherent (arrows, curves and marks agree with what the captions and labels claim); (5) no watermark, site logo or overlaid credit text. Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

BATCH=6
FILES=("$OUT"/*.png)
N=${#FILES[@]}
CALL=0
for ((s=0; s<N; s+=BATCH)); do
  ARGS=""
  for ((k=s; k<s+BATCH && k<N; k++)); do ARGS="$ARGS -i ${FILES[$k]}"; done
  CALL=$((CALL+1))
  z-ai vision -p "$PROMPT" $ARGS > "$RES/batch-$(printf '%02d' $CALL).txt" 2>&1 || true
  echo "batch $CALL done ($(grep -c 'image [0-9]*:' "$RES/batch-$(printf '%02d' $CALL).txt" 2>/dev/null || echo 0) verdicts)"
done

agent-browser close >/dev/null 2>&1 || true
python3 scripts/vlm_adjudicate_pf2.py "$OUT" "$RES"
echo DONE
