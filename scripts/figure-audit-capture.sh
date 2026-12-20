#!/usr/bin/env bash
# figure-audit-capture.sh — protocol §4 layer 2 prep: open a lesson page,
# screenshot it full-page (light or dark), crop every <figure> block from
# the page coordinates, montage the crops into one sheet for the VLM pass.
# Usage: bash scripts/figure-audit-capture.sh <lessonId> [dark]
set -u
L="$1"
MODE="${2:-light}"
case "$L" in
  ans-*) BB="http://localhost:3000/book/arithmetic-and-number-systems/lesson" ;;
  al-*)  BB="http://localhost:3000/book/elementary-algebra/lesson" ;;
  aa-*)  BB="http://localhost:3000/book/advanced-algebra/lesson" ;;
  geo-*) BB="http://localhost:3000/book/geometry/lesson" ;;
  cf-*)  BB="http://localhost:3000/book/computer-fundamentals/lesson" ;;
  mech-*) BB="http://localhost:3000/book/engineering-mechanics/lesson" ;;
  wh-*)  BB="http://localhost:3000/book/world-history/lesson" ;;
  stat-*) BB="http://localhost:3000/book/statistics/lesson" ;;
  *)     BB="http://localhost:3000/book/foundation-mathematics/lesson" ;;
esac
OUT=/tmp/fig
mkdir -p "$OUT"
SCRIPT_DIR=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
PAGE_JS=$(cat "$SCRIPT_DIR/figure-audit-bboxes.page.js")

agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
agent-browser open "$BB/$L" >/dev/null 2>&1
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 1500 >/dev/null 2>&1 || true
LOC=$(agent-browser eval "location.pathname" 2>/dev/null | tr -d '"' || true)
case "$LOC" in *"$L") ;; *) echo "NAV FAIL (on $LOC)"; exit 1 ;; esac

# expand every exercise solution so solution figures mount (pass B audits)
# — trusted clicks via snapshot refs (radix ignores programmatic .click())
REFS=$(agent-browser snapshot 2>/dev/null | grep -oE 'button "Show solution" \[expanded=false, ref=e[0-9]+\]' | grep -oE 'ref=e[0-9]+' | cut -d= -f2 | sort -u)
for r in $REFS; do agent-browser click @$r >/dev/null 2>&1 || true; done
agent-browser wait 900 >/dev/null 2>&1 || true

if [ "$MODE" = "dark" ]; then
  agent-browser eval "document.documentElement.classList.add('dark'); 'dark-on'" >/dev/null 2>&1
  agent-browser wait 700 >/dev/null 2>&1 || true
fi

# hide fixed/sticky headers before the full-page shot — they bake into the
# stitched capture at scroll offsets and read as foreign overlays in crops
agent-browser eval "Array.from(document.querySelectorAll('header,[class*=sticky],[class*=fixed]')).filter(function(e){const s=getComputedStyle(e);return (s.position==='fixed'||s.position==='sticky')&&e.getBoundingClientRect().height<200}).forEach(function(e){e.style.display='none'}); 'headers-hidden'" >/dev/null 2>&1
agent-browser wait 300 >/dev/null 2>&1 || true
agent-browser screenshot "$OUT/$L.$MODE.png" --full >/dev/null 2>&1
agent-browser eval "Array.from(document.querySelectorAll('header,[class*=sticky],[class*=fixed]')).filter(function(e){return e.style.display==='none'}).forEach(function(e){e.style.display=''}); 'headers-restored'" >/dev/null 2>&1
agent-browser eval "$PAGE_JS" > "$OUT/$L.$MODE.bboxes.json" 2>/dev/null
if [ "$MODE" = "dark" ]; then
  agent-browser eval "document.documentElement.classList.remove('dark'); 'light'" >/dev/null 2>&1
fi

python3 - "$L" "$MODE" "$OUT" "$SCRIPT_DIR" <<'PYEOF'
import json, sys, os
from PIL import Image
lesson, mode, out, sdir = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
raw = open(f"{out}/{lesson}.{mode}.bboxes.json").read().strip()
s = raw
for _ in range(3):
    if isinstance(s, str):
        try: s = json.loads(s)
        except Exception: break
im = Image.open(f"{out}/{lesson}.{mode}.png")
crops = []
for f in s["figs"]:
    pad = 10
    box = (max(0, int(f["fx"]) - pad), max(0, int(f["fy"]) - pad),
           min(im.width, int(f["fx"] + f["fw"]) + pad), min(im.height, int(f["fy"] + f["fh"]) + pad))
    if box[2] - box[0] < 40 or box[3] - box[1] < 40:
        continue
    c = im.crop(box)
    p = f"{out}/{lesson}.{mode}.f{f['i']}.png"
    c.save(p)
    crops.append(p)
print(f"{lesson} {mode}: {len(crops)} figure crops; page {im.width}x{im.height}")
if crops:
    import subprocess
    sheet = f"{out}/{lesson}.{mode}.sheet.png"
    subprocess.run(["python3", os.path.join(sdir, "figure-audit-montage.py"), sheet] + crops)
PYEOF
