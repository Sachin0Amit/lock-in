#!/usr/bin/env bash
# audit_vlm_geo135.sh — maths RUN 135 VLM figure re-audit (FIX_QUEUE_135
# items 1-4): one z-ai vision call per lesson over its fixed-figure crops
# (light then dark). Checks the five relocated labels stay >=8px clear.
set -u
OUT=/tmp/vlm-geo135
RES=/tmp/vlm-geo135/verdicts
mkdir -p "$RES"

PROMPT='You are auditing figure crops captured from a geometry lesson web page (inline SVG teaching figures). These crops are re-shots AFTER five label-collision fixes: a label that previously crossed a stroke was relocated. For EACH image check carefully: (1) no text overlapping other text, strokes, dots or arrowheads — every label must sit clear of all ink by a visible margin; (2) no labels clipped at the crop or viewBox edges, and figure captions (text below an SVG) fully visible, not cut; (3) every label legible against its background, especially in dark-theme crops; (4) the geometry coherent (strokes meet at marked points, no missing strokes or blank regions). Pay special attention to these relocated labels: "k = 1" and "area 6 (fixed)" (nested-triangle figure), "upright copies" (tiled-grid figure), "the collapsed mirror y = 1.5" (mirror-line figure), "MN = NP" (parallelogram proof figure), "V2" (walking-pentagon figure). Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

for CODE in 52 51 62 63; do
  IMGS=""
  for F in $OUT/$CODE-vlmfig*-light.png $OUT/$CODE-vlmfig*-dark.png; do
    [ -f "$F" ] && IMGS="$IMGS -i $F"
  done
  [ -z "$IMGS" ] && { echo "no crops for $CODE"; continue; }
  echo "=== auditing lesson $CODE ==="
  z-ai vision -p "$PROMPT" $IMGS > "$RES/$CODE.txt" 2>&1 || true
  grep -E "image [0-9]+:|OVERALL" "$RES/$CODE.txt" | head -12
done
echo "DONE audit_vlm_geo135"
