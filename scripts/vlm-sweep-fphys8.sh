#!/usr/bin/env bash
# vlm-sweep-fphys8.sh — CHEMISTRY LANE RUN 26 rider-4: the VLM light/dark
# sweep on the four ch.8 seats + their rasters (the vlm-sample.sh pattern,
# screenshots against the RUNNING prod-standalone, then z-ai vision strict).
set -u
BASE=http://localhost:3000/book/physical-chemistry/lesson
OUT=/tmp/vlm-fphys8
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

seat pchem-raoult-ledger 81
seat pchem-elevation-depression 82
seat pchem-osmotic-pressure 83
seat pchem-abnormal-register 84
ls -la "$OUT"
echo "sweep captured."
