#!/usr/bin/env bash
# e2e-fm-14.sh — figures-lane run-14 E2E for FM lesson 4.1
# (fm-idea-of-a-fraction): desktop 1280 + mobile 390 + dark-mode,
# quiz interactivity + KaTeX + console-error capture.
set -u
BASE=http://localhost:3000/book/foundation-mathematics/lesson/fm-idea-of-a-fraction
OUT=/tmp/e2e-fm14
mkdir -p "$OUT"
PAGE_JS=$(cat /home/z/my-project/scripts/e2e-fm-14.page.js)

run_checks () {  # $1 = label
  agent-browser open "$BASE" >/dev/null 2>&1
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 1200 >/dev/null 2>&1 || true
  agent-browser reload >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 1200 >/dev/null 2>&1 || true
  agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'"
  agent-browser eval "$PAGE_JS" > "$OUT/$1.json" 2>"$OUT/$1.err"
  agent-browser wait 800 >/dev/null 2>&1 || true
  agent-browser eval "JSON.stringify({scoreText:(document.body.textContent.match(/You scored[^·]*/g)||[]).slice(0,1),consoleErrors:(window.__e2eErrors||[]).length,figs2:(function(){var c={};Array.prototype.slice.call(document.querySelectorAll('figure svg')).forEach(function(x){var v=x.getAttribute('viewBox')||'';c[v]=(c[v]||0)+1});return c})(),figs2total:document.querySelectorAll('figure svg').length})" > "$OUT/$1.score" 2>"$OUT/$1.score.err"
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
    f((sc.figs2total||0)===8,'8 figures after solutions expand (got '+sc.figs2total+')');
    f(sc.figs2 && sc.figs2['0 0 760 300']===1 && sc.figs2['0 0 760 190']===1,'body figures: number-line 760x300 + egyptian bar 760x190 (got '+JSON.stringify(sc.figs2)+')');
    f(sc.figs2 && sc.figs2['0 0 760 240']===2,'solution wardrobe bins + mediant squeeze both 760x240 (got '+JSON.stringify(sc.figs2)+')');
    f(sc.figs2 && sc.figs2['0 0 760 215']===1 && sc.figs2['0 0 760 205']===2 && sc.figs2['0 0 760 262']===1,'solution fifths line + shares/twentienths bars + grid (got '+JSON.stringify(sc.figs2)+')');
    f(d.rasterLoaded===true,'scribe raster loads (naturalWidth>0, src '+String(d.rasterSrc).slice(0,60)+')');
    f(d.hasNL && d.hasBar,'number-line + egyptian-bar figures present');
    if(d.nlLines!==undefined){
      f(d.nlLines===21,'nl: 21 lines (2 axes + 12 ticks + magnifier, got '+d.nlLines+')');
      f(d.nlTexts===22,'nl: 22 text nodes (got '+d.nlTexts+')');
      f(d.nlCircles===3,'nl: 3 dots (got '+d.nlCircles+')');
      f(d.nlDots==='250,490,535','nl: dots at 3/4 (250), 7/4 top (490), 7/4 bottom (535)');
      f(d.nlQuarterLabels==='1/4,1/2,3/4,5/4,3/2','nl: quarter labels 1/4..3/2 (got '+d.nlQuarterLabels+')');
      f(d.nlEighthLabels==='9/8,5/4,11/8,3/2,13/8,7/4,15/8','nl: eighth labels 9/8..15/8 (got '+d.nlEighthLabels+')');
      f(d.nlAria===true,'nl: aria-label');
    }
    if(d.barLines!==undefined){
      f(d.barLines===10,'bar: 10 lines (5 bracket strokes + 5 dividers, got '+d.barLines+')');
      f(d.barRects===6,'bar: 6 rects (1 outline + 5 shaded, got '+d.barRects+')');
      f(d.barTexts===10,'bar: 10 text nodes (got '+d.barTexts+')');
      f(d.barCellLabels==='1/6,1/6,1/6,1/6,1/6,1/6','bar: six 1/6 cell labels (got '+d.barCellLabels+')');
      f(d.barAria===true,'bar: aria-label');
    }
    f(d.katexNodes>50,'KaTeX nodes > 50 (got '+d.katexNodes+')');
    f(d.katexErrors===0,'KaTeX errors 0');
    f(d.dollarInText===0,'no raw \$ in prose');
    f(d.rawDollarInSvg===0,'no raw \$ in SVG');
    f(d.quizClicked===5,'quiz 5/5 clicked');
    f(/scored\s*5\s*\/\s*5/.test((sc.scoreText||[]).join('')),'quiz scored 5/5: '+((sc.scoreText||[]).join('')||'(none)'));
    f(d.showButtons===10,'solutions expanded: 10 exercise pills (got '+d.showButtons+')');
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
agent-browser eval "var s=[].slice.call(document.querySelectorAll('figure svg')).find(function(x){return (x.getAttribute('viewBox')||'')==='0 0 760 300'});if(s)s.scrollIntoView({block:'center'});'ok'" >/dev/null 2>&1
agent-browser wait 500 >/dev/null 2>&1 || true
agent-browser screenshot "$OUT/nl-1280.png" >/dev/null 2>&1
agent-browser eval "var s=[].slice.call(document.querySelectorAll('figure svg')).find(function(x){return (x.getAttribute('viewBox')||'')==='0 0 760 190'});if(s)s.scrollIntoView({block:'center'});'ok'" >/dev/null 2>&1
agent-browser wait 500 >/dev/null 2>&1 || true
agent-browser screenshot "$OUT/bar-1280.png" >/dev/null 2>&1

echo "== dark mode 1280 (both body figures) =="
agent-browser eval "document.documentElement.classList.add('dark');'dark-on'" >/dev/null 2>&1
agent-browser eval "var s=[].slice.call(document.querySelectorAll('figure svg')).find(function(x){return (x.getAttribute('viewBox')||'')==='0 0 760 300'});if(s)s.scrollIntoView({block:'center'});'ok'" >/dev/null 2>&1
agent-browser wait 500 >/dev/null 2>&1 || true
agent-browser screenshot "$OUT/nl-dark-1280.png" >/dev/null 2>&1
agent-browser eval "var s=[].slice.call(document.querySelectorAll('figure svg')).find(function(x){return (x.getAttribute('viewBox')||'')==='0 0 760 190'});if(s)s.scrollIntoView({block:'center'});'ok'" >/dev/null 2>&1
agent-browser wait 500 >/dev/null 2>&1 || true
agent-browser screenshot "$OUT/bar-dark-1280.png" >/dev/null 2>&1
agent-browser eval "document.documentElement.classList.remove('dark');'dark-off'" >/dev/null 2>&1

echo "== mobile 390 =="
agent-browser set viewport 390 844 >/dev/null 2>&1 || true
run_checks mobile
agent-browser eval "var s=[].slice.call(document.querySelectorAll('figure svg')).find(function(x){return (x.getAttribute('viewBox')||'')==='0 0 760 300'});if(s)s.scrollIntoView({block:'center'});'ok'" >/dev/null 2>&1
agent-browser wait 500 >/dev/null 2>&1 || true
agent-browser screenshot "$OUT/nl-390.png" >/dev/null 2>&1
agent-browser eval "var s=[].slice.call(document.querySelectorAll('figure svg')).find(function(x){return (x.getAttribute('viewBox')||'')==='0 0 760 190'});if(s)s.scrollIntoView({block:'center'});'ok'" >/dev/null 2>&1
agent-browser wait 500 >/dev/null 2>&1 || true
agent-browser screenshot "$OUT/bar-390.png" >/dev/null 2>&1

echo "== done — outputs in $OUT =="
