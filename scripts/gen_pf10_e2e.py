#!/usr/bin/env python3
"""gen_pf10_e2e.py — PHYSICS LANE RUN 15 debt-first-rider generator (the
gen_fchem4_e2e.py pattern): emits the six per-lesson .page.js probes + the
e2e-pf10.sh driver for FOUNDATION-PHYSICS ch.10 'Electricity at First Pass'
(all six lessons, the RUN 14 deferral paid).

Pins (verified against the shipped ch-10.ts 2026-12-12): quiz keys
[1,0,3,1,2]/[0,3,1,2,1]/[1,2,3,1,0]/[3,0,2,1,0]/[2,1,3,0,3]/[0,2,0,3,1]
(the RUN 14 verifier key census, pairwise distinct); body-figure floors
3/3/3/3/4/3; svgAll floors 3/4/3/3/4/3 (pf10 ships ZERO exercise-level
figures — the RUN 14 verifier's solution-figure duty sits on the body
floors, so svgAll == body here); table floors 1/1/1/2/0/3; KaTeX floors
0/0/0/0/5/0 (the source body-zone $-pair census: only the magnetic-taster
carries $..$ spans — the superscript law keeps the rest Unicode);
exercise questions 17 per lesson (show-solution floor >= 12); rasters 0
(ch.10 shipped no rasters — the images check is kept at floor 0).
The template repairs carried from the chemistry files: nav-chip selector
a[href*="/lesson/"] (not the corrupt aref* literal), raster scroll-prime
kept harmless for the raster-free chapter.
"""
import os

ROOT = "/home/z/my-project/lock-in"

SEATS = [
    # label, lesson id (route slug), quiz key, katex_min, fig_min, svgall_min, tables_min, images_min, vocab
    ("pf10-1", "pf-charge-current-and-voltage", [1, 0, 3, 1, 2], 0, 3, 3, 1, 0,
     r"circuit|charge|current|coulomb|volt|ammeter|voltmeter|battery|conductor|insulator|electroscope"),
    ("pf10-2", "pf-resistance-arithmetic", [0, 3, 1, 2, 1], 0, 3, 4, 1, 0,
     r"resistance|ohm|Ohm|current|voltage|rheostat|conductor|temperature|length|thickness"),
    ("pf10-3", "pf-series-and-parallel-grouping", [1, 2, 3, 1, 0], 0, 3, 3, 1, 0,
     r"series|parallel|grouping|branch|loop|combined|resistance|circuit|split"),
    ("pf10-4", "pf-heating-and-power-in-circuits", [3, 0, 2, 1, 0], 0, 3, 3, 2, 0,
     r"heating|power|watt|joule|energy|dissipat|fuse|filament|kilowatt|unit"),
    ("pf10-5", "pf-the-magnetic-taster", [2, 1, 3, 0, 3], 5, 4, 4, 0, 0,
     r"magnet|compass|Oersted|solenoid|electromagnet|field|pole|dynamo|induced|armature"),
    ("pf10-6", "pf-the-electricity-register", [0, 2, 0, 3, 1], 0, 3, 3, 3, 0,
     r"register|census|revision|circuit|current|resistance|power|magnet|chapter|route"),
]

PAGE_JS = """// e2e-{label}.page.js — targeted interactivity for FOUNDATION-PHYSICS ch.10 lesson
// {slug} (quiz key {key}; RUN 15 debt-first rider, PHYSICS LANE, 2026-12-12).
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

// RASTER SCROLL-INTO-VIEW (kept harmless: ch.10 ships zero rasters).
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

DRIVER = """#!/usr/bin/env bash
# e2e-pf10.sh — per-lesson E2E for FOUNDATION-PHYSICS ch.10
# "Electricity at First Pass" (PHYSICS LANE RUN 15 debt-first rider,
# 2026-12-12 — the RUN 14 deferral paid) — all six lessons, desktop 1280 +
# mobile 390 + dark-mode; quiz interactivity on the shipped keys + KaTeX +
# console-error capture + solution expansion + overflow checks (the
# e2e-fchem4.sh pattern; chip selector a[href*="/lesson/"]).
set -u

run_lesson () {  # $1 label, $2 slug, $3 pagejs, $4 katex_min, $5 fig_min, $6 svgall_min, $7 tables_min, $8 images_min
  local LABEL="$1" SLUG="$2" PAGE_JS_PATH="scripts/$3"
  local KATEX_MIN="$4" FIG_MIN="$5" SVGALL_MIN="$6" TABLES_MIN="$7" IMAGES_MIN="$8"
  local BASE="http://localhost:3000/book/foundation-physics/lesson/$SLUG"
  local OUT="/tmp/e2e-$LABEL"
  mkdir -p "$OUT"
  local PAGE_JS
  PAGE_JS=$(cat "$PAGE_JS_PATH")

  if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
    echo "SERVER DOWN — start the prod-standalone server first (e2e-pf10-server.sh)"; return 1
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
      pass(d.showButtons>=12,'show-solution buttons >= 12 — the 17-exercise ledger (got '+d.showButtons+')');
      pass(d.katexNodes>=$KATEX_MIN,'KaTeX nodes >= $KATEX_MIN (got '+d.katexNodes+')');
      pass(d.katexErrors===0,'KaTeX errors 0 (got '+d.katexErrors+')');
      pass(d.dollarInText===0,'raw $ in text 0 (got '+d.dollarInText+')');
      pass(d.svgCount>=$FIG_MIN,'body figures rendered >= $FIG_MIN (got '+d.svgCount+')');
      pass(sc.svgAll>=$SVGALL_MIN,'body + SOLUTION figures >= $SVGALL_MIN (v9.0) (got '+sc.svgAll+')');
      pass(d.rawDollarInSvg===0,'no raw LaTeX in SVG text (got '+d.rawDollarInSvg+')');
      pass(d.tables>=$TABLES_MIN,'teaching tables present >= $TABLES_MIN (got '+d.tables+')');
      pass(sc.imagesLoaded>=$IMAGES_MIN,'raster images loaded >= $IMAGES_MIN (got '+sc.imagesLoaded+')');
      pass(d.termHits>=40,'lesson vocabulary present ('+d.termHits+' hits)');
      pass(d.chips>=1,'physics nav/prereq chips >= 1 (got '+d.chips+')');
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

run_lesson "pf10-1" "pf-charge-current-and-voltage" "e2e-pf10-1.page.js" 0 3 3 1 0
run_lesson "pf10-2" "pf-resistance-arithmetic" "e2e-pf10-2.page.js" 0 3 4 1 0
run_lesson "pf10-3" "pf-series-and-parallel-grouping" "e2e-pf10-3.page.js" 0 3 3 1 0
run_lesson "pf10-4" "pf-heating-and-power-in-circuits" "e2e-pf10-4.page.js" 0 3 3 2 0
run_lesson "pf10-5" "pf-the-magnetic-taster" "e2e-pf10-5.page.js" 5 4 4 0 0
run_lesson "pf10-6" "pf-the-electricity-register" "e2e-pf10-6.page.js" 0 3 3 3 0
echo "e2e-pf10 complete."
"""

for label, slug, key, katex, fig, svgall, tables, images, vocab in SEATS:
    page = PAGE_JS.format(label=label, slug=slug, key=key, vocab=vocab)
    with open(os.path.join(ROOT, "scripts", f"e2e-{label}.page.js"), "w", encoding="utf-8") as fh:
        fh.write(page)
    print(f"wrote scripts/e2e-{label}.page.js ({len(page):,} bytes)")

with open(os.path.join(ROOT, "scripts", "e2e-pf10.sh"), "w", encoding="utf-8") as fh:
    fh.write(DRIVER)
os.chmod(os.path.join(ROOT, "scripts", "e2e-pf10.sh"), 0o755)
print("wrote scripts/e2e-pf10.sh")
print("done")
