#!/usr/bin/env bash
# vlm-sweep-fphys9.sh — CHEMISTRY LANE RUN 27: the VLM light/dark sweep on the
# ten ch.9 seats + their rasters (the vlm-sweep-fphys8.sh pattern,
# screenshots against the RUNNING prod-standalone, then z-ai vision strict).
set -u
BASE=http://localhost:3000/book/physical-chemistry/lesson
OUT=/tmp/vlm-fphys9
mkdir -p "$OUT"

if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  echo "SERVER DOWN — start the prod-standalone first" && exit 1
fi

seat () {  # $1 slug, $2 tag
  local SLUG="$1" TAG="$2"
  agent-browser set viewport 1280 2400 >/dev/null 2>&1 || true
  agent-browser open "$BASE/$SLUG" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  # force-load the raster (scroll it into view) so the sweep sees it decoded
  agent-browser eval "var im=document.querySelector('.lesson-body img'); if(im){im.scrollIntoView({block:'center'});}'scrolled'" >/dev/null 2>&1 || true
  agent-browser wait 1800 >/dev/null 2>&1 || true
  agent-browser eval "window.scrollTo(0,0);'top'" >/dev/null 2>&1 || true
  agent-browser wait 600 >/dev/null 2>&1 || true
  agent-browser screenshot "$OUT/light-$TAG.png" >/dev/null 2>&1 || true
  agent-browser eval "document.documentElement.classList.add('dark');'on'" >/dev/null 2>&1 || true
  agent-browser wait 1800 >/dev/null 2>&1 || true
  agent-browser screenshot "$OUT/dark-$TAG.png" >/dev/null 2>&1 || true
  agent-browser eval "document.documentElement.classList.remove('dark');'off'" >/dev/null 2>&1 || true
  # raster close-up (light theme, native crop of the image zone)
  agent-browser eval "var im=document.querySelector('.lesson-body img'); if(im){im.scrollIntoView({block:'center'});}'ok'" >/dev/null 2>&1 || true
  agent-browser wait 900 >/dev/null 2>&1 || true
  agent-browser screenshot "$OUT/raster-$TAG.png" >/dev/null 2>&1 || true
  echo "captured $TAG"
}

seat pchem-real-gases-again 91
seat pchem-adsorption-crafts 92
seat pchem-colloid-census 93
seat pchem-kinetic-molecular-speeds 94
seat pchem-isotherm-crafts 95
seat pchem-emulsions-surfactants-micelles 96
seat pchem-intermolecular-forces-liquid-state 97
seat pchem-vapour-surface-viscosity 98
seat pchem-surfaces-interfaces 99
seat pchem-maxwell-speeds 910
ls -la "$OUT"
echo "sweep captured."
