#!/usr/bin/env bash
# e2e-fm-84.sh — figures lane run 35 E2E for fm-triangles-and-the-angle-sum:
# desktop 1280 (light + dark) + mobile 390 (light); quiz live on the pinned
# keys [1,2,1,1,2]; 9 SVG figures (3 body + 6 solution); KaTeX 0; overflow;
# console-error capture. Usage: bash scripts/e2e-fm-84.sh
set -u
BASE=http://localhost:3000/book/foundation-mathematics/lesson/fm-triangles-and-the-angle-sum
OUT=/tmp/e2e-fm84
mkdir -p "$OUT"
PAGE_JS=$(cat /home/z/my-project/scripts/e2e-fm-84.page.js)
FAILS=0

run_mode () {  # $1 label  $2 width  $3 dark(1/0)
  bash /home/z/my-project/scripts/selfheal.sh "/book/foundation-mathematics/lesson/fm-triangles-and-the-angle-sum" >/dev/null 2>&1 || true
  agent-browser set viewport "$2" 900 >/dev/null 2>&1
  agent-browser open "$BASE" >/dev/null 2>&1
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 1500 >/dev/null 2>&1 || true
  agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'" >/dev/null 2>&1
  if [ "$3" = "1" ]; then
    agent-browser eval "document.documentElement.classList.add('dark');'on'" >/dev/null 2>&1
    agent-browser wait 600 >/dev/null 2>&1 || true
  fi
  # phase 1: click quiz picks + expand solutions (React state updates async)
  agent-browser eval "$PAGE_JS" > "$OUT/$1.json" 2>"$OUT/$1.err"
  agent-browser wait 1800 >/dev/null 2>&1 || true
  # phase 2: post-render probe — figures, score, overflow, console
  agent-browser eval "window.scrollTo(0, document.body.scrollHeight); 'bottom'" >/dev/null 2>&1
  agent-browser wait 1200 >/dev/null 2>&1 || true
  agent-browser eval "JSON.stringify({svgCount:document.querySelectorAll('.lesson-body figure svg').length,svgAria:Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure svg')).filter(function(s){return s.getAttribute('aria-label')}).length,svgZero:Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure svg')).filter(function(s){var b=s.getBoundingClientRect();return b.width<10||b.height<10}).length,score:(document.body.textContent.match(/You scored[^·]*/g)||[]).slice(0,1),errs:(window.__e2eErrors||[]).length,ovf:document.documentElement.scrollWidth-window.innerWidth,dark:document.documentElement.classList.contains('dark')})" > "$OUT/$1.b.json" 2>"$OUT/$1.b.err"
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
    P((b.score||[]).join('').includes('5/5'),'quiz scored 5/5 live on keys [1,2,1,1,2] ('+JSON.stringify(b.score||[])+')');
    P(d.showButtons===13,'solutions: 13 Show solution buttons expanded (got '+d.showButtons+')');
    P(b.svgCount===9,'figures: 9 SVGs mounted (got '+b.svgCount+')');
    P(b.svgZero===0,'figures: no zero-box SVGs (got '+b.svgZero+')');
    P(b.svgAria===9,'figures: 9 aria-labelled SVGs (got '+b.svgAria+')');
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
