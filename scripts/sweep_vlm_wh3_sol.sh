#!/usr/bin/env bash
# sweep_vlm_wh3_sol.sh — HSS RUN 3: capture the REAL solution-figure svgs
# (excluding icon svgs like the lucide Sigma inside formula-card headers)
# for lessons 21/22/23, light + dark, after the audit flagged a header-strip
# false positive. Crops tagged vlmreal*.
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

for PAIR in $LESSONS; do
  SLUG="${PAIR%%:*}"; CODE="${PAIR##*:}"
  BASE="http://localhost:3000/book/world-history/lesson/$SLUG"
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  for round in 1 2 3 4 5 6; do
    N=$(agent-browser eval "var b=Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(x){return /show solution/i.test(x.textContent||'')&&!/hide/i.test(x.textContent||'')});b.forEach(function(x){x.click()});b.length" 2>/dev/null | tr -d '"')
    [ -z "$N" ] || [ "$N" = "0" ] && break
    agent-browser wait 700 >/dev/null 2>&1 || true
  done
  # tag REAL solution svgs: non-figure, non-katex, RENDERED size > 60px both axes (icons are 16px)
  agent-browser eval "var sols=Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).filter(function(x){return !x.closest('.katex')&&!x.closest('figure')&&x.getBoundingClientRect().width>60&&x.getBoundingClientRect().height>60});sols.slice(0,3).forEach(function(s,i){var t=s;while(t&&t.tagName!=='DIV'){t=t.parentElement}t.id='vlmreal'+i});sols.length" 2>/dev/null | tr -d '"'
  for THEME in light dark; do
    if [ "$THEME" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.add('dark');'on'" >/dev/null 2>&1 || true
      agent-browser wait 1500 >/dev/null 2>&1 || true
    fi
    for SEL in vlmreal0 vlmreal1 vlmreal2; do
      agent-browser eval "document.getElementById('$SEL')!==null" 2>/dev/null | tr -d '"' | grep -q true || continue
      F="$OUT/$CODE-$SEL-sol-$THEME.png"
      agent-browser screenshot "#$SEL" "$F" >/dev/null 2>&1 || true
      size_ok "$F" || { sleep 8; agent-browser screenshot "#$SEL" "$F" >/dev/null 2>&1 || true; }
    done
    if [ "$THEME" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.remove('dark');'off'" >/dev/null 2>&1 || true
    fi
  done
  echo "captured $CODE real solution figures: $(ls $OUT/$CODE-vlmreal* 2>/dev/null | wc -l) crops"
done
agent-browser close >/dev/null 2>&1 || true
echo "DONE sweep_vlm_wh3_sol"
