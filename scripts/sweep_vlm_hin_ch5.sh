#!/usr/bin/env bash
# sweep_vlm_hin_ch5.sh — EXAM-GAP RUN 48 rider: the RUN 47 deferred VLM light/dark
# sweep for HINDI ch.5 (the RUN 47 deferral paid, on the sweep_vlm_wh_ch6.sh
# pattern). Per lesson: element-screenshots the body figures + the first expanded
# solution figure, light and dark. Sampled adjudication per the HSS RUN 12
# precedent (the vision CLI 401-blocked; the orchestrator's own vision carries).
set -u
OUT=/tmp/vlm-hin-ch5
rm -rf "$OUT"; mkdir -p "$OUT"

if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  echo "server down"; exit 1
fi
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

LESSONS="${@:-hin-three-storey-house:51 hin-modern-citizenship-line:52 hin-idioms-proverbs-census:53 hin-gender-memory-method:54}"
MAXFIG="${MAXFIG:-3}"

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
  BASE="http://localhost:3000/book/hindi/lesson/$SLUG"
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
    i=0
    for SEL in vlmfig0 vlmfig1 vlmfig2 vlmfig3 vlmfig4 vlmfig5 vlmfig6 vlmfig7 vlmsol0; do
      [ "$i" -ge "$MAXFIG" ] && break
      agent-browser eval "document.getElementById('$SEL')!==null" 2>/dev/null | tr -d '"' | grep -q true || continue
      shoot "$SEL" "$OUT/$CODE-$SEL-$THEME.png"
      i=$((i+1))
    done
    if [ "$THEME" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.remove('dark');'dark-off'" >/dev/null 2>&1 || true
    fi
  done
  echo "captured $CODE: $(ls $OUT/$CODE-*.png 2>/dev/null | wc -l) crops"
done
agent-browser close >/dev/null 2>&1 || true
echo "DONE sweep_vlm_hin_ch5 — total $(ls $OUT/*.png 2>/dev/null | wc -l) crops in $OUT"
