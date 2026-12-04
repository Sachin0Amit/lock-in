#!/usr/bin/env bash
# audit_vlm_engch2.sh — LANG RUN 4 VLM figure audit (ENGLISH ch.2 close):
# one z-ai vision call per lesson over its light+dark figure crops.
set -u
OUT=/tmp/vlm-engch2
RES=/tmp/vlm-engch2/verdicts
mkdir -p "$RES"

PROMPT='You are auditing figure crops captured from an English-grammar lesson web page (inline SVG teaching figures: four-panel drill-form galleries with worked examples, a twelve-by-three mastery tracker grid with colored cells and a legend, spaced-repetition timelines with day flags and dots, error-log ledger layouts with column headers and worked rows, census tables, swap-bench diagrams). The attached images are individual figure elements: first the light-theme crops in figure order, then the same figures in dark theme. For EACH image check: (1) no blank or broken SVG regions (missing strokes or fills, empty boxes, half-rendered shapes); (2) no text overlapping other text or strokes, no labels clipped at the edges; (3) every label legible against its background, especially in the dark-theme crops; (4) the drawing looks coherent (rows and columns align, legend swatches match their labels, timeline dots sit on their line, ledger columns line up with their headers). Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

for CODE in 21 22 23 24; do
  IMGS=""
  for F in $OUT/$CODE-vlmfig*-light.png $OUT/$CODE-vlmsol0-light.png $OUT/$CODE-vlmfig*-dark.png $OUT/$CODE-vlmsol0-dark.png; do
    [ -f "$F" ] && IMGS="$IMGS -i $F"
  done
  [ -z "$IMGS" ] && { echo "no crops for $CODE"; continue; }
  echo "=== auditing lesson 2.$((CODE - 20)) ($CODE) ==="
  z-ai vision -p "$PROMPT" $IMGS > "$RES/$CODE.txt" 2>&1 || true
  grep -E "image [0-9]+:|OVERALL" "$RES/$CODE.txt" | head -20
done
echo "DONE audit_vlm_engch2"
