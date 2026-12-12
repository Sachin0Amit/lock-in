#!/usr/bin/env bash
# e2e-eng-ch3.sh — E2E for ENGLISH ch.3's four closed lessons — LANG RUN 8 rider.
# The scroll-prime raster teach rides every viewport (double walk + per-img
# scrollIntoView) so the lazy webp figures decode before the probe reads them.
set -u
declare -A SLUGS
SLUGS[31]="eng-modals-register"
SLUGS[32]="eng-conditional-ladder"
SLUGS[33]="eng-reported-speech-tags"
SLUGS[34]="eng-article-preposition-craft"
declare -A KEYS
KEYS[31]="[2,0,1,3,2]"
KEYS[32]="[1,3,0,2,1]"
KEYS[33]="[3,1,2,0,3]"
KEYS[34]="[0,2,3,1,0]"
OUT=/tmp/e2e-eng-ch3
mkdir -p "$OUT"
TEACH="var h=document.body.scrollHeight;for(var y=0;y<h;y+=500){window.scrollTo(0,y)};for(var y=h;y>=0;y-=500){window.scrollTo(0,y)};window.scrollTo(0,0);Array.prototype.slice.call(document.querySelectorAll('.lesson-body img')).forEach(function(i){i.scrollIntoView({block:'center'})});'primed '+h"
for N in 31 32 33 34; do
  SLUG="${SLUGS[$N]}"
  PAGE_JS=$(cat "scripts/e2e-eng-$N.page.js")
  BASE="http://localhost:3000/book/english/lesson/$SLUG"
  CODE=$(curl -s -o /dev/null -w '%{http_code}' "$BASE")
  echo "== lesson 3.$((N-30)) ($SLUG): route warm $CODE =="
  for MODE in desktop mobile; do
    agent-browser close >/dev/null 2>&1 || true
    agent-browser open "$BASE" >/dev/null 2>&1 || true
    if [ "$MODE" = "desktop" ]; then
      agent-browser set viewport 1280 900 >/dev/null 2>&1
    else
      agent-browser set viewport 390 844 >/dev/null 2>&1
    fi
    agent-browser wait --load networkidle >/dev/null 2>&1
    agent-browser wait 2000 >/dev/null 2>&1
    agent-browser reload >/dev/null 2>&1 || true
    agent-browser wait --load networkidle >/dev/null 2>&1
    agent-browser wait 2000 >/dev/null 2>&1
    # expand every Show solution BEFORE the probe (post-expansion census pins)
    for round in 1 2 3; do
      NB=$(agent-browser eval "var b=Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(x){return /show solution/i.test(x.textContent||'')&&!/hide/i.test(x.textContent||'')});b.forEach(function(x){x.click()});b.length" 2>/dev/null | tr -d '"')
      [ -z "$NB" ] || [ "$NB" = "0" ] && break
      agent-browser wait 700 >/dev/null 2>&1
    done
    agent-browser eval "$TEACH" >/dev/null 2>&1
    agent-browser wait 1200 >/dev/null 2>&1
    agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'" >/dev/null 2>&1
    agent-browser eval "$PAGE_JS" > "$OUT/l$N-$MODE.json" 2>/dev/null
    agent-browser wait 800 >/dev/null 2>&1
    agent-browser eval "JSON.stringify({consoleErrors:(window.__e2eErrors||[]).length})" > "$OUT/l$N-$MODE.score" 2>/dev/null
  done
  agent-browser close >/dev/null 2>&1 || true
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser set viewport 1280 900 >/dev/null 2>&1
  agent-browser wait --load networkidle >/dev/null 2>&1
  agent-browser wait 2000 >/dev/null 2>&1
  for round in 1 2 3; do
    NB=$(agent-browser eval "var b=Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(x){return /show solution/i.test(x.textContent||'')&&!/hide/i.test(x.textContent||'')});b.forEach(function(x){x.click()});b.length" 2>/dev/null | tr -d '"')
    [ -z "$NB" ] || [ "$NB" = "0" ] && break
    agent-browser wait 700 >/dev/null 2>&1
  done
  agent-browser eval "$TEACH" >/dev/null 2>&1
  agent-browser wait 1200 >/dev/null 2>&1
  agent-browser eval "document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';'dark-set'" >/dev/null 2>&1
  agent-browser wait 1500 >/dev/null 2>&1
  agent-browser eval "$PAGE_JS" > "$OUT/l$N-dark.json" 2>/dev/null
  for MODE in desktop mobile dark; do
    node -e "
      const fs=require('fs');
      const parse=(p)=>{let raw=fs.readFileSync(p,'utf8').trim();let d=JSON.parse(raw);if(typeof d==='string')d=JSON.parse(d);return d};
      let d;try{d=parse('$OUT/l$N-'+process.argv[1]+'.json')}catch(e){console.log('  FAIL parse',process.argv[1],fs.readFileSync('$OUT/l$N-'+process.argv[1]+'.json','utf8').slice(0,120));process.exit(0)}
      let sc={};try{sc=parse('$OUT/l$N-'+process.argv[1]+'.score')}catch(e){}
      const pass=(c,m)=>console.log((c?'  PASS ':'  FAIL ')+m);
      console.log('[3.$((N-30)) '+process.argv[1]+']');
      pass(d.hasBody,'lesson body');
      pass(d.quizClicked===5,'quiz 5/5 on keys ${KEYS[$N]} (got '+d.quizClicked+')');
      pass(d.showButtons>=15,'show/hide-solution buttons >= 15 (got '+d.showButtons+')');
      pass(d.katexErrors===0,'0 KaTeX errors');
      pass(d.katexNodes>=25,'KaTeX nodes >= 25 (got '+d.katexNodes+')');
      pass(d.dollarInText===0,'no raw $ in prose');
      pass(d.svgAll>=20,'SVGs >= 20 post-expansion (got '+d.svgAll+')');
      pass(d.rawDollarInSvg===0,'SVG text hygiene');
      pass(d.imgsOk>=1,'raster naturalWidth>0 ('+d.imgsOk+'/'+d.imgs.length+')');
      pass(d.tables>=1,'tables >= 1 (got '+d.tables+')');
      pass(d.termHits>=150,'vocabulary >= 150 hits (got '+d.termHits+')');
      pass(d.docScrollW<=d.innerWidth+2,'no horizontal overflow ('+d.docScrollW+' <= '+d.innerWidth+')');
      pass((sc.consoleErrors||0)===0,'console errors 0 (got '+(sc.consoleErrors||0)+')');
    " "$MODE"
  done
done
agent-browser close >/dev/null 2>&1 || true
echo "e2e-eng-ch3 done"
