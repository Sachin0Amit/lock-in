#!/usr/bin/env bash
# sweep_vlm_wh_ch5.sh — HSS RUN 9 VLM crop collector (WORLD HISTORY ch.5):
# per lesson, element-screenshots every body figure + the first expanded
# solution figure, light and dark themes. On the sweep_vlm_wh_ch4.sh pattern.
set -u
OUT=/tmp/vlm-wh-ch5
mkdir -p "$OUT"

if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  nohup bun run dev > /tmp/dev.log 2>&1 < /dev/null &
  for i in $(seq 1 30); do sleep 2; curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break; done
fi
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

LESSONS="${@:-wh-voyages-and-their-instruments:51 wh-columbian-exchange:52 wh-atlantic-system-begins:53 wh-first-global-silver-economy:54}"

size_ok() { [ -f "$1" ] && [ "$(stat -c %s "$1" 2>/dev/null || echo 0)" -gt 0 ]; }

# isolate the target figure: hide every other top-level lesson child + the page
# chrome so the document collapses and the capture surface fits the GPU layer
# limit (RUN 9: the wh-5.2 tall page wedges the renderer on tall captures).
isolate() {
  agent-browser eval "var el=document.getElementById('$1');if(!el){'none'}else{var lb=el.closest('.lesson-body');var anc=el;while(anc&&anc.parentElement&&anc.parentElement!==lb){anc=anc.parentElement};if(!anc){anc=el};window.__keep=anc;window.__kids=Array.prototype.slice.call(lb.children);window.__chrome=Array.prototype.slice.call(document.querySelectorAll('header,nav,footer'));window.__kids.forEach(function(n){if(n!==window.__keep){n.style.display='none'}});window.__chrome.forEach(function(n){n.style.display='none'});window.scrollTo(0,0);'isolated'}" >/dev/null 2>&1
  agent-browser wait 500 >/dev/null 2>&1
}

restore() {
  agent-browser eval "(window.__kids||[]).forEach(function(n){n.style.display=''});(window.__chrome||[]).forEach(function(n){n.style.display=''});'restored'" >/dev/null 2>&1
  agent-browser wait 300 >/dev/null 2>&1
}

shoot() {
  SEL="$1"; OUTFILE="$2"
  if [ "${ISOLATE_FIRST:-0}" = "1" ]; then
    isolate "$SEL"
    agent-browser screenshot "#$SEL" "$OUTFILE" >/dev/null 2>&1 || true
    if ! size_ok "$OUTFILE"; then
      agent-browser screenshot "$OUTFILE" >/dev/null 2>&1 || true
    fi
    restore
    return
  fi
  agent-browser screenshot "#$SEL" "$OUTFILE" >/dev/null 2>&1 || true
  if ! size_ok "$OUTFILE"; then
    sleep 10
    if ! curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ 2>/dev/null | grep -q 200; then
      for i in $(seq 1 15); do sleep 2; curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ 2>/dev/null | grep -q 200 && break; done
    fi
    agent-browser screenshot "#$SEL" "$OUTFILE" >/dev/null 2>&1 || true
  fi
  if ! size_ok "$OUTFILE"; then
    # the tall-page CDP fallback (RUN 9, the wh-5.2 wedge): isolate the figure —
    # hide every other top-level lesson child + the page chrome so the document
    # collapses to a few hundred px and the capture surface fits the GPU layer
    # limit — then re-capture, and restore the page afterwards.
    isolate "$SEL"
    agent-browser screenshot "#$SEL" "$OUTFILE" >/dev/null 2>&1 || true
    if ! size_ok "$OUTFILE"; then
      agent-browser screenshot "$OUTFILE" >/dev/null 2>&1 || true
    fi
    restore
  fi
}

for PAIR in $LESSONS; do
  SLUG="${PAIR%%:*}"; CODE="${PAIR##*:}"
  BASE="http://localhost:3000/book/world-history/lesson/$SLUG"
  RCODE=$(curl -s -o /dev/null -w '%{http_code}' "$BASE")
  if [ "$RCODE" != "200" ]; then echo "skip $SLUG (route $RCODE)"; continue; fi
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  for round in 1 2 3 4 5 6; do
    N=$(agent-browser eval "var b=Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(x){return /show solution/i.test(x.textContent||'')&&!/hide/i.test(x.textContent||'')});b.forEach(function(x){x.click()});b.length" 2>/dev/null | tr -d '"')
    [ -z "$N" ] || [ "$N" = "0" ] && break
    agent-browser wait 700 >/dev/null 2>&1 || true
  done
  agent-browser eval "var figs=Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function(x){return !x.closest('.katex')});figs.forEach(function(f,i){f.closest('figure').id='vlmfig'+i});var sol=Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).filter(function(x){return !x.closest('.katex')&&!x.closest('figure')});if(sol.length){var t=sol[0];while(t&&t.tagName!=='DIV'){t=t.parentElement}if(t){t.id='vlmsol0'}};figs.length+'/'+sol.length" 2>/dev/null | tr -d '"'
  for THEME in light dark; do
    if [ "$THEME" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.add('dark');'dark-on'" >/dev/null 2>&1 || true
      agent-browser wait 900 >/dev/null 2>&1 || true
    fi
    for SEL in vlmfig0 vlmfig1 vlmfig2 vlmfig3 vlmfig4 vlmfig5 vlmfig6 vlmfig7 vlmfig8 vlmfig9 vlmsol0; do
      agent-browser eval "document.getElementById('$SEL')!==null" 2>/dev/null | tr -d '"' | grep -q true || continue
      shoot "$SEL" "$OUT/$CODE-$SEL-$THEME.png"
    done
    if [ "$THEME" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.remove('dark');'dark-off'" >/dev/null 2>&1 || true
    fi
  done
  echo "captured $CODE: $(ls $OUT/$CODE-*.png 2>/dev/null | wc -l) crops"
done
agent-browser close >/dev/null 2>&1 || true
echo "DONE sweep_vlm_wh_ch5 — total $(ls $OUT/*.png 2>/dev/null | wc -l) crops in $OUT"
