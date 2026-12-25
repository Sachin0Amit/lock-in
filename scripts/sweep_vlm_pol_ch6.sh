#!/usr/bin/env bash
# sweep_vlm_pol_ch6.sh — the RUN 48 deferral rider (the EXAM-GAP LANE RUN 50):
# VLM crop collector for POLITICAL SCIENCE ch.6 'The Indian Constitution' —
# per lesson, element-screenshots sampled body figures + the first expanded
# solution figure, light and dark themes, on the HSS sweep_vlm_wh_ch6.sh
# pattern (the RUN 12 sampled-crops precedent).
set -u
OUT=/tmp/vlm-pol-ch6
mkdir -p "$OUT"
SAMPLE="${VLM_SAMPLE:-2}"   # body figures sampled per lesson (first N)

if ! curl -s -o /dev/null --max-time 5 http://localhost:3000/ 2>/dev/null; then
  (setsid nohup bun .next/standalone/server.js > /tmp/server_vlm.log 2>&1 < /dev/null &)
  for i in $(seq 1 30); do
    sleep 2
    C=$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 http://localhost:3000/ 2>/dev/null)
    [ "$C" = "200" ] && break
  done
fi
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

LESSONS="${@:-pol-constitution-making-features:61 pol-rights-duties-directives:62 pol-basic-structure-earned:63 pol-amendments-census:64}"

size_ok() { [ -f "$1" ] && [ "$(stat -c %s "$1" 2>/dev/null || echo 0)" -gt 0 ]; }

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
  isolate "$SEL"
  agent-browser screenshot "#$SEL" "$OUTFILE" >/dev/null 2>&1 || true
  if ! size_ok "$OUTFILE"; then
    agent-browser screenshot "$OUTFILE" >/dev/null 2>&1 || true
  fi
  restore
}

for PAIR in $LESSONS; do
  SLUG="${PAIR%%:*}"; CODE="${PAIR##*:}"
  BASE="http://localhost:3000/book/political-science/lesson/$SLUG"
  RCODE=$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 "$BASE")
  if [ "$RCODE" != "200" ]; then echo "skip $SLUG (route $RCODE)"; continue; fi
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  # settle: require a non-zero stable katex count before measuring
  PREV=""
  for _ in 1 2 3 4 5 6 7 8; do
    CUR=$(agent-browser eval "document.querySelectorAll('.lesson-body .katex').length" 2>/dev/null | tr -d '"' || true)
    if [ -n "$CUR" ] && [ "$CUR" != "0" ] && [ "$CUR" = "$PREV" ]; then break; fi
    PREV="$CUR"
    agent-browser wait 800 >/dev/null 2>&1 || true
  done
  for round in 1 2 3 4 5 6; do
    N=$(agent-browser eval "var b=Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(x){return /show solution/i.test(x.textContent||'')&&!/hide/i.test(x.textContent||'')});b.forEach(function(x){x.click()});b.length" 2>/dev/null | tr -d '"')
    [ -z "$N" ] || [ "$N" = "0" ] && break
    agent-browser wait 700 >/dev/null 2>&1 || true
  done
  # id the sampled body figures (first $SAMPLE) + the first solution figure
  agent-browser eval "var figs=Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function(x){return !x.closest('.katex')});var S=$SAMPLE;figs.slice(0,S).forEach(function(f,i){f.closest('figure').id='vlmfig'+i});var sol=Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).filter(function(x){return !x.closest('.katex')&&!x.closest('figure')});if(sol.length){var t=sol[0];while(t&&t.tagName!=='DIV'){t=t.parentElement}if(t){t.id='vlmsol0'}};figs.length+'/'+sol.length" 2>/dev/null | tr -d '"'
  SELS=""
  for i in $(seq 0 $((SAMPLE - 1))); do SELS="$SELS vlmfig$i"; done
  SELS="$SELS vlmsol0"
  for THEME in light dark; do
    if [ "$THEME" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.add('dark');'dark-on'" >/dev/null 2>&1 || true
      agent-browser wait 900 >/dev/null 2>&1 || true
    fi
    for SEL in $SELS; do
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
echo "DONE sweep_vlm_pol_ch6 — total $(ls $OUT/*.png 2>/dev/null | wc -l) crops in $OUT"
