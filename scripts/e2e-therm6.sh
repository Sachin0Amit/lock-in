#!/usr/bin/env bash
# e2e-therm6.sh — per-lesson E2E for THERMODYNAMICS chapter 6 "Entropy"
# (the EXAM-GAP LANE RUN 50 chapter-close ship): all five lessons,
# desktop 1280 + mobile 390 + dark-mode; quiz interactivity on the pinned keys
# + KaTeX + console-error capture + solution-figure expansion + overflow checks.
# Floors calibrated from the seat engines (2026-12-25, all five 0-fail):
#   6.1 quiz 5/5 on keys [2,0,1,4,3]; body figures >= 5; svgAll >= 8 (5 body + 3 sol);
#   6.2 keys [4,1,0,2,3]; 6.3 [0,3,1,4,2]; 6.4 [3,0,2,1,4]; 6.5 [2,3,0,1,4]; same floors.
set -u

run_lesson () {  # $1 label, $2 slug, $3 katex_min, $4 fig_min, $5 svgall_min, $6 tables_min, $7 chips_min
  local LABEL="$1" SLUG="$2"
  local KATEX_MIN="$3" FIG_MIN="$4" SVGALL_MIN="$5" TABLES_MIN="$6" CHIPS_MIN="$7"
  local BASE="http://localhost:3000/book/thermodynamics/lesson/$SLUG"
  local OUT="/tmp/e2e-$LABEL"
  mkdir -p "$OUT"
  local PAGE_JS
  PAGE_JS=$(cat "scripts/e2e-therm6.page.js")

  if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
    setsid nohup bun .next/standalone/server.js > server.log 2>&1 &
    for i in $(seq 1 30); do
      sleep 2
      curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break
    done
  fi

  run_pass () {  # $1 = pass label (retries once if the page body misses — the sandbox browser daemons are flaky)
    for TRY in 1 2; do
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
      if grep -q '"hasBody":true' "$OUT/$1.json" 2>/dev/null; then break; fi
      [ "$TRY" = 1 ] && { agent-browser quit >/dev/null 2>&1 || true; agent-browser wait 1500 >/dev/null 2>&1 || true; }
    done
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
      pass(d.caretInSvg===0,'no caret in SVG text (superscript law) (got '+d.caretInSvg+')');
      pass(d.tables>=$TABLES_MIN,'teaching tables present >= $TABLES_MIN (got '+d.tables+')');
      pass(d.termHits>=120,'lesson vocabulary present ('+d.termHits+' hits)');
      pass(d.thermChips>=$CHIPS_MIN,'therm book nav/prereq chips >= $CHIPS_MIN (got '+d.thermChips+')');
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

# optional args: the lesson labels to run (default all five) — the sandbox
# reaper kills long background windows, so the battery can be ridden in legs.
ALL_LESSONS=(
  "therm-61 therm-entropy-earned-from-inequality 4 5 8 1 2"
  "therm-62 therm-tds-relations 4 5 8 1 2"
  "therm-63 therm-isentropic-processes-efficiency 4 5 8 1 2"
  "therm-64 therm-entropy-generation-priced 4 5 8 1 2"
  "therm-65 therm-spontaneous-processes-entropy 4 5 8 1 2"
)
WANT="$*"
for SPEC in "${ALL_LESSONS[@]}"; do
  LABEL="${SPEC%% *}"; REST="${SPEC#* }"
  if [ -n "$WANT" ]; then case " $WANT " in *" $LABEL "*) ;; *) continue ;; esac; fi
  run_lesson "$LABEL" $REST
done
echo "=== SUMMARY ==="
OUT=/tmp/e2e-therm6-summary
mkdir -p "$OUT"
echo "e2e-therm6 complete."
