#!/usr/bin/env bash
# e2e-wh-ch4.sh — E2E for WORLD HISTORY ch.4's four lessons — HSS RUN 7.
# 4.1 'The Indian Ocean World' (key [1,3,2,0,1]), 4.2 'The Trans-Saharan
# Caravans' (key [2,0,1,3,2]), 4.3 'Goods, Technologies, Religions in
# Motion' (key [3,2,3,1,0]), 4.4 'The Land and Sea Route Comparison'
# (key [0,1,3,2,0]). Desktop 1280 + TRUE 390px mobile (agent-browser set
# viewport — the open --viewport flag is known broken) + dark mode; quiz
# interactivity + KaTeX + console errors + solution expansion + overflow
# checks. On the e2e-wh-ch3.sh pattern.
set -u
declare -A SLUGS
SLUGS[41]="wh-indian-ocean-world"
SLUGS[42]="wh-trans-saharan-caravans"
SLUGS[43]="wh-goods-technologies-religions-in-motion"
SLUGS[44]="wh-land-and-sea-route-comparison"
declare -A KEYS
KEYS[41]="[1,3,2,0,1]"
KEYS[42]="[2,0,1,3,2]"
KEYS[43]="[3,2,3,1,0]"
KEYS[44]="[0,1,3,2,0]"
OUT=/tmp/e2e-wh-ch4
mkdir -p "$OUT"

# one-shell server guard (the sandbox reaps the dev server between calls)
if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  nohup bun run dev > /tmp/dev.log 2>&1 < /dev/null &
  for i in $(seq 1 40); do
    sleep 2
    curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break
  done
fi

for N in 41 42 43 44; do
  SLUG="${SLUGS[$N]}"
  PAGE_JS=$(cat "scripts/e2e-wh-$N.page.js")
  BASE="http://localhost:3000/book/world-history/lesson/$SLUG"
  CODE=$(curl -s -o /dev/null -w '%{http_code}' "$BASE")
  echo "== lesson 4.$((N-40)) ($SLUG): route warm $CODE =="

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
    agent-browser eval "$PAGE_JS" > "$OUT/l$N-$MODE.json" 2>/dev/null
    agent-browser wait 800 >/dev/null 2>&1
    agent-browser eval "JSON.stringify({consoleErrors:(window.__e2eErrors||[]).length})" > "$OUT/l$N-$MODE.score" 2>/dev/null
  done

  # dark mode probe (desktop)
  agent-browser close >/dev/null 2>&1 || true
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser set viewport 1280 900 >/dev/null 2>&1
  agent-browser wait --load networkidle >/dev/null 2>&1
  agent-browser wait 2000 >/dev/null 2>&1
  agent-browser eval "document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';'dark-set'" >/dev/null 2>&1
  agent-browser wait 1500 >/dev/null 2>&1
  agent-browser eval "$PAGE_JS" > "$OUT/l$N-dark.json" 2>/dev/null

  for MODE in desktop mobile dark; do
    node -e "
      const fs=require('fs');
      const parse=(p)=>{let raw=fs.readFileSync(p,'utf8').trim();let d=JSON.parse(raw);if(typeof d==='string')d=JSON.parse(d);return d};
      let d;try{d=parse('$OUT/l$N-'+process.argv[1]+'.json')}catch(e){console.log(process.argv[1],'RAW:',fs.readFileSync('$OUT/l$N-'+process.argv[1]+'.json','utf8').slice(0,200));process.exit(0)}
      let sc={};try{sc=parse('$OUT/l$N-'+process.argv[1]+'.score')}catch(e){}
      const pass=(c,m)=>console.log((c?'  PASS ':'  FAIL ')+m);
      console.log('[4.$((N-40)) '+process.argv[1]+']');
      pass(d.hasBody,'lesson body');
      pass(d.quizClicked===5,'quiz 5/5 on keys ${KEYS[$N]} (got '+d.quizClicked+')');
      pass(d.showButtons>=15,'show-solution buttons >= 15 (got '+d.showButtons+')');
      pass(d.katexNodes>0,'KaTeX renders ('+d.katexNodes+' nodes)');
      pass(d.katexErrors===0,'0 KaTeX errors');
      pass(d.dollarInText===0,'no raw \$ in prose');
      pass(d.svgAll>=7,'SVGs >= 7 (4 body + 3 solution; got '+d.svgAll+')');
      pass(d.rawDollarInSvg===0,'SVG text hygiene');
      pass(d.termHits>=120,'vocabulary >= 120 hits (got '+d.termHits+')');
      pass(d.docScrollW<=d.innerWidth+2,'no horizontal overflow ('+d.docScrollW+' <= '+d.innerWidth+')');
      pass((sc.consoleErrors||0)===0,'console errors 0 (got '+(sc.consoleErrors||0)+')');
    " "$MODE"
  done
done
agent-browser close >/dev/null 2>&1 || true
echo "e2e-wh-ch4 done"
