#!/usr/bin/env bash
# fire20_capture.sh — figures-lane fire-20 per-figure viewport capture,
# single-pass solution expansion (the double-pass pattern in
# figure-audit-capture-viewport.sh re-toggles a button whose label has not
# yet swapped, collapsing one figure back). Same outputs: bboxes json,
# rows.txt, per-figure viewport shots, crops, montage sheet.
# Usage: bash scripts/fire20_capture.sh <lessonId> [dark]
set -u
L="$1"
MODE="${2:-light}"
BB="http://localhost:3000/book/arithmetic-and-number-systems/lesson"
OUT=/tmp/fig
mkdir -p "$OUT"
rm -f "$OUT/$L.$MODE.rows.txt" "$OUT/$L.$MODE.figs.txt"
SCRIPT_DIR=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
PAGE_JS=$(cat "$SCRIPT_DIR/figure-audit-bboxes.page.js")
VW=1280; VH=900

agent-browser set viewport $VW $VH >/dev/null 2>&1 || true
agent-browser open "$BB/$L" >/dev/null 2>&1
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 1500 >/dev/null 2>&1 || true
LOC=$(agent-browser eval "location.pathname" 2>/dev/null | tr -d '"' || true)
case "$LOC" in *"$L") ;; *) echo "NAV FAIL (on $LOC)"; exit 1 ;; esac

# SINGLE-pass expansion: click every Show-solution button exactly once,
# in two size-bounded batches (mass click wedges the CDP daemon on tall pages)
agent-browser eval "var bs=Array.from(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'')&&!b.getAttribute('data-fire20')});for(var i=0;i<Math.ceil(bs.length/2);i++){bs[i].click();bs[i].setAttribute('data-fire20','1')};'half'" >/dev/null 2>&1 || true
agent-browser wait 700 >/dev/null 2>&1 || true
agent-browser eval "var bs=Array.from(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'')&&!b.getAttribute('data-fire20')});for(var i=0;i<bs.length;i++){bs[i].click();bs[i].setAttribute('data-fire20','1')};'rest'" >/dev/null 2>&1 || true
agent-browser wait 1000 >/dev/null 2>&1 || true

if [ "$MODE" = "dark" ]; then
  agent-browser eval "document.documentElement.classList.add('dark'); 'dark-on'" >/dev/null 2>&1
  agent-browser wait 700 >/dev/null 2>&1 || true
fi

BB_OK=0
for TRY in 1 2 3 4; do
  agent-browser eval "$PAGE_JS" > "$OUT/$L.$MODE.bboxes.json" 2>/dev/null
  NFIG=$(python3 -c "
import json
raw = open('$OUT/$L.$MODE.bboxes.json').read().strip()
s = raw
for _ in range(3):
    if isinstance(s, str):
        try: s = json.loads(s)
        except Exception: break
print(len(s.get('figs', [])) if isinstance(s, dict) else 0)" 2>/dev/null || echo 0)
  if [ "${NFIG:-0}" -ge 4 ]; then BB_OK=1; break; fi
  echo "  (bboxes eval returned ${NFIG:-0} figs on try $TRY — re-expanding)"
  agent-browser eval "var bs=Array.from(document.querySelectorAll('button')).filter(function(b){return /hide solution/i.test(b.textContent||'')});var n=0;for(var i=0;i<bs.length;i++){if(!bs[i].getAttribute('data-open')){n++}};if(n>0){for(var i=0;i<bs.length;i++){var t=(bs[i].textContent||'').toLowerCase();if(t.indexOf('show')>-1){bs[i].click()}}};'recheck-'+n" >/dev/null 2>&1 || true
  agent-browser wait 900 >/dev/null 2>&1 || true
done
[ "$BB_OK" = "1" ] || { echo "BBOXES FAILED for $L $MODE after retries"; exit 1; }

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
    c = im.crop((x1, y1, x2, y2))
    cp = f"{out}/{lesson}.{mode}.fig{i}.png"
    c.save(cp)
    crops.append((i, cp))
    print("crop", i, c.size)
# montage sheet
ims = [Image.open(cp) for _, cp in crops]
if ims:
    W = max(i.width for i in ims)
    H = sum(i.height for i in ims) + 12 * len(ims)
    sheet = Image.new("RGB", (W, H), "#202020")
    ycur = 0
    for im in ims:
        sheet.paste(im, (0, ycur))
        ycur += im.height + 12
    sheet.save(f"{out}/{lesson}.{mode}.sheet.png")
    print("sheet", f"{out}/{lesson}.{mode}.sheet.png", sheet.size)
PYEOF
