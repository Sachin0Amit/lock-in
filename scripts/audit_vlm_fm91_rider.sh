#!/usr/bin/env bash
# Rider debt for figures lane run 38: layer-2 VLM light+dark pass on
# fm-units-as-agreements' six run-37 solution figures (crops f2..f7).
set -u
OUT=/tmp/fig
VERD=/tmp/fig/fm91_vlm_verdicts.txt
: > "$VERD"

PROMPT='You are a STRICT mathematical-figure auditor. Check EVERY detail of this figure: (a) are all labels spelled correctly and placed on the right elements, (b) is any text clipped, overlapping, or escaping the frame, (c) does the drawn geometry match the stated counts/coordinates/relationships, (d) is any mathematical value wrong, (e) does the arrow/line furniture attach to the right nodes, (f) are all step numbers, list numbers, percentages and chip labels CRISP AND READABLE at page scale — no smudged or filled-in digits, no low-contrast numbering, no label clipped by its pill, no number badge floating far from the item it numbers. List every defect with its location, then give verdict PASS or FAIL.'

declare -A CAP
CAP[f2]="reading board: number chip / unit chip / quantity tag for 2 kg mass, 150 pages, 90 minute, 350 mL volume"
CAP[f3]="corridor walked by two paces at one scale: 40 x 0.7 = 28 m father, son 44 paces pace 28/44 = 0.636 m"
CAP[f4]="juice bottle 1.5 litre dress vs 1500 millilitre dress, product 1.5 x 1 L = 1500 x 1 mL unchanged"
CAP[f5]="3 m rope as 300 cm cut into 10 pieces of 30 cm, ten numbered cells refill the rope"
CAP[f6]="4 m x 3 m carpet, twelve numbered unit squares 12 m2, recipe m x m = m2, 12 m2 = 120000 cm2"
CAP[f7]="bare 250 read two ways (250 g vs 62.5 kg) then restored unit 250 g = 0.25 kg, 500 g takes 2 packets"

for mode in light dark; do
  for f in f2 f3 f4 f5 f6 f7; do
    img="$OUT/fm-units-as-agreements.$mode.$f.png"
    [ -f "$img" ] || { echo "MISSING $img" >> "$VERD"; continue; }
    echo "=== $mode $f (${CAP[$f]}) ===" >> "$VERD"
    z-ai vision -p "$PROMPT Context: this is a math lesson solution figure about: ${CAP[$f]}. Answer concisely: defects list then final line 'VERDICT: PASS' or 'VERDICT: FAIL'." -i "$img" >> "$VERD" 2>&1
    echo "" >> "$VERD"
  done
done
echo "DONE — verdicts in $VERD"
rg -n "VERDICT|MISSING" "$VERD"
