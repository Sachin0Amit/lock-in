#!/usr/bin/env bash
# sweep_vlm_pf10.sh — PHYSICS LANE RUN 15 debt-first rider: the figure VLM
# sweep for FOUNDATION-PHYSICS ch.10, light + dark (the sweep_vlm_pf5.sh
# pattern). Every `.lesson-body figure` element (body figures + exercise
# figures after expansion) of all six lessons is scrolled into view and
# screenshot in both modes; audited by scripts/audit_vlm_pf10.sh.
set -u
OUT=/tmp/vlm-pf10
rm -rf "$OUT"; mkdir -p "$OUT"

if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
  bash /home/z/my-project/lock-in/scripts/e2e-pf10-server.sh || exit 1
fi

agent-browser close >/dev/null 2>&1 || true
sleep 2
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

sweep_lesson () {  # $1 label, $2 slug
  local LABEL="$1" SLUG="$2"
  local BASE="http://localhost:3000/book/foundation-physics/lesson/$SLUG"
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  agent-browser eval "Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'');}).forEach(function(b){b.click();});'expanded'" >/dev/null 2>&1 || true
  agent-browser wait 1500 >/dev/null 2>&1 || true
  local NF
  NF=$(agent-browser eval "document.querySelectorAll('.lesson-body figure').length" 2>/dev/null | tr -d '"' || true)
  NF=$(echo "$NF" | grep -o '[0-9]*' | head -1)
  [ -z "$NF" ] && NF=0
  echo "lesson $LABEL ($SLUG): $NF figures"
  local i
  for ((i=0; i<NF; i++)); do
    agent-browser eval "var els=Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure')); var f=els[$i]; if(f){f.scrollIntoView({block:'center'});} 'ok'" >/dev/null 2>&1 || true
    agent-browser wait 900 >/dev/null 2>&1 || true
    agent-browser screenshot "$OUT/${LABEL}-f${i}-light.png" >/dev/null 2>&1 || true
  done
  agent-browser eval "document.documentElement.classList.add('dark');'on'" >/dev/null 2>&1
  agent-browser wait 1100 >/dev/null 2>&1 || true
  for ((i=0; i<NF; i++)); do
    agent-browser eval "var els=Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure')); var f=els[$i]; if(f){f.scrollIntoView({block:'center'});} 'ok'" >/dev/null 2>&1 || true
    agent-browser wait 900 >/dev/null 2>&1 || true
    agent-browser screenshot "$OUT/${LABEL}-f${i}-dark.png" >/dev/null 2>&1 || true
  done
  agent-browser eval "document.documentElement.classList.remove('dark');'off'" >/dev/null 2>&1
  agent-browser wait 500 >/dev/null 2>&1 || true
}

sweep_lesson pf10-1 pf-charge-current-and-voltage
sweep_lesson pf10-2 pf-resistance-arithmetic
sweep_lesson pf10-3 pf-series-and-parallel-grouping
sweep_lesson pf10-4 pf-heating-and-power-in-circuits
sweep_lesson pf10-5 pf-the-magnetic-taster
sweep_lesson pf10-6 pf-the-electricity-register

CROPS=$(ls "$OUT"/*.png 2>/dev/null | wc -l)
echo "sweep complete: $CROPS crops in $OUT"
