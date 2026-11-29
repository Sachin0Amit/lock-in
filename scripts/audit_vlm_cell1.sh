#!/usr/bin/env bash
# audit_vlm_cell1.sh — EXAM-GAP LANE RUN 4 VLM figure audit (CELL-BIOLOGY
# ch.1 rider): one z-ai vision call per lesson over its light+dark crops.
set -u
OUT=/tmp/vlm-cell-ch1
RES=/tmp/vlm-cell-ch1/verdicts
mkdir -p "$RES"

PROMPT='You are auditing figure crops captured from a biology lesson web page (inline SVG teaching figures: microscope optical diagrams, resolution ladders, timelines, centrifugation tubes, organelle maps, experiment flasks). The attached images are individual figure elements: first the light-theme crops in figure order, then the same figures in dark theme (solution-figure crops come last within each theme group). For EACH image check: (1) no blank or broken SVG regions (missing strokes or fills, empty boxes, half-rendered shapes); (2) no text overlapping other text or strokes, no labels clipped at the edges; (3) every label legible against its background, especially in the dark-theme crops; (4) the drawing looks coherent (bands and ladder steps ordered sensibly, arrows and dots connected, tube layers stacked correctly). Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

for CODE in 11 12 13 14; do
  IMGS=""
  for F in $OUT/$CODE-vlmfig*-light.png $OUT/$CODE-vlmsol*-light.png $OUT/$CODE-vlmfig*-dark.png $OUT/$CODE-vlmsol*-dark.png; do
    [ -f "$F" ] && IMGS="$IMGS -i $F"
  done
  [ -z "$IMGS" ] && { echo "no crops for $CODE"; continue; }
  echo "=== auditing lesson 1.$((CODE % 10)) ($CODE) — $(ls $OUT/$CODE-*.png 2>/dev/null | wc -l) crops ==="
  z-ai vision -p "$PROMPT" $IMGS > "$RES/$CODE.txt" 2>&1 || true
  grep -E "image [0-9]+:|OVERALL" "$RES/$CODE.txt" | head -30
done
echo "DONE audit_vlm_cell1"
