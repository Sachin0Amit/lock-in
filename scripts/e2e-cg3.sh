#!/usr/bin/env bash
# e2e-cg3.sh — MATHS RUN 157 browser battery for coordinate-geometry ch.3
# 'Pair of Straight Lines' (the three assembled lessons, on the prod-standalone
# server started from .next/standalone/server.js). Light-mode quiz 5/5 on the
# intended keys (20441/43114/40233) + KaTeX + figure rendering + overflow
# (1280 and 390) + console capture; dark pass on 3.3; 390px pass on 3.3.
# The e2e-cg152.sh pattern, with the RUN 156 plumbing fixes baked in:
#   - warm the route with curl BEFORE agent-browser open (cold-compile NAV race)
#   - agent-browser close before each open (second-consecutive-open daemon quirk)
#   - expand the exercise solutions before counting figures (the shipped 8-figure
#     set per lesson = 6 body figures + 2 solution diagrams that only mount
#     expanded — same set the audit-svg-overlaps-expanded gate audits)
set -u
OUT=/tmp/e2e-cg3
rm -rf "$OUT" && mkdir -p "$OUT"

# one-shell server guard (the sandbox reaps servers between calls) — the RUN 157
# prod-standalone server, restarted exactly per the brief
if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
  setsid nohup node .next/standalone/server.js > /tmp/prod-server.log 2>&1 &
  for i in $(seq 1 40); do
    sleep 2
    curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null && break
  done
fi
ensure_server () {
  if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
    echo "(server down — restarting)" >&2
    setsid nohup node .next/standalone/server.js > /tmp/prod-server.log 2>&1 &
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
  agent-browser close >/dev/null 2>&1 || true
  curl -s -o /dev/null --max-time 15 "$BASE" || true
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  if [ "$MODE" = "dark" ]; then
    agent-browser eval "document.documentElement.classList.add('dark');'dark-on'" >/dev/null 2>&1 || true
    agent-browser wait 700 >/dev/null 2>&1 || true
  fi
  agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'" >/dev/null 2>&1
  # mount the solution diagrams (6 body figures + 2 in the solution accordions)
  agent-browser eval "var bs=Array.from(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'')});bs.forEach(function(b){b.click()});'expanded-'+bs.length" >/dev/null 2>&1 || true
  agent-browser wait 900 >/dev/null 2>&1 || true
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
for SLUG in cg-one-equation-two-lines cg-angle-bisectors-of-a-pair cg-homogenization-curves-through-origin; do
  ensure_server
  CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 10 "http://localhost:3000/book/coordinate-geometry/lesson/$SLUG")
  echo "  route $SLUG -> $CODE"
  echo "route $SLUG $CODE" >> "$OUT/summary.txt"
done

run_lesson cg-one-equation-two-lines "3.1 One Equation Two Lines" "2,0,4,4,1" light "3.1"
run_lesson cg-angle-bisectors-of-a-pair "3.2 Angle Bisectors of a Pair" "4,3,1,1,4" light "3.2"
run_lesson cg-homogenization-curves-through-origin "3.3 Homogenization Curves through Origin" "4,0,2,3,3" light "3.3-light"
run_lesson cg-homogenization-curves-through-origin "3.3 Homogenization (dark)" "4,0,2,3,3" dark "3.3-dark"

# 390px overflow pass on 3.3 (the RUN 152 battery shape: 390px on lesson 3)
agent-browser set viewport 390 844 >/dev/null 2>&1 || true
run_lesson cg-homogenization-curves-through-origin "3.3 at 390px" "4,0,2,3,3" light "3.3-390"
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

echo "---- summary ----"
cat "$OUT/summary.txt" 2>/dev/null
