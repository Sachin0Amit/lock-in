#!/usr/bin/env bash
# vlm_sweep_pmech5.sh — PHYSICS RUN 23: the VLM light/dark sweep on the two
# raster seats (5.1 crate + 5.6 paddle), lesson-page screenshots at light and
# dark plus the rasters themselves, one z-ai vision call per lesson.
set -u
OUT=/tmp/vlm-pmech5
mkdir -p "$OUT/verdicts"

shot () {  # $1 slug  $2 tag  $3 dark(0/1)
  local SLUG="$1" TAG="$2" DARK="$3"
  agent-browser close >/dev/null 2>&1 || true
  agent-browser open "http://localhost:3000/book/mechanics/lesson/$SLUG" >/dev/null 2>&1 || true
  agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  if [ "$DARK" = "1" ]; then
    agent-browser eval "document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';'d'" >/dev/null 2>&1 || true
    agent-browser wait 900 >/dev/null 2>&1 || true
  fi
  agent-browser eval "var im=document.querySelector('figure img'); if(im){im.scrollIntoView({block:'center'}); im.srcset=''; im.sizes=''; im.src='/figures/mechanics/' + (document.querySelector('h1') && document.title.indexOf('Work-Energy') >= 0 ? 'mech5-1-crate.webp' : 'mech5-6-paddle.webp'); im.loading='eager';} 'ok'" >/dev/null 2>&1 || true
  agent-browser wait 4000 >/dev/null 2>&1 || true
  agent-browser screenshot "$OUT/$TAG.png" >/dev/null 2>&1 || true
  echo "captured $TAG"
}

# pre-warm the next/image optimizer so first-paint is instant
curl -s -o /dev/null "http://localhost:3000/_next/image?url=%2Ffigures%2Fmechanics%2Fmech5-1-crate.webp&w=750&q=75"
curl -s -o /dev/null "http://localhost:3000/_next/image?url=%2Ffigures%2Fmechanics%2Fmech5-6-paddle.webp&w=750&q=75"
shot pmech-work-energy-theorem 51-light 0
shot pmech-work-energy-theorem 51-dark 1
shot pmech-helmholtz-theorem 56-light 0
shot pmech-helmholtz-theorem 56-dark 1

PROMPT='You are auditing screenshots from a physics lesson web page (work-energy theorem; a Joule paddle apparatus). Each set contains: the lesson page in LIGHT theme with an embedded raster photograph visible, then the same page in DARK theme, and finally the raw raster photograph file itself. For EACH image check: (1) the page renders correctly (no blank regions, no broken images, no unstyled HTML fragments); (2) text legible against the background in BOTH themes, no text clipped at edges; (3) the raster photograph renders cleanly inside its figure frame with its caption below, and carries NO watermark, site logo, overlaid credit text or semi-transparent overlay mark; (4) the figure looks coherent with the lesson content. Reply with exactly one line per image in order: "image K: PASS" or "image K: FAIL - short defect description". Then a final line "OVERALL: PASS" if every image passed, else "OVERALL: FAIL".'

for CODE in 51 56; do
  IMGS="-i $OUT/$CODE-light.png -i $OUT/$CODE-dark.png"
  [ "$CODE" = "51" ] && IMGS="$IMGS -i /home/z/my-project/lock-in/public/figures/mechanics/mech5-1-crate.webp"
  [ "$CODE" = "56" ] && IMGS="$IMGS -i /home/z/my-project/lock-in/public/figures/mechanics/mech5-6-paddle.webp"
  echo "=== VLM sweep seat $CODE ==="
  z-ai vision -p "$PROMPT" $IMGS > "$OUT/verdicts/$CODE.txt" 2>&1 || true
  grep -E "image [0-9]+:|OVERALL" "$OUT/verdicts/$CODE.txt" | head -10
done
echo "DONE vlm_sweep_pmech5"
