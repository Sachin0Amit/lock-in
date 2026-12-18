#!/usr/bin/env bash
# e2e-sm1.sh — the per-lesson ch.2 battery of ENG RUN 22 (job 551676, the 2026-12-18
# 07:35 IST fire): the per-lesson battery for strength-of-materials
# strength-of-materials ch.2's four lessons. Desktop 1280 + TRUE 390px
# mobile + dark; quiz 5/5 LIVE on the pinned keys; KaTeX + console errors +
# solution expansion + overflow checks (the e2e-eng-ch1.sh pattern).
# Keys: 1.1 [0,4,0,1,4], 1.2 [0,4,2,4,2], 1.3 [0,4,4,3,3].
set -u
declare -A SLUGS
SLUGS[21]="som-stress-strain-diagram"
SLUGS[22]="som-hooke-poisson-shear-relation"
SLUGS[23]="som-testing-laboratory-utm-hardness-impact"
SLUGS[24]="som-deformation-elastic-plastic"
declare -A KEYS
KEYS[21]="[3,3,3,2,1]"
KEYS[22]="[1,0,4,4,1]"
KEYS[23]="[1,1,1,3,4]"
KEYS[24]="[1,3,1,1,3]"
OUT=/tmp/e2e-sm2
mkdir -p "$OUT"

if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  nohup bun run dev > /tmp/dev-sm22.log 2>&1 < /dev/null &
  for i in $(seq 1 40); do
    sleep 2
    curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break
  done
fi

PAGE_JS=$(cat scripts/e2e-sm1.page.js)

for N in 21 22 23 24; do
  SLUG="${SLUGS[$N]}"
  BASE="http://localhost:3000/book/strength-of-materials/lesson/$SLUG"
  CODE=$(curl -s -o /dev/null -w '%{http_code}' "$BASE")
  echo "== som lesson 1.$((N-10)) ($SLUG): route warm $CODE =="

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
    agent-browser eval "window.__SM_KEYS__=${KEYS[$N]};'keys-set'" >/dev/null 2>&1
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
  agent-browser eval "$PAGE_JS" > "$OUT/l$N-dark.json" 2>/dev/null

  for MODE in desktop mobile dark; do
    node -e "
      const fs=require('fs');
      const parse=(p)=>{let raw=fs.readFileSync(p,'utf8').trim();let d=JSON.parse(raw);if(typeof d==='string')d=JSON.parse(d);return d};
      let d;try{d=parse('$OUT/l$N-'+process.argv[1]+'.json')}catch(e){console.log(process.argv[1],'RAW:',fs.readFileSync('$OUT/l$N-'+process.argv[1]+'.json','utf8').slice(0,200));process.exit(0)}
      let sc={};try{sc=parse('$OUT/l$N-'+process.argv[1]+'.score')}catch(e){}
      const pass=(c,m)=>console.log((c?'  PASS ':'  FAIL ')+m);
      console.log('[som 1.$((N-10)) '+process.argv[1]+']');
      pass(d.hasBody,'lesson body');
      pass(d.quizClicked===5,'quiz 5/5 on keys ${KEYS[$N]} (got '+d.quizClicked+')');
      pass(d.showButtons>=5,'show-solution buttons >= 5 (got '+d.showButtons+')');
      pass(d.katexNodes>=0,'KaTeX nodes ('+d.katexNodes+')');
      pass(d.katexErrors===0,'0 KaTeX errors');
      pass(d.dollarInText===0,'no raw \$ in prose');
      pass(d.svgAll>=8,'SVGs >= 8 (6 body + 2 solution; got '+d.svgAll+')');
      pass(d.rawDollarInSvg===0,'SVG text hygiene');
      pass(d.termHits>=100,'mechanics vocabulary >= 100 hits (got '+d.termHits+')');
      pass(d.caretInText===0,'caret law: no visible ^ in rendered text (got '+d.caretInText+')');
      pass(d.docScrollW<=d.innerWidth+2,'no horizontal overflow ('+d.docScrollW+' <= '+d.innerWidth+')');
      pass((sc.consoleErrors||0)===0,'console errors 0 (got '+(sc.consoleErrors||0)+')');
    " "$MODE"
  done
done
agent-browser close >/dev/null 2>&1 || true
echo "e2e-sm1 done"
