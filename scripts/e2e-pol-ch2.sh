#!/usr/bin/env bash
# e2e-pol-ch2.sh — per-lesson E2E for POLITICAL SCIENCE chapter 2 "The Concepts of Political Theory"
# (the EXAM-GAP LANE RUN 15 gate battery, on the e2e-hin-ch1.sh / e2e-stat3.sh pattern) —
# all four lessons, desktop 1280 + mobile 390 + dark-mode; quiz interactivity +
# KaTeX + console-error capture + solution-figure expansion + overflow checks +
# pinned-census presence.
# Pins calibrated from the source census (the four parts, RUN 15):
#   2.1 quiz 5/5 on key [2,2,4,0,1]; 5 body + 3 solution figures; 2 tables; 4 KaTeX spans.
#   2.2 quiz 5/5 on key [0,3,0,2,4]; 5 body + 4 solution figures; 2 tables; 0 KaTeX spans (pure prose).
#   2.3 quiz 5/5 on key [1,3,1,0,4]; 5 body + 3 solution figures; 3 tables; 5 KaTeX spans.
#   2.4 quiz 5/5 on key [4,0,2,2,3]; 5 body + 3 solution figures; 2 tables; 3 KaTeX spans.
set -u

run_lesson () {  # $1 label, $2 slug, $3 pagejs, $4 katex_min, $5 fig_min, $6 svgall_min, $7 tables_min, $8 chips_min, $9 pin_min
  local LABEL="$1" SLUG="$2" PAGE_JS_PATH="scripts/$3"
  local KATEX_MIN="$4" FIG_MIN="$5" SVGALL_MIN="$6" TABLES_MIN="$7" CHIPS_MIN="$8" PIN_MIN="$9"
  local BASE="http://localhost:3000/book/political-science/lesson/$SLUG"
  local OUT="/tmp/e2e-$LABEL"
  mkdir -p "$OUT"
  local PAGE_JS
  PAGE_JS=$(cat "$PAGE_JS_PATH")

  run_pass () {  # $1 = pass label
    agent-browser open "$BASE" >/dev/null 2>&1 || true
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
      pass(d.pinHits>=$PIN_MIN,'pinned-census terms present >= $PIN_MIN (got '+d.pinHits+')');
      pass(d.polChips>=$CHIPS_MIN,'pol book nav/prereq chips >= $CHIPS_MIN (got '+d.polChips+')');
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
  echo "== $LABEL (dark 1280) =="
  agent-browser set viewport 1280 900 >/dev/null 2>&1
  agent-browser eval "document.documentElement.classList.add('dark');'dark-on'" >/dev/null 2>&1 || true
  run_pass dark
  agent-browser eval "document.documentElement.classList.remove('dark');'dark-off'" >/dev/null 2>&1 || true
}

OUT=/tmp/e2e-pol-summary
mkdir -p "$OUT"
run_lesson pol-2-1 pol-freedom-negative-positive e2e-pol-21.page.js 4 5 8 2 1 5 | tee "$OUT/pol-2-1.txt"
run_lesson pol-2-2 pol-equality-social-justice e2e-pol-22.page.js 0 5 8 2 1 5 | tee "$OUT/pol-2-2.txt"
run_lesson pol-2-3 pol-rights-and-citizenship e2e-pol-23.page.js 4 5 8 3 1 5 | tee "$OUT/pol-2-3.txt"
run_lesson pol-2-4 pol-secularism-nationalism e2e-pol-24.page.js 2 5 8 2 1 5 | tee "$OUT/pol-2-4.txt"
echo "=== SUMMARY ==="
grep -h FAIL "$OUT"/pol-*.txt | head -30
PASS=$(grep -h "PASS " "$OUT"/pol-*.txt | wc -l)
FAILN=$(grep -h "FAIL " "$OUT"/pol-*.txt | wc -l)
echo "TOTAL: $PASS PASS / $FAILN FAIL"
