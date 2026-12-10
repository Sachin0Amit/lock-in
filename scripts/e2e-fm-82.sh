#!/usr/bin/env bash
# e2e-fm-82.sh — figures lane run 33 E2E for fm-angles-and-their-measurement:
# desktop 1280 (light + dark) + mobile 390 (light); quiz live on the pinned
# keys [1,1,0,2,2]; 8 SVG figures + raster naturalWidth; KaTeX 0; overflow;
# console-error capture. Usage: bash scripts/e2e-fm-82.sh
set -u
BASE=http://localhost:3000/book/foundation-mathematics/lesson/fm-angles-and-their-measurement
OUT=/tmp/e2e-fm82
mkdir -p "$OUT"
PAGE_JS=$(cat /home/z/my-project/scripts/e2e-fm-82.page.js)
FAILS=0

run_mode () {  # $1 label  $2 width  $3 dark(1/0)
  bash /home/z/my-project/scripts/selfheal.sh "/book/foundation-mathematics/lesson/fm-angles-and-their-measurement" >/dev/null
  agent-browser set viewport "$2" 900 >/dev/null 2>&1
  agent-browser open "$BASE" >/dev/null 2>&1
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 1200 >/dev/null 2>&1 || true
  agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'" >/dev/null 2>&1
  if [ "$3" = "1" ]; then
    agent-browser eval "document.documentElement.classList.add('dark');'on'" >/dev/null 2>&1
    agent-browser wait 600 >/dev/null 2>&1 || true
  fi
  # phase 1: click quiz picks + expand solutions (React state updates async)
  agent-browser eval "$PAGE_JS" > "$OUT/$1.json" 2>"$OUT/$1.err"
  agent-browser wait 1500 >/dev/null 2>&1 || true
  # phase 2: post-render probe — figures, raster, score, overflow, console
  for probe in 1 2 3; do
    agent-browser eval "var im=Array.prototype.slice.call(document.querySelectorAll('.lesson-body img')).find(function(i){return /angle-witnesses/.test(i.getAttribute('src')||'')}); if(im){im.scrollIntoView({block:'center'});} 'aimed'" >/dev/null 2>&1
    agent-browser wait 1400 >/dev/null 2>&1 || true
    NW=$(agent-browser eval "JSON.stringify((Array.prototype.slice.call(document.querySelectorAll('.lesson-body img')).find(function(im){return /angle-witnesses/.test(im.getAttribute('src')||'')})||{naturalWidth:0}).naturalWidth)" 2>/dev/null | tr -d '"')
    [ "$NW" != "0" ] && break
    agent-browser wait 1500 >/dev/null 2>&1 || true
  done
  agent-browser eval "JSON.stringify({svgCount:document.querySelectorAll('.lesson-body figure svg').length,svgAria:Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure svg')).filter(function(s){return s.getAttribute('aria-label')}).length,svgZero:Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure svg')).filter(function(s){var b=s.getBoundingClientRect();return b.width<10||b.height<10}).length,imgs:Array.prototype.slice.call(document.querySelectorAll('.lesson-body img')).map(function(im){return {src:im.getAttribute('src'),nw:im.naturalWidth}}),score:(document.body.textContent.match(/You scored[^·]*/g)||[]).slice(0,1),errs:(window.__e2eErrors||[]).length,ovf:document.documentElement.scrollWidth-window.innerWidth,dark:document.documentElement.classList.contains('dark')})" > "$OUT/$1.b.json" 2>"$OUT/$1.b.err"
  echo "== $1 ($2px, dark=$3) =="
  node -e "
    const fs=require('fs');
    const parse=(p)=>{let raw=fs.readFileSync(p,'utf8').trim();let d=JSON.parse(raw);if(typeof d==='string')d=JSON.parse(d);return d};
    let d, b, out=[];
    try { d=parse('$OUT/$1.json'); } catch(e) { console.log('PARSEFAIL'); process.exit(2); }
    try { b=parse('$OUT/$1.b.json'); } catch(e) { b={}; }
    const P=(c,m)=>out.push((c?'PASS':'FAIL')+' '+m);
    P(d.hasBody,'lesson body mounted');
    P(d.quizClicked===5,'quiz: 5 intended picks clicked (got '+d.quizClicked+')');
    P((b.score||[]).join('').includes('5/5'),'quiz scored 5/5 live ('+JSON.stringify(b.score||[])+')');
    P(d.showButtons===12,'solutions: 12 Show solution buttons expanded (got '+d.showButtons+')');
    P(b.svgCount===8,'figures: 8 SVGs mounted (got '+b.svgCount+')');
    P(b.svgZero===0,'figures: no zero-box SVGs (got '+b.svgZero+')');
    P(b.svgAria===8,'figures: 8 aria-labelled SVGs (got '+b.svgAria+')');
    const im=(b.imgs||[]).find(x=>/angle-witnesses/.test(x.src||''));
    P(!!im && im.nw>0,'raster loads in context (naturalWidth '+(im?im.nw:'none')+')');
    P(d.katexNodes>0 && d.katexErrors===0,'KaTeX renders, 0 errors ('+d.katexNodes+' nodes, '+d.katexErrors+' errors)');
    P((b.ovf||0)<=0,'no horizontal overflow (ovf '+(b.ovf||0)+'px)');
    P((b.errs||0)===0,'console clean of app errors ('+(b.errs||0)+')');
    P($3===0 ? true : b.dark===true, 'dark class applied ('+b.dark+')');
    console.log(out.map(function(l){return (l.startsWith('PASS')?'1':'0')+' '+l.slice(5)}).join('\n'));
  " > "$OUT/$1.res"
  while IFS= read -r line; do
    flag="${line%% *}"
    if [ "$flag" = "1" ]; then echo "  PASS ${line#* }"; else FAILS=$((FAILS+1)); echo "  FAIL ${line#* }"; fi
  done < "$OUT/$1.res"
}

run_mode desktop-light 1280 0
run_mode desktop-dark  1280 1
run_mode mobile-light   390  0
echo "== E2E done: $FAILS failing checks =="
[ "$FAILS" = "0" ] && echo "E2E GREEN" || echo "E2E RED"
