#!/usr/bin/env bash
# e2e-anat4.sh — per-lesson E2E for ANATOMY chapter 4 "The Abdomen and the
# Pelvis" (the EXAM-GAP LANE RUN 22 chapter-close battery, the e2e-thermo3.sh
# pattern). Pins calibrated from the live census (2026-12-15):
#   4.1 quiz 5/5 on [1,4,0,1,2]; 4.2 [2,1,4,2,0]; 4.3 [0,2,1,2,4]; 4.4 [3,0,1,0,4]
#   body figures 4-5; body+solution >= 7; tables 1-2; show >= 15; anat chips >= 3.
set -u

run_lesson () {  # $1 label, $2 slug, $3 keys-csv, $4 katex_min, $5 fig_min, $6 svgall_min, $7 tables_min
  local LABEL="$1" SLUG="$2" KEYS="$3" KATEX_MIN="$4" FIG_MIN="$5" SVGALL_MIN="$6" TABLES_MIN="$7"
  local BASE="http://localhost:3000/book/anatomy/lesson/$SLUG"
  local OUT="/tmp/e2e-$LABEL"
  mkdir -p "$OUT"
  local PAGE_JS
  PAGE_JS=$(cat scripts/e2e-anat4.page.js | sed "s/__KEYS__/$KEYS/")

  if ! curl -s -o /dev/null --max-time 8 http://localhost:3000/ 2>/dev/null; then
    (setsid nohup bun .next/standalone/server.js > server.log 2>&1 < /dev/null &)
    for i in $(seq 1 30); do sleep 2; curl -s -o /dev/null --max-time 8 http://localhost:3000/ 2>/dev/null && break; done
  fi

  run_pass () {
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
    # the re-timed quiz-click probe: each click is its OWN eval with a fresh
    # DOM query, separated by real settle gaps (the run-23 calibration fix)
    agent-browser eval "window.__qclick=function(intended,i){var secs=Array.prototype.slice.call(document.querySelectorAll('section')).filter(function(s){return /\\d+ question/i.test((s.querySelector('header')||{}).textContent||'')});var section=secs.filter(function(s){return s.querySelectorAll('div.px-5').length===5})[0]||secs[secs.length-1];if(!section)return 0;var allButtons=Array.prototype.slice.call(section.querySelectorAll('button')).filter(function(b){return !/retake/i.test(b.textContent||'')&&b.isConnected});var groups={};Array.prototype.forEach.call(allButtons,function(b){var wrap=b.closest('div.px-5');var key=Array.prototype.indexOf.call(section.querySelectorAll('div.px-5'),wrap);(groups[key]=groups[key]||[]).push(b)});var keys=Object.keys(groups).sort(function(a,b){return a-b});var btns=groups[keys[i]];var idx=intended[i]!==undefined?intended[i]:0;if(btns&&btns[idx]&&btns[idx].isConnected){btns[idx].click();return 1}return 0};window.__qclickCount=0;'installed'" >/dev/null 2>&1 || true
    local QC=0
    for ci in 0 1 2 3 4; do
      local rr
      rr=$(agent-browser eval "window.__qclick([$KEYS],$ci)" 2>/dev/null | tr -d '"' || true)
      [ "$rr" = "1" ] && QC=$((QC+1))
      agent-browser wait 400 >/dev/null 2>&1 || true
    done
    agent-browser eval "window.__qclickCount=$QC;'set'" >/dev/null 2>&1 || true
    agent-browser eval "$PAGE_JS" > "$OUT/$1.json" 2>"$OUT/$1.err"
    agent-browser wait 1800 >/dev/null 2>&1 || true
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
      pass(d.katexNodes>=$KATEX_MIN,'KaTeX nodes >= $KATEX_MIN — the live per-lesson census (got '+d.katexNodes+')');
      pass(d.katexErrors===0,'KaTeX errors 0 (got '+d.katexErrors+')');
      pass(d.dollarInText===0,'raw \$ in text 0 (got '+d.dollarInText+')');
      pass(d.svgCount>=$FIG_MIN,'body figures rendered >= $FIG_MIN (got '+d.svgCount+')');
      pass(d.svgAll>=$SVGALL_MIN,'body + SOLUTION figures >= $SVGALL_MIN (got '+d.svgAll+')');
      pass(d.rawDollarInSvg===0,'no raw LaTeX in SVG text (got '+d.rawDollarInSvg+')');
      pass(d.tables>=$TABLES_MIN,'teaching tables present >= $TABLES_MIN (got '+d.tables+')');
      pass(d.termHits>=150,'lesson vocabulary present ('+d.termHits+' hits)');
      pass(d.anatChips>=3,'anatomy book nav/prereq chips >= 3 (got '+d.anatChips+')');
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

run_lesson "anat-41" "anat-the-wall-and-the-hernia-craft" "1,4,0,1,2" 1 4 7 1
run_lesson "anat-42" "anat-the-peritoneal-reflections-named" "2,1,4,2,0" 2 4 7 1
run_lesson "anat-43" "anat-the-retroperitoneal-register-held" "0,2,1,2,4" 2 4 7 1
run_lesson "anat-44" "anat-the-femoral-triangle-and-the-lower-limb-core" "3,0,1,0,4" 2 4 7 1
echo "e2e-anat4 complete."
