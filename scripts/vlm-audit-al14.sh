#!/usr/bin/env bash
# vlm-audit-al14.sh — protocol §4 layer 2: strict VLM verdict on every figure
# crop of lesson al-translating-words-into-symbols (light + dark).
set -u
L=al-translating-words-into-symbols
OUT=/tmp/fig
LOG=/tmp/fig/al14-vlm-verdicts.txt
> "$LOG"
for f in 0 1 2 3 4 5 6 7 8 9; do
  for mode in light dark; do
    CROP="$OUT/$L.$mode.f$f.png"
    [ -f "$CROP" ] || continue
    V=$(z-ai vision -p "You are a STRICT mathematical-figure auditor. Check EVERY detail of this figure crop from a rendered textbook page: (a) are all labels spelled correctly and placed on the right elements, (b) is any text clipped, overlapping, or escaping the frame, (c) does the drawn geometry match the stated counts/coordinates/relationships, (d) is any mathematical value wrong, (e) are all numbers and labels CRISP AND READABLE at page scale — no smudged digits, no low-contrast text, no label clipped by its plate, (f) dark-mode legibility (if this is a dark-mode crop: all strokes/fills visible on the dark paper). List every defect with its location, then give verdict PASS or FAIL as the last word." -i "$CROP" 2>/dev/null | python3 -c "
import sys, json, re
s = sys.stdin.read()
m = re.search(r'\{.*\}', s, re.S)
try:
    d = json.loads(m.group(0))
    print(d['choices'][0]['message']['content'])
except Exception:
    print('VLM-PARSE-FAIL')
")
    VERDICT=$(echo "$V" | tail -1 | grep -oE '(PASS|FAIL)' | tail -1)
    echo "fig$f $mode: ${VERDICT:-UNKNOWN}" >> "$LOG"
    if [ "$VERDICT" != "PASS" ]; then
      echo "---- fig$f $mode detail ----" >> "$LOG"
      echo "$V" | tail -12 >> "$LOG"
    fi
  done
done
echo "=== verdict log ==="
cat "$LOG"
