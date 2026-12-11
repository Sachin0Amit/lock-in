#!/usr/bin/env bash
# capture_fig83.sh — expand all Show-solution buttons on the run-34 lesson,
# screenshot light+dark full pages, crop every figure bbox, montage sheets.
set -u
L=fm-parallel-lines-and-transversals
URL=http://localhost:3000/book/foundation-mathematics/lesson/$L
OUT=/tmp/fig83
mkdir -p $OUT

expand_and_shoot() {
  local mode="$1"
  agent-browser set viewport 1280 900 >/dev/null 2>&1
  agent-browser open "$URL" >/dev/null 2>&1
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 1200 >/dev/null 2>&1 || true
  if [ "$mode" = dark ]; then
    agent-browser eval "document.documentElement.classList.add('dark'); 'dark-on'" >/dev/null 2>&1
    agent-browser wait 600 >/dev/null 2>&1
  fi
  agent-browser eval "Array.from(document.querySelectorAll('button')).filter(b => /show solution/i.test(b.textContent || '')).forEach(b => b.click()); 'ok'" >/dev/null 2>&1
  agent-browser wait 1200 >/dev/null 2>&1
  # trigger lazy image loads: stepped scroll walk (simple evals — promises
  # are not awaited by agent-browser eval), then return to top
  local i
  for i in $(seq 1 40); do
    agent-browser eval "window.scrollBy(0, 700); window.scrollY" >/dev/null 2>&1
    sleep 0.15
  done
  agent-browser eval "document.querySelector('img[src*=zebra]') && document.querySelector('img[src*=zebra]').scrollIntoView()" >/dev/null 2>&1
  sleep 2
  agent-browser eval "window.scrollTo(0, 0); 'top'" >/dev/null 2>&1
  agent-browser wait 1500 >/dev/null 2>&1
  agent-browser screenshot "$OUT/page.$mode.png" --full >/dev/null 2>&1
  # emit figure bboxes (body figures + solution figures)
  agent-browser eval "JSON.stringify(Array.from(document.querySelectorAll('figure')).map(f => { const r = f.getBoundingClientRect(); const y = window.scrollY; return {x: r.x, y: r.y + y, w: r.width, h: r.height}; }))" > "$OUT/bboxes.$mode.json" 2>/dev/null
}

expand_and_shoot light
expand_and_shoot dark
python3 - <<'EOF'
import json, subprocess
from PIL import Image
for mode in ('light', 'dark'):
    raw = open(f'/tmp/fig83/bboxes.{mode}.json').read().strip()
    bbs = json.loads(json.loads(raw))
    im = Image.open(f'/tmp/fig83/page.{mode}.png')
    crops = []
    for i, b in enumerate(bbs[:9]):
        x1 = max(0, int(b['x']) - 12); y1 = max(0, int(b['y']) - 30)
        x2 = min(im.width, int(b['x'] + b['w']) + 12); y2 = min(im.height, int(b['y'] + b['h']) + 30)
        c = im.crop((x1, y1, x2, y2))
        if c.width > 1300:
            c = c.resize((1300, int(c.height * 1300 / c.width)))
        crops.append(c)
    W = max(c.width for c in crops) + 20
    H = sum(c.height + 34 for c in crops) + 10
    sheet = Image.new('RGB', (W, H), (240, 240, 240))
    y = 10
    from PIL import ImageDraw
    d = ImageDraw.Draw(sheet)
    for i, c in enumerate(crops):
        d.text((12, y + 2), f'fig{i}', fill=(180, 30, 30))
        sheet.paste(c, (10, y + 18))
        y += c.height + 34
    sheet.save(f'/tmp/fig83/sheet.{mode}.png')
    print(mode, len(crops), 'crops ->', sheet.size)
EOF
