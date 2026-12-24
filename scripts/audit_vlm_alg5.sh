#!/usr/bin/env bash
# audit_vlm_alg5.sh — CS RUN 74 VLM figure audit (algorithms ch.5 close,
# the RUN 73 deferred rider): one z-ai vision call per lesson over its
# light+dark figure crops (the audit_vlm_cs11.sh pattern).
set -u
OUT=/tmp/vlm-alg5
RES=/tmp/vlm-alg5/verdicts
mkdir -p "$RES"

PROMPT='You are auditing figure crops captured from an algorithms lesson web page (inline SVG teaching diagrams: binary search trees, red-black trees with red/black node discs, order-statistics trees with subtree-size chips, interval trees, hash tables with key rows and probe sequences, decision/flow diagrams). The attached images are individual figure elements: first the light-theme crops in figure order, then the same figures in dark theme. For EACH image check: (1) no blank or broken SVG regions (missing strokes or fills, empty boxes, half-rendered shapes); (2) no text overlapping other text or strokes, no labels clipped at the edges; (3) every label legible against its background, especially in the dark-theme crops; (4) the diagram looks coherent (boxes and arrows connect where marked, tree levels sensible, pointer directions consistent, hash rows aligned with their keys). Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

for CODE in alg-symbol-tables-bst-claims alg-red-black-guarantees alg-augmenting-os-intervals alg-hashing-randomized-analysis; do
  IMGS=""
  for F in $OUT/$CODE-vlmfig*-light.png $OUT/$CODE-vlmfig*-dark.png; do
    [ -f "$F" ] && IMGS="$IMGS -i $F"
  done
  [ -z "$IMGS" ] && { echo "no crops for $CODE"; continue; }
  echo "=== auditing lesson $CODE ==="
  z-ai vision -p "$PROMPT" $IMGS > "$RES/$CODE.txt" 2>&1 || true
  grep -E "image [0-9]+:|OVERALL" "$RES/$CODE.txt" | head -20
done
echo "DONE audit_vlm_alg5"
