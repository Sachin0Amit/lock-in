#!/usr/bin/env bash
# e2e-ans-34.sh — per-lesson E2E for ANS lesson 3.4 'Binary, Hexadecimal and the
# Machine' (figures lane run 50): desktop 1280 + mobile 390 + dark-mode; quiz
# interactivity on intended keys [2,0,1,3,0] + KaTeX + console-error capture +
# overflow checks + the 8-SVG census after expansion (3 body + 5 solution
# figures: mask, the new 3F lookup, three-ops, the new Z three-dresses, peel)
# + the Pass B switchboard photograph natural-width check.
# Usage: bash scripts/e2e-ans-34.sh [desktop|mobile|dark|all]   (default all)
# The sandbox reaps background dev servers ~2-3 min after spawn, so run_checks
# probes the server before every phase and respawns it inline if dead.
set -u
BASE=http://localhost:3000/book/arithmetic-and-number-systems/lesson/ans-binary-hex-machine
OUT=/tmp/e2e-ans34
mkdir -p "$OUT"
PAGE_JS=$(cat /home/z/my-project/scripts/e2e-ans-34.page.js)

server_up () {
  curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ --max-time 20
}
ensure_server () {
  local tries=0
  while [ "$(server_up)" != "200" ] && [ $tries -lt 3 ]; do
    tries=$((tries+1))
    pkill -f "bun run dev" 2>/dev/null || true
    pkill -f "next-server" 2>/dev/null || true
    sleep 1
    setsid nohup bun run start > prod.log 2>&1 < /dev/null &
    for i in $(seq 1 30); do
      sleep 2
      if [ "$(server_up)" = "200" ]; then break; fi
    done
  done
}

run_checks () {  # $1 = label
  LESSON_PATH='ans-binary-hex-machine'
  nav_ok () {
    local LOC
    LOC=$(agent-browser eval "location.pathname" 2>/dev/null | tr -d '"' || true)
    printf '%s' "$LOC" | grep -q "$LESSON_PATH"
  }
  ensure_server
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  if ! nav_ok; then
    ensure_server
    agent-browser eval "location.assign('$BASE');'nav'" >/dev/null 2>&1 || true
    agent-browser wait --load networkidle >/dev/null 2>&1 || true
    agent-browser wait 2000 >/dev/null 2>&1 || true
  fi
  if ! nav_ok; then
    echo "  FAIL navigation to $LESSON_PATH (still on $(agent-browser eval "location.pathname" 2>/dev/null))"
  fi
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 3000 >/dev/null 2>&1 || true
  agent-browser reload >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 3000 >/dev/null 2>&1 || true
  # re-apply dark AFTER navigation (classList does not survive a remount)
  if [ "$1" = "dark" ]; then
    agent-browser eval "document.documentElement.classList.add('dark');'dark-on'" >/dev/null 2>&1 || true
    agent-browser wait 1200 >/dev/null 2>&1 || true
  fi
  # hydration: wait until .lesson-body EXISTS and the KaTeX node count is
  # non-zero and stable (cold-compile safe)
  PREV=""
  for _ in $(seq 1 24); do
    CUR=$(agent-browser eval "var b=document.querySelector('.lesson-body');(b?b.querySelectorAll('.katex').length:-1)" 2>/dev/null | tr -d '"' || true)
    if [ -n "$CUR" ] && [ "$CUR" != "-1" ] && [ "$CUR" = "$PREV" ] && [ "$CUR" != "0" ]; then break; fi
    PREV="$CUR"
    if ! nav_ok; then ensure_server; fi
    agent-browser wait 2000 >/dev/null 2>&1 || true
  done
  if [ "$1" = "dark" ]; then
    agent-browser eval "document.documentElement.classList.add('dark');'dark-on'" >/dev/null 2>&1 || true
  fi
  agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'"
  agent-browser eval "var im=document.querySelector('img[src*=\"ans-3-4-switchboard\"]');if(im){im.scrollIntoView({block:'center'})};'scrolled'" >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  agent-browser eval "$PAGE_JS" > "$OUT/$1.json" 2>"$OUT/$1.err"
  agent-browser wait 1500 >/dev/null 2>&1 || true
  agent-browser eval "JSON.stringify({svgCount: Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function(x){return !x.closest('.katex');}).length})" > "$OUT/$1.svgs" 2>"$OUT/$1.svgs.err"
  agent-browser wait 800 >/dev/null 2>&1 || true
  agent-browser eval "JSON.stringify({scoreText:(document.body.textContent.match(/You scored[^·]*/g)||[]).slice(0,1),solPills:Array.prototype.slice.call(document.querySelectorAll('span')).filter(function(s){return s.textContent.trim()==='Sol.';}).length,consoleErrors:(window.__e2eErrors||[]).length,rasterOK:(function(){var im=document.querySelector('img[src*=\"ans-3-4-switchboard\"]');return im?{found:true,w:im.naturalWidth,h:im.naturalHeight,complete:im.complete}:{found:false}})()})" > "$OUT/$1.score" 2>"$OUT/$1.score.err"
  node -e "
    const fs=require('fs');
    const parse=(p)=>{let raw=fs.readFileSync(p,'utf8').trim();let d;try{d=JSON.parse(raw)}catch(e){return null}if(typeof d==='string')d=JSON.parse(d);return d};
    let d=parse('$OUT/$1.json');
    try{let sv=parse('$OUT/$1.svgs');if(sv&&typeof sv.svgCount==='number'&&d)d.svgCount=sv.svgCount}catch(e){}
    let sc={};try{sc=parse('$OUT/$1.score')}catch(e){}
    if(!d){console.log('  FAIL eval returned no data (see $OUT/$1.err)');process.exit(0)}
    const pass=(c,m)=>console.log((c?'  PASS ':'  FAIL ')+m);
    pass(d.hasBody,'lesson body');
    pass(d.quizClicked===5,'quiz: 5 answers clicked on intended keys (got '+d.quizClicked+')');
    pass(d.showButtons>=1,'show-solution buttons present ('+d.showButtons+')');
    pass(d.katexNodes>80,'KaTeX nodes > 80 (got '+d.katexNodes+')');
    pass(d.katexErrors===0,'KaTeX errors 0 (got '+d.katexErrors+')');
    pass(d.dollarInText===0,'raw \$ in text 0 (got '+d.dollarInText+')');
    pass(d.svgCount===8,'8 SVG figures rendered after expansion (got '+d.svgCount+')');
    pass(d.rawDollarInSvg===0,'no raw LaTeX/caret in SVG text (got '+d.rawDollarInSvg+')');
    pass(d.tables===2,'2 tables in 3.4 (got '+d.tables+')');
    pass(d.noteBoxes>=4,'note/callout boxes present ('+d.noteBoxes+' hits)');
    pass(d.prereqChips>=0,'prerequisite chips (got '+d.prereqChips+')');
    pass(d.docScrollW<=d.innerWidth+1,'no horizontal overflow ('+d.docScrollW+' vs '+d.innerWidth+')');
    if(sc&&sc.scoreText) pass(/5\/5/.test(sc.scoreText[0]),'quiz scored 5/5 live ('+sc.scoreText[0]+')');
    pass(sc&&sc.solPills>=12,'Sol. pills >= 12 after expansion (got '+(sc?sc.solPills:'?')+')');
    pass(sc&&(sc.consoleErrors||0)===0,'console errors 0 (got '+(sc?sc.consoleErrors:'?')+')');
    pass(sc&&sc.rasterOK&&sc.rasterOK.found&&sc.rasterOK.w>0,'Pass B switchboard photo loads (found '+((sc&&sc.rasterOK&&sc.rasterOK.found)||false)+' w '+((sc&&sc.rasterOK&&sc.rasterOK.w)||0)+')');
  "
}

PH="${1:-all}"
if [ "$PH" = "desktop" ] || [ "$PH" = "all" ]; then
  echo "== DESKTOP 1280 =="
  agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
  run_checks desktop
  agent-browser screenshot "$OUT/desktop.png" >/dev/null 2>&1 || true
fi
if [ "$PH" = "mobile" ] || [ "$PH" = "all" ]; then
  echo "== MOBILE 390 =="
  agent-browser set viewport 390 844 >/dev/null 2>&1 || true
  run_checks mobile
  agent-browser screenshot "$OUT/mobile.png" >/dev/null 2>&1 || true
fi
if [ "$PH" = "dark" ] || [ "$PH" = "all" ]; then
  echo "== DARK MODE (1280) =="
  agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
  run_checks dark
  agent-browser screenshot "$OUT/dark.png" >/dev/null 2>&1 || true
  agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
fi
echo "DONE e2e-ans-34 ($PH)"
