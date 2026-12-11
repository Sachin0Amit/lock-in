#!/usr/bin/env bash
# sweep_vlm_engch3.sh — LANG RUN 8 VLM crop collector (ENGLISH ch.3 close):
# per lesson, element-screenshots every body + solution figure (solutions
# expanded), light and dark themes, on the sweep_vlm_eng2.sh pattern with the
# scroll-prime raster teach and the isolate-first element capture (the RUN 4
# CDP-refusal fallback: never capture the whole page — only figure elements).
set -u
OUT=/tmp/vlm-engch3
mkdir -p "$OUT"

if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  (setsid nohup env NODE_ENV=production PORT=3000 HOSTNAME=127.0.0.1 node .next/standalone/server.js > /tmp/prod-lang8.log 2>&1 &)
  for i in $(seq 1 30); do sleep 2; curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ 2>/dev/null | grep -q 200 && break; done
fi
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

LESSONS="${1:-eng-modals-register:31 eng-conditional-ladder:32 eng-reported-speech-tags:33 eng-article-preposition-craft:34}"

size_ok() { [ -f "$1" ] && [ "$(stat -c %s "$1" 2>/dev/null || echo 0)" -gt 0 ]; }

shoot() {
  SEL="$1"; OUTFILE="$2"
  agent-browser eval "document.getElementById('$SEL').scrollIntoView({block:'center'});'aimed'" >/dev/null 2>&1 || true
  agent-browser wait 400 >/dev/null 2>&1 || true
  agent-browser screenshot "#$SEL" "$OUTFILE" >/dev/null 2>&1 || true
  if ! size_ok "$OUTFILE"; then
    sleep 6
    agent-browser screenshot "#$SEL" "$OUTFILE" >/dev/null 2>&1 || true
  fi
}

for PAIR in $LESSONS; do
  SLUG="${PAIR%%:*}"; CODE="${PAIR##*:}"
  BASE="http://localhost:3000/book/english/lesson/$SLUG"
  agent-browser close >/dev/null 2>&1 || true
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2000 >/dev/null 2>&1 || true
  for round in 1 2 3; do
    NB=$(agent-browser eval "var b=Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(x){return /show solution/i.test(x.textContent||'')&&!/hide/i.test(x.textContent||'')});b.forEach(function(x){x.click()});b.length" 2>/dev/null | tr -d '"')
    [ -z "$NB" ] || [ "$NB" = "0" ] && break
    agent-browser wait 700 >/dev/null 2>&1 || true
  done
  agent-browser eval "var h=document.body.scrollHeight;for(var y=0;y<h;y+=500){window.scrollTo(0,y)}window.scrollTo(0,0);'primed'" >/dev/null 2>&1 || true
  agent-browser wait 1200 >/dev/null 2>&1 || true
  agent-browser eval "var figs=Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function(x){return !x.closest('.katex')});figs.forEach(function(f,i){f.closest('figure').id='vlmfig'+i});var sol=Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).filter(function(x){return !x.closest('.katex')&&!x.closest('figure')});if(sol.length){var t=sol[0];while(t&&t.tagName!=='DIV'){t=t.parentElement}if(t){t.id='vlmsol0'}};figs.length+'/'+sol.length" 2>/dev/null | tr -d '"'
  for THEME in light dark; do
    if [ "$THEME" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';'dark-on'" >/dev/null 2>&1 || true
      agent-browser wait 900 >/dev/null 2>&1 || true
    fi
    for SEL in vlmfig0 vlmfig1 vlmfig2 vlmfig3 vlmfig4 vlmfig5 vlmfig6 vlmsol0; do
      agent-browser eval "document.getElementById('$SEL')!==null" 2>/dev/null | tr -d '"' | grep -q true || continue
      shoot "$SEL" "$OUT/$CODE-$SEL-$THEME.png"
    done
    if [ "$THEME" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.remove('dark');document.documentElement.style.colorScheme='light';'dark-off'" >/dev/null 2>&1 || true
    fi
  done
  echo "captured $CODE: $(ls $OUT/$CODE-*.png 2>/dev/null | wc -l) crops"
done
agent-browser close >/dev/null 2>&1 || true
echo "DONE sweep_vlm_engch3 — total $(ls $OUT/*.png 2>/dev/null | wc -l) crops in $OUT"
