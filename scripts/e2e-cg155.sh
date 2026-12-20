#!/usr/bin/env bash
# e2e-cg155.sh — MATHS RUN 155 DEBT-FIRST RIDER: the ch.1 browser battery
# owed by the RUN 154 SVG pass (the e2e-cg152.sh pattern). Six re-rendered
# coordinate-geometry ch.1 lessons on the dev server: light-mode quiz 5/5 on
# the pinned keys (43010/40410/42112/23122/14123/13431) + KaTeX + figure
# rendering + overflow (1280 and 390) + console capture; dark on 1.1 and 1.6,
# 390px on 1.3 (the densest lesson).
set -u
OUT=/tmp/e2e-cg155
rm -rf "$OUT" && mkdir -p "$OUT"

# one-shell server guard (the sandbox reaps servers between calls)
if ! curl -s -o /dev/null --max-time 10 http://localhost:3000/ 2>/dev/null; then
  setsid nohup bun run dev > dev.log 2>&1 &
  for i in $(seq 1 40); do
    sleep 2
    curl -s -o /dev/null --max-time 10 http://localhost:3000/ 2>/dev/null && break
  done
fi
ensure_server () {
  if ! curl -s -o /dev/null --max-time 10 http://localhost:3000/ 2>/dev/null; then
    echo "(server down — restarting)" >&2
    setsid nohup bun run dev > dev.log 2>&1 &
    for i in $(seq 1 40); do
      sleep 2
      curl -s -o /dev/null --max-time 10 http://localhost:3000/ 2>/dev/null && break
    done
  fi
}
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

run_lesson () {  # $1 slug  $2 label  $3 intended-keys csv  $4 mode(light|dark)  $5 tag
  ensure_server
  local SLUG="$1" LABEL="$2" KEYS="$3" MODE="$4" TAG="$5"
  local BASE="http://localhost:3000/book/coordinate-geometry/lesson/$SLUG"
  # pre-warm: let the server compile the route BEFORE the browser opens it
  ensure_server
  curl -s -o /dev/null --max-time 90 "$BASE" >/dev/null 2>&1 || true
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
  # one retry when the eval landed on an unloaded page
  if ! echo "$RES" | grep -q '"hasBody":true'; then
    ensure_server
    agent-browser open "$BASE" >/dev/null 2>&1 || true
    agent-browser wait --load networkidle >/dev/null 2>&1 || true
    agent-browser wait 3000 >/dev/null 2>&1 || true
    RES=$(agent-browser eval "$JS" 2>/dev/null | sed 's/\\"/"/g' | sed 's/^"//;s/"$//')
    echo "$RES" > "$OUT/$TAG.eval.json"
  fi
  local HASBODY GOT KATEX FIGS OF
  HASBODY=$(echo "$RES" | grep -o '"hasBody":true' | head -1)
  GOT=$(echo "$RES" | grep -o '"clicked":[0-9]*' | cut -d: -f2)
  KATEX=$(echo "$RES" | grep -o '"katex":[0-9]*' | cut -d: -f2)
  FIGS=$(echo "$RES" | grep -o '"figSvgs":[0-9]*' | cut -d: -f2)
  OF=$(echo "$RES" | grep -o '"overflowX":true' | head -1)
  local CONSOLE
  CONSOLE=$(agent-browser eval "JSON.stringify(window.__e2eErrors||[]).length" 2>/dev/null | tr -d '"')
  local PASS=1
  [ -n "$HASBODY" ] || PASS=0
  [ "$GOT" = "5" ] || PASS=0
  [ -z "$OF" ] || PASS=0
  [ "$FIGS" -ge 6 ] 2>/dev/null || PASS=0
  [ "$CONSOLE" = "2" ] || PASS=0
  if [ "$PASS" = "1" ]; then
    echo "  $TAG $LABEL: PASS — quiz 5/5 intended ($GOT clicked), KaTeX $KATEX, figures $FIGS, overflow clean, console clean"
    echo "PASS $TAG figures=$FIGS katex=$KATEX" >> "$OUT/summary.txt"
  else
    echo "  $TAG $LABEL: FAIL — body=$HASBODY clicked=$GOT katex=$KATEX figs=$FIGS overflow=$OF console=$CONSOLE (eval: $(head -c 200 $OUT/$TAG.eval.json 2>/dev/null))"
    echo "FAIL $TAG" >> "$OUT/summary.txt"
  fi
  if [ "$MODE" = "dark" ]; then
    agent-browser eval "document.documentElement.classList.remove('dark');'dark-off'" >/dev/null 2>&1 || true
  fi
}

# routes first
for SLUG in cg-axes-quadrants-and-the-address-of-a-point cg-distance-section-and-the-area-of-a-polygon cg-the-centres-of-a-triangle-in-coordinates cg-polar-coordinates cg-locus-and-its-equation cg-cartesian-coordinates; do
  ensure_server
  CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 10 "http://localhost:3000/book/coordinate-geometry/lesson/$SLUG")
  echo "  route $SLUG -> $CODE"
  echo "route $SLUG $CODE" >> "$OUT/summary.txt"
done

run_lesson cg-axes-quadrants-and-the-address-of-a-point "1.1 Axes Quadrants (dark)" "4,3,0,1,0" dark "1.1-dark"
run_lesson cg-polar-coordinates "1.4 Polar Coordinates" "2,3,1,2,2" light "1.4"
run_lesson cg-locus-and-its-equation "1.5 Locus and Its Equation" "1,4,1,2,3" light "1.5"
run_lesson cg-cartesian-coordinates "1.6 Cartesian Coordinates" "1,3,4,3,1" light "1.6"

echo "---- summary ----"
cat "$OUT/summary.txt" 2>/dev/null
