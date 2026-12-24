#!/usr/bin/env bash
# capture-figs-viewport.sh — viewport-based per-figure capture (no full-page
# stitching): scrollIntoView each figure, shoot the viewport, crop by the
# live getBoundingClientRect. Usage: bash scripts/capture-figs-viewport.sh <lessonId> light|dark
set -u
L="$1"
MODE="${2:-light}"
case "$L" in
  al-*)  BB="http://localhost:3000/book/elementary-algebra/lesson" ;;
  ans-*) BB="http://localhost:3000/book/arithmetic-and-number-systems/lesson" ;;
  aa-*)   BB="http://localhost:3000/book/advanced-algebra/lesson" ;;
  geo-*)  BB="http://localhost:3000/book/geometry/lesson" ;;
  cf-*)    BB="http://localhost:3000/book/computer-fundamentals/lesson" ;;
  mech-*)  BB="http://localhost:3000/book/engineering-mechanics/lesson" ;;
  wh-*)     BB="http://localhost:3000/book/world-history/lesson" ;;
  *)        BB="http://localhost:3000/book/foundation-mathematics/lesson" ;;
esac
OUT=/tmp/figv
mkdir -p "$OUT"
BASE="http://localhost:3000"

code=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/" --max-time 5 2>/dev/null)
if [ "$code" != "200" ]; then
  setsid nohup bun run start > server.log 2>&1 &
  for i in $(seq 1 25); do sleep 2; code=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/" --max-time 5 2>/dev/null); [ "$code" = "200" ] && break; done
fi

bunx agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
bunx agent-browser open "$BB/$L" >/dev/null 2>&1
bunx agent-browser wait --load networkidle >/dev/null 2>&1 || true
bunx agent-browser wait 2000 >/dev/null 2>&1 || true
LOC=$(bunx agent-browser eval "location.pathname" 2>/dev/null | tr -d '"' || true)
case "$LOC" in *"$L") ;; *) echo "NAV FAIL (on $LOC)"; exit 1 ;; esac

# expand all solutions via snapshot-ref clicks (radix law)
REFS=$(bunx agent-browser snapshot 2>/dev/null | grep -oE 'button "Show solution" \[expanded=false, ref=e[0-9]+\]' | grep -oE 'ref=e[0-9]+' | cut -d= -f2 | sort -u)
for r in $REFS; do bunx agent-browser click @$r >/dev/null 2>&1 || true; done
bunx agent-browser wait 1200 >/dev/null 2>&1 || true

if [ "$MODE" = "dark" ]; then
  bunx agent-browser eval "document.documentElement.classList.add('dark'); 'dark-on'" >/dev/null 2>&1
  bunx agent-browser wait 700 >/dev/null 2>&1 || true
fi
bunx agent-browser eval "Array.from(document.querySelectorAll('header,[class*=sticky],[class*=fixed]')).filter(function(e){const s=getComputedStyle(e);return (s.position==='fixed'||s.position==='sticky')&&e.getBoundingClientRect().height<200}).forEach(function(e){e.style.display='none'}); 'headers-hidden'" >/dev/null 2>&1

N=$(bunx agent-browser eval "Array.prototype.slice.call(document.querySelectorAll('figure')).filter(function(f){var s=f.querySelector('svg,img');return s&&!s.closest('.katex')}).length" 2>/dev/null | tr -d '"')
echo "figures: $N"
for ((i=0; i<N; i++)); do
  RECT=$(bunx agent-browser eval "var fs=Array.prototype.slice.call(document.querySelectorAll('figure')).filter(function(f){var s=f.querySelector('svg,img');return s&&!s.closest('.katex')});var el=fs[$i];el.scrollIntoView({block:'center'});'scrolled'" 2>/dev/null >/dev/null)
  sleep 0.6
  RECT=$(bunx agent-browser eval "var fs=Array.prototype.slice.call(document.querySelectorAll('figure')).filter(function(f){var s=f.querySelector('svg,img');return s&&!s.closest('.katex')});var r=fs[$i].getBoundingClientRect();r.x+','+r.y+','+r.width+','+r.height" 2>/dev/null | tr -d '"')
  bunx agent-browser screenshot "$OUT/raw.$MODE.f$i.png" >/dev/null 2>&1
  echo "f$i rect=$RECT"
  echo "$RECT" > "$OUT/rect.$MODE.f$i.json"
done
bunx agent-browser eval "Array.from(document.querySelectorAll('header,[class*=sticky],[class*=fixed]')).filter(function(e){return e.style.display==='none'}).forEach(function(e){e.style.display=''}); 'restored'" >/dev/null 2>&1

python3 - "$MODE" "$OUT" <<'PYEOF'
import json, sys
from PIL import Image
mode, out = sys.argv[1], sys.argv[2]
import glob
rects = sorted(glob.glob(f"{out}/rect.{mode}.f*.json"), key=lambda p: int(p.split('.f')[-1].split('.')[0]))
for rp in rects:
    i = int(rp.split('.f')[-1].split('.')[0])
    shot = Image.open(f"{out}/raw.{mode}.f{i}.png")
    try:
        xs, ys, ws, hs = open(rp).read().strip().split(',')
        r = {"x": float(xs), "y": float(ys), "w": float(ws), "h": float(hs)}
    except Exception as e:
        print(f"f{i}: BAD RECT {e}"); continue
    pad = 10
    box = (max(0, int(r["x"]) - pad), max(0, int(r["y"]) - pad),
           min(shot.width, int(r["x"] + r["w"]) + pad), min(shot.height, int(r["y"] + r["h"]) + pad))
    if box[2] - box[0] < 40 or box[3] - box[1] < 40:
        print(f"f{i}: rect too small"); continue
    shot.crop(box).save(f"{out}/crop.{mode}.f{i}.png")
    print(f"f{i}: crop {box} saved")
PYEOF
echo "crops in $OUT/"
