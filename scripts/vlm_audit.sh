#!/usr/bin/env bash
# vlm_audit.sh — strict §4 layer-2 VLM audit over the viewport crops.
# Usage: bash scripts/vlm_audit.sh <mode> [fig-index...]
set -u
MODE="${1:-light}"
shift || true
IDX=("$@")
[ ${#IDX[@]} -eq 0 ] && IDX=(0 1 2 3 4 5)
PROMPT='You are a STRICT mathematical-figure auditor. Check EVERY detail: (a) labels spelled correctly and on the right elements, (b) any text clipped/overlapping/escaping the frame, (c) geometry matches the stated values, (d) any mathematical value wrong, (e) arrows/lines attach to the right nodes, (f) all labels CRISP AND READABLE at page scale - no smudged digits, no low contrast, no clipped pills. List every defect with its location, then give verdict PASS or FAIL.'
for i in "${IDX[@]}"; do
  f="/tmp/figv/crop.$MODE.f$i.png"
  [ -f "$f" ] || { echo "FIG $i: MISSING $f"; continue; }
  echo "=== FIG $i ($MODE) ==="
  z-ai vision -p "$PROMPT" -i "$f" 2>/dev/null | python3 -c "
import json, sys
raw = sys.stdin.read()
j = raw[raw.find('{'):]
try:
  d = json.loads(j)
  c = d['choices'][0]['message']['content']
  print(c[-900:])
except Exception as e:
  print('PARSE-FAIL:', e, raw[:200])
"
done
