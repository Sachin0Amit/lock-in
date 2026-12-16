#!/usr/bin/env bash
# sweep_vlm_alg2b.sh — the retry-hardened VLM crop collector (RUN 67
# round B): one lesson-theme per pass with retries, because the
# single-pass collector lost crops intermittently.
set -u
OUT=/tmp/vlm-alg2
RES=/tmp/vlm-alg2/verdicts
mkdir -p "$RES"
SLUG="$1"; THEME="$2"   # THEME = light | dark

curl -s -o /dev/null --max-time 3 http://localhost:3000/ || { echo "server down"; exit 1; }
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

size_ok() { [ -f "$1" ] && [ "$(stat -c %s "$1" 2>/dev/null || echo 0)" -gt 0 ]; }
have_all() {
  for K in 0 1 2 3 4 5; do
    size_ok "$OUT/$SLUG-vlmfig$K-$THEME.png" || return 1
  done
  return 0
}

for ATTEMPT in 1 2 3; do
  have_all && break
  rm -f "$OUT/$SLUG-vlmfig"*.png 2>/dev/null || true
  BASE="http://localhost:3000/book/algorithms/lesson/$SLUG"
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  if [ "$THEME" = "dark" ]; then
    agent-browser eval "try{localStorage.setItem('theme','dark');localStorage.setItem('color-theme','dark');}catch(e){}'dark-set'" >/dev/null 2>&1 || true
    agent-browser reload >/dev/null 2>&1 || true
    agent-browser wait --load networkidle >/dev/null 2>&1 || true
    agent-browser wait 2500 >/dev/null 2>&1 || true
  fi
  agent-browser eval "Array.from(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'')}).forEach(function(b){b.click()}); 'expanded'" >/dev/null 2>&1 || true
  agent-browser wait 900 >/dev/null 2>&1 || true
  NF=$(agent-browser eval "var figs=Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function(x){return !x.closest('.katex');});figs.forEach(function(f,i){f.closest('figure').id='vlmfig'+i});figs.length" 2>/dev/null | tr -d '"')
  echo "  [$SLUG/$THEME attempt $ATTEMPT] $NF figures tagged"
  [ -z "$NF" ] || [ "$NF" -lt 6 ] && continue
  for ((K=0; K<NF; K++)); do
    agent-browser eval "var f=document.getElementById('vlmfig$K'); if(f){f.scrollIntoView({block:'center'});} 'aimed'" >/dev/null 2>&1 || true
    agent-browser wait 600 >/dev/null 2>&1 || true
    agent-browser screenshot "#vlmfig$K" "$OUT/$SLUG-vlmfig$K-$THEME.png" >/dev/null 2>&1 || true
    if ! size_ok "$OUT/$SLUG-vlmfig$K-$THEME.png"; then
      sleep 4
      agent-browser screenshot "#vlmfig$K" "$OUT/$SLUG-vlmfig$K-$THEME.png" >/dev/null 2>&1 || true
    fi
  done
done
if [ "$THEME" = "dark" ]; then
  agent-browser eval "try{localStorage.setItem('theme','light');localStorage.setItem('color-theme','light');}catch(e){}'light-restored'" >/dev/null 2>&1 || true
  agent-browser reload >/dev/null 2>&1 || true
fi
have_all && echo "  [$SLUG/$THEME] ALL 6 CROPS OK" || { echo "  [$SLUG/$THEME] CROPS INCOMPLETE"; ls -la "$OUT/$SLUG-vlmfig"*"$THEME".png 2>/dev/null | wc -l; exit 1; }
