#!/usr/bin/env bash
# sweep_vlm_alg3.sh — CS RUN 70: VLM audit of the ch.3 crops collected
# by alg3-crops.mjs (light + true dark per figure, one vision call per
# lesson). Verdicts to /tmp/vlm-alg3/verdicts/.
set -u
OUT=/tmp/vlm-alg3
RES=$OUT/verdicts
mkdir -p "$RES"

PROMPT='You are auditing figure crops captured from a divide-and-conquer algorithms lesson web page (inline SVG teaching figures: three-step divide-combine funnel panels, mergesort split trees with level bands and running sums, level-count ladders of cell rows, level-sum ledgers with annotation strips, checklist cards, three-case recurrence ladder rows with f-vs-n^log-b-a watershed curves, substitution ladder strips, rec-tree cost ledgers, live-range halving ladders, binary-search decision trees with comparison nodes and found/absent leaves, bounds panels, absent-key search trees, delta-register bar panels with band lines, Strassen recombination matrix panels with seven product blocks, closest-pair delta strips with point pairs). The attached images are individual figure elements: first the light-theme crops in figure order, then the same figures in dark theme. For EACH image check: (1) no blank or broken SVG regions (missing strokes or fills, empty boxes, half-rendered shapes); (2) no text overlapping other text, strokes, dots or arrowheads — every label clear of ink by a visible margin; (3) no labels clipped at the crop or viewBox edges; (4) every label legible against its background, especially in the dark-theme crops; (5) every step number, list number and chip label readable at page scale; (6) the diagrams coherent (tree levels aligned, bars rooted on their axes, matrix cells aligned, curve labels beside their curves, arrows pointing where they claim). Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

for SLUG in alg-divide-idea-checklist alg-recurrences-three-methods alg-binary-search-minimal alg-dc-census-flagships; do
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
echo "DONE sweep_vlm_alg3"
