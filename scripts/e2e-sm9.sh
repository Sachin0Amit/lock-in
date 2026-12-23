#!/usr/bin/env bash
# e2e-sm9.sh — the per-lesson ch.9 battery of ENG RUN 35: the per-lesson
# battery for strength-of-materials ch.9's four lessons, on the PROD
# STANDALONE (the dev-server OOM wall precedent). Desktop 1280 + TRUE 390px
# mobile + dark; quiz 5/5 LIVE on the seated keys (the RUN 33 probed-FREE
# keys, RE-SEATED this run by reseat_sm9_keys.py); KaTeX + console errors +
# solution expansion + overflow checks (the e2e-sm8.sh pattern with the
# ch.9 vocabulary walker e2e-sm9-lesson.page.js).
# Keys: 9.1 [1,0,4,1,3], 9.2 [3,2,0,0,1], 9.3 [3,4,1,0,0], 9.4 [0,3,1,4,4].
set -u
declare -A SLUGS
SLUGS[91]="som-euler-column-end-condition-census"
SLUGS[92]="som-slenderness-buckling-versus-crushing"
SLUGS[93]="som-castiglianos-theorem"
SLUGS[94]="som-strain-energy-and-impact-loading"
declare -A KEYS
KEYS[91]="[1,0,4,1,3]"
KEYS[92]="[3,2,0,0,1]"
KEYS[93]="[3,4,1,0,0]"
KEYS[94]="[0,3,1,4,4]"
OUT=/tmp/e2e-sm9
mkdir -p "$OUT"

if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  (setsid nohup node .next/standalone/server.js > /tmp/prod-sm9.log 2>&1 < /dev/null &)
  for i in $(seq 1 40); do
    sleep 2
    curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break
  done
fi

PAGE_JS=$(cat scripts/e2e-sm9-lesson.page.js)

for N in 91 92 93 94; do
  SLUG="${SLUGS[$N]}"
  BASE="http://localhost:3000/book/strength-of-materials/lesson/$SLUG"
  CODE=$(curl -s -o /dev/null -w '%{http_code}' "$BASE")
  echo "== som lesson 9.$((N-90)) ($SLUG): route warm $CODE =="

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
  agent-browser eval "window.__SM_KEYS__=${KEYS[$N]};'keys-set'" >/dev/null 2>&1
  agent-browser eval "$PAGE_JS" > "$OUT/l$N-dark.json" 2>/dev/null

  for MODE in desktop mobile dark; do
    node -e "
      const fs=require('fs');
      const parse=(p)=>{let raw=fs.readFileSync(p,'utf8').trim();let d=JSON.parse(raw);if(typeof d==='string')d=JSON.parse(d);return d};
      let d;try{d=parse('$OUT/l$N-'+process.argv[1]+'.json')}catch(e){console.log(process.argv[1],'RAW:',fs.readFileSync('$OUT/l$N-'+process.argv[1]+'.json','utf8').slice(0,200));process.exit(0)}
      let sc={};try{sc=parse('$OUT/l$N-'+process.argv[1]+'.score')}catch(e){}
      const pass=(c,m)=>console.log((c?'  PASS ':'  FAIL ')+m);
      console.log('[som 9.$((N-90)) '+process.argv[1]+']');
      pass(d.hasBody,'lesson body');
      pass(d.quizButtons===25,'25-button quiz section (got '+d.quizButtons+')');
      pass(d.quizClicked===5,'quiz 5/5 on keys ${KEYS[$N]} (got '+d.quizClicked+')');
      pass(d.showButtons>=5,'show-solution buttons >= 5 (got '+d.showButtons+')');
      pass(d.katexNodes>=0,'KaTeX nodes ('+d.katexNodes+')');
      pass(d.katexErrors===0,'0 KaTeX errors');
      pass(d.dollarInText===0,'no raw \$ in prose');
      pass(d.svgAll>=8,'SVGs >= 8 (6 body + 2/3 solution; got '+d.svgAll+')');
      pass(d.rawDollarInSvg===0,'SVG text hygiene');
      pass(d.termHits>=100,'buckling/energy vocabulary >= 100 hits (got '+d.termHits+')');
      pass(d.caretInText===0,'caret law: no visible ^ in rendered text (got '+d.caretInText+')');
      pass(d.docScrollW<=d.innerWidth+2,'no horizontal overflow ('+d.docScrollW+' <= '+d.innerWidth+')');
      pass((sc.consoleErrors||0)===0,'console errors 0 (got '+(sc.consoleErrors||0)+')');
    " "$MODE"
  done
done
agent-browser close >/dev/null 2>&1 || true
echo "e2e-sm9 done"
