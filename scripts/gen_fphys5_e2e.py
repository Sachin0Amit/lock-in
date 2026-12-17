"""gen_fphys5_e2e.py — CHEMISTRY LANE RUN 20 riders-first generator (the
gen_fphys4_e2e.py pattern, chips selector corrected to a[href*=]): emits the
five per-lesson .page.js probes + the e2e-fphys5.sh driver for
PHYSICAL-CHEMISTRY ch.5 'Electrochemistry (the fold)' (the RUN 19 deferred
live-gate debt).

Pins (verified against the shipped ch-05.ts 2026-12-17, quiz answers read
from source in order): quiz keys [0,3,3,2,0]/[0,3,1,2,2]/[3,0,1,1,3]/
[1,0,2,0,1]/[2,2,3,0,1] (5.1 re-pinned in RUN 19 after the alg-seat
collision). KaTeX floors from the body-zone $-pair census (0/0/13/34/1
pairs — 5.1/5.2 carry Unicode superscripts per amendment 15, floors 0;
floors set conservative under the live-DOM KaTeX contract: body-zone pairs
render one .katex node each, quiz explains and exercise solutions render as
plain text, the RUN 14/15 calibration precedent). Body-figure floors 4 x5;
svgAll floors 6 x5 (4 body SVGs + 2 solution-figure SVGs per seat); table
floors 1 x5 (every ch.5 seat carries one teaching table); raster images 1
per lesson (the five z-ai generation rasters, scroll-into-view census).
"""
import os

ROOT = "/home/z/my-project/lock-in"

SEATS = [
    # label, lesson id (route slug), quiz key, katex_min, fig_min, svgall_min, tables_min, images_min, vocab
    ("fphys-51", "pchem-cell-architecture", [0, 3, 3, 2, 0], 0, 4, 6, 1, 1,
     r"SHE|ladder|salt bridge|Daniell|anode|cathode|cell notation|zinc pot|galvanic|sacrificial"),
    ("fphys-52", "pchem-emf-ledger", [0, 3, 1, 2, 2], 0, 4, 6, 1, 1,
     r"Gibbs|EMF|log K|equilibrium|96487|0\.059|spontaneity|decades|nFE|kilojoule"),
    ("fphys-53", "pchem-nernst-applied", [3, 0, 1, 1, 3], 6, 4, 6, 1, 1,
     r"Nernst|log Q|pH|concentration cell|decay|0\.021|pH meter|2\.96|slope|register"),
    ("fphys-54", "pchem-kohlrausch-faraday", [1, 0, 2, 0, 1], 15, 4, 6, 1, 1,
     r"Kohlrausch|molar conductivity|Ostwald|Faraday|900|0\.2938|pipeline|additivity|271\.6|degree"),
    ("fphys-55", "pchem-batteries-fuel-corrosion", [2, 2, 3, 0, 1], 1, 4, 6, 1, 1,
     r"battery|fuel cell|corrosion|mercury|lead storage|dry cell|rust|sacrificial|electrode|alkaline"),
]

PAGE_JS = """// e2e-{label}.page.js — targeted interactivity for PHYSICAL-CHEMISTRY ch.5 lesson
// {slug} (quiz key {key}; RUN 20 riders-first rider, CHEMISTRY LANE, 2026-12-17).
var r = {{}};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;

var quizSection = Array.prototype.slice
  .call(document.querySelectorAll('section'))
  .find(function (s) {{ return /\\d+ question/i.test((s.querySelector('header') || {{}}).textContent || ''); }});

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
  Object.keys(groups).sort(function (a, b) {{ return a - b; }}).forEach(function (kk, i) {{
    var btns = groups[kk];
    var idx = intended[i] !== undefined ? intended[i] : 0;
    if (btns[idx]) {{ btns[idx].click(); clicked++; }}
  }});
}}
r.quizClicked = clicked;

var showBtns = Array.prototype.slice.call(document.querySelectorAll('button'))
  .filter(function (b) {{ return /show solution/i.test(b.textContent || ''); }});
showBtns.forEach(function (b) {{ b.click(); }});
r.showButtons = showBtns.length;

// RASTER SCROLL-INTO-VIEW (the RUN 7 fix kept): scroll every image into view,
// then settle so lazy-loaded webp rasters decode before the naturalWidth census.
var imgs = Array.prototype.slice.call((body || document).querySelectorAll('img'));
imgs.forEach(function (im) {{ if (im.scrollIntoView) im.scrollIntoView({{ block: 'center' }}); }});
r.imagesCensusDeferred = imgs.length;

r.katexNodes = document.querySelectorAll('.lesson-body .katex').length;
r.katexErrors = document.querySelectorAll('.katex-error').length;
r.dollarInText = (body ? body.textContent.split('$').length - 1 : 0);

r.svgCount = body ? body.querySelectorAll('svg').length : 0;
var lessonSvgs = Array.prototype.slice.call((body || document).querySelectorAll('svg'));
r.rawDollarInSvg = lessonSvgs.filter(function (s) {{ return (s.textContent || '').indexOf('$') !== -1; }}).length;
r.tables = body ? body.querySelectorAll('table').length : 0;
r.termHits = (body ? body.textContent : '').split(/(?={vocab})/i).length - 1;
r.chips = document.querySelectorAll('a[href*="/lesson/"]').length;
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
JSON.stringify(r);
"""

DRIVER_HEAD = """#!/usr/bin/env bash
# e2e-fphys5.sh — per-lesson E2E for PHYSICAL-CHEMISTRY ch.5
# "Electrochemistry (the fold)" (CHEMISTRY LANE RUN 20 riders-first,
# the RUN 19 deferred live-gate debt, 2026-12-17) — all five lessons,
# desktop 1280 + mobile 390 + dark-mode; quiz interactivity on the shipped
# keys + KaTeX + console-error capture + solution-figure expansion + raster
# scroll-into-view + overflow checks (the e2e-fphys4.sh pattern).
set -u

run_lesson () {  # $1 label, $2 slug, $3 pagejs, $4 katex_min, $5 fig_min, $6 svgall_min, $7 tables_min, $8 images_min
  local LABEL="$1" SLUG="$2" PAGE_JS_PATH="scripts/$3"
  local KATEX_MIN="$4" FIG_MIN="$5" SVGALL_MIN="$6" TABLES_MIN="$7" IMAGES_MIN="$8"
  local BASE="http://localhost:3000/book/physical-chemistry/lesson/$SLUG"
  local OUT="/tmp/e2e-$LABEL"
  mkdir -p "$OUT"
  local PAGE_JS
  PAGE_JS=$(cat "$PAGE_JS_PATH")

  if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
    echo "SERVER DOWN — start the prod-standalone first" && exit 1
  fi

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
    agent-browser wait 900 >/dev/null 2>&1 || true
    agent-browser eval "JSON.stringify({scoreText:(document.body.textContent.match(/You scored[^·]*/g)||[]).slice(0,1),solPills:Array.prototype.slice.call(document.querySelectorAll('span')).filter(function(s){return s.textContent.trim()==='Sol.';}).length,consoleErrors:(window.__e2eErrors||[]).length,svgAll:document.querySelectorAll('.lesson-body svg').length,imagesLoaded:Array.prototype.slice.call(document.querySelectorAll('.lesson-body img')).filter(function(i){return i.naturalWidth>0;}).length})" > "$OUT/$1.score" 2>"$OUT/$1.score.err"
    node -e "
      const fs=require('fs');
      const parse=(p)=>{let raw=fs.readFileSync(p,'utf8').trim();let d=JSON.parse(raw);if(typeof d==='string')d=JSON.parse(d);return d};
      let d;try{d=parse('$OUT/$1.json')}catch(e){console.log('  FAIL page script raw: '+fs.readFileSync('$OUT/$1.json','utf8').slice(0,200));process.exit(0)}
      let sc={};try{sc=parse('$OUT/$1.score')}catch(e){}
      const pass=(c,m)=>console.log((c?'  PASS ':'  FAIL ')+m);
      pass(d.hasBody,'lesson body');
      pass(d.quizClicked===5,'quiz: 5 answers clicked on intended keys (got '+d.quizClicked+')');
      pass(d.showButtons>=6,'show-solution buttons >= 6 — the 6 exercises (got '+d.showButtons+')');
      pass(d.katexNodes>=$KATEX_MIN,'KaTeX nodes >= $KATEX_MIN (got '+d.katexNodes+')');
      pass(d.katexErrors===0,'KaTeX errors 0 (got '+d.katexErrors+')');
      pass(d.dollarInText===0,'raw $ in text 0 (got '+d.dollarInText+')');
      pass(d.svgCount>=$FIG_MIN,'body figures rendered >= $FIG_MIN (got '+d.svgCount+')');
      pass(sc.svgAll>=$SVGALL_MIN,'body + SOLUTION figures >= $SVGALL_MIN (v9.0) (got '+sc.svgAll+')');
      pass(d.rawDollarInSvg===0,'no raw LaTeX in SVG text (got '+d.rawDollarInSvg+')');
      pass(d.tables>=$TABLES_MIN,'teaching tables present >= $TABLES_MIN (got '+d.tables+')');
      pass(sc.imagesLoaded>=$IMAGES_MIN,'raster images loaded >= $IMAGES_MIN after scroll-into-view (got '+sc.imagesLoaded+')');
      pass(d.termHits>=40,'lesson vocabulary present ('+d.termHits+' hits)');
      pass(d.chips>=1,'fphys nav/prereq chips >= 1 (got '+d.chips+')');
      pass(d.docScrollW<=d.innerWidth+1,'no horizontal overflow ('+d.docScrollW+' vs '+d.innerWidth+')');
      if(sc.scoreText) pass(/5\\/5/.test(sc.scoreText[0]),'quiz scored 5/5 live ('+sc.scoreText[0]+')');
      pass(sc.solPills>=3,'Sol. pills >= 3 after expansion (got '+(sc.solPills||0)+')');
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
"""

for label, slug, key, katex, fig, svgall, tables, images, vocab in SEATS:
    page = PAGE_JS.format(label=label, slug=slug, key=key, vocab=vocab)
    with open(os.path.join(ROOT, "scripts", f"e2e-{label}.page.js"), "w", encoding="utf-8") as fh:
        fh.write(page)
    print(f"wrote scripts/e2e-{label}.page.js ({len(page):,} bytes)")

calls = "\n".join(
    f'run_lesson "{label}" "{slug}" "e2e-{label}.page.js" {katex} {fig} {svgall} {tables} {images}'
    for label, slug, key, katex, fig, svgall, tables, images, vocab in SEATS
)
driver = DRIVER_HEAD + "\n" + calls + '\necho "e2e-fphys5 complete."\n'
with open(os.path.join(ROOT, "scripts", "e2e-fphys5.sh"), "w", encoding="utf-8") as fh:
    fh.write(driver)
os.chmod(os.path.join(ROOT, "scripts", "e2e-fphys5.sh"), 0o755)
print("wrote scripts/e2e-fphys5.sh")
print("done")
