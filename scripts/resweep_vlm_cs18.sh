#!/usr/bin/env bash
# resweep_vlm_cs18.sh — re-audit ONLY the figures the first sweep failed:
# L12 f6/f7 (ladder arrow + octal result), L13 f5 (invert-add1 labels),
# L16 f0/f1 (8421 map + Gray wheel), L17 f5/f6 (noise-margin panels),
# L1R f0/f1 (concept map + skills ladder). Light + dark where dark failed.
set -u
OUT=/tmp/vlm-cs18-re
RES=/tmp/vlm-cs18-re/verdicts
rm -rf "$OUT"; mkdir -p "$OUT" "$RES"

if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
  setsid nohup bun run dev > dev.log 2>&1 &
  for i in $(seq 1 40); do sleep 2; curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null && break; done
fi

PROMPT='You are auditing figure crops captured from a digital-logic-design lesson web page (inline computed-SVG teaching figures). For EACH image check: (1) no blank or broken SVG regions; (2) no text overlapping other text or strokes, no labels clipped at any edge; (3) every label legible against its background; (4) the drawing is coherent (arrows point where their captions say, labels sit clear of shapes). Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

agent-browser close >/dev/null 2>&1 || true
sleep 2
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

crop_idx () { # $1 slug  $2 idx  $3 outfile  $4 dark(0/1)
  agent-browser open "http://localhost:3000/book/digital-logic-design/lesson/$1" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  agent-browser eval "Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'');}).forEach(function(b){b.click();});'expanded'" >/dev/null 2>&1 || true
  agent-browser wait 1200 >/dev/null 2>&1 || true
  agent-browser eval "var els=Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).filter(function(s){return !s.closest('.katex')}); var f=els[$2]; if(f){f.scrollIntoView({block:'center'});} 'ok'" >/dev/null 2>&1 || true
  agent-browser wait 1000 >/dev/null 2>&1 || true
  if [ "$4" = "1" ]; then
    agent-browser eval "document.documentElement.classList.add('dark');'on'" >/dev/null 2>&1 || true
    agent-browser wait 900 >/dev/null 2>&1 || true
  fi
  agent-browser screenshot "$OUT/$3.png" >/dev/null 2>&1 || true
  if [ "$4" = "1" ]; then
    agent-browser eval "document.documentElement.classList.remove('dark');'off'" >/dev/null 2>&1 || true
    agent-browser wait 500 >/dev/null 2>&1 || true
  fi
}

S12=dld-number-base-conversions
S13=dld-complements-and-signed-representation
S16=dld-binary-codes-and-storage-registers
S17=dld-digital-electronics-analog-digital-circuits
S1R=dld-unit-1-completion-review
crop_idx "$S12" 6 12-f6-light 0
crop_idx "$S12" 7 12-f7-light 0
crop_idx "$S13" 5 13-f5-light 0
crop_idx "$S16" 0 16-f0-light 0
crop_idx "$S16" 1 16-f1-light 0
crop_idx "$S16" 0 16-f0-dark 1
crop_idx "$S16" 1 16-f1-dark 1
crop_idx "$S17" 5 17-f5-light 0
crop_idx "$S17" 6 17-f6-light 0
crop_idx "$S1R" 0 1R-f0-light 0
crop_idx "$S1R" 1 1R-f1-light 0
crop_idx "$S1R" 0 1R-f0-dark 1
crop_idx "$S1R" 1 1R-f1-dark 1

IMGS=""
for F in "$OUT"/*.png; do [ -f "$F" ] && IMGS="$IMGS -i $F"; done
z-ai vision -p "$PROMPT" $IMGS > "$RES/all.txt" 2>&1 || true
grep -E "image [0-9]+:|OVERALL" "$RES/all.txt"
agent-browser close >/dev/null 2>&1 || true
echo DONE
