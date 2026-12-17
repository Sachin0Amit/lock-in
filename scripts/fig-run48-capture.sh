#!/usr/bin/env bash
# run-48 per-figure viewport capture (full-page capture exceeds the CDP texture
# limit on this lesson after run 48's additions) — light and dark, one viewport
# shot per figure, cropped by document bbox minus scrollY.
set -u
L=ans-converting-between-bases
URL="http://localhost:3000/book/arithmetic-and-number-systems/lesson/$L"
mkdir -p /tmp/fig48
REPO=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)

MODE="$1"
agent-browser set viewport 1280 1000 >/dev/null 2>&1 || true
agent-browser open "$URL" >/dev/null 2>&1
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 2500 >/dev/null 2>&1 || true
agent-browser eval "(() => { let n = 0; document.querySelectorAll('button').forEach(function(e){ if ((e.textContent||'').indexOf('Show solution') !== -1 && e.getAttribute('data-state') !== 'open') { e.click(); n++; } }); return 'opened ' + n; })()" >/dev/null 2>&1
agent-browser wait 2000 >/dev/null 2>&1 || true
if [ "$MODE" = "dark" ]; then
  agent-browser eval "document.documentElement.classList.add('dark'); 'on'" >/dev/null 2>&1
  agent-browser wait 700 >/dev/null 2>&1 || true
fi
agent-browser eval "$REPO/scripts/figure-audit-bboxes.page.js" > "/tmp/fig48/bboxes.$MODE.json" 2>/dev/null
echo "shot loop ($MODE):"
for i in 0 1 2 3 4 5; do
  agent-browser eval "(() => { const f = document.querySelectorAll('figure svg')[$i]; if (!f) return 'gone'; f.scrollIntoView({block: 'center'}); return 'ok'; })()" >/dev/null 2>&1
  agent-browser wait 700 >/dev/null 2>&1
  agent-browser screenshot "/tmp/fig48/vp.$MODE.$i.png" >/dev/null 2>&1 || agent-browser screenshot "/tmp/fig48/vp.$MODE.$i.png" >/dev/null 2>&1
  agent-browser eval "window.scrollY" > "/tmp/fig48/scroll.$MODE.$i.txt" 2>/dev/null
done
# the raster figure (kind image)
agent-browser eval "(() => { const im = document.querySelector('figure img'); if (!im) return 'noimg'; im.scrollIntoView({block: 'center'}); return 'ok'; })()" >/dev/null 2>&1
agent-browser wait 700 >/dev/null 2>&1
agent-browser screenshot "/tmp/fig48/vp.$MODE.img.png" >/dev/null 2>&1 || agent-browser screenshot "/tmp/fig48/vp.$MODE.img.png" >/dev/null 2>&1
agent-browser eval "window.scrollY" > "/tmp/fig48/scroll.$MODE.img.txt" 2>/dev/null
echo "done $MODE"
