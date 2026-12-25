#!/usr/bin/env bash
# audit_vlm_pol_ch6.sh — the RUN 48 deferral rider (the EXAM-GAP LANE RUN 50):
# one z-ai vision call per lesson over its light+dark figure crops, on the
# HSS audit_vlm_wh_ch5.sh pattern. Verdicts land in /tmp/vlm-pol-ch6/verdicts.
set -u
OUT=/tmp/vlm-pol-ch6
RES=/tmp/vlm-pol-ch6/verdicts
mkdir -p "$RES"

PROMPT='You are auditing figure crops captured from a political-science lesson web page (inline SVG teaching figures: flow diagrams, process charts, comparison panels, timelines, bar charts). The attached images are individual figure elements: first the light-theme crops in figure order, then the same figures in dark theme. For EACH image check: (1) no blank or broken SVG regions (missing strokes or fills, empty boxes, half-rendered shapes); (2) no text overlapping other text or strokes, no labels clipped at the edges; (3) every label legible against its background, especially in the dark-theme crops; (4) the drawing looks coherent (boxes aligned with labels, arrows pointing sensibly, bars proportional to their labels). Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

for CODE in 61 62 63 64; do
  IMGS=""
  for F in $OUT/$CODE-vlmfig*-light.png $OUT/$CODE-vlmsol0-light.png $OUT/$CODE-vlmfig*-dark.png $OUT/$CODE-vlmsol0-dark.png; do
    [ -f "$F" ] && IMGS="$IMGS -i $F"
  done
  [ -z "$IMGS" ] && { echo "no crops for $CODE"; continue; }
  echo "=== auditing lesson 6.$((CODE - 60)) ($CODE) ==="
  z-ai vision -p "$PROMPT" $IMGS > "$RES/$CODE.txt" 2>&1 || true
  grep -E "image [0-9]+:|OVERALL" "$RES/$CODE.txt" | head -30
done
echo "DONE audit_vlm_pol_ch6"
