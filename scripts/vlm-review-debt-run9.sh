#!/usr/bin/env bash
# vlm-review-debt-run9.sh — RUN 9: VLM-review the 4 deferred chapter samples
# (ch.6/7/8/9, light+dark each = 8 shots).
set -u
cd /home/z/my-project
OUT=/tmp/vlm-reshoot
declare -a SHOTS=(ds61 ds71 ds81 ds91)
for TAG in "${SHOTS[@]}"; do
  for THEME in light dark; do
    F="$OUT/$THEME-$TAG.png"
    [ -f "$F" ] || { echo "$TAG/$THEME: MISSING"; continue; }
    if [ "$THEME" = "dark" ]; then
      PROMPT="This is a screenshot of an educational web lesson page in DARK MODE. Check for defects ONLY: (1) is all text clearly legible against the dark background (no invisible/black-on-black text)? (2) is math notation rendered as proper symbols (not raw code)? (3) any clipped text, broken layout or placeholder boxes? Answer PASS or FAIL with one short line of evidence."
    else
      PROMPT="This is a screenshot of an educational web lesson page (light theme). Check for rendering defects ONLY: (1) is math notation rendered as proper symbols (not raw code like \\$...\\$ or backslash commands)? (2) any text overflowing or clipped? (3) any broken layout, overlapping elements or placeholder boxes? Answer PASS or FAIL with one short line of evidence."
    fi
    z-ai vision -p "$PROMPT" -i "$F" -o "$OUT/vlm-$TAG-$THEME.json" >/dev/null 2>&1
    VERDICT=$(python3 -c "
import json
try:
    d=json.load(open('$OUT/vlm-$TAG-$THEME.json'))
    print(d['choices'][0]['message']['content'][:300])
except Exception as e:
    print('VLM-ERROR', e)")
    echo "$TAG/$THEME: $VERDICT"
  done
done
