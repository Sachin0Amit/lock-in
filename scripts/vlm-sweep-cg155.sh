#!/usr/bin/env bash
# vlm-sweep-cg155.sh — MATHS RUN 155 sampled VLM sweep (the RUN 153 CDP wall
# ridden with bounding boxes + PIL crops instead of Playwright element shots):
# per lesson — open, tag svg figures, record their boxes, full-page screenshot
# in LIGHT then DARK, PIL-crop the figure bands to /tmp/vlm-cg155/.
# Usage: vlm-sweep-cg155.sh <slug> <shortname>
set -u
SLUG="$1"; SHORT="$2"
BASE="http://localhost:3000/book/coordinate-geometry/lesson/$SLUG"
OUT=/tmp/vlm-cg155
mkdir -p "$OUT"

if ! curl -s -o /dev/null --max-time 10 http://localhost:3000/ 2>/dev/null; then
  cd /home/z/my-project
  setsid nohup bun run dev > dev.log 2>&1 &
  for i in $(seq 1 40); do
    sleep 2
    curl -s -o /dev/null --max-time 10 http://localhost:3000/ 2>/dev/null && break
  done
fi

agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
agent-browser open "$BASE" >/dev/null 2>&1 || true
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 2500 >/dev/null 2>&1 || true
# expand solutions so solution figures join the DOM
agent-browser eval "document.querySelectorAll('.lesson-body button').forEach(function(b){var t=(b.textContent||'').toLowerCase();if(/show|solution|reveal|answer/.test(t)){try{b.click()}catch(e){}}});'expanded'" >/dev/null 2>&1
agent-browser wait 1200 >/dev/null 2>&1 || true
# tag figures + capture boxes
BOXES=$(agent-browser eval "var figs=Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure')).filter(function(f){return f.querySelector('svg')});var out=[];figs.forEach(function(f,i){f.setAttribute('data-vlm-tag','vlmfig'+(i+1));var r=f.getBoundingClientRect();out.push({n:i+1,y:Math.max(0,Math.floor(r.top+window.scrollY)-8),h:Math.ceil(r.height)+16})});JSON.stringify(out)" 2>/dev/null | sed 's/\\"/"/g' | sed 's/^"//;s/"$//')
echo "$BOXES" > "$OUT/$SHORT-boxes.json"
# full page light
agent-browser screenshot --full "$OUT/$SHORT-full-light.png" >/dev/null 2>&1 || agent-browser screenshot "$OUT/$SHORT-full-light.png" >/dev/null 2>&1
# dark
agent-browser eval "document.documentElement.classList.add('dark');'dark-on'" >/dev/null 2>&1
agent-browser wait 800 >/dev/null 2>&1 || true
agent-browser screenshot --full "$OUT/$SHORT-full-dark.png" >/dev/null 2>&1 || agent-browser screenshot "$OUT/$SHORT-full-dark.png" >/dev/null 2>&1
agent-browser eval "document.documentElement.classList.remove('dark');'dark-off'" >/dev/null 2>&1

python3 - "$SHORT" <<'PYEOF'
import json, sys
from PIL import Image
import numpy as np
short = sys.argv[1]
out = f'/tmp/vlm-cg155'
try:
    boxes = json.load(open(f'{out}/{short}-boxes.json'))
except Exception as e:
    print(f'{short}: no boxes ({e})'); sys.exit(0)
for theme in ('light', 'dark'):
    src = f'{out}/{short}-full-{theme}.png'
    try:
        im = Image.open(src)
    except Exception as e:
        print(f'{short} {theme}: no full shot ({e})'); continue
    W, H = im.size
    n = 0
    for b in boxes:
        y, h = b['y'], b['h']
        if y >= H: continue
        h = min(h, H - y)
        if h < 40: continue
        crop = im.crop((0, y, W, y + h))
        p = f'{out}/{short}-vlmfig{b["n"]}-{theme}.png'
        crop.save(p)
        g = np.asarray(crop.convert('L'))
        n += 1
        print(f'{p} {"BLANK" if g.std() < 3 else "ok"} std={g.std():.1f}')
    print(f'{short} {theme}: {n} crops')
PYEOF
