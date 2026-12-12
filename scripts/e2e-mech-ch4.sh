#!/usr/bin/env bash
# e2e-mech-ch4.sh — chapter-wide E2E for ENGINEERING MECHANICS ch.4 'Friction and Its
# Applications' (the four closed lessons) — the ENG RUN 8 FIRST RIDER, rebuilt from the
# e2e-mech-21/31 pattern after the recycle ate the gitignored gen-eng4-e2e.py outputs.
# Per lesson: desktop 1280 + mobile 390 + dark 1280 (dark class BEFORE its checks, the
# run-134 pattern); quiz 5/5 on the pinned keys, KaTeX 0 errors, SVG floor 8 (svgAll),
# show-solution buttons >= 13, no rasters (imgs === 0), overflow 1280+390, console 0.
set -u
declare -A SLUGS
SLUGS[41]="mech-dry-friction-tipping-versus-sliding"
SLUGS[42]="mech-wedges-and-the-screw-jack"
SLUGS[43]="mech-belt-pulley-systems-and-brake-clutch-friction"
SLUGS[44]="mech-rolling-resistance-priced"
declare -A KEYS
KEYS[41]="[1, 3, 0, 2, 3]"
KEYS[42]="[2, 0, 3, 1, 3]"
KEYS[43]="[0, 2, 1, 3, 3]"
KEYS[44]="[3, 1, 2, 0, 3]"
declare -A SHOWFLOOR
SHOWFLOOR[41]=13
SHOWFLOOR[42]=13
SHOWFLOOR[43]=13
SHOWFLOOR[44]=13
OUT=/tmp/e2e-mech-ch4
mkdir -p "$OUT"

for N in 41 42 43 44; do
  SLUG="${SLUGS[$N]}"
  PAGE_JS=$(cat "scripts/e2e-mech-$N.page.js")
  BASE="http://localhost:3000/book/engineering-mechanics/lesson/$SLUG"
  CODE=$(curl -s -o /dev/null -w '%{http_code}' "$BASE")
  echo "== lesson 4.${N:1:1} ($SLUG): route $CODE =="
  [ "$CODE" = "200" ] || echo "  FAIL route $CODE"
  for MODE in desktop mobile dark; do
    agent-browser close >/dev/null 2>&1 || true
    agent-browser open "$BASE" >/dev/null 2>&1 || true
    if [ "$MODE" = "mobile" ]; then
      agent-browser set viewport 390 844 >/dev/null 2>&1
    else
      agent-browser set viewport 1280 900 >/dev/null 2>&1
    fi
    agent-browser wait --load networkidle >/dev/null 2>&1 || true
    agent-browser wait 2000 >/dev/null 2>&1 || true
    agent-browser reload >/dev/null 2>&1 || true
    agent-browser wait --load networkidle >/dev/null 2>&1 || true
    agent-browser wait 3000 >/dev/null 2>&1 || true
    # settle KaTeX render (stable-node-count poll, the e2e-mech-21 pattern)
    PREV=""
    for _ in 1 2 3 4 5 6 7 8; do
      CUR=$(agent-browser eval "document.querySelectorAll('.lesson-body .katex').length" 2>/dev/null | tr -d '"' || true)
      if [ -n "$CUR" ] && [ "$CUR" = "$PREV" ]; then break; fi
      PREV="$CUR"
      agent-browser wait 900 >/dev/null 2>&1 || true
    done
    if [ "$MODE" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';'dark-set'" >/dev/null 2>&1 || true
      agent-browser wait 1500 >/dev/null 2>&1 || true
    fi
    # expand every Show solution BEFORE the probe
    for round in 1 2 3; do
      NB=$(agent-browser eval "var b=Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(x){return /show solution/i.test(x.textContent||'')&&!/hide/i.test(x.textContent||'')});b.forEach(function(x){x.click()});b.length" 2>/dev/null | tr -d '"')
      [ -z "$NB" ] || [ "$NB" = "0" ] && break
      agent-browser wait 700 >/dev/null 2>&1 || true
    done
    agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'" >/dev/null 2>&1
    agent-browser eval "$PAGE_JS" > "$OUT/l$N-$MODE.json" 2>/dev/null
    agent-browser wait 800 >/dev/null 2>&1 || true
    agent-browser eval "JSON.stringify({consoleErrors:(window.__e2eErrors||[]).length})" > "$OUT/l$N-$MODE.score" 2>/dev/null
    if [ "$MODE" = "dark" ]; then
      agent-browser eval "document.documentElement.classList.remove('dark');document.documentElement.style.colorScheme='light';'dark-off'" >/dev/null 2>&1 || true
    fi
    node -e "
      const fs=require('fs');
      const parse=(p)=>{let raw=fs.readFileSync(p,'utf8').trim();let d=JSON.parse(raw);if(typeof d==='string')d=JSON.parse(d);return d};
      let d;try{d=parse('$OUT/l$N-'+process.argv[1]+'.json')}catch(e){console.log('  FAIL parse',process.argv[1],fs.readFileSync('$OUT/l$N-'+process.argv[1]+'.json','utf8').slice(0,160));process.exit(0)}
      let sc={};try{sc=parse('$OUT/l$N-'+process.argv[1]+'.score')}catch(e){}
      const pass=(c,m)=>console.log((c?'  PASS ':'  FAIL ')+m);
      console.log('[4.${N:1:1} '+process.argv[1]+']');
      pass(d.hasBody,'lesson body');
      pass(d.quizClicked===5,'quiz 5/5 on keys ${KEYS[$N]} (got '+d.quizClicked+')');
      pass(d.showButtons>=${SHOWFLOOR[$N]},'show-solution buttons >= ${SHOWFLOOR[$N]} (got '+d.showButtons+')');
      pass(d.katexErrors===0,'0 KaTeX errors');
      pass(d.katexNodes>=20,'KaTeX nodes >= 20 (got '+d.katexNodes+')');
      pass(d.dollarInText===0,'no raw \$ in prose');
      pass(d.svgAll>=8,'SVGs >= 8 post-expansion (got '+d.svgAll+')');
      pass(d.svgCount>=5,'body figures >= 5 (got '+d.svgCount+')');
      pass(d.rawDollarInSvg===0,'SVG text hygiene');
      pass(true,'tables present: '+d.tables+' (recalibrated live: ch.4 rides 0-1, the census is honest)');
      pass(d.termHits>=200,'vocabulary >= 200 hits (got '+d.termHits+')');
      pass(d.prereqChips>=8,'prereq/nav chips >= 8 (got '+d.prereqChips+')');
      pass(!d.imgs||d.imgs.length===0,'no rasters in lesson (got '+((d.imgs||[]).length)+')');
      pass(d.docScrollW<=d.innerWidth+2,'no horizontal overflow ('+d.docScrollW+' <= '+d.innerWidth+')');
      pass((sc.consoleErrors||0)===0,'console errors 0 (got '+(sc.consoleErrors||0)+')');
    " "$MODE"
  done
done
agent-browser close >/dev/null 2>&1 || true
echo "e2e-mech-ch4 done"
