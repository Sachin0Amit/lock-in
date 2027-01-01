#!/usr/bin/env bash
# wm-gate-fphys9b.sh — verdict extraction pass: run z-ai vision over the ten
# rendered PNGs and print ONLY the verdict + note per raster, then a summary.
set -u
OUT=/tmp/fphys9-wm-gate

PROMPT='Inspect this image STRICTLY for watermarks, site logos, stock-agency marks, photographer credits, captions, interface text, or any human-readable text or lettering or numerals anywhere in the frame. Also check for overlaid graphics badges. Answer in EXACTLY this format: VERDICT: CLEAN or VERDICT: WATERMARK or VERDICT: TEXT-FOUND, then one short line naming what you saw (or "frame is clean").'

clean=0; bad=0
for f in fphys-9-1-fog fphys-9-2-charcoal fphys-9-3-milk fphys-9-4-splash fphys-9-5-sponge fphys-9-6-soap fphys-9-7-dew fphys-9-8-raindrops fphys-9-9-haber fphys-9-10-crowd; do
  png="$OUT/$f.png"
  resp=$(z-ai vision -i "$png" -p "$PROMPT" 2>/dev/null | sed -n '/^{/,$p')
  verdict=$(echo "$resp" | python3 -c "
import json, sys
try:
    d = json.loads(sys.stdin.read())
    print(d['choices'][0]['message']['content'].split(chr(10))[0].strip())
except Exception as e:
    print('VERDICT: ERROR ' + str(e))
")
  note=$(echo "$resp" | python3 -c "
import json, sys
try:
    d = json.loads(sys.stdin.read())
    lines = d['choices'][0]['message']['content'].split(chr(10))
    print(lines[1].strip() if len(lines) > 1 else '')
except Exception:
    print('')
")
  echo "$f :: $verdict :: $note"
  case "$verdict" in
    "VERDICT: CLEAN") clean=$((clean+1)) ;;
    *) bad=$((bad+1)) ;;
  esac
done
echo "SUMMARY: $clean clean, $bad flagged"
