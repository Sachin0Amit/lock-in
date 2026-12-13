#!/usr/bin/env bash
# Run 38: layer-2 VLM light+dark on fm-the-metric-system's seven NEW figures
# (crops f2-f9 of 10: f2 raster, f3 L1Q2, f4 L2Q1, f5 L2Q2, f6 L3Q2, f8 L5Q2, f9 L6Q1).
set -u
OUT=/tmp/fig
VERD=/tmp/fig/fm92_vlm_verdicts.txt
: > "$VERD"
PROMPT='You are a STRICT mathematical-figure auditor. Check EVERY detail of this figure: (a) are all labels spelled correctly and placed on the right elements, (b) is any text clipped, overlapping, or escaping the frame, (c) does the drawn geometry match the stated counts/coordinates/relationships, (d) is any mathematical value wrong, (e) does the arrow/line furniture attach to the right nodes, (f) are all numbers and labels CRISP AND READABLE at page scale. List every defect with its location, then give verdict PASS or FAIL.'
declare -A CAP
CAP[f2]="raster: an isometric miniature diorama — one amber jug, a table with many small teal cups, a balance scale; NO text expected anywhere in the raster"
CAP[f3]="one metre rail: 750 m bar vs 800 m bar (0.8 km converted), green brace spans the 50 m gap"
CAP[f4]="three station plates 4.2 km -> 4200 m -> 420,000 cm with arrows labelled x1000 and x100, five rungs in all"
CAP[f5]="bottle 1250 mL column vs five glasses of 250 mL at one scale (0.2 px per mL), brace reads 5 x 250 = 1250"
CAP[f6]="capacity bar 2400 kg split into 900 kg loaded and 1500 kg free, ticks at 0/900/2400"
CAP[f8]="two witness panels: 10,000,000 m quadrant with 2,000 m red notch, 1,000 mm bar with 0.2 mm red notch; notches explicitly NOT to scale (witnesses)"
CAP[f9]="place-value climb: digits 3,4,5 move from ones/tenths/hundredths houses to thousands/hundreds/tens houses, arrows x1000, result 3000+400+50=3450"
for mode in light dark; do
  for f in f2 f3 f4 f5 f6 f8 f9; do
    img="$OUT/fm-the-metric-system.$mode.$f.png"
    [ -f "$img" ] || { echo "=== $mode $f MISSING ===" >> "$VERD"; continue; }
    echo "=== $mode $f (${CAP[$f]}) ===" >> "$VERD"
    z-ai vision -p "$PROMPT Context: ${CAP[$f]}. Answer concisely: defects list then final line 'VERDICT: PASS' or 'VERDICT: FAIL'." -i "$img" >> "$VERD" 2>&1
    echo "" >> "$VERD"
  done
done
echo "DONE"
rg -c "VERDICT: PASS" "$VERD"; rg "VERDICT: FAIL|MISSING" "$VERD" | head -10
