#!/usr/bin/env bash
# audit_vlm_pf7.sh — PHYSICS RUN 10 VLM figure audit (foundation-physics ch.7
# close): one z-ai vision call per lesson over its light+dark figure crops,
# the audit_vlm_pf5.sh pattern (crops pre-filtered to real figures by size,
# writing /tmp/pf7-figs/audit-list.txt).
set -u
OUT=/tmp/pf7-figs
RES=/tmp/pf7-figs/verdicts
LIST=/tmp/pf7-figs/audit-list.txt
mkdir -p "$RES"

# filter: keep crops >= 8 KB (real figures; skip icon/badge fragments)
: > "$LIST"
for F in "$OUT"/**.png; do
  [ -f "$F" ] || continue
  SZ=$(stat -c%s "$F")
  if [ "$SZ" -ge 8000 ]; then echo "$F" >> "$LIST"; fi
done
echo "real-figure crops: $(wc -l < "$LIST") of $(ls "$OUT"/**.png 2>/dev/null | wc -l)"

PROMPT='You are auditing figure crops captured from a physics lesson web page (inline SVG teaching diagrams: thermometer scale rulers, conversion graphs, zeroth-law three-body maps, tea-vs-bathtub bar pairs, rail-gap registers, bimetallic strips, anomalous-water density curves with lake cross-sections, ice-to-steam ladders, mixture-balance bars, three-roads transfer strips, sea-and-land breeze panels, thermos cutaways, chapter concept maps, formula-wall registers; plus exercise-solution diagrams). The attached images are individual figure elements: light-theme and dark-theme crops. For EACH image check: (1) no blank or broken SVG regions (missing strokes or fills, empty boxes, half-rendered shapes); (2) no text overlapping other text or strokes, no labels clipped at the edges, no arrow/line crossing through a label; (3) every label legible against its background in both themes; (4) the diagram looks physically coherent for its stated topic (arrows point sensibly, values sit where drawn, step-number badges legible). Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

for CODE in pf-71 pf-72 pf-73 pf-74 pf-75 pf-76; do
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
