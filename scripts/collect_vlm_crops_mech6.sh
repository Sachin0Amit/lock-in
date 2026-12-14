#!/usr/bin/env bash
# collect_vlm_crops_mech6.sh — ENG RUN 12 rider: light+dark figure crops of the
# ch.6 lessons (the P17-driven-to-zero figures), for the z-ai vision audit.
# Sample: two figures per lesson, light + dark each.
set -u
OUT=/tmp/vlm-mech6
mkdir -p "$OUT"

crop_fig () {  # $1 slug  $2 figIndex  $3 label  $4 dark(0/1)
  local SLUG="$1" IDX="$2" LABEL="$3" DARK="$4"
  local BASE="http://localhost:3000/book/engineering-mechanics/lesson/$SLUG"
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2200 >/dev/null 2>&1 || true
  agent-browser eval "var els=document.querySelectorAll('figure svg'); var f=els[$IDX]; if(f){f.closest('figure').scrollIntoView({block:'center'});} 'ok'" >/dev/null 2>&1 || true
  agent-browser wait 1100 >/dev/null 2>&1 || true
  if [ "$DARK" = "1" ]; then
    agent-browser eval "document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';'d'" >/dev/null 2>&1 || true
    agent-browser wait 800 >/dev/null 2>&1 || true
  fi
  agent-browser screenshot "$OUT/${LABEL}.png" >/dev/null 2>&1 || true
  if [ "$DARK" = "1" ]; then
    agent-browser eval "document.documentElement.classList.remove('dark');document.documentElement.style.colorScheme='light';'l'" >/dev/null 2>&1 || true
  fi
}

agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

S61="mech-virtual-work-principle"
crop_fig "$S61" 0 "61-fig0-light" 0
crop_fig "$S61" 0 "61-fig0-dark" 1
crop_fig "$S61" 3 "61-fig3-light" 0
crop_fig "$S61" 3 "61-fig3-dark" 1

S62="mech-machines-linked-bodies-virtual-work"
crop_fig "$S62" 0 "62-fig0-light" 0
crop_fig "$S62" 0 "62-fig0-dark" 1
crop_fig "$S62" 2 "62-fig2-light" 0
crop_fig "$S62" 2 "62-fig2-dark" 1

S63="mech-potential-energy-reading"
crop_fig "$S63" 1 "63-fig1-light" 0
crop_fig "$S63" 1 "63-fig1-dark" 1
crop_fig "$S63" 2 "63-fig2-light" 0
crop_fig "$S63" 2 "63-fig2-dark" 1

agent-browser close >/dev/null 2>&1 || true
ls -la "$OUT"/*.png | wc -l
echo "collect_vlm_crops_mech6 done"
