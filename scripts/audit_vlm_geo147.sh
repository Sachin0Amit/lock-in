#!/usr/bin/env bash
# audit_vlm_geo147.sh — maths RUN 147 VLM figure audit (GEOMETRY ch.12 close,
# the book's final chapter): one z-ai vision call per lesson per theme over
# the figure-audit-capture-viewport.sh crops (body + solution figures).
set -u
FIG=/tmp/fig
RES=/home/z/my-project/docs/research/geo-ch12-wip/vlm-audit-147
mkdir -p "$RES"

PROMPT='You are auditing figure crops captured from a geometry lesson web page (inline SVG teaching figures). The attached images are the lesson figure blocks in DOM order (body figures followed by exercise-solution figures). For EACH image check: (1) no blank or broken SVG regions (missing strokes or fills, empty boxes, half-rendered shapes); (2) no text overlapping other text or strokes, no labels clipped at the edges; (3) every label legible against its background (labels riding a line must read cleanly through their white outline); (4) the geometry looks coherent (lines meet where meeting points are marked, marked angles plausible, arrows, discs and count-chips sensible); (5) any count chip (a small disc with a digit like x3, x4) sits clear of the node labels. Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

for L in geo-competition-geometry-the-craft geo-the-book-in-one-page-the-theorem-map geo-the-doorstep-figures-acquire-addresses; do
  for THEME in light dark; do
    IMGS=""
    for F in $FIG/$L.$THEME.f*.png; do
      case "$F" in *vp.png) continue ;; esac
      [ -f "$F" ] && IMGS="$IMGS -i $F"
    done
    [ -z "$IMGS" ] && { echo "no crops for $L $THEME"; continue; }
    echo "=== auditing $L ($THEME, $(echo $IMGS | wc -w) imgs) ==="
    timeout 170 z-ai vision -p "$PROMPT" $IMGS > "$RES/$L.$THEME.txt" 2>&1 || echo "(call timed out or died — logged)"
    grep -cE "image [0-9]+: PASS" "$RES/$L.$THEME.txt" 2>/dev/null | xargs -I{} echo "  PASS count: {}"
    grep -E "image [0-9]+: FAIL" "$RES/$L.$THEME.txt" 2>/dev/null | head -5
    grep -E "OVERALL" "$RES/$L.$THEME.txt" 2>/dev/null | head -1
  done
done
echo "DONE audit_vlm_geo147"
