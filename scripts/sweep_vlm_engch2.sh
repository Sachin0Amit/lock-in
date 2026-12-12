#!/usr/bin/env bash
# sweep_vlm_engch2.sh — LANG RUN 4 VLM crop collector (ENGLISH ch.2 close):
# per lesson, element-screenshots every body figure + the first expanded
# solution figure, light and dark themes. On the sweep_vlm_eng1.sh pattern.
set -u
OUT=/tmp/vlm-engch2
mkdir -p "$OUT"

if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  (setsid nohup env NODE_ENV=production PORT=3000 HOSTNAME=127.0.0.1 node .next/standalone/server.js > /tmp/prod-lang8.log 2>&1 &)
  for i in $(seq 1 30); do sleep 2; curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ 2>/dev/null | grep -q 200 && break; done
fi
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

LESSONS="eng-parts-of-speech-census:21 eng-twelve-tenses-built:22 eng-voice-and-agreement-traps:23 eng-first-drills-craft:24"

size_ok() { [ -f "$1" ] && [ "$(stat -c %s "$1" 2>/dev/null || echo 0)" -gt 0 ]; }

shoot() {
  SEL="$1"; OUTFILE="$2"
  agent-browser screenshot "#$SEL" "$OUTFILE" >/dev/null 2>&1 || true
  if ! size_ok "$OUTFILE"; then
    sleep 6
    agent-browser screenshot "#$SEL" "$OUTFILE" >/dev/null 2>&1 || true
  fi
}

for PAIR in $LESSONS; do
  SLUG="${PAIR%%:*}"; CODE="${PAIR##*:}"
  BASE="http://localhost:3000/book/english/lesson/$SLUG"
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  for round in 1 2 3 4 5 6; do
    N=$(agent-browser eval "var b=Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(x){return /show solution/i.test(x.textContent||'')&&!/hide/i.test(x.textContent||'')});b.forEach(function(x){x.click()});b.length" 2>/dev/null | tr -d '"')
    [ -z "$N" ] || [ "$N" = "0" ] && break
    agent-browser wait 700 >/dev/null 2>&1 || true
  done
  agent-browser eval "var h=document.body.scrollHeight;for(var y=0;y<h;y+=500){window.scrollTo(0,y)}window.scrollTo(0,0);'primed'" >/dev/null 2>&1 || true
  agent-browser wait 1200 >/dev/null 2>&1 || true
  agent-browser eval "var figs=Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function(x){return !x.closest('.katex')});figs.forEach(function(f,i){f.closest('figure').id='vlmfig'+i});var sol=Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).filter(function(x){return !x.closest('.katex')&&!x.closest('figure')});if(sol.length){var t=sol[0];while(t&&t.tagName!=='DIV'){t=t.parentElement}if(t){t.id='vlmsol0'}};figs.length+'/'+sol.length" 2>/dev/null | tr -d '"'
  for THEME in light dark; do
    if [ "$THEME" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.add('dark');'dark-on'" >/dev/null 2>&1 || true
      agent-browser wait 900 >/dev/null 2>&1 || true
    fi
    for SEL in vlmfig0 vlmfig1 vlmfig2 vlmfig3 vlmfig4 vlmfig5 vlmfig6 vlmsol0; do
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
echo "DONE sweep_vlm_engch2 — total $(ls $OUT/*.png 2>/dev/null | wc -l) crops in $OUT"
