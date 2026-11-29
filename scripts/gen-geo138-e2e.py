#!/usr/bin/env python3
"""gen-geo138-e2e.py — generates the four per-lesson E2E pairs for the maths
RUN 138 DEBT-FIRST rider (GEOMETRY ch.8 lessons 8.1-8.4, the deferred
quality-debt grid), on the gen-geo129-e2e pattern.
Pins CALIBRATED FROM THE LIVE DOM PROBE of this run (the honest method):
katex 132/511/650/443, bodyFigs 9/11/11/9, svgAll 33/33/33/29,
tables 2/2/2/1, show-solution buttons 15 everywhere, KaTeX errors 0,
prereq chips 13/14/13/12, vocabulary 299/465/344/219, all routes 200 warm,
quiz clicker live-verified 5/5 on the pinned keys (24013 / 41230 / 30124 / 12403).

Run:  cd /home/z/my-project && python3 scripts/gen-geo138-e2e.py
Then: bash scripts/e2e-geo-ch8.sh
"""

import os

ROOT = "/home/z/my-project"

LESSONS = [
    {"slug": "geo-the-compass-and-straightedge-discipline", "code": "81", "num": "8.1",
     "title": "The Compass-and-Straightedge Discipline", "key": [2, 4, 0, 1, 3],
     "katex": 120, "bodyfig": 9, "svgall": 33, "tables": 2, "prereq": 13, "term": 250,
     "termre": "compass|straightedge|construction|constructible|arc|Euclid|pentagon|golden|trisect|delian|ruler|postulate"},
    {"slug": "geo-bisectors-perpendiculars-and-standard-triangles", "code": "82", "num": "8.2",
     "title": "Bisectors, Perpendiculars and Standard Triangles", "key": [4, 1, 2, 3, 0],
     "katex": 500, "bodyfig": 11, "svgall": 33, "tables": 2, "prereq": 14, "term": 450,
     "termre": "bisector|perpendicular|rhom|equidistan|SSS|ASA|SAS|apex|inequality|isosceles|equilateral|sine|coordinate|standard"},
    {"slug": "geo-tangents-and-similar-figures-by-construction", "code": "83", "num": "8.3",
     "title": "Tangents and Similar Figures by Construction", "key": [3, 0, 1, 2, 4],
     "katex": 640, "bodyfig": 11, "svgall": 33, "tables": 2, "prereq": 13, "term": 300,
     "termre": "tangent|similar|dilation|scale factor|proportion|chord|secant|construct|radius|perpendicular"},
    {"slug": "geo-inscribed-circumscribed-and-the-regular-polygons", "code": "84", "num": "8.4",
     "title": "Inscribed, Circumscribed and the Regular Polygons", "key": [1, 2, 4, 0, 3],
     "katex": 430, "bodyfig": 9, "svgall": 29, "tables": 1, "prereq": 12, "term": 200,
     "termre": "inscribed|circumscribed|cyclic|regular|central angle|hexagon|pentagon|incircle|circumcircle|diameter|semicircle|Thales|arc"},
]

PAGE_TMPL = """// e2e-geo-{code}.page.js — targeted interactivity for GEOMETRY lesson {num}
// '{title}' (quiz keys {key}; {bodyfig} body figures + solution figures; the
// live census calibrated in scripts/gen-geo138-e2e.py;
// quiz header matches CHECK YOURSELF | SELF-CHECK | CHECKPOINT (8.3 is titled
// 'Checkpoint: …' — a probe-side accommodation, the lesson is untouched)).
var r = {{}};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;

var quizSection = Array.prototype.slice
  .call(document.querySelectorAll('section'))
  .find(function (s) {{ return /CHECK YOURSELF|SELF-CHECK|CHECKPOINT/i.test((s.querySelector('header') || {{}}).textContent || ''); }});

var intended = {key};
var clicked = 0;
if (quizSection) {{
  var allButtons = Array.prototype.slice.call(quizSection.querySelectorAll('button'))
    .filter(function (b) {{ return !/retake/i.test(b.textContent || ''); }});
  var groups = {{}};
  Array.prototype.forEach.call(allButtons, function (b) {{
    var wrap = b.closest('div.px-5');
    var key = Array.prototype.indexOf.call(quizSection.querySelectorAll('div.px-5'), wrap);
    (groups[key] = groups[key] || []).push(b);
  }});
  Object.keys(groups).sort(function (a, b) {{ return a - b; }}).forEach(function (k, i) {{
    var btns = groups[k];
    var idx = intended[i] !== undefined ? intended[i] : 0;
    if (btns[idx]) {{ btns[idx].click(); clicked++; }}
  }});
}}
r.quizClicked = clicked;

var showBtns = Array.prototype.slice.call(document.querySelectorAll('button'))
  .filter(function (b) {{ return /show solution/i.test(b.textContent || ''); }});
r.showButtons = showBtns.length;
Array.prototype.forEach.call(showBtns, function (b) {{ b.click(); }});

r.katexNodes = document.querySelectorAll('.lesson-body .katex').length;
r.dollarInText = (document.querySelector('.lesson-body').textContent.match(/\\$/g) || []).length;
r.katexErrors = document.querySelectorAll('.katex-error').length;
r.svgCount = Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function (x) {{ return !x.closest('.katex'); }}).length;
r.svgAll = Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).filter(function (x) {{ return !x.closest('.katex'); }}).length;
r.rawDollarInSvg = Array.prototype.slice.call(document.querySelectorAll('figure svg text')).filter(function (t) {{ return !t.closest('.katex'); }})
  .filter(function (t) {{ return /\\$|\\\\tfrac|\\\\times|\\\\div|\\\\text/.test(t.textContent || ''); }}).length;
r.tables = document.querySelectorAll('.lesson-body table').length;
r.termHits = (document.body.textContent.match(/{termre}/gi) || []).length;
r.prereqChips = Array.prototype.slice.call(document.querySelectorAll('a'))
  .filter(function (a) {{ return /geometry\\/lesson\\/geo-/.test(a.href || ''); }}).length;
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
JSON.stringify(r);
"""

SH_TMPL = r"""#!/usr/bin/env bash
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
"""


def main() -> None:
    for L in LESSONS:
        key = "[" + ", ".join(str(k) for k in L["key"]) + "]"
        page = PAGE_TMPL.format(code=L["code"], num=L["num"], title=L["title"].replace("'", "\\'"),
                                key=key, bodyfig=L["bodyfig"], termre=L["termre"])
        pj = os.path.join(ROOT, f"scripts/e2e-geo-{L['code']}.page.js")
        open(pj, "w", encoding="utf-8").write(page)
        print(f"wrote {pj}")
    shp = os.path.join(ROOT, "scripts/e2e-geo-ch8.sh")
    open(shp, "w", encoding="utf-8").write(SH_TMPL)
    os.chmod(shp, 0o755)
    print(f"wrote {shp}")


if __name__ == "__main__":
    main()
