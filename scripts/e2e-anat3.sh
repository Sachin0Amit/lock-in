#!/usr/bin/env bash
# e2e-anat3.sh — per-lesson E2E for ANATOMY chapter 3 "The Thorax"
# (the exam-gap lane run 17 gate battery, on the e2e-anat2.sh pattern) —
# all five lessons, desktop 1280 + mobile 390 + dark-mode; quiz
# interactivity + KaTeX + console-error capture + solution-figure expansion +
# overflow checks.
# Pins calibrated from the source census (the five parts, run 17):
#   3.1 quiz 5/5 on keys [0,0,1,4,2]; 4 body + 3 solution figures; 2 tables.
#   3.2 quiz 5/5 on keys [0,1,2,1,4]; 4 body + 3 solution figures; 2 tables.
#   3.3 quiz 5/5 on keys [0,2,4,0,3]; 5 body + 3 solution figures; 2 tables.
#   3.4 quiz 5/5 on keys [0,4,0,2,1]; 4 body + 3 solution figures; 2 tables.
#   3.5 quiz 5/5 on keys [1,0,0,3,4]; 5 body + 3 solution figures; 2 tables.
set -u

run_lesson () {  # $1 label, $2 slug, $3 pagejs, $4 katex_min, $5 fig_min, $6 svgall_min, $7 tables_min
  local LABEL="$1" SLUG="$2" PAGE_JS_PATH="scripts/$3"
  local KATEX_MIN="$4" FIG_MIN="$5" SVGALL_MIN="$6" TABLES_MIN="$7"
  local BASE="http://localhost:3000/book/anatomy/lesson/$SLUG"
  local OUT="/tmp/e2e-$LABEL"
  mkdir -p "$OUT"
  local PAGE_JS
  PAGE_JS=$(cat "$PAGE_JS_PATH")

  if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
    setsid nohup bun run dev > dev.log 2>&1 &
    for i in $(seq 1 30); do
      sleep 2
      curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break
    done
  fi

  # pre-warm: compile the route server-side before any browser open
  for w in $(seq 1 60); do
    C=$(curl -s -o /dev/null -w "%{http_code}" --max-time 60 "$BASE" 2>/dev/null || true)
    [ "$C" = "200" ] && break
    sleep 1
  done

  run_pass () {  # $1 = pass label
    agent-browser open "$BASE" >/dev/null 2>&1 || true
    agent-browser wait 1500 >/dev/null 2>&1 || true
    # hydration stability: wait until the lesson-body sections render and stay stable
    local PREVS=""
    for _ in $(seq 1 15); do
      local CURS
      CURS=$(agent-browser eval "document.querySelectorAll('.lesson-body section').length" 2>/dev/null | tr -d '"' || true)
      if [ -n "$CURS" ] && [ "$CURS" != "0" ] && [ "$CURS" = "$PREVS" ]; then break; fi
      PREVS="$CURS"
      agent-browser wait 1000 >/dev/null 2>&1 || true
    done
    agent-browser wait --load networkidle >/dev/null 2>&1 || true
    agent-browser wait 2500 >/dev/null 2>&1 || true
    local PREV=""
    for _ in 1 2 3 4 5 6 7 8; do
      local CUR
      CUR=$(agent-browser eval "document.querySelectorAll('.lesson-body .katex').length" 2>/dev/null | tr -d '"' || true)
      if [ -n "$CUR" ] && [ "$CUR" = "$PREV" ]; then break; fi
      PREV="$CUR"
      agent-browser wait 800 >/dev/null 2>&1 || true
    done
    agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'" >/dev/null 2>&1
    agent-browser eval "$PAGE_JS" > "$OUT/$1.json" 2>"$OUT/$1.err"
    agent-browser wait 1500 >/dev/null 2>&1 || true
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
      pass(d.termHits>=100,'lesson vocabulary present ('+d.termHits+' hits)');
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

run_lesson "anat-31" "anat-the-wall-and-the-intercostal-plane" "e2e-anat-31.page.js" 1 4 7 2
run_lesson "anat-32" "anat-the-pleural-recess-and-its-consequences" "e2e-anat-32.page.js" 1 4 7 2
run_lesson "anat-33" "anat-the-mediastinal-map-held" "e2e-anat-33.page.js" 1 5 8 2
run_lesson "anat-34" "anat-the-surface-anatomy-with-the-auscultation-points" "e2e-anat-34.page.js" 1 4 7 2
run_lesson "anat-35" "anat-veterinary-anatomy-four-divisions" "e2e-anat-35.page.js" 1 5 8 2
echo "e2e-anat3 complete."
