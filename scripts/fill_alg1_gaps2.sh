#!/usr/bin/env bash
# fill_alg1_gaps2.sh — capture the missing crops with the round-1 pattern:
# fresh browser session per lesson, expand once, then per-figure
# scrollIntoView + re-tag + element screenshot; viewport screenshot as the
# fallback per figure (the CDP wall rides tall lazy pages).
set -u
OUT=/tmp/vlm-alg1

size_ok() { [ -f "$1" ] && [ "$(stat -c %s "$1" 2>/dev/null || echo 0)" -gt 0 ]; }

capture_lesson() {  # $1 slug  $2 theme  $3.. figs
  local SLUG="$1" THEME="$2"; shift 2
  agent-browser close >/dev/null 2>&1 || true
  sleep 2
  agent-browser open "http://localhost:3000/book/algorithms/lesson/$SLUG" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  if [ "$THEME" = "dark" ]; then
    agent-browser eval "try{localStorage.setItem('theme','dark')}catch(e){}; 'set'" >/dev/null 2>&1 || true
    agent-browser reload >/dev/null 2>&1 || true
    agent-browser wait --load networkidle >/dev/null 2>&1 || true
  fi
  agent-browser wait 2500 >/dev/null 2>&1 || true
  agent-browser eval "Array.from(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'')}).forEach(function(b){b.click()}); 'expanded'" >/dev/null 2>&1 || true
  agent-browser wait 1000 >/dev/null 2>&1 || true
  for K in "$@"; do
    agent-browser eval "var figs=Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function(x){return !x.closest('.katex');});figs.forEach(function(f,i){f.closest('figure').id='vlmfig'+i});var f=document.getElementById('vlmfig$K'); if(f){f.scrollIntoView({block:'center'});} 'aimed'" >/dev/null 2>&1 || true
    agent-browser wait 1300 >/dev/null 2>&1 || true
    if [ "$THEME" = "dark" ]; then
      agent-browser eval "if(!document.documentElement.classList.contains('dark')){document.documentElement.classList.add('dark');} 'dark'" >/dev/null 2>&1 || true
      agent-browser wait 400 >/dev/null 2>&1 || true
    fi
    local F
    if [ "$THEME" = "dark" ]; then F="$OUT/$SLUG-vlmfig$K-dark2.png"; else F="$OUT/$SLUG-vlmfig$K-light.png"; fi
    agent-browser screenshot "#vlmfig$K" "$F" >/dev/null 2>&1 || true
    if ! size_ok "$F"; then sleep 4; agent-browser screenshot "#vlmfig$K" "$F" >/dev/null 2>&1 || true; fi
    if size_ok "$F"; then echo "  got $(basename $F)"; else
      agent-browser screenshot "$OUT/$SLUG-fig$K-viewport-$THEME.png" >/dev/null 2>&1 || true
      sleep 2
      agent-browser screenshot "$OUT/$SLUG-fig$K-viewport-$THEME.png" >/dev/null 2>&1 || true
      size_ok "$OUT/$SLUG-fig$K-viewport-$THEME.png" && echo "  viewport-fallback $(basename $OUT/$SLUG-fig$K-viewport-$THEME.png)" || echo "  TOTAL MISS fig$K $THEME"
    fi
  done
}

L=alg-correctness-induction-invariants
echo "== $L light figs 1-6 =="
capture_lesson "$L" light 1 2 3 4 5 6

R=alg-unit-1-completion-review
echo "== $R light figs 3-4 =="
capture_lesson "$R" light 3 4
echo "== $R dark fig 4 =="
capture_lesson "$R" dark 4
echo "DONE fill_alg1_gaps2"
