#!/usr/bin/env bash
# e2e-geo-ch8.sh — the GEOMETRY chapter-8 E2E grid (RUN 138 debt-first rider):
# the four lessons 8.1-8.4, each with desktop 1280 + mobile 390 + dark-mode;
# quiz interactivity on the pinned keys + KaTeX + console-error capture +
# solution-figure expansion + overflow checks.
# Pins calibrated from the live DOM probe (scripts/gen-geo138-e2e.py):
# quiz 5/5 on keys [2,4,0,1,3] / [4,1,2,3,0] / [3,0,1,2,4] / [1,2,4,0,3];
# KaTeX nodes >= 120/500/640/430; body figures 9/11/11/9 + the SOLUTION
# figures (svgAll >= 33/33/33/29); tables >= 2/2/2/1; show-solution buttons
# >= 15 everywhere; vocabulary >= 250/450/300/200; prereq/nav chips
# >= 13/14/13/12; the dark pass runs with the dark class ON.
# (Thresholds travel as ARGUMENTS, not exported env: exported bash ARRAYS
# never cross the process boundary — the lesson of the first grid run.)
set -u
CODES=(81 82 83 84)
SLUGS=(geo-the-compass-and-straightedge-discipline geo-bisectors-perpendiculars-and-standard-triangles geo-tangents-and-similar-figures-by-construction geo-inscribed-circumscribed-and-the-regular-polygons)
KEYS=('2, 4, 0, 1, 3' '4, 1, 2, 3, 0' '3, 0, 1, 2, 4' '1, 2, 4, 0, 3')
KATEX_MIN=(120 500 640 430)
BODYFIG=(9 11 11 9)
SVGALL=(33 33 33 29)
TABLES=(2 2 2 1)
TERM_MIN=(250 450 300 200)
PREREQ=(13 14 13 12)

if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  setsid nohup bun run dev > dev.log 2>&1 &
  for i in $(seq 1 30); do
    sleep 2
    curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break
  done
fi

run_checks () {  # $1=theme $2=katexMin $3=bodyFig $4=svgAll $5=tables $6=termMin $7=prereq
  local THEME="$1" KMIN="$2" BF="$3" SV="$4" TB="$5" TM="$6" PQ="$7"
  local SLUG="$SLUG_CUR"
  local LESSON_PATH="$SLUG"
  local BASE="http://localhost:3000/book/geometry/lesson/$SLUG"
  local OUT="/tmp/e2e-geo-$CODE_CUR"
  mkdir -p "$OUT"
  nav_ok() {
    local LOC
    LOC=$(agent-browser eval "location.pathname" 2>/dev/null | tr -d '"' || true)
    printf '%s' "$LOC" | grep -q "$LESSON_PATH"
  }
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  if ! nav_ok; then
    agent-browser eval "location.assign('$BASE');'nav'" >/dev/null 2>&1 || true
    agent-browser wait --load networkidle >/dev/null 2>&1 || true
    agent-browser wait 2000 >/dev/null 2>&1 || true
  fi
  if ! nav_ok; then
    echo "  FAIL navigation to $LESSON_PATH (still on $(agent-browser eval "location.pathname" 2>/dev/null))"
  fi
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 3000 >/dev/null 2>&1 || true
  agent-browser reload >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 3000 >/dev/null 2>&1 || true
  if [ "$THEME" = "dark" ]; then
    agent-browser eval "document.documentElement.classList.add('dark');'dark-on'" >/dev/null 2>&1 || true
    agent-browser wait 1200 >/dev/null 2>&1 || true
  fi
  PREV=""
  for _ in 1 2 3 4 5 6 7 8 9 10 11 12; do
    CUR=$(agent-browser eval "document.querySelectorAll('.lesson-body .katex').length" 2>/dev/null | tr -d '"' || true)
    if [ -n "$CUR" ] && [ "$CUR" = "$PREV" ]; then break; fi
    PREV="$CUR"
    agent-browser wait 900 >/dev/null 2>&1 || true
  done
  agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'"
  agent-browser eval "$PAGE_JS" > "$OUT/$THEME.json" 2>"$OUT/$THEME.err"
  agent-browser wait 800 >/dev/null 2>&1 || true
  agent-browser eval "JSON.stringify({scoreText:(document.body.textContent.match(/You scored[^·]*/g)||[]).slice(0,1),solPills:Array.prototype.slice.call(document.querySelectorAll('span')).filter(function(s){return s.textContent.trim()==='Sol.';}).length,consoleErrors:(window.__e2eErrors||[]).length})" > "$OUT/$THEME.score" 2>"$OUT/$THEME.score.err"
  if [ "$THEME" = "dark" ]; then
    agent-browser screenshot "$OUT/dark.png" >/dev/null 2>&1 || true
    agent-browser eval "document.documentElement.classList.remove('dark');'dark-off'" >/dev/null 2>&1 || true
    agent-browser wait 800 >/dev/null 2>&1 || true
  else
    agent-browser screenshot "$OUT/$THEME.png" >/dev/null 2>&1 || true
  fi
  node -e "
    const fs=require('fs');
    const parse=(p)=>{let raw=fs.readFileSync(p,'utf8').trim();let d=JSON.parse(raw);if(typeof d==='string')d=JSON.parse(d);return d};
    let d;try{d=parse('$OUT/$THEME.json')}catch(e){console.log('RAW:',fs.readFileSync('$OUT/$THEME.json','utf8').slice(0,400));process.exit(0)}
    let sc={};try{sc=parse('$OUT/$THEME.score')}catch(e){}
    const pass=(c,m)=>console.log((c?'  PASS ':'  FAIL ')+m);
    pass(d.hasBody,'lesson body');
    pass(d.quizClicked===5,'quiz: 5 answers clicked on intended keys (got '+d.quizClicked+')');
    pass(d.showButtons>=15,'show-solution buttons >= 15 — the 15 exercises (got '+d.showButtons+')');
    pass(d.katexNodes>=$KMIN,'KaTeX nodes >= $KMIN (got '+d.katexNodes+')');
    pass(d.katexErrors===0,'KaTeX errors 0 (got '+d.katexErrors+')');
    pass(d.dollarInText===0,'raw \$ in text 0 (got '+d.dollarInText+')');
    pass(d.svgCount===$BF,'$BF body figures rendered (got '+d.svgCount+')');
    pass(d.svgAll>=$SV,'body figures + SOLUTION figures >= $SV (got '+d.svgAll+')');
    pass(d.rawDollarInSvg===0,'no raw LaTeX in SVG text (got '+d.rawDollarInSvg+')');
    pass(d.tables>=$TB,'teaching tables present (got '+d.tables+')');
    pass(d.termHits>=$TM,'lesson vocabulary present ('+d.termHits+' hits)');
    pass(d.prereqChips>=$PQ,'prereq/nav chips >= $PQ (got '+d.prereqChips+')');
    pass(d.docScrollW<=d.innerWidth+1,'no horizontal overflow ('+d.docScrollW+' vs '+d.innerWidth+')');
    if(sc.scoreText) pass(/5\/5/.test(sc.scoreText[0]),'quiz scored 5/5 live ('+sc.scoreText[0]+')');
    pass(sc.solPills>=2,'Sol. pills >= 2 after expansion (got '+sc.solPills+')');
    pass((sc.consoleErrors||0)===0,'console errors 0 (got '+sc.consoleErrors+')');
  " | tee "$OUT/$THEME.verdict"
}

FAILED=0
for IDX in 0 1 2 3; do
  CODE_CUR=${CODES[$IDX]}
  SLUG_CUR=${SLUGS[$IDX]}
  PAGE_JS=$(cat "scripts/e2e-geo-$CODE_CUR.page.js")
  echo ""
  echo "================ GEOMETRY $CODE_CUR — $SLUG_CUR (keys ${KEYS[$IDX]}) ================"
  for THEME in desktop mobile dark; do
    case "$THEME" in
      desktop) agent-browser set viewport 1280 900 >/dev/null 2>&1 || true ;;
      mobile)  agent-browser set viewport 390 844  >/dev/null 2>&1 || true ;;
      dark)    agent-browser set viewport 1280 900 >/dev/null 2>&1 || true ;;
    esac
    echo "== $THEME =="
    run_checks "$THEME" "${KATEX_MIN[$IDX]}" "${BODYFIG[$IDX]}" "${SVGALL[$IDX]}" "${TABLES[$IDX]}" "${TERM_MIN[$IDX]}" "${PREREQ[$IDX]}"
    V=$(grep -c '  FAIL ' "/tmp/e2e-geo-$CODE_CUR/$THEME.verdict" 2>/dev/null || true)
    V=${V:-0}
    FAILED=$((FAILED + V))
  done
  agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
done
echo ""
if [ "$FAILED" != "0" ]; then echo "DONE e2e-geo-ch8 — WITH FAILURES ($FAILED total)"; else echo "DONE e2e-geo-ch8 — ALL GREEN (0 FAIL lines)"; fi
