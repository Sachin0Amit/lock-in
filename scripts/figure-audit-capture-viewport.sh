#!/usr/bin/env bash
# figure-audit-capture-viewport.sh — viewport-capture fallback for lesson pages
# too tall for the full-page CDP screenshot (the run-16b failure mode on the
# 15.7k px page): scroll each figure into view, screenshot the viewport, and
# crop the figure block from the viewport shot. Outputs the same crop files
# plus the montage sheet as figure-audit-capture.sh.
# Usage: bash scripts/figure-audit-capture-viewport.sh <lessonId> [dark]
set -u
L="$1"
MODE="${2:-light}"
case "$L" in
  ans-*) BB="http://localhost:3000/book/arithmetic-and-number-systems/lesson" ;;
  al-*)  BB="http://localhost:3000/book/elementary-algebra/lesson" ;;
  aa-*)  BB="http://localhost:3000/book/advanced-algebra/lesson" ;;
  *)     BB="http://localhost:3000/book/foundation-mathematics/lesson" ;;
esac
OUT=/tmp/fig
mkdir -p "$OUT"
rm -f "$OUT/$L.$MODE.rows.txt"
SCRIPT_DIR=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
PAGE_JS=$(cat "$SCRIPT_DIR/figure-audit-bboxes.page.js")
VW=1280; VH=900

agent-browser set viewport $VW $VH >/dev/null 2>&1 || true
agent-browser open "$BB/$L" >/dev/null 2>&1
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 1500 >/dev/null 2>&1 || true
LOC=$(agent-browser eval "location.pathname" 2>/dev/null | tr -d '"' || true)
case "$LOC" in *"$L") ;; *) echo "NAV FAIL (on $LOC)"; exit 1 ;; esac

# expand every exercise solution so solution figures mount (Pass B/C audits)
agent-browser eval "Array.from(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'')}).forEach(function(b){b.click()}); 'expanded'" >/dev/null 2>&1
agent-browser wait 900 >/dev/null 2>&1 || true

if [ "$MODE" = "dark" ]; then
  agent-browser eval "document.documentElement.classList.add('dark'); 'dark-on'" >/dev/null 2>&1
  agent-browser wait 700 >/dev/null 2>&1 || true
fi

agent-browser eval "$PAGE_JS" > "$OUT/$L.$MODE.bboxes.json" 2>/dev/null

# parse per-figure page coords into rows: i fx fy fw fh
python3 - "$OUT/$L.$MODE.bboxes.json" <<'PYEOF' > /tmp/fig/$L.$MODE.figs.txt
import json, sys
raw = open(sys.argv[1]).read().strip()
s = raw
for _ in range(3):
    if isinstance(s, str):
        try: s = json.loads(s)
        except Exception: break
for f in s["figs"]:
    print(f["i"], round(f["fx"]), round(f["fy"]), round(f["fw"]), round(f["fh"]))
PYEOF

DOCH=$(python3 - "$OUT/$L.$MODE.bboxes.json" <<'PYEOF'
import json, sys
raw = open(sys.argv[1]).read().strip()
s = raw
for _ in range(3):
    if isinstance(s, str):
        try: s = json.loads(s)
        except Exception: break
print(int(s["docH"]))
PYEOF
)

while read -r i fx fy fw fh; do
  Y=$(python3 -c "
fy=$fy; fh=$fh; vh=$VH; docH=$DOCH
print(int(max(0, min(fy-(vh-fh)/2, docH-vh))))")
  agent-browser eval "window.scrollTo(0,$Y); window.scrollY" >/dev/null 2>&1
  agent-browser wait 500 >/dev/null 2>&1 || true
  agent-browser screenshot "$OUT/$L.$MODE.f$i.vp.png" >/dev/null 2>&1
  echo "$i $fx $fy $fw $fh $Y" >> "$OUT/$L.$MODE.rows.txt"
done < /tmp/fig/$L.$MODE.figs.txt

if [ "$MODE" = "dark" ]; then
  agent-browser eval "document.documentElement.classList.remove('dark'); 'light'" >/dev/null 2>&1
fi

python3 - "$L" "$MODE" "$OUT" "$SCRIPT_DIR" <<'PYEOF'
import json, sys, os
from PIL import Image
lesson, mode, out, sdir = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
rows = []
for line in open(f"{out}/{lesson}.{mode}.rows.txt"):
    parts = line.split()
    if len(parts) == 6:
        rows.append([int(p) for p in parts])
crops = []
for i, fx, fy, fw, fh, y in rows:
    im = Image.open(f"{out}/{lesson}.{mode}.f{i}.vp.png")
    pad = 10
    x1 = max(0, fx - pad); y1 = max(0, fy - y - pad)
    x2 = min(im.width, fx + fw + pad); y2 = min(im.height, fy - y + fh + pad)
    if x2 - x1 < 40 or y2 - y1 < 40:
        print(f"  fig{i}: crop too small, skipped")
        continue
    c = im.crop((x1, y1, x2, y2))
    p = f"{out}/{lesson}.{mode}.f{i}.png"
    c.save(p)
    crops.append(p)
print(f"{lesson} {mode}: {len(crops)} figure crops (viewport capture); page {im.width}x{im.height} viewports")
if crops:
    import subprocess
    sheet = f"{out}/{lesson}.{mode}.sheet.png"
    subprocess.run(["python3", os.path.join(sdir, "figure-audit-montage.py"), sheet] + crops)
PYEOF
