#!/usr/bin/env bash
# Run 38 corrected VLM pass: crops f2-f7 mapped to the true DOM order
# (f2 L1Q2 rail, f3 L2Q1 stations, f4 L2Q2 bottle, f5 L3Q2 truck, f6 L6Q1
# place-value, f7 L5Q2 witnesses) + the raster file audited directly.
set -u
OUT=/tmp/fig
VERD=/tmp/fig/fm92_vlm_verdicts2.txt
: > "$VERD"
PROMPT='You are a STRICT mathematical-figure auditor. Check EVERY detail of this figure: (a) are all labels spelled correctly and placed on the right elements, (b) is any text clipped, overlapping, or escaping the frame, (c) does the drawn geometry match the stated counts/coordinates/relationships, (d) is any mathematical value wrong, (e) does the arrow/line furniture attach to the right nodes, (f) are all numbers and labels CRISP AND READABLE at page scale. List every defect with its location, then give verdict PASS or FAIL.'
declare -A CAP
CAP[f2]="one metre rail drawn to one scale: a 750 m bar and an 800 m bar (0.8 km converted), end ticks, a green brace spanning the 50 m gap labelled 'the gap: 50 m'"
CAP[f3]="three station plates 4.2 km, 4200 m, 420,000 cm with arrows labelled x1000 and x100 between them"
CAP[f4]="a bottle column labelled 1.25 L = 1250 mL beside five small glasses of 250 mL drawn at the same scale, a brace labelled 5 x 250 mL = 1250 mL"
CAP[f5]="one capacity bar split at a divider: 900 kg segment then 1500 kg free segment, ticks labelled 0, 900, 2400 kg"
CAP[f6]="place-value climb: digits 3, 4, 5 in ones/tenths/hundredths houses above, arrows labelled x1000, digits again in thousands/hundreds/tens houses below, equation 3000 + 400 + 50 = 3450"
CAP[f7]="two witness panels, each a line with a small red notch at its right end: the 10,000,000 m quadrant (2,000 m miss) and the 1,000 mm bar (0.2 mm miss); a note says the red notches are witnesses not to scale"
for mode in light dark; do
  for f in f2 f3 f4 f5 f6 f7; do
    img="$OUT/fm-the-metric-system.$mode.$f.png"
    [ -f "$img" ] || { echo "=== $mode $f MISSING ===" >> "$VERD"; continue; }
    echo "=== $mode $f (${CAP[$f]}) ===" >> "$VERD"
    z-ai vision -p "$PROMPT Context: ${CAP[$f]}. Answer concisely: defects list then final line 'VERDICT: PASS' or 'VERDICT: FAIL'." -i "$img" >> "$VERD" 2>&1
    echo "" >> "$VERD"
  done
done
echo "=== raster file (light content) ===" >> "$VERD"
z-ai vision -p 'You are a STRICT raster-figure auditor for a math textbook. Audit this AI-generated illustration on FIVE points: (1) NO watermark/logo/credit anywhere; (2) NO text, letters, numbers, words or engraved markings anywhere; (3) scene: one large amber jug and a tidy arrangement of many small teal cups on a table plus a small balance scale; (4) style: isometric miniature diorama, warm amber-orange-teal palette, cream background; (5) composition: nothing clipped at edges, clean shapes. List defects, then final line VERDICT: PASS or VERDICT: FAIL.' -i /home/z/my-project/public/figures/foundation-mathematics/fm-9-2-decimal-counts.webp >> "$VERD" 2>&1
echo "DONE"
rg -c "VERDICT: PASS" "$VERD"
rg "VERDICT: FAIL|MISSING" "$VERD"
