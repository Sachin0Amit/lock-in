#!/usr/bin/env bash
# e2e-al-41.sh — per-lesson E2E for Elementary Algebra lesson 4.1 (common
# factors and grouping): desktop 1280 + mobile 390 + dark-mode, quiz keys
# 0/1/0/0/2, KaTeX, console errors, expanded-figure census (7 SVGs + 1 raster).
# COMPACT MODE: the sandbox reaps background processes within ~60s, so each
# invocation takes ONE mode (desktop|mobile|dark) and runs a single fast
# browser pass (~25s) inside the window. `all` runs the three passes.
set -u
BASE=http://localhost:3000/book/elementary-algebra/lesson/al-common-factors-and-grouping
OUT=/tmp/e2e-al41
mkdir -p "$OUT"
PAGE_JS=$(cat /home/z/my-project/scripts/e2e-al-41.page.js)

ensure_up() {
  if curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then return 0; fi
  pkill -f "bun run dev" 2>/dev/null || true
  sleep 2
  (setsid nohup bun run dev > dev.log 2>&1 &)
  for _i in $(seq 1 30); do
    sleep 2
    _c=$(curl -s -o /dev/null -w "%{http_code}" --max-time 3 http://localhost:3000/ 2>/dev/null)
    [ "$_c" = "200" ] && return 0
  done
  return 1
}

run_checks () {  # $1 = label
  LESSON_PATH='al-common-factors-and-grouping'
  nav_ok() {
    local LOC
    LOC=$(agent-browser eval "location.pathname" 2>/dev/null | tr -d '"' || true)
    printf '%s' "$LOC" | grep -q "$LESSON_PATH"
  }
  ensure_up || { echo "  FAIL server never came up"; return 1; }
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  if ! nav_ok; then
    agent-browser eval "location.assign('$BASE');'nav'" >/dev/null 2>&1 || true
    agent-browser wait --load networkidle >/dev/null 2>&1 || true
    agent-browser wait 2000 >/dev/null 2>&1 || true
  fi
  if ! nav_ok; then
    echo "  FAIL navigation (still on $(agent-browser eval "location.pathname" 2>/dev/null))"
    return 1
  fi
  agent-browser wait 2500 >/dev/null 2>&1 || true
  agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'"
  agent-browser eval "$PAGE_JS" > "$OUT/$1.json" 2>"$OUT/$1.err"
  agent-browser wait 1200 >/dev/null 2>&1 || true
  agent-browser eval "var _im=Array.prototype.slice.call(document.querySelectorAll('figure img'))[0]; if(_im){_im.scrollIntoView({block:'center'});'scrolled'}else{'no-img'}" >/dev/null 2>&1 || true
  agent-browser wait 3500 >/dev/null 2>&1 || true
  agent-browser eval "JSON.stringify({scoreText:(document.body.textContent.match(/You scored[^·]*/g)||[]).slice(0,1),solPills:Array.prototype.slice.call(document.querySelectorAll('span')).filter(function(s){return s.textContent.trim()==='Sol.';}).length,consoleErrors:(window.__e2eErrors||[]).length,svgAfterExpand:Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function(x){return !x.closest('.katex');}).length,imgsAfterExpand:Array.prototype.slice.call(document.querySelectorAll('figure img')).filter(function(i){return i.naturalWidth>0;}).length})" > "$OUT/$1.score" 2>"$OUT/$1.score.err"
  node -e "
    const fs=require('fs');
    const parse=(p)=>{let raw=fs.readFileSync(p,'utf8').trim();let d=JSON.parse(raw);if(typeof d==='string')d=JSON.parse(d);return d};
    let d;try{d=parse('$OUT/$1.json')}catch(e){console.log('  FAIL page eval empty (server died mid-pass?)');process.exit(0)}
    let sc={};try{sc=parse('$OUT/$1.score')}catch(e){}
    const pass=(c,m)=>console.log((c?'  PASS ':'  FAIL ')+m);
    pass(d.hasBody,'lesson body');
    pass(d.quizClicked===5,'quiz: 5 answers clicked on intended keys (got '+d.quizClicked+')');
    pass(d.showButtons>=1,'show-solution buttons present ('+d.showButtons+')');
    pass(d.katexNodes>60,'KaTeX nodes > 60 (got '+d.katexNodes+')');
    pass(d.katexErrors===0,'KaTeX errors 0 (got '+d.katexErrors+')');
    pass(d.dollarInText===0,'raw \$ in text 0 (got '+d.dollarInText+')');
    pass((sc.svgAfterExpand||0)===7,'7 SVGs rendered after expansion (got '+sc.svgAfterExpand+')');
    pass((sc.imgsAfterExpand||0)>=1,'raster image rendered naturalWidth>0 (got '+sc.imgsAfterExpand+')');
    pass(d.rawDollarInSvg===0,'no raw LaTeX in SVG text (got '+d.rawDollarInSvg+')');
    pass(d.tables===1,'1 table (got '+d.tables+')');
    pass(d.termHits>=8,'terms present ('+d.termHits+' hits)');
    pass(d.prereqChips>=2,'prerequisite chips, authored = 2 (got '+d.prereqChips+')');
    pass(d.docScrollW<=d.innerWidth+1,'no horizontal overflow ('+d.docScrollW+' vs '+d.innerWidth+')');
    if(sc.scoreText) pass(/5\/5/.test(sc.scoreText[0]),'quiz scored 5/5 live ('+sc.scoreText[0]+')');
    pass(sc.solPills>=14,'Sol. pills >= 14 after expansion (got '+sc.solPills+')');
    pass((sc.consoleErrors||0)===0,'console errors 0 (got '+sc.consoleErrors+')');
  "
}

MODE="${1:-all}"

if [ "$MODE" = "desktop" ] || [ "$MODE" = "all" ]; then
echo "== DESKTOP 1280 =="
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
run_checks desktop
agent-browser screenshot "$OUT/desktop.png" >/dev/null 2>&1 || true
fi

if [ "$MODE" = "mobile" ] || [ "$MODE" = "all" ]; then
echo "== MOBILE 390 =="
agent-browser set viewport 390 844 >/dev/null 2>&1 || true
run_checks mobile
agent-browser screenshot "$OUT/mobile.png" >/dev/null 2>&1 || true
fi

if [ "$MODE" = "dark" ] || [ "$MODE" = "all" ]; then
echo "== DARK MODE (1280) =="
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
run_checks dark
agent-browser eval "document.documentElement.classList.add('dark');'dark-on'" >/dev/null 2>&1 || true
agent-browser wait 1200 >/dev/null 2>&1 || true
agent-browser screenshot "$OUT/dark.png" >/dev/null 2>&1 || true
agent-browser eval "document.documentElement.classList.remove('dark');'dark-off'" >/dev/null 2>&1 || true
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
fi
echo "DONE e2e-al-41 $MODE"
