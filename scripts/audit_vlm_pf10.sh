#!/usr/bin/env bash
# audit_vlm_pf10.sh — PHYSICS RUN 15 VLM figure audit (foundation-physics
# ch.10 riders): one z-ai vision call per lesson over its light+dark figure
# crops, the audit_vlm_pf7.sh pattern (crops pre-filtered to real figures
# by size >= 8 KB, list at /tmp/vlm-pf10/audit-list.txt).
set -u
OUT=/tmp/vlm-pf10
RES=/tmp/vlm-pf10/verdicts
LIST=/tmp/vlm-pf10/audit-list.txt
mkdir -p "$RES"

: > "$LIST"
for F in "$OUT"/*.png; do
  [ -f "$F" ] || continue
  SZ=$(stat -c%s "$F")
  if [ "$SZ" -ge 8000 ]; then echo "$F" >> "$LIST"; fi
done
echo "real-figure crops: $(wc -l < "$LIST") of $(ls "$OUT"/*.png 2>/dev/null | wc -l)"

PROMPT='You are auditing figure crops captured from a physics lesson web page (inline SVG teaching diagrams: closed-circuit loops with cells, bulbs, ammeters, voltmeters and plug keys; charge-flow and electron-drift strips; Ohm-law and resistance graphs; series and parallel circuit panels; heating-effect bar charts and fuse panels; Oersted compass-ring maps; bar-magnet field-line maps; solenoid and electromagnet coils with field lines; AC dynamo sine graphs; chapter register tables and route maps; plus exercise-solution diagrams). The attached images are individual figure elements: light-theme and dark-theme crops. For EACH image check: (1) no blank or broken SVG regions (missing strokes or fills, empty boxes, half-rendered shapes); (2) no text overlapping other text or strokes, no labels clipped at the edges, no arrow/line crossing through a label; (3) every label legible against its background in both themes; (4) the diagram looks physically coherent for its stated topic (arrows point sensibly, circuit symbols are honest, values sit where drawn, step-number badges legible); (5) NO watermark, site logo, overlaid credit text or semi-transparent overlay mark anywhere. Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

for CODE in pf10-1 pf10-2 pf10-3 pf10-4 pf10-5 pf10-6; do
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
