#!/usr/bin/env bash
# audit_vlm_pf6.sh — PHYSICS RUN 8 VLM figure audit (foundation-physics ch.6
# close): one z-ai vision call per lesson over its light+dark figure crops,
# the audit_vlm_pf5.sh pattern (crops pre-filtered to real figures by size,
# writing /tmp/pf6-figs/audit-list.txt).
set -u
OUT=/tmp/pf6-figs
RES=/tmp/pf6-figs/verdicts
LIST=/tmp/pf6-figs/audit-list.txt
mkdir -p "$RES"

# filter: keep crops >= 8 KB (real figures; skip icon/badge fragments)
: > "$LIST"
for F in "$OUT"/pf-6*-*.png; do
  [ -f "$F" ] || continue
  SZ=$(stat -c%s "$F")
  if [ "$SZ" -ge 8000 ]; then echo "$F" >> "$LIST"; fi
done
echo "real-figure crops: $(wc -l < "$LIST") of $(ls "$OUT"/pf-6*-*.png 2>/dev/null | wc -l)"

PROMPT='You are auditing figure crops captured from a physics lesson web page (inline SVG teaching diagrams: force-angle work geometry, sign-census strips, free-fall energy ladders, conservative-path maps, power bars, energy-flow ledgers, lever anatomy, three-class machine strips, windlass wheels, gear pairs, bicycle drivetrains, chapter maps, formula strips; plus exercise-solution diagrams). The attached images are individual figure elements: light-theme and dark-theme crops. For EACH image check: (1) no blank or broken SVG regions (missing strokes or fills, empty boxes, half-rendered shapes); (2) no text overlapping other text or strokes, no labels clipped at the edges, no arrow/line crossing through a label; (3) every label legible against its background in both themes; (4) the diagram looks physically coherent for its stated topic (arrows point sensibly, values sit where drawn, step-number badges legible). Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

for CODE in pf-61 pf-62 pf-63 pf-64 pf-65 pf-66; do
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
echo "AUDIT DONE"
