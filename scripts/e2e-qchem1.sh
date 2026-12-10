#!/usr/bin/env bash
# e2e-qchem1.sh — per-lesson E2E for QUANTUM CHEMISTRY ch.1 (EXAM-GAP LANE RUN 9):
# desktop 1280 + mobile 390 + dark mode; quiz 5/5 on the pinned keys + KaTeX +
# figures (body >= 4, body+solution >= 7) + solutions expand + console + overflow.
# Keys: 1.1 [1,3,2,0,4] 1.2 [3,1,2,4,0] 1.3 [0,4,1,3,2] 1.4 [4,2,0,3,1] 1.5 [2,4,1,0,3]
set -u
BASE=http://localhost:3000/book/quantum-chemistry/lesson
OUT=/tmp/e2e-qchem
mkdir -p "$OUT"
PAGE_TMPL=$(cat scripts/e2e-qchem-lesson.page.js)

run_lesson () { # $1 lessonId, $2 keys, $3 label
  local SLUG="$1" KEYS="$2" LABEL="$3"
  local PAGE_JS=${PAGE_TMPL//__KEYS__/$KEYS}
  mkdir -p "$OUT/$LABEL"
  nav_ok() {
    local LOC
    LOC=$(agent-browser eval "location.pathname" 2>/dev/null | tr -d '"' || true)
    printf '%s' "$LOC" | grep -q "$SLUG"
  }
  agent-browser open "$BASE/$SLUG" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  if ! nav_ok; then
    agent-browser eval "location.assign('$BASE/$SLUG');'nav'" >/dev/null 2>&1 || true
    agent-browser wait --load networkidle >/dev/null 2>&1 || true
    agent-browser wait 2000 >/dev/null 2>&1 || true
  fi
  if ! nav_ok; then
    echo "lesson $LABEL: NAV-FAIL (on $(agent-browser eval "location.pathname" 2>/dev/null))"
    return
  fi
  agent-browser wait 3000 >/dev/null 2>&1 || true
  PREV=""
  for _ in 1 2 3 4 5 6 7 8; do
    CUR=$(agent-browser eval "document.querySelectorAll('.lesson-body .katex').length" 2>/dev/null | tr -d '"' || true)
    if [ -n "$CUR" ] && [ "$CUR" = "$PREV" ]; then break; fi
    PREV="$CUR"
    agent-browser wait 800 >/dev/null 2>&1 || true
  done
  agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'" >/dev/null 2>&1 || true
  agent-browser eval "$PAGE_JS" > "$OUT/$LABEL/$1.$MODE.json" 2>"$OUT/$LABEL/$1.$MODE.err"
  agent-browser wait 600 >/dev/null 2>&1 || true
  agent-browser eval "JSON.stringify({svgAll:Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure svg')).filter(function(x){return !x.closest('.katex')}).length,solPills:Array.prototype.slice.call(document.querySelectorAll('span')).filter(function(s){return s.textContent.trim()==='Sol.';}).length,scoreText:(document.body.textContent.match(/You scored[^·]*/g)||[]).slice(0,1),consoleErrors:(window.__e2eErrors||[]).length})" > "$OUT/$LABEL/$1.$MODE.score" 2>/dev/null || true
  node -e "
    const fs=require('fs');
    const parse=(p)=>{let raw=fs.readFileSync(p,'utf8').trim();let d=JSON.parse(raw);if(typeof d==='string')d=JSON.parse(d);return d};
    let d;try{d=parse('$OUT/$LABEL/$1.$MODE.json')}catch(e){console.log('lesson $LABEL ($MODE): RAW-FAIL',fs.readFileSync('$OUT/$LABEL/$1.$MODE.json','utf8').slice(0,200));process.exit(0)}
    let sc={};try{sc=parse('$OUT/$LABEL/$1.$MODE.score')}catch(e){}
    const pass=(c,m)=>console.log((c?'  PASS ':'  FAIL ')+'$LABEL/$MODE '+m);
    pass(d.hasBody,'lesson body');
    pass(d.quizClicked===5,'quiz 5 clicked on pinned keys (got '+d.quizClicked+')');
    pass(/5\/5/.test((sc.scoreText&&sc.scoreText[0])||''),'quiz scored 5/5 live ('+((sc.scoreText&&sc.scoreText[0])||'no line')+')');
    pass(d.showButtons>=1,'show-solution buttons present ('+d.showButtons+')');
    pass(d.katexErrors===0,'KaTeX errors 0 (got '+d.katexErrors+')');
    pass(d.svgCount>=4,'rendered body figures >= 4 (got '+d.svgCount+')');
    pass((sc.svgAll||0)>=7,'body + solution figures >= 7 after expansion (got '+sc.svgAll+')');
    pass((sc.solPills||0)>=15,'Sol. pills >= 15 after expansion (got '+sc.solPills+')');
    pass(d.rawDollarInSvg===0,'no raw LaTeX in SVG text (got '+d.rawDollarInSvg+')');
    pass(d.termHits>=40,'lesson vocabulary present ('+d.termHits+' hits)');
    if (!d.minusU2212) console.log('  INFO  $LABEL/$MODE no U+2212 in this lesson (chapter-level B25 covers the law)');
    pass(d.docScrollW<=d.innerWidth+1,'no horizontal overflow ('+d.docScrollW+' vs '+d.innerWidth+')');
    pass((sc.consoleErrors||0)===0,'console errors 0 (got '+sc.consoleErrors+')');
  "
}

echo "== DESKTOP 1280 =="
MODE=desktop
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
run_lesson qchem-the-crisis-registers 1,3,2,0,4 A
run_lesson qchem-bohrs-chemical-seed 3,1,2,4,0 B
run_lesson qchem-the-wave-honesty 0,4,1,3,2 C
run_lesson qchem-the-dual-register 4,2,0,3,1 D
run_lesson qchem-bohr-experimental-facts 2,4,1,0,3 E

echo "== MOBILE 390 =="
MODE=mobile
agent-browser set viewport 390 844 >/dev/null 2>&1 || true
run_lesson qchem-the-crisis-registers 1,3,2,0,4 A
run_lesson qchem-bohrs-chemical-seed 3,1,2,4,0 B
run_lesson qchem-the-wave-honesty 0,4,1,3,2 C
run_lesson qchem-the-dual-register 4,2,0,3,1 D
run_lesson qchem-bohr-experimental-facts 2,4,1,0,3 E

echo "== DARK (1280) =="
MODE=dark
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
agent-browser eval "document.documentElement.classList.add('dark');'on'" >/dev/null 2>&1 || true
agent-browser wait 800 >/dev/null 2>&1 || true
run_lesson qchem-the-crisis-registers 1,3,2,0,4 A
run_lesson qchem-bohrs-chemical-seed 3,1,2,4,0 B
run_lesson qchem-the-wave-honesty 0,4,1,3,2 C
run_lesson qchem-the-dual-register 4,2,0,3,1 D
run_lesson qchem-bohr-experimental-facts 2,4,1,0,3 E
agent-browser screenshot "$OUT/dark.png" >/dev/null 2>&1 || true
agent-browser eval "document.documentElement.classList.remove('dark');'off'" >/dev/null 2>&1 || true
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
agent-browser close >/dev/null 2>&1 || true
echo DONE e2e-qchem1
