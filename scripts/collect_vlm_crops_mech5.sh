#!/usr/bin/env bash
# collect_vlm_crops_mech5.sh — ENG RUN 10 rider: light+dark figure crops of the
# ch.5 lessons (the P17-fixed figures), for the z-ai vision audit.
set -u
OUT=/tmp/vlm-mech5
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

S51="mech-centroids-by-composite-parts"
crop_fig "$S51" 0 "51-fig0-light" 0
crop_fig "$S51" 0 "51-fig0-dark" 1
crop_fig "$S51" 3 "51-fig3-light" 0
crop_fig "$S51" 3 "51-fig3-dark" 1

S52="mech-pappus-guldinus-theorems"
crop_fig "$S52" 0 "52-fig0-light" 0
crop_fig "$S52" 0 "52-fig0-dark" 1
crop_fig "$S52" 2 "52-fig2-light" 0
crop_fig "$S52" 2 "52-fig2-dark" 1

S53="mech-moments-of-inertia-parallel-axis"
crop_fig "$S53" 0 "53-fig0-light" 0
crop_fig "$S53" 0 "53-fig0-dark" 1
crop_fig "$S53" 3 "53-fig3-light" 0
crop_fig "$S53" 3 "53-fig3-dark" 1
crop_fig "$S53" 5 "53-fig5-light" 0
crop_fig "$S53" 5 "53-fig5-dark" 1

S54="mech-products-of-inertia-principal-axes"
crop_fig "$S54" 0 "54-fig0-light" 0
crop_fig "$S54" 0 "54-fig0-dark" 1
crop_fig "$S54" 4 "54-fig4-light" 0
crop_fig "$S54" 4 "54-fig4-dark" 1
agent-browser close >/dev/null 2>&1 || true
ls "$OUT" | wc -l
echo "crops done"
