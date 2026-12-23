#!/usr/bin/env bash
# sweep_vlm_alg4.sh — CS RUN 72: VLM audit of the ch.4 crops collected
# by alg4-crops.mjs (light + true dark per figure, one vision call per
# lesson). Verdicts to /tmp/vlm-alg4/verdicts/.
set -u
OUT=/tmp/vlm-alg4
RES=$OUT/verdicts
mkdir -p "$RES"

PROMPT='You are auditing figure crops captured from a sorting-and-selection algorithms lesson web page (inline SVG teaching figures: comparison counting ledgers, decision-tree lower-bound panels with leaf rounds, merge split trees with merge arrows and level bands, running-cost ledgers, recurrence ladder strips, pivot partition panels with scan pointers and swap arcs, best/worst-case curve panels, bucket columns with digit rounds, stability verdict rows, distribution-count tables, paired min-max race brackets with winner/loser lanes, runoff trees among round-one victims, median-of-medians group panels with donor-group shading, expected-value recurrence trees). The attached images are individual figure elements: first the light-theme crops in figure order, then the same figures in dark theme. For EACH image check: (1) no blank or broken SVG regions (missing strokes or fills, empty boxes, half-rendered shapes); (2) no text overlapping other text, strokes, dots or arrowheads — every label clear of ink by a visible margin; (3) no labels clipped at the crop or viewBox edges; (4) every label legible against its background, especially in the dark-theme crops; (5) every step number, list number and chip label readable at page scale; (6) the diagrams coherent (tree levels aligned, bars rooted on their axes, brackets paired correctly, arrows pointing where they claim). Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

for SLUG in alg-sorting-census-bound alg-mergesort-quicksort-honestly alg-linear-time-sorting alg-selection-median-linear; do
  IMGS=""
  for F in $OUT/$SLUG-vlmfig*-light.png $OUT/$SLUG-vlmfig*-dark.png; do
    [ -f "$F" ] && IMGS="$IMGS -i $F"
  done
  [ -z "$IMGS" ] && { echo "no crops for $SLUG"; continue; }
  N=$(ls $OUT/$SLUG-*.png 2>/dev/null | wc -l)
  echo "=== auditing $SLUG — $N crops ==="
  z-ai vision -p "$PROMPT" $IMGS > "$RES/$SLUG.txt" 2>&1 || true
  grep -E "image [0-9]+:|OVERALL" "$RES/$SLUG.txt" | tail -25
done
echo "DONE sweep_vlm_alg4"
