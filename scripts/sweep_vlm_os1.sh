#!/usr/bin/env bash
# sweep_vlm_os1.sh — CS RUN 23 VLM figure sweep: all 5 Operating Systems
# ch.1 lessons, every body + expanded solution figure cropped in LIGHT theme
# and the first two figures also in DARK theme, then one z-ai vision audit
# call per lesson over its crops. The sweep_vlm_cs18.sh pattern.
set -u
OUT=/tmp/vlm-os1
RES=/tmp/vlm-os1/verdicts
rm -rf "$OUT"; mkdir -p "$OUT" "$RES"

guard_server () {
  if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
    setsid nohup bun run dev > dev.log 2>&1 &
    for i in $(seq 1 40); do
      sleep 2
      curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null && break
    done
  fi
}

PROMPT='You are auditing figure crops captured from an operating-systems lesson web page (inline computed-SVG teaching figures: layered sandwich diagrams, illusion-bridge panels, services census wheels, mode-transition diagrams with the mode bit, six-category honeycombs, syscall walk chains, THE-system layer ladders, monolithic-vs-microkernel mirror panels, structure-spectrum maps, six-stage boot ladders, BIOS/MBR vs UEFI/GPT two-road panels, initramfs pivot diagrams, boot-log line anatomy strips, census bars, concept maps, plus solution figures: category grids, ordering strips, byte-range splits). The attached images are individual figure element crops: first the light-theme crops in figure order, then the same first figures in dark theme. For EACH image check: (1) no blank or broken SVG regions (missing strokes or fills, empty boxes, half-rendered shapes); (2) no text overlapping other text or strokes, no labels clipped at the edges, no card or column edges fusing at junctions; (3) every label legible against its background, especially in the dark-theme crops; (4) the drawing looks coherent (arrows start and end sensibly, ladders evenly pitched, boxes aligned, badges inside their bands). Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

# fresh session
agent-browser close >/dev/null 2>&1 || true
sleep 2
guard_server
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

sweep_lesson () {  # $1 code  $2 slug
  local CODE="$1" SLUG="$2"
  local BASE="http://localhost:3000/book/operating-systems/lesson/$SLUG"
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  # expand every solution figure so all figures are in the DOM
  agent-browser eval "Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'');}).forEach(function(b){b.click();});'expanded'" >/dev/null 2>&1 || true
  agent-browser wait 1200 >/dev/null 2>&1 || true
  local N
  N=$(agent-browser eval "var els=Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).filter(function(s){return !s.closest('.katex')}); String(els.length)" 2>/dev/null | tail -1)
  echo "== $CODE $SLUG: $N figure svgs =="
  local CROP=0
  for IDX in $(seq 0 7); do
    [ "$IDX" -ge "${N:-0}" ] && break
    agent-browser eval "var els=Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).filter(function(s){return !s.closest('.katex')}); var f=els[$IDX]; if(f){f.closest('figure')||f; f.scrollIntoView({block:'center'});} 'ok'" >/dev/null 2>&1 || true
    agent-browser wait 1000 >/dev/null 2>&1 || true
    agent-browser screenshot "$OUT/$CODE-f$IDX-light.png" >/dev/null 2>&1 || true
    CROP=$((CROP+1))
    if [ "$IDX" -le 1 ]; then
      agent-browser eval "document.documentElement.classList.add('dark');'dark-on'" >/dev/null 2>&1 || true
      agent-browser wait 900 >/dev/null 2>&1 || true
      agent-browser screenshot "$OUT/$CODE-f$IDX-dark.png" >/dev/null 2>&1 || true
      agent-browser eval "document.documentElement.classList.remove('dark');'dark-off'" >/dev/null 2>&1 || true
      agent-browser wait 500 >/dev/null 2>&1 || true
    fi
  done
  echo "$CODE: $CROP light crops"
}

sweep_lesson 11 os-the-manager-layer-and-its-illusions
sweep_lesson 12 os-system-calls-kernel-versus-user
sweep_lesson 13 os-the-structures-census
sweep_lesson 14 os-a-linux-boots-the-live-tour
sweep_lesson 1R os-unit-1-completion-review

# vision audit: one call per lesson
for CODE in 11 12 13 14 1R; do
  IMGS=""
  for F in "$OUT/$CODE"-f*-light.png "$OUT/$CODE"-f*-dark.png; do
    [ -f "$F" ] && IMGS="$IMGS -i $F"
  done
  [ -z "$IMGS" ] && { echo "no crops for $CODE"; continue; }
  echo "=== auditing lesson $CODE ==="
  z-ai vision -p "$PROMPT" $IMGS > "$RES/$CODE.txt" 2>&1 || true
  grep -E "image [0-9]+:|OVERALL" "$RES/$CODE.txt" | head -20
done
agent-browser close >/dev/null 2>&1 || true
echo "DONE sweep_vlm_os1"
