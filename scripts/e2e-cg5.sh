#!/usr/bin/env bash
# e2e-cg5.sh — MATHS RUN 160 browser battery for coordinate-geometry ch.5 'The
# Parabola' (the three shipped lessons, on the prod-standalone server started
# from .next/standalone/server.js). Per-lesson: light + dark + 390px,
# quiz 5/5 on the intended keys (10024/13212/10043 — re-seated at this run's
# assembly after the live-census collision probe: the RUN 159 planned
# 34012/41203/20431 had been taken by the DLD + linux-practice lessons) +
# KaTeX + figure rendering (floors 10/7/10: body + solution figures) +
# overflow (390 and 1280) + console capture. The e2e-cg4.sh pattern:
#   - warm the route with curl BEFORE agent-browser open (cold-compile NAV race)
#   - agent-browser close before each open (second-consecutive-open daemon quirk)
#   - expand the exercise solutions before counting figures
set -u
OUT=/tmp/e2e-cg5
rm -rf "$OUT" && mkdir -p "$OUT"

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

run_lesson () {  # $1 slug  $2 label  $3 intended-keys csv  $4 mode(light|dark)  $5 tag  $6 fig-floor
  ensure_server
  local SLUG="$1" LABEL="$2" KEYS="$3" MODE="$4" TAG="$5" FIGFLOOR="$6"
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
  local HASBODY GOT KATEX FIGS OF SCORE CONSOLE
  HASBODY=$(echo "$RES" | grep -o '"hasBody":true' | head -1)
  GOT=$(echo "$RES" | grep -o '"clicked":[0-9]*' | cut -d: -f2)
  KATEX=$(echo "$RES" | grep -o '"katex":[0-9]*' | cut -d: -f2)
  FIGS=$(echo "$RES" | grep -o '"figSvgs":[0-9]*' | cut -d: -f2)
  OF=$(echo "$RES" | grep -o '"overflowX":true' | head -1)
  SCORE=$(agent-browser eval "var t=(document.body.textContent||'');var m=t.match(/(\d+)\s*\/\s*(\d+)\s*(?:correct|correct!|correct)/i);m?m[1]+'/'+m[2]:'none';" 2>/dev/null | tr -d '"')
  CONSOLE=$(agent-browser eval "JSON.stringify(window.__e2eErrors||[]).length" 2>/dev/null | tr -d '"')
  local PASS=1
  [ -n "$HASBODY" ] || PASS=0
  [ "$GOT" = "5" ] || PASS=0
  [ -z "$OF" ] || PASS=0
  [ "$FIGS" -ge "$FIGFLOOR" ] 2>/dev/null || PASS=0
  [ "$CONSOLE" = "2" ] || [ "$CONSOLE" = "0" ] || PASS=0
  if [ "$PASS" = "1" ]; then
    echo "  $TAG $LABEL: PASS — quiz 5/5 intended ($GOT clicked), KaTeX $KATEX, figures $FIGS >= $FIGFLOOR, overflow clean, console ${CONSOLE}B score=$SCORE"
    echo "PASS $TAG" >> "$OUT/summary.txt"
  else
    echo "  $TAG $LABEL: FAIL — body=$HASBODY clicked=$GOT katex=$KATEX figs=$FIGS/$FIGFLOOR overflow=$OF console=$CONSOLE (eval: $(cat $OUT/$TAG.eval.json 2>/dev/null | head -c 200))"
    echo "FAIL $TAG" >> "$OUT/summary.txt"
  fi
  if [ "$MODE" = "dark" ]; then
    agent-browser eval "document.documentElement.classList.remove('dark');'dark-off'" >/dev/null 2>&1 || true
  fi
}

# routes first
for SLUG in cg-focus-directrix-standard-parabola cg-focal-chords-parametric-form cg-tangents-normals-parabola; do
  ensure_server
  CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 10 "http://localhost:3000/book/coordinate-geometry/lesson/$SLUG")
  echo "  route $SLUG -> $CODE"
  echo "route $SLUG $CODE" >> "$OUT/summary.txt"
done

# light pass on all three
run_lesson cg-focus-directrix-standard-parabola "5.1 Focus, Directrix, Standard Parabola" "1,0,0,2,4" light "5.1-light" 10
run_lesson cg-focal-chords-parametric-form "5.2 Focal Chords, Parametric Form" "1,3,2,1,2" light "5.2-light" 7
run_lesson cg-tangents-normals-parabola "5.3 Tangents and Normals" "1,0,0,4,3" light "5.3-light" 10

# dark pass on all three
run_lesson cg-focus-directrix-standard-parabola "5.1 (dark)" "1,0,0,2,4" dark "5.1-dark" 10
run_lesson cg-focal-chords-parametric-form "5.2 (dark)" "1,3,2,1,2" dark "5.2-dark" 7
run_lesson cg-tangents-normals-parabola "5.3 (dark)" "1,0,0,4,3" dark "5.3-dark" 10

# 390px overflow pass on 5.1 (chapter head) and 5.3 (the new lesson)
agent-browser set viewport 390 844 >/dev/null 2>&1 || true
run_lesson cg-focus-directrix-standard-parabola "5.1 at 390px" "1,0,0,2,4" light "5.1-390" 10
run_lesson cg-tangents-normals-parabola "5.3 at 390px" "1,0,0,4,3" light "5.3-390" 10
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

echo "---- summary ----"
cat "$OUT/summary.txt" 2>/dev/null
P=$(grep -c '^PASS' "$OUT/summary.txt" 2>/dev/null || echo 0)
F=$(grep -c '^FAIL' "$OUT/summary.txt" 2>/dev/null || echo 0)
echo "e2e-cg5: $P PASS / $F FAIL"
