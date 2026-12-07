#!/usr/bin/env bash
# audit_vlm_pf5.sh — PHYSICS RUN 7 VLM figure audit (foundation-physics ch.5
# close): one z-ai vision call per lesson over its light+dark figure crops,
# the audit_vlm_cs11.sh pattern (crops pre-filtered to real figures by
# filter_pf5_crops.py writing /tmp/pf5-figs/audit-list.txt).
set -u
OUT=/tmp/pf5-figs
RES=/tmp/pf5-figs/verdicts
LIST=/tmp/pf5-figs/audit-list.txt
mkdir -p "$RES"

PROMPT='You are auditing figure crops captured from a physics lesson web page (inline SVG teaching diagrams: gravitation geometry, inverse-square ladders, mass-vs-weight panels, brick pressure faces, dam pressure triangles, hydraulic presses, buoyancy ledgers, float/sink triptychs, g-variation ladders, satellite orbit registers, chapter maps, formula strips; plus exercise-solution diagrams). The attached images are individual figure elements: light-theme and dark-theme crops. For EACH image check: (1) no blank or broken SVG regions (missing strokes or fills, empty boxes, half-rendered shapes); (2) no text overlapping other text or strokes, no labels clipped at the edges, no arrow/line crossing through a label; (3) every label legible against its background in both themes; (4) the diagram looks physically coherent for its stated topic (arrows point sensibly, values sit where drawn). Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

for CODE in pf-51 pf-52 pf-53 pf-54 pf-55 pf-56; do
  IMGS=""
  while read -r F; do
    case "$F" in
      *"$CODE"*) IMGS="$IMGS -i $F" ;;
    esac
  done < "$LIST"
  if [ -z "$IMGS" ]; then echo "no crops for $CODE"; continue; fi
  COUNT=$(echo "$IMGS" | grep -o '\-i' | wc -l)
  echo "=== auditing lesson $CODE ($COUNT crops) ==="
  z-ai vision -p "$PROMPT" $IMGS > "$RES/$CODE.txt" 2>&1 || true
  grep -E "image [0-9]+:|OVERALL" "$RES/$CODE.txt" | head -30
done
echo "DONE audit_vlm_pf5"
