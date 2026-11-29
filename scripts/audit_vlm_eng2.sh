#!/usr/bin/env bash
# audit_vlm_eng2.sh — ENG RUN 3 VLM figure audit (ENGINEERING MECHANICS ch.2
# close): one z-ai vision call per lesson over its light+dark figure crops.
set -u
OUT=/tmp/vlm-eng2
RES=/tmp/vlm-eng1/verdicts
mkdir -p "$RES"

PROMPT='You are auditing figure crops captured from an engineering-mechanics lesson web page (inline SVG teaching figures: moment-arm wrench diagrams, Varignon component decompositions, couple pairs with curved moment arrows, force-transport panels, support-census icons, 3D boom cages with cables, load-intensity diagrams with resultant arrows, triangular and trapezoidal load panels, beam reaction diagrams). The attached images are individual figure elements: first the light-theme crops in figure order, then the same figures in dark theme. For EACH image check: (1) no blank or broken SVG regions (missing strokes or fills, empty boxes, half-rendered shapes); (2) no text overlapping other text or strokes, no labels clipped at the edges; (3) every label legible against its background, especially in the dark-theme crops; (4) the drawing looks coherent (arrows start and end sensibly, right-angle markers sit at true corners, triangle closures meet, axis triads consistent, force magnitudes plausible against their labels). Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

for CODE in 21 22; do
  IMGS=""
  for F in $OUT/$CODE-vlmfig*-light.png $OUT/$CODE-vlmsol0-light.png $OUT/$CODE-vlmfig*-dark.png $OUT/$CODE-vlmsol0-dark.png; do
    [ -f "$F" ] && IMGS="$IMGS -i $F"
  done
  [ -z "$IMGS" ] && { echo "no crops for $CODE"; continue; }
  echo "=== auditing lesson 2.$((CODE % 10)) ($CODE) ==="
  z-ai vision -p "$PROMPT" $IMGS > "$RES/$CODE.txt" 2>&1 || true
  grep -E "image [0-9]+:|OVERALL" "$RES/$CODE.txt" | head -30
done
echo "DONE audit_vlm_eng2"
