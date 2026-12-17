#!/usr/bin/env bash
# e2e-ans32.sh — run 48 E2E for ans lesson 3.2: desktop 1280 + mobile 390 + dark;
# quiz keys [0,1,0,0,0]; 6 SVG figures + 1 raster; KaTeX; console errors; overflow.
set -u
SLUG="ans-converting-between-bases"
PAGE_JS=$(cat "$(dirname "$0")/e2e-ans32.page.js")
BASE=http://localhost:3000/book/arithmetic-and-number-systems/lesson/$SLUG
OUT=/tmp/e2e-ans32
mkdir -p "$OUT"

run_view () {
  local TAG="$1" W="$2" H="$3"
  agent-browser set viewport "$W" "$H" >/dev/null 2>&1 || true
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  if [ "$TAG" = "dark" ]; then
    agent-browser eval "document.documentElement.classList.add('dark'); 'on'" >/dev/null 2>&1
    agent-browser wait 700 >/dev/null 2>&1 || true
  fi
  agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'" >/dev/null 2>&1
  agent-browser eval "$PAGE_JS" > "$OUT/$TAG.json" 2>"$OUT/$TAG.err"
  agent-browser wait 1800 >/dev/null 2>&1 || true
  agent-browser eval "JSON.stringify({svgCount2: document.querySelectorAll('figure svg').length, scoreText2: (document.body.textContent.match(/You scored[^·]*/g) || []).slice(0, 1), katexErrors2: document.querySelectorAll('.katex-error').length, overflow2: document.documentElement.scrollWidth > window.innerWidth + 1})" > "$OUT/$TAG.re" 2>"$OUT/$TAG.re.err"
  agent-browser wait 1200 >/dev/null 2>&1 || true
  agent-browser eval "JSON.stringify({consoleErrors:(window.__e2eErrors||[]).length, errHead: (window.__e2eErrors||[]).slice(0,2)})" > "$OUT/$TAG.console" 2>/dev/null
  node -e "
    const fs=require('fs');
    const parse=(p)=>{let raw=fs.readFileSync(p,'utf8').trim();let d=raw?JSON.parse(raw):null;if(typeof d==='string')d=JSON.parse(d);return d};
    let d,c,re;
    try{d=parse('$OUT/$TAG.json')}catch(e){console.log('$TAG PARSE FAIL');process.exit(0)}
    try{c=parse('$OUT/$TAG.console')}catch(e){c={consoleErrors:'?'}}
    try{re=parse('$OUT/$TAG.re')}catch(e){re={}}
    const svgN = re.svgCount2 !== undefined ? re.svgCount2 : d.svgCount;
    const score = (re.scoreText2 && re.scoreText2[0]) || (d.scoreText && d.scoreText[0]) || '';
    const expSvg=6, expShow=14;
    const ok = d.hasBody && d.hasQuiz && d.quizClicked===5 && /5\s*\/\s*5|5 of 5/.test(score)
      && d.katexErrors===0 && (re.katexErrors2===undefined ? true : re.katexErrors2===0) && svgN>=expSvg && d.rasterOk && d.rawDollarInSvg===0
      && d.showButtons===expShow && !d.overflow && !re.overflow2;
    console.log('$TAG: quiz='+d.quizClicked+'/5 score='+JSON.stringify(score)+' svg='+svgN+' raster='+d.rasterOk+' katex='+d.katexNodes+' katexErr='+d.katexErrors+'/'+(re.katexErrors2===undefined?'-':re.katexErrors2)+' showBtns='+d.showButtons+' rawDollarSvg='+d.rawDollarInSvg+' overflow='+d.overflow+'/'+(re.overflow2===undefined?'-':re.overflow2)+' consoleErr='+c.consoleErrors+'  => '+(ok?'PASS':'FAIL'));
  "
}

run_view desktop 1280 900
run_view mobile 390 844
run_view dark 1280 900
