#!/usr/bin/env bash
# audit_vlm_alg5_fixed2.sh — CS RUN 74: re-audit of the two final fixed figures.
set -u
OUT=/tmp/vlm-alg5
RES=/tmp/vlm-alg5/verdicts
mkdir -p "$RES"
PROMPT='You are auditing figure crops captured from an algorithms lesson web page (inline SVG teaching diagrams). The attached images are individual figure elements: image 1 is a chain-vs-witness diagram with red and teal summary boxes; image 2 is a census histogram with a summary pill strip at the bottom. For EACH image check strictly: (1) no text overflowing or crossing any box or pill border; (2) no text clipped at any edge; (3) all labels legible. Reply with exactly one line per image: "image K: PASS" or "image K: FAIL - short defect description". Then "OVERALL: PASS" or "OVERALL: FAIL".'
z-ai vision -p "$PROMPT" -i "$OUT/alg-symbol-tables-bst-claims-vlmfig5-light.png" -i "$OUT/alg-hashing-randomized-analysis-vlmfig3-light.png" > "$RES/fixed2.txt" 2>&1 || true
grep -E "image [0-9]+:|OVERALL" "$RES/fixed2.txt" | head -5
echo "DONE"
