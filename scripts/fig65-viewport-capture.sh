#!/usr/bin/env bash
# fig65-viewport-capture.sh — run-61 pattern: per-figure viewport capture for
# lessons whose deep expanded pages break the full-page stitcher.
# Usage: fig65-viewport-capture.sh <lessonId> [dark]
set -u
L="$1"; MODE="${2:-light}"
BB="http://localhost:3000/book/arithmetic-and-number-systems/lesson"
OUT=/tmp/fig; mkdir -p "$OUT"
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
agent-browser open "$BB/$L" >/dev/null 2>&1
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 1500 >/dev/null 2>&1 || true
LOC=$(agent-browser eval "location.pathname" 2>/dev/null | tr -d '"' || true)
case "$LOC" in *"$L") ;; *) echo "NAV FAIL (on $LOC)"; exit 1 ;; esac
REFS=$(agent-browser snapshot 2>/dev/null | grep -oE 'button "Show solution" \[expanded=false, ref=e[0-9]+\]' | grep -oE 'ref=e[0-9]+' | cut -d= -f2 | sort -u)
for r in $REFS; do agent-browser click @$r >/dev/null 2>&1 || true; done
agent-browser wait 900 >/dev/null 2>&1 || true
[ "$MODE" = "dark" ] && { agent-browser eval "document.documentElement.classList.add('dark');'d'" >/dev/null 2>&1; agent-browser wait 700 >/dev/null 2>&1 || true; }
# per-figure: scroll the figure's top into view, screenshot the viewport
N=$(agent-browser eval "document.querySelectorAll('figure svg').length" 2>/dev/null | tr -d '"' || echo 0)
echo "figures: $N"
i=0
while [ "$i" -lt "$N" ]; do
  agent-browser eval "(() => { const f = document.querySelectorAll('figure svg')[$i]; f.scrollIntoView({block:'start'}); const r = f.getBoundingClientRect(); return JSON.stringify({y: Math.round(r.top), h: Math.round(r.height)}); })()" > /tmp/fig/rect_$i.json 2>/dev/null
  agent-browser wait 500 >/dev/null 2>&1 || true
  agent-browser screenshot "$OUT/${L}.vpx.i${i}.png" >/dev/null 2>&1 || true
  i=$((i+1))
done
ls "$OUT"/${L}.vpx.i*.png 2>/dev/null | wc -l
