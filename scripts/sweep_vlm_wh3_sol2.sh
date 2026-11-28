#!/usr/bin/env bash
# sweep_vlm_wh3_sol2.sh — HSS RUN 3: capture the SOLUTION-figure crops
# (vlmfig4..6 — figure-wrapped, inside expanded exercise solutions) that the
# main sweep missed because agent-browser screenshot does not scroll to
# off-viewport elements. scrollIntoView before every shot, light + dark.
set -u
OUT=/tmp/vlm-wh3
mkdir -p "$OUT"

if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  setsid nohup bun run dev > dev.log 2>&1 &
  for i in $(seq 1 30); do sleep 2; curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break; done
fi
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

LESSONS="wh-first-farmers-and-cities:21 wh-classical-world-greece-and-rome:22 wh-silk-roads-and-the-medieval-world:23"

size_ok() { [ -f "$1" ] && [ "$(stat -c %s "$1" 2>/dev/null || echo 0)" -gt 0 ]; }

shoot() {
  SEL="$1"; OUTFILE="$2"
  agent-browser eval "var e=document.getElementById('$SEL');if(e){e.scrollIntoView({block:'center'})};'scrolled'" >/dev/null 2>&1 || true
  agent-browser wait 600 >/dev/null 2>&1 || true
  agent-browser screenshot "#$SEL" "$OUTFILE" >/dev/null 2>&1 || true
  if ! size_ok "$OUTFILE"; then
    agent-browser eval "var e=document.getElementById('$SEL');if(e){e.scrollIntoView({block:'center'})};window.scrollBy(0,-80);'re-scrolled'" >/dev/null 2>&1 || true
    agent-browser wait 600 >/dev/null 2>&1 || true
    agent-browser screenshot "#$SEL" "$OUTFILE" >/dev/null 2>&1 || true
  fi
}

for PAIR in $LESSONS; do
  SLUG="${PAIR%%:*}"; CODE="${PAIR##*:}"
  BASE="http://localhost:3000/book/world-history/lesson/$SLUG"
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  agent-browser eval "var b=Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(x){return /show solution/i.test(x.textContent||'')&&!/hide/i.test(x.textContent||'')});b.forEach(function(x){x.click()});'c'+b.length" >/dev/null 2>&1
  agent-browser wait 1200 >/dev/null 2>&1 || true
  agent-browser eval "var figs=Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function(x){return !x.closest('.katex')});figs.forEach(function(f,i){f.closest('figure').id='vlmfig'+i});figs.length" 2>/dev/null | tr -d '"'
  for THEME in light dark; do
    if [ "$THEME" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.add('dark');'on'" >/dev/null 2>&1 || true
      agent-browser wait 1500 >/dev/null 2>&1 || true
    fi
    NFIG=$(agent-browser eval "var n=0;while(document.getElementById('vlmfig'+n)!==null){n++};n" 2>/dev/null | tr -d '"')
    for i in $(seq 0 $((NFIG - 1))); do
      SEL="vlmfig$i"
      F="$OUT/$CODE-$SEL-$THEME.png"
      if ! size_ok "$F"; then
        shoot "$SEL" "$F"
      fi
    done
    if [ "$THEME" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.remove('dark');'off'" >/dev/null 2>&1 || true
    fi
  done
  echo "captured $CODE: $(ls $OUT/$CODE-vlmfig*.png 2>/dev/null | wc -l) figure crops (body + solution)"
done
agent-browser close >/dev/null 2>&1 || true
echo "DONE sweep_vlm_wh3_sol2"
