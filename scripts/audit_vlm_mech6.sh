#!/usr/bin/env bash
# audit_vlm_mech6.sh — ENG RUN 12 rider: one z-ai vision call per lesson over
# its light+dark figure crops (the P17-driven-to-zero ch.6 figures).
set -u
OUT=/tmp/vlm-mech6
RES=/tmp/vlm-mech6/verdicts
mkdir -p "$RES"

PROMPT='You are auditing figure crops captured from an engineering-mechanics lesson web page (inline SVG teaching figures: pivoted bars, bell cranks, pliers, pulley-crank trains, screw jacks, spring boards, energy curves). The attached images are viewport screenshots: first the light-theme crops in figure order, then the same figures in dark theme. For EACH image check: (1) no blank or broken SVG regions (missing strokes or fills, empty boxes, half-rendered shapes); (2) no text overlapping other text or strokes, no labels clipped at the edges; (3) every label legible against its background, especially in the dark-theme crops; (4) the drawing looks coherent (dimension lines aligned with the shapes they measure, arrows pointing at sensible targets, geometry plausible). Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

for CODE in 61 62 63; do
  IMGS=""
  for F in $OUT/$CODE-fig*-light.png; do [ -f "$F" ] && IMGS="$IMGS -i $F"; done
  for F in $OUT/$CODE-fig*-dark.png; do [ -f "$F" ] && IMGS="$IMGS -i $F"; done
  [ -z "$IMGS" ] && { echo "no crops for $CODE"; continue; }
  echo "=== auditing lesson 6.${CODE:1:1} ($CODE) ==="
  z-ai vision -p "$PROMPT" $IMGS > "$RES/$CODE.txt" 2>&1 || true
  grep -E "image [0-9]+:|OVERALL" "$RES/$CODE.txt" | head -12
done
echo "DONE audit_vlm_mech6"
