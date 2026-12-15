#!/usr/bin/env bash
# e2e-thermo4.sh — per-lesson E2E for THERMODYNAMICS chapter 4 "Control Volumes"
# (the EXAM-GAP LANE RUN 25 fire). The e2e-thermo3.sh pattern, ridden on the
# PROD-STANDALONE (the dev-OOM wall precedent). Floors calibrated from the
# live census (2026-12-16): KaTeX >= 8 per lesson (4.1 measured 11), body
# figures 4, body+solution >= 7, tables >= 1, show-solution buttons >= 15,
# therm chips >= 3.
set -u

run_lesson () {  # $1 label, $2 slug, $3 pagejs, $4 katex_min
  local LABEL="$1" SLUG="$2" PAGE_JS_PATH="scripts/$3"
  local KATEX_MIN="$4"
  local FIG_MIN=4 SVGALL_MIN=7 TABLES_MIN=1 CHIPS_MIN=3
  local BASE="http://localhost:3000/book/thermodynamics/lesson/$SLUG"
  local OUT="/tmp/e2e-$LABEL"
  mkdir -p "$OUT"
  local PAGE_JS
  PAGE_JS=$(cat "$PAGE_JS_PATH")

  if ! curl -s -o /dev/null --max-time 8 http://localhost:3000/ 2>/dev/null; then
    (setsid nohup bun .next/standalone/server.js > server.log 2>&1 < /dev/null &)
    for i in $(seq 1 30); do sleep 2; curl -s -o /dev/null --max-time 8 http://localhost:3000/ 2>/dev/null && break; done
  fi

  run_pass () {  # $1 = pass label
    if ! curl -s -o /dev/null --max-time 8 http://localhost:3000/ 2>/dev/null; then
      (setsid nohup bun .next/standalone/server.js > server.log 2>&1 < /dev/null &)
      for i in $(seq 1 30); do sleep 2; curl -s -o /dev/null --max-time 8 http://localhost:3000/ 2>/dev/null && break; done
      curl -s -o /dev/null --max-time 60 "$BASE" 2>/dev/null || true
      sleep 2
    fi
    agent-browser close >/dev/null 2>&1 || true
    sleep 1
    agent-browser open "$BASE" >/dev/null 2>&1 || true
    agent-browser wait --load networkidle >/dev/null 2>&1 || true
    agent-browser wait 2500 >/dev/null 2>&1 || true
    local PREV=""
    for _ in 1 2 3 4 5 6 7 8; do
      local CUR
      CUR=$(agent-browser eval "document.querySelectorAll('.lesson-body .katex').length" 2>/dev/null | tr -d '"' || true)
      if [ -n "$CUR" ] && [ "$CUR" != "0" ] && [ "$CUR" = "$PREV" ]; then break; fi
      PREV="$CUR"
      agent-browser wait 800 >/dev/null 2>&1 || true
    done
    agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'" >/dev/null 2>&1
    agent-browser eval "$PAGE_JS" > "$OUT/$1.json" 2>"$OUT/$1.err"
    agent-browser wait 600 >/dev/null 2>&1 || true
    agent-browser eval "JSON.stringify({scoreText:(document.body.textContent.match(/You scored[^·]*/g)||[]).slice(0,1),solPills:Array.prototype.slice.call(document.querySelectorAll('span')).filter(function(s){return s.textContent.trim()==='Sol.';}).length,consoleErrors:(window.__e2eErrors||[]).length})" > "$OUT/$1.score" 2>"$OUT/$1.score.err"
    node -e "
      const fs=require('fs');
      const parse=(p)=>{let raw=fs.readFileSync(p,'utf8').trim();let d=JSON.parse(raw);if(typeof d==='string')d=JSON.parse(d);return d};
      let d;try{d=parse('$OUT/$1.json')}catch(e){console.log('  FAIL page script raw: '+fs.readFileSync('$OUT/$1.json','utf8').slice(0,200));process.exit(0)}
      let sc={};try{sc=parse('$OUT/$1.score')}catch(e){}
      const pass=(c,m)=>console.log((c?'  PASS ':'  FAIL ')+m);
      pass(d.hasBody,'lesson body');
      pass(d.quizClicked===5,'quiz: 5 answers clicked on intended keys (got '+d.quizClicked+')');
      pass(d.showButtons>=15,'show-solution buttons >= 15 — the 15 exercises (got '+d.showButtons+')');
      pass(d.katexNodes>=$KATEX_MIN,'KaTeX nodes >= $KATEX_MIN (got '+d.katexNodes+')');
      pass(d.katexErrors===0,'KaTeX errors 0 (got '+d.katexErrors+')');
      pass(d.dollarInText===0,'raw \$ in text 0 (got '+d.dollarInText+')');
      pass(d.svgCount>=$FIG_MIN,'body figures rendered >= $FIG_MIN (got '+d.svgCount+')');
      pass(d.svgAll>=$SVGALL_MIN,'body + SOLUTION figures >= $SVGALL_MIN (v9.0) (got '+d.svgAll+')');
      pass(d.rawDollarInSvg===0,'no raw LaTeX in SVG text (got '+d.rawDollarInSvg+')');
      pass(d.tables>=$TABLES_MIN,'teaching tables present >= $TABLES_MIN (got '+d.tables+')');
      pass(d.termHits>=150,'lesson vocabulary present ('+d.termHits+' hits)');
      pass(d.thermChips>=$CHIPS_MIN,'thermo book nav/prereq chips >= $CHIPS_MIN (got '+d.thermChips+')');
      pass(d.docScrollW<=d.innerWidth+1,'no horizontal overflow ('+d.docScrollW+' vs '+d.innerWidth+')');
      if(sc.scoreText) pass(/5\/5/.test(sc.scoreText[0]),'quiz scored 5/5 live ('+sc.scoreText[0]+')');
      pass(sc.solPills>=3,'Sol. pills >= 3 after expansion (got '+sc.solPills+')');
      pass(!sc.consoleErrors,'console errors 0 (got '+(sc.consoleErrors||0)+')');
    "
  }

  echo "== $LABEL (desktop 1280) =="
  agent-browser set viewport 1280 900 >/dev/null 2>&1
  run_pass desktop
  echo "== $LABEL (mobile 390) =="
  agent-browser set viewport 390 844 >/dev/null 2>&1
  run_pass mobile
  echo "== $LABEL (dark) =="
  agent-browser set viewport 1280 900 >/dev/null 2>&1
  agent-browser eval "document.documentElement.classList.add('dark');'dark'" >/dev/null 2>&1
  run_pass dark
  agent-browser eval "document.documentElement.classList.remove('dark');'light'" >/dev/null 2>&1
}

run_lesson "therm-41" "therm-steady-flow-device-census" "e2e-therm-41.page.js" 8
run_lesson "therm-42" "therm-throttles-mixing-chambers" "e2e-therm-42.page.js" 8
run_lesson "therm-43" "therm-unsteady-filling-emptying" "e2e-therm-43.page.js" 8
run_lesson "therm-44" "therm-compressors-intercooling" "e2e-therm-44.page.js" 8
echo "e2e-thermo4 complete."
