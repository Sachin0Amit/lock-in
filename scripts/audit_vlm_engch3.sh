#!/usr/bin/env bash
# audit_vlm_engch3.sh — LANG RUN 8 VLM figure audit (ENGLISH ch.3 close):
# one z-ai vision call per lesson over its light+dark figure crops.
# On the audit_vlm_engch2.sh pattern; the amendment-16 numbering-legibility
# item rides the prompt as check (5).
set -u
OUT=/tmp/vlm-engch3
RES=/tmp/vlm-engch3/verdicts
mkdir -p "$RES"

PROMPT='You are auditing figure crops captured from an English-grammar lesson web page (inline SVG teaching figures: politeness ladders, commitment scales, negation trap panels, three-function maps, conditional-ladder axes, verb machines, rung-matcher boards, backshift staircases, six-shift arrow maps, polarity seesaws, tag specials panels, article wheels, sound panels, preposition towers, collocation arcs, flowcharts, slip boards, tier boards). The attached images are individual figure elements: first the light-theme crops in figure order, then the same figures in dark theme. For EACH image check: (1) no blank or broken SVG regions (missing strokes or fills, empty boxes, half-rendered shapes); (2) no text overlapping other text or strokes, no labels clipped at the edges; (3) every label legible against its background, especially in the dark-theme crops; (4) the drawing looks coherent (rows and columns align, arrows land where they point, badges sit clear of their boxes); (5) every step number, badge digit and chip label reads at page scale (no smudged, tiny or low-contrast numbering). Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

for CODE in 31 32 33 34; do
  IMGS=""
  for F in $OUT/$CODE-vlmfig*-light.png $OUT/$CODE-vlmsol0-light.png $OUT/$CODE-vlmfig*-dark.png $OUT/$CODE-vlmsol0-dark.png; do
    [ -f "$F" ] && IMGS="$IMGS -i $F"
  done
  [ -z "$IMGS" ] && { echo "no crops for $CODE"; continue; }
  echo "=== auditing lesson 3.$((CODE - 30)) ($CODE) ==="
  z-ai vision -p "$PROMPT" $IMGS > "$RES/$CODE.txt" 2>&1 || true
  grep -E "image [0-9]+:|OVERALL" "$RES/$CODE.txt" | head -20
done
echo "DONE audit_vlm_engch3"
