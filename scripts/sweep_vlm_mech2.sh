#!/usr/bin/env bash
# sweep_vlm_mech1.sh — PHYSICS RUN 16 rider: the VLM screenshot sweep for
# MECHANICS ch.1 'Kinematics in One Dimension' (the sweep_vlm_pf10b.sh
# isolate-first pattern with the healed positional screenshot syntax;
# the RUN 15 capture wall did not recur).
set -u
OUT=/tmp/vlm-mech2
rm -rf "$OUT"; mkdir -p "$OUT"

if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
  bash /home/z/my-project/lock-in/scripts/e2e-pf10-server.sh || exit 1
fi

agent-browser close >/dev/null 2>&1 || true
sleep 2
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

size_ok() { [ -f "$1" ] && [ "$(stat -c %s "$1" 2>/dev/null || echo 0)" -gt 6000 ]; }

sweep_lesson () {  # $1 label, $2 slug
  local LABEL="$1" SLUG="$2"
  local BASE="http://localhost:3000/book/mechanics/lesson/$SLUG"
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  agent-browser eval "Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'');}).forEach(function(b){b.click();});'expanded'" >/dev/null 2>&1 || true
  agent-browser wait 1500 >/dev/null 2>&1 || true
  agent-browser eval "Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure')).forEach(function(f,i){f.id='mech2fig-'+i;});document.querySelectorAll('.lesson-body figure').length + ' ids set'" >/dev/null 2>&1 || true
  local NF
  NF=$(agent-browser eval "document.querySelectorAll('.lesson-body figure').length" 2>/dev/null | tr -d '"' | grep -o '[0-9]*' | head -1)
  [ -z "$NF" ] && NF=0
  echo "lesson $LABEL ($SLUG): $NF figures"
  local i
  for ((i=0; i<NF; i++)); do
    agent-browser eval "var f=document.getElementById('mech2fig-$i'); if(f){f.scrollIntoView({block:'center'});} 'aimed'" >/dev/null 2>&1 || true
    agent-browser wait 700 >/dev/null 2>&1 || true
    agent-browser screenshot "#mech2fig-$i" "$OUT/${LABEL}-f${i}-light.png" >/dev/null 2>&1 || true
    if ! size_ok "$OUT/${LABEL}-f${i}-light.png"; then sleep 5; agent-browser screenshot "#mech2fig-$i" "$OUT/${LABEL}-f${i}-light.png" >/dev/null 2>&1 || true; fi
  done
  agent-browser eval "document.documentElement.classList.add('dark');'on'" >/dev/null 2>&1
  agent-browser wait 1100 >/dev/null 2>&1 || true
  for ((i=0; i<NF; i++)); do
    agent-browser eval "var f=document.getElementById('mech2fig-$i'); if(f){f.scrollIntoView({block:'center'});} 'aimed'" >/dev/null 2>&1 || true
    agent-browser wait 700 >/dev/null 2>&1 || true
    agent-browser screenshot "#mech2fig-$i" "$OUT/${LABEL}-f${i}-dark.png" >/dev/null 2>&1 || true
    if ! size_ok "$OUT/${LABEL}-f${i}-dark.png"; then sleep 5; agent-browser screenshot "#mech2fig-$i" "$OUT/${LABEL}-f${i}-dark.png" >/dev/null 2>&1 || true; fi
  done
  agent-browser eval "document.documentElement.classList.remove('dark');'off'" >/dev/null 2>&1
  agent-browser wait 500 >/dev/null 2>&1 || true
}

sweep_lesson mech2-1 pmech-projectile-composite
sweep_lesson mech2-2 pmech-trajectory-equation
sweep_lesson mech2-3 pmech-relative-velocity-craft
sweep_lesson mech2-4 pmech-river-boat-rain-man
sweep_lesson mech2-5 pmech-minimum-velocity-target
sweep_lesson mech2-R pmech-the-projectile-register

CROPS=$(ls "$OUT"/*.png 2>/dev/null | wc -l)
BIG=$(ls -la "$OUT"/*.png 2>/dev/null | awk '$5 > 6000' | wc -l)
echo "sweep complete: $CROPS crops, $BIG real (>6 KB)"
