#!/usr/bin/env bash
# fill_alg1_gaps.sh — capture the missing light crops (correctness figs 1-6,
# review fig3 light) + review fig4 (both themes, via the viewport fallback if
# the element capture wedges on the tall page).
set -u
OUT=/tmp/vlm-alg1

size_ok() { [ -f "$1" ] && [ "$(stat -c %s "$1" 2>/dev/null || echo 0)" -gt 0 ]; }

prep_lesson() {  # $1 slug  $2 theme(light|dark)
  agent-browser close >/dev/null 2>&1 || true
  sleep 1
  agent-browser open "http://localhost:3000/book/algorithms/lesson/$1" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  if [ "$2" = "dark" ]; then
    agent-browser eval "try{localStorage.setItem('theme','dark')}catch(e){}; 'set'" >/dev/null 2>&1
    agent-browser reload >/dev/null 2>&1 || true
    agent-browser wait --load networkidle >/dev/null 2>&1 || true
  else
    agent-browser eval "try{localStorage.setItem('theme','light')}catch(e){}; 'set'" >/dev/null 2>&1
  fi
  agent-browser wait 2000 >/dev/null 2>&1 || true
  agent-browser eval "window.scrollTo(0,document.body.scrollHeight); 'bottom'" >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  agent-browser eval "Array.from(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'')}).forEach(function(b){b.click()}); 'expanded'" >/dev/null 2>&1 || true
  agent-browser wait 1200 >/dev/null 2>&1 || true
  agent-browser eval "var figs=Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function(x){return !x.closest('.katex');});figs.length + ' figs'" 2>/dev/null | tr -d '"'
}

aim_and_shoot() {  # $1 idx  $2 outfile
  agent-browser eval "var figs=Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function(x){return !x.closest('.katex');});figs.forEach(function(f,i){f.closest('figure').id='vlmfig'+i});var f=document.getElementById('vlmfig$1'); f.scrollIntoView({block:'center'}); 'aimed'" >/dev/null 2>&1 || true
  agent-browser wait 1200 >/dev/null 2>&1 || true
  agent-browser eval "var figs=Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function(x){return !x.closest('.katex');});figs.forEach(function(f,i){f.closest('figure').id='vlmfig'+i});if(!document.documentElement.classList.contains('dark') && '$( [ "${2#*-}" = dark ] && echo yes || echo no )' === 'yes'){document.documentElement.classList.add('dark');} 're'" >/dev/null 2>&1 || true
  agent-browser wait 400 >/dev/null 2>&1 || true
  agent-browser screenshot "#vlmfig$1" "$2" >/dev/null 2>&1 || true
  if ! size_ok "$2"; then sleep 4; agent-browser screenshot "#vlmfig$1" "$2" >/dev/null 2>&1 || true; fi
  size_ok "$2" && echo "  got $2" || echo "  MISS $2 (will need viewport fallback)"
}

L=alg-correctness-induction-invariants
echo "== $L light =="
prep_lesson "$L" light
for K in 1 2 3 4 5 6; do
  aim_and_shoot $K "$OUT/$L-vlmfig$K-light.png"
done

R=alg-unit-1-completion-review
echo "== $R light =="
prep_lesson "$R" light
for K in 3 4; do
  aim_and_shoot $K "$OUT/$R-vlmfig$K-light.png"
done
echo "== $R dark (fresh localStorage load) =="
prep_lesson "$R" dark
aim_and_shoot 4 "$OUT/$R-vlmfig$K-dark2.png"
aim_and_shoot 4 "$OUT/$R-vlmfig4-dark2.png"

# viewport fallback for anything still missing
agent-browser eval "var figs=Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function(x){return !x.closest('.katex');});figs.forEach(function(f,i){f.closest('figure').id='vlmfig'+i});var f=document.getElementById('vlmfig4'); f.scrollIntoView({block:'center'}); 'aimed'" >/dev/null 2>&1 || true
agent-browser wait 1500 >/dev/null 2>&1 || true
if ! size_ok "$OUT/$R-vlmfig4-dark2.png"; then
  agent-browser screenshot "$OUT/$R-fig4-viewport-dark.png" >/dev/null 2>&1 || true
  echo "viewport fallback written: $OUT/$R-fig4-viewport-dark.png"
fi
echo "DONE fill_alg1_gaps"
