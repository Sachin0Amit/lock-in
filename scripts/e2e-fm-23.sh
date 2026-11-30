#!/usr/bin/env bash
# e2e-fm-23.sh — figures-lane run 6 E2E for FM lesson 2.3
# (fm-multiplication-repeated-addition): desktop 1280 + mobile 390 + dark-mode,
# quiz 5/5, 2 body figures + orchard-array raster at load, 8 SVGs after
# solutions expand, KaTeX + console-error capture.
set -u
BASE=http://localhost:3000/book/foundation-mathematics/lesson/fm-multiplication-repeated-addition
OUT=/tmp/e2e-fm23
mkdir -p "$OUT"
PAGE_JS=$(cat /home/z/my-project/scripts/e2e-fm-23.page.js)
run_checks () {  # $1 = label
  agent-browser open "$BASE" >/dev/null 2>&1
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 1200 >/dev/null 2>&1 || true
  agent-browser reload >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 1200 >/dev/null 2>&1 || true
  agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'"
  agent-browser eval "$PAGE_JS" > "$OUT/$1.json" 2>"$OUT/$1.err"
  agent-browser wait 900 >/dev/null 2>&1 || true
  agent-browser eval "JSON.stringify({scoreText:(document.body.textContent.match(/You scored[^·]*/g)||[]).slice(0,1),solPills:Array.prototype.slice.call(document.querySelectorAll('span')).filter(function(s){return s.textContent.trim()==='Sol.';}).length,consoleErrors:(window.__e2eErrors||[]).length,figsTotal:document.querySelectorAll('figure svg').length,figsVB:(function(){var c={};Array.prototype.slice.call(document.querySelectorAll('figure svg')).forEach(function(x){var v=x.getAttribute('viewBox')||'';c[v]=(c[v]||0)+1});return c})()})" > "$OUT/$1.score" 2>"$OUT/$1.score.err"

  node -e "
    const fs=require('fs');
    const parse=(p)=>{let raw=fs.readFileSync(p,'utf8').trim();let d=JSON.parse(raw);if(typeof d==='string')d=JSON.parse(d);return d};
    let d;try{d=parse('$OUT/$1.json')}catch(e){console.log('RAW:',fs.readFileSync('$OUT/$1.json','utf8').slice(0,400));process.exit(0)}
    let sc={};try{sc=parse('$OUT/$1.score')}catch(e){}
    const pass=(c,m)=>console.log((c?'  PASS ':'  FAIL ')+m);
    let fails=0;
    const f=(c,m)=>{pass(c,m);if(!c)fails++};
    f(d.hasBody,'lesson body');
    f(d.figureCount===2,'2 body figures at load (got '+d.figureCount+')');
    f(d.hasNL && d.hasSeatMap,'number line + partial-product seat map present');
    f(d.bodyArias===true,'both body figures carry honest aria-labels');
    f(d.rasterLoaded===true,'orchard-array raster loads (naturalWidth>0)');
    f(d.captionHasOrange===true,'run-6 caption fix live (orange-marked landing dot)');
    f(d.katexNodes>50,'KaTeX nodes > 50 (got '+d.katexNodes+')');
    f(d.katexErrors===0,'KaTeX errors 0');
    f(d.dollarInText===0,'no raw \$ in prose');
    f(d.rawDollarInSvg===0,'no raw \$ in SVG');
    f(d.quizClicked===5,'quiz 5/5 clicked');
    f(/scored\s*5\s*\/\s*5/.test((sc.scoreText||[]).join('')),'quiz scored 5/5: '+((sc.scoreText||[]).join('')||'(none)'));
    f(d.showButtons===8,'8 exercise show-solution buttons (got '+d.showButtons+')');
    f((sc.figsTotal||0)===8,'8 figures after solutions expand (got '+sc.figsTotal+')');
    f(sc.figsVB && sc.figsVB['0 0 760 300']===1 && sc.figsVB['0 0 760 410']===1 && sc.figsVB['0 0 860 306']===1 && sc.figsVB['0 0 860 340']===1 && sc.figsVB['0 0 860 480']===1 && sc.figsVB['0 0 860 300']===1 && sc.figsVB['0 0 860 320']===1 && sc.figsVB['0 0 860 470']===1,'viewBox ladder 760x300+410 + 306/340/480/300/320/470 (got '+JSON.stringify(sc.figsVB)+')');
    f(!d.hOverflow,'no horizontal overflow (scroll '+d.docScrollW+' vs view '+d.innerWidth+')');
    f(!d.crashText,'no crash text');
    f((sc.consoleErrors||0)===0,'console errors 0 (got '+sc.consoleErrors+')');
    console.log((fails===0?'  ALL PASS ':'  '+fails+' FAILS ')+ '($1)');
    process.exit(fails===0?0:1);
  "
}

echo "== desktop 1280 =="
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
run_checks desktop
# screenshot: the orchard raster + first new solution figure
agent-browser eval "var i=[].slice.call(document.querySelectorAll('.lesson-body img')).find(function(x){return /orchard-array/.test(x.getAttribute('src')||'')});i.scrollIntoView({block:'center'});'ok'" >/dev/null 2>&1
agent-browser wait 500 >/dev/null 2>&1 || true
agent-browser screenshot "$OUT/raster-1280.png" >/dev/null 2>&1
agent-browser eval "var s=[].slice.call(document.querySelectorAll('figure svg')).find(function(x){return (x.getAttribute('viewBox')||'')==='0 0 860 306'});s.scrollIntoView({block:'center'});'ok'" >/dev/null 2>&1
agent-browser wait 500 >/dev/null 2>&1 || true
agent-browser screenshot "$OUT/l1q1-1280.png" >/dev/null 2>&1

echo "== dark mode 1280 (raster + first solution figure) =="
agent-browser eval "document.documentElement.classList.add('dark');'dark-on'" >/dev/null 2>&1
agent-browser eval "var i=[].slice.call(document.querySelectorAll('.lesson-body img')).find(function(x){return /orchard-array/.test(x.getAttribute('src')||'')});i.scrollIntoView({block:'center'});'ok'" >/dev/null 2>&1
agent-browser wait 500 >/dev/null 2>&1 || true
agent-browser screenshot "$OUT/raster-dark-1280.png" >/dev/null 2>&1
agent-browser eval "var s=[].slice.call(document.querySelectorAll('figure svg')).find(function(x){return (x.getAttribute('viewBox')||'')==='0 0 860 306'});s.scrollIntoView({block:'center'});'ok'" >/dev/null 2>&1
agent-browser wait 500 >/dev/null 2>&1 || true
agent-browser screenshot "$OUT/l1q1-dark-1280.png" >/dev/null 2>&1
agent-browser eval "document.documentElement.classList.remove('dark');'light-off'" >/dev/null 2>&1

echo "== mobile 390 =="
agent-browser set viewport 390 844 >/dev/null 2>&1 || true
run_checks mobile
agent-browser eval "var i=[].slice.call(document.querySelectorAll('.lesson-body img')).find(function(x){return /orchard-array/.test(x.getAttribute('src')||'')});i.scrollIntoView({block:'center'});'ok'" >/dev/null 2>&1
agent-browser wait 500 >/dev/null 2>&1 || true
agent-browser screenshot "$OUT/raster-390.png" >/dev/null 2>&1

echo "== done — outputs in $OUT =="
