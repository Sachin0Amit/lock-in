#!/usr/bin/env bash
# audit_vlm_alg5_fixed.sh — CS RUN 74: re-audit of the SIX fixed figures
# (light + dark) after the at-source re-seats.
set -u
OUT=/tmp/vlm-alg5
RES=/tmp/vlm-alg5/verdicts
mkdir -p "$RES"
PROMPT='You are auditing figure crops captured from an algorithms lesson web page (inline SVG teaching diagrams: binary search trees with labeled edges, red-black trees, order-statistics trees with size chips, hash tables and census charts). The attached images are individual figure elements. For EACH image check strictly: (1) no text overlapping other text, strokes, node circles or boxes; (2) no text clipped at any edge (every label fully inside the image); (3) every label legible against its background. Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'
IMGS=""
for F in \
  $OUT/alg-symbol-tables-bst-claims-vlmfig1-light.png $OUT/alg-symbol-tables-bst-claims-vlmfig5-light.png \
  $OUT/alg-red-black-guarantees-vlmfig3-light.png $OUT/alg-red-black-guarantees-vlmfig4-light.png \
  $OUT/alg-augmenting-os-intervals-vlmfig1-light.png $OUT/alg-augmenting-os-intervals-vlmfig6-light.png \
  $OUT/alg-hashing-randomized-analysis-vlmfig0-light.png $OUT/alg-hashing-randomized-analysis-vlmfig2-light.png \
  $OUT/alg-hashing-randomized-analysis-vlmfig3-light.png $OUT/alg-hashing-randomized-analysis-vlmfig4-light.png \
  $OUT/alg-symbol-tables-bst-claims-vlmfig1-dark.png $OUT/alg-hashing-randomized-analysis-vlmfig3-dark.png ; do
  [ -f "$F" ] && IMGS="$IMGS -i $F"
done
echo "auditing $(echo $IMGS | wc -w) images (6 fixed figures, light + 2 dark spot-checks)"
z-ai vision -p "$PROMPT" $IMGS > "$RES/fixed.txt" 2>&1 || true
grep -E "image [0-9]+:|OVERALL" "$RES/fixed.txt" | head -16
echo "DONE audit_vlm_alg5_fixed"
