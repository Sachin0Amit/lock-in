#!/usr/bin/env bash
# audit_vlm_geo141.sh — maths RUN 142 VLM figure audit (GEOMETRY ch.10 close):
# one z-ai vision call per lesson per theme over the sweep_vlm_geo141.sh crops.
set -u
OUT=/tmp/vlm-geo141
RES=/home/z/my-project/docs/research/geo-ch10-wip/vlm-audit-142
mkdir -p "$RES"

PROMPT='You are auditing figure crops captured from a geometry lesson web page (inline SVG teaching figures). The attached images are individual figure elements in DOM order. For EACH image check: (1) no blank or broken SVG regions (missing strokes or fills, empty boxes, half-rendered shapes); (2) no text overlapping other text or strokes, no labels clipped at the edges; (3) every label legible against its background; (4) the geometry looks coherent (lines meet where meeting points are marked, marked angles plausible, arrows and dots sensible). Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

for CODE in 101 102 103 104 105; do
  for THEME in light dark; do
    IMGS=""
    for F in $OUT/$CODE-vlmfig*-$THEME.png; do
      [ -f "$F" ] && IMGS="$IMGS -i $F"
    done
    [ -z "$IMGS" ] && { echo "no crops for $CODE $THEME"; continue; }
    echo "=== auditing lesson $CODE ($THEME, $(echo $IMGS | wc -w) imgs) ==="
    timeout 150 z-ai vision -p "$PROMPT" $IMGS > "$RES/$CODE-$THEME.txt" 2>&1 || echo "(call timed out or died — logged)"
    grep -cE "image [0-9]+: PASS" "$RES/$CODE-$THEME.txt" 2>/dev/null | xargs -I{} echo "  PASS count: {}"
    grep -E "image [0-9]+: FAIL" "$RES/$CODE-$THEME.txt" 2>/dev/null | head -5
    grep -E "OVERALL" "$RES/$CODE-$THEME.txt" 2>/dev/null | head -1
  done
done
echo "DONE audit_vlm_geo141"
