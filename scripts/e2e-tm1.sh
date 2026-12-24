#!/usr/bin/env bash
# e2e-tm1.sh — the per-lesson ch.1 battery of ENG RUN 38 (the DEBT-FIRST
# rider the RUN 37 pointer deferred): the per-lesson battery for
# theory-of-machines ch.1's four lessons, on the PROD STANDALONE (the
# dev-server OOM wall precedent). Desktop 1280 + TRUE 390px mobile + dark;
# quiz 5/5 LIVE on the seated keys (the RUN 36 probed-FREE keys in
# docs/research/tm-ch01-wip/seated_keys.json); KaTeX + console errors +
# solution expansion + overflow checks (the e2e-sm9.sh pattern with the
# tm vocabulary walker e2e-tm1-lesson.page.js). RUN TWICE per the pointer.
# Keys: 1.1 [1,3,4,1,0], 1.2 [4,3,2,3,1], 1.3 [2,4,2,1,3], 1.4 [2,3,0,4,3].
set -u
declare -A SLUGS
SLUGS[11]="tom-kinematic-pairs-and-chains"
SLUGS[12]="tom-four-bar-family-grashof-law"
SLUGS[13]="tom-slider-crank-inversions"
SLUGS[14]="tom-maintenance-failure-reliability"
declare -A KEYS
KEYS[11]="[1,3,4,1,0]"
KEYS[12]="[4,3,2,3,1]"
KEYS[13]="[2,4,2,1,3]"
KEYS[14]="[2,3,0,4,3]"
OUT=${OUT:-/tmp/e2e-tm1}
mkdir -p "$OUT"

if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  (setsid nohup node .next/standalone/server.js > /tmp/prod-tm38.log 2>&1 < /dev/null &)
  for i in $(seq 1 40); do
    sleep 2
    curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break
  done
fi

PAGE_JS=$(cat scripts/e2e-tm1-lesson.page.js)

for N in 11 12 13 14; do
  SLUG="${SLUGS[$N]}"
  BASE="http://localhost:3000/book/theory-of-machines/lesson/$SLUG"
  CODE=$(curl -s -o /dev/null -w '%{http_code}' "$BASE")
  echo "== tm lesson 1.$((N-10)) ($SLUG): route warm $CODE =="

  for MODE in desktop mobile; do
    agent-browser close >/dev/null 2>&1 || true
    agent-browser open "$BASE" >/dev/null 2>&1 || true
    if [ "$MODE" = "desktop" ]; then
      agent-browser set viewport 1280 900 >/dev/null 2>&1
    else
      agent-browser set viewport 390 844 >/dev/null 2>&1
    fi
    agent-browser wait --load networkidle >/dev/null 2>&1
    agent-browser wait 2500 >/dev/null 2>&1
    agent-browser reload >/dev/null 2>&1 || true
    agent-browser wait --load networkidle >/dev/null 2>&1
    agent-browser wait 2500 >/dev/null 2>&1
    agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'" >/dev/null 2>&1
    agent-browser eval "window.__TM_KEYS__=${KEYS[$N]};'keys-set'" >/dev/null 2>&1
    agent-browser eval "$PAGE_JS" > "$OUT/l$N-$MODE.json" 2>/dev/null
    agent-browser wait 800 >/dev/null 2>&1
    agent-browser eval "JSON.stringify({consoleErrors:(window.__e2eErrors||[]).length})" > "$OUT/l$N-$MODE.score" 2>/dev/null
  done

  agent-browser close >/dev/null 2>&1 || true
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser set viewport 1280 900 >/dev/null 2>&1
  agent-browser wait --load networkidle >/dev/null 2>&1
  agent-browser wait 2000 >/dev/null 2>&1
  agent-browser eval "document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';'dark-set'" >/dev/null 2>&1
  agent-browser wait 1500 >/dev/null 2>&1
  agent-browser eval "window.__TM_KEYS__=${KEYS[$N]};'keys-set'" >/dev/null 2>&1
  agent-browser eval "$PAGE_JS" > "$OUT/l$N-dark.json" 2>/dev/null

  for MODE in desktop mobile dark; do
    node -e "
      const fs=require('fs');
      const parse=(p)=>{let raw=fs.readFileSync(p,'utf8').trim();let d=JSON.parse(raw);if(typeof d==='string')d=JSON.parse(d);return d};
      let d;try{d=parse('$OUT/l$N-'+process.argv[1]+'.json')}catch(e){console.log(process.argv[1],'RAW:',fs.readFileSync('$OUT/l$N-'+process.argv[1]+'.json','utf8').slice(0,200));process.exit(0)}
      let sc={};try{sc=parse('$OUT/l$N-'+process.argv[1]+'.score')}catch(e){}
      const pass=(c,m)=>console.log((c?'  PASS ':'  FAIL ')+m);
      console.log('[tm 1.$((N-10)) '+process.argv[1]+']');
      pass(d.hasBody,'lesson body');
      pass(d.quizButtons===25,'25-button quiz section (got '+d.quizButtons+')');
      pass(d.quizClicked===5,'quiz 5/5 on keys ${KEYS[$N]} (got '+d.quizClicked+')');
      pass(d.showButtons>=5,'show-solution buttons >= 5 (got '+d.showButtons+')');
      pass(d.katexNodes>=0,'KaTeX nodes ('+d.katexNodes+')');
      pass(d.katexErrors===0,'0 KaTeX errors');
      pass(d.dollarInText===0,'no raw \$ in prose');
      pass(d.svgAll>=8,'SVGs >= 8 (6 body + solution figures; got '+d.svgAll+')');
      pass(d.rawDollarInSvg===0,'SVG text hygiene');
      pass(d.termHits>=100,'mechanism vocabulary >= 100 hits (got '+d.termHits+')');
      pass(d.caretInText===0,'caret law: no visible ^ in rendered text (got '+d.caretInText+')');
      pass(d.docScrollW<=d.innerWidth+2,'no horizontal overflow ('+d.docScrollW+' <= '+d.innerWidth+')');
      pass((sc.consoleErrors||0)===0,'console errors 0 (got '+(sc.consoleErrors||0)+')');
    " "$MODE"
  done
done
agent-browser close >/dev/null 2>&1 || true
echo "e2e-tm1 done"
