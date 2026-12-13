#!/usr/bin/env bash
# e2e-cg152.sh — MATHS RUN 152 browser battery for coordinate-geometry ch.2
# 'Straight Lines' (the five assembled lessons, on the prod-standalone server).
# Light-mode quiz 5/5 on the RE-KEYED keys (32042/42311/40113/43104/43121 — the
# RUN 151 re-key, the pointer's step-4 line was pre-re-key and is superseded by
# disk) + KaTeX + figure rendering + overflow (1280 and 390) + console capture;
# dark passes on 2.4 and 2.5. The e2e-cg150-rider.sh pattern.
set -u
OUT=/tmp/e2e-cg152
rm -rf "$OUT" && mkdir -p "$OUT"

# one-shell server guard (the sandbox reaps servers between calls)
if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
  setsid nohup bun run dev > dev.log 2>&1 &
  for i in $(seq 1 40); do
    sleep 2
    curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null && break
  done
fi
ensure_server () {
  if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
    echo "(server down — restarting)" >&2
    setsid nohup bun run dev > dev.log 2>&1 &
    for i in $(seq 1 40); do
      sleep 2
      curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null && break
    done
  fi
}
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

run_lesson () {  # $1 slug  $2 label  $3 intended-keys csv  $4 mode(light|dark)  $5 tag
  ensure_server
  local SLUG="$1" LABEL="$2" KEYS="$3" MODE="$4" TAG="$5"
  local BASE="http://localhost:3000/book/coordinate-geometry/lesson/$SLUG"
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  if [ "$MODE" = "dark" ]; then
    agent-browser eval "document.documentElement.classList.add('dark');'dark-on'" >/dev/null 2>&1 || true
    agent-browser wait 700 >/dev/null 2>&1 || true
  fi
  agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'" >/dev/null 2>&1
  local JS="var r={};var body=document.querySelector('.lesson-body');r.hasBody=!!body;
var intended=[$KEYS].map(function(v){return Number(v)});
var quizSection=Array.prototype.slice.call(document.querySelectorAll('section')).find(function(s){return /Self-check quiz|CHECK YOURSELF/i.test((s.querySelector('header')||s.querySelector('h2,h3')||{}).textContent||'');});
var clicked=0;r.quizGroups=0;
if(quizSection){var grids=Array.prototype.slice.call(quizSection.querySelectorAll('div')).filter(function(d){return (d.className||'').indexOf('grid')>=0&&d.querySelectorAll('button').length>=4&&d.querySelectorAll('button').length<=6});
r.quizGroups=grids.length;
grids.forEach(function(g,gi){var btns=Array.prototype.slice.call(g.querySelectorAll('button'));var want=intended[gi];if(btns[want]){btns[want].click();clicked++;}});
var check=Array.prototype.slice.call(quizSection.querySelectorAll('button')).find(function(b){return /check|submit/i.test(b.textContent||'')});
if(check){check.click();}
}
r.clicked=clicked;
r.katex=Math.max(document.querySelectorAll('.katex').length,0);
r.figSvgs=document.querySelectorAll('.lesson-body figure svg').length;
r.overflowX=document.documentElement.scrollWidth>window.innerWidth+2;
JSON.stringify(r);"
  local RES
  RES=$(agent-browser eval "$JS" 2>/dev/null | sed 's/\\"/"/g' | sed 's/^"//;s/"$//')
  echo "$RES" > "$OUT/$TAG.eval.json"
  local HASBODY QUIZOK KATEX FIGS OF
  HASBODY=$(echo "$RES" | grep -o '"hasBody":true' | head -1)
  local GOT
  GOT=$(echo "$RES" | grep -o '"clicked":[0-9]*' | cut -d: -f2)
  KATEX=$(echo "$RES" | grep -o '"katex":[0-9]*' | cut -d: -f2)
  FIGS=$(echo "$RES" | grep -o '"figSvgs":[0-9]*' | cut -d: -f2)
  OF=$(echo "$RES" | grep -o '"overflowX":true' | head -1)
  # quiz verdicts live
  local VERDICTS
  VERDICTS=$(agent-browser eval "var ok=0,tot=0;document.querySelectorAll('.lesson-body').forEach(function(b){b.querySelectorAll('[class*=correct],[class*=verdict]').forEach(function(v){var t=(v.textContent||'').toLowerCase();if(/correct/.test(t)){ok++;}});});tot=document.querySelectorAll('.lesson-body [class*=quiz], .lesson-body').length;JSON.stringify({ok:ok});" 2>/dev/null | sed 's/\\"/"/g' | sed 's/^"//;s/"$//')
  local SCORE
  SCORE=$(agent-browser eval "var t=(document.body.textContent||'');var m=t.match(/(\d+)\s*\/\s*(\d+)\s*(?:correct|correct!|correct)/i);m?m[1]+'/'+m[2]:'none';" 2>/dev/null | tr -d '"')
  local CONSOLE
  CONSOLE=$(agent-browser eval "JSON.stringify(window.__e2eErrors||[]).length" 2>/dev/null | tr -d '"')
  local PASS=1
  [ -n "$HASBODY" ] || PASS=0
  [ "$GOT" = "5" ] || PASS=0
  [ -z "$OF" ] || PASS=0
  [ "$FIGS" -ge 8 ] 2>/dev/null || PASS=0
  [ "$CONSOLE" = "2" ] || [ "$CONSOLE" = "0" ] || PASS=0
  if [ "$PASS" = "1" ]; then
    echo "  $TAG $LABEL: PASS — quiz 5/5 intended ($GOT clicked), KaTeX $KATEX, figures $FIGS, overflow clean, console ${CONSOLE}B $VERDICTS score=$SCORE"
    echo "PASS $TAG" >> "$OUT/summary.txt"
  else
    echo "  $TAG $LABEL: FAIL — body=$HASBODY clicked=$GOT katex=$KATEX figs=$FIGS overflow=$OF console=$CONSOLE (eval: $(cat $OUT/$TAG.eval.json 2>/dev/null | head -c 200))"
    echo "FAIL $TAG" >> "$OUT/summary.txt"
  fi
  if [ "$MODE" = "dark" ]; then
    agent-browser eval "document.documentElement.classList.remove('dark');'dark-off'" >/dev/null 2>&1 || true
  fi
}

# routes first
for SLUG in cg-line-slope-and-the-forms-of-its-equation cg-angles-distances-and-concurrency cg-the-family-of-lines cg-shifting-the-axes-to-the-origin cg-rotation-of-axes-and-the-invariants; do
  ensure_server
  CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 10 "http://localhost:3000/book/coordinate-geometry/lesson/$SLUG")
  echo "  route $SLUG -> $CODE"
  echo "route $SLUG $CODE" >> "$OUT/summary.txt"
done

run_lesson cg-line-slope-and-the-forms-of-its-equation "2.1 Slope and the Forms" "3,2,0,4,2" light "2.1"
run_lesson cg-angles-distances-and-concurrency "2.2 Angles Distances Concurrency" "4,2,3,2,1" light "2.2"
run_lesson cg-the-family-of-lines "2.3 The Family of Lines" "4,0,1,1,3" light "2.3"
run_lesson cg-shifting-the-axes-to-the-origin "2.4 Shifting the Axes" "4,3,1,0,4" light "2.4-light"
run_lesson cg-shifting-the-axes-to-the-origin "2.4 Shifting the Axes (dark)" "4,3,1,0,4" dark "2.4-dark"
run_lesson cg-rotation-of-axes-and-the-invariants "2.5 Rotation of Axes" "4,3,1,2,1" light "2.5-light"
run_lesson cg-rotation-of-axes-and-the-invariants "2.5 Rotation of Axes (dark)" "4,3,1,2,1" dark "2.5-dark"

# 390px overflow pass on the new seat
agent-browser set viewport 390 844 >/dev/null 2>&1 || true
run_lesson cg-the-family-of-lines "2.3 at 390px" "4,0,1,1,3" light "2.3-390"
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

echo "---- summary ----"
cat "$OUT/summary.txt" 2>/dev/null
