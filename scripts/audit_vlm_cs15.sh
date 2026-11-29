#!/usr/bin/env bash
# audit_vlm_cs15.sh — CS RUN 15 VLM figure audit (COMPUTER FUNDAMENTALS ch.8
# close, the book-completing run): one z-ai vision call per lesson over its
# light+dark figure crops.
set -u
OUT=/tmp/vlm-cs15
RES=/tmp/vlm-cs15/verdicts
mkdir -p "$RES"

PROMPT='You are auditing figure crops captured from a computer-fundamentals lesson web page (inline computed-SVG teaching figures: attack-time ladder strips with log-scaled bars, phishing anatomy boards with annotated callout arrows, factor triangles, concentric defence rings, divide-gap paired bar charts, milestone timelines, e-waste flow diagrams, jobs balance beams, an 8-stop whole-machine map stack, a 9-door doorstep corridor grid, chapter-ladder book maps). The attached images are individual figure elements: first the light-theme crops in figure order, then the same figures in dark theme. For EACH image check: (1) no blank or broken SVG regions (missing strokes or fills, empty boxes, half-rendered shapes); (2) no text overlapping other text or strokes, no labels clipped at the edges, no card or column edges fusing at junctions; (3) every label legible against its background, especially in the dark-theme crops; (4) the drawing looks coherent (bars proportional to their labelled values, timeline positions proportional to years, arrows start and end sensibly, grid rows evenly pitched). Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

for CODE in 81 82 83 8R; do
  IMGS=""
  for F in $OUT/$CODE-vlmfig*-light.png $OUT/$CODE-vlmfig*-dark.png; do
    [ -f "$F" ] && IMGS="$IMGS -i $F"
  done
  [ -z "$IMGS" ] && { echo "no crops for $CODE"; continue; }
  echo "=== auditing lesson $CODE ==="
  z-ai vision -p "$PROMPT" $IMGS > "$RES/$CODE.txt" 2>&1 || true
  rg -E "image [0-9]+:|OVERALL" "$RES/$CODE.txt" | head -25
done
echo "DONE audit_vlm_cs15"
