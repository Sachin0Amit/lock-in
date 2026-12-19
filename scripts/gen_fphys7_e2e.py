"""gen_fphys7_e2e.py — CHEMISTRY LANE RUN 24 close-chain generator (the
gen_fphys5_e2e.py pattern verbatim): emits the eleven per-lesson .page.js
probes + the e2e-fphys7.sh driver for PHYSICAL-CHEMISTRY ch.7
'The Solid State' (the RUN 23 bank assembled by assemble_fphys7.py).

Pins (verified against the shipped ch-07.ts 2026-12-19, quiz answers read
from the SPEC_CORE seats table and re-proven live by verify-book-fphys7.ts
162/162): quiz keys [0,0,0,3,1]/[0,0,1,0,2]/[0,0,2,3,3]/[0,0,3,1,0]/
[0,1,0,1,3]/[0,1,1,2,0]/[0,1,3,0,3]/[0,2,0,0,1]/[0,2,2,3,1]/[0,3,0,3,2]/
[0,3,2,0,0]. KaTeX floors from the body-zone $-pair census (0 x10, 5 for
7.8 — the seats carry Unicode superscripts per amendment 15; floors set
conservative under the live-DOM KaTeX contract, the RUN 14/15/20 calibration
precedent). Body-figure floors 4 x11; svgAll floors 6 x11 (4 body SVGs + >=2
solution-figure SVGs per seat); table floors 1 x11 (every ch.7 seat carries
one teaching table); raster images 1 per lesson (the eleven z-ai generation
rasters, scroll-into-view census).
"""
import os

ROOT = "/home/z/my-project/lock-in"

SEATS = [
    # label, lesson id (route slug), quiz key, katex_min, fig_min, svgall_min, tables_min, images_min, vocab
    ("fphys-71", "pchem-unit-cell-grammar", [0, 0, 0, 3, 1], 0, 4, 6, 1, 1,
     r"unit cell|lattice|basis|corner|edge|face|body cent|simple cubic|share|translation|primitive"),
    ("fphys-72", "pchem-cubic-arithmetic", [0, 0, 1, 0, 2], 0, 4, 6, 1, 1,
     r"packing|efficien|void|radii|radius|52\.4|68\.0|74\.0|0\.4330|0\.3536|polonium|calcium|silver|nickel"),
    ("fphys-73", "pchem-defect-census", [0, 0, 2, 3, 3], 0, 4, 6, 1, 1,
     r"Schottky|Frenkel|vacancy|interstitial|defect|stoichiomet|AgBr|SrCl|6\.02|2\.23|dop|nonstoichi"),
    ("fphys-74", "pchem-doping-preview", [0, 0, 3, 1, 0], 0, 4, 6, 1, 1,
     r"dop|donor|acceptor|n-type|p-type|silicon|germanium|band gap|1\.1|0\.67|carrier|junction|semiconduct"),
    ("fphys-75", "pchem-radius-ratio-census", [0, 1, 0, 1, 3], 0, 4, 6, 1, 1,
     r"radius ratio|hole|tetrahedral|octahedral|cubic hole|0\.225|0\.414|0\.732|coordination|NaCl|CsCl|ZnS|isoelectronic"),
    ("fphys-76", "pchem-crystal-systems-close-packing", [0, 1, 1, 2, 0], 0, 4, 6, 1, 1,
     r"seven|Bravais|hexagonal|monoclinic|orthorhombic|triclinic|rhombohedral|tetragonal|close pack|hcp|ccp|ABC|ABAB|1\.633"),
    ("fphys-77", "pchem-f-centres", [0, 1, 3, 0, 3], 0, 4, 6, 1, 1,
     r"F centre|Farbe|colour center|colour centre|trapped electron|yellow|violet|paramagnet|ZnO|Göttingen|Pohl|metal excess"),
    ("fphys-78", "pchem-metal-density-calculation", [0, 2, 0, 0, 1], 5, 4, 6, 1, 1,
     r"density|unit cell|edge|2\.165|92\.5|27\.2|195\.9|2\.58|molar|Avogadro|z =|cubic|niobium|aluminium|gold"),
    ("fphys-79", "pchem-nanoscience-structured-solids", [0, 2, 2, 3, 1], 0, 4, 6, 1, 1,
     r"nano|1 nm|surface|48\.8|5\.88|0\.598|6e7|gold|ruby|plasmon|dimension|fraction|structured"),
    ("fphys-710", "pchem-ionic-solids-born-haber", [0, 3, 0, 3, 2], 0, 4, 6, 1, 1,
     r"Born|Haber|lattice enthalpy|787|411|107\.3|495\.8|121\.35|348\.6|cation|anion|Madelung|1\.7476|MgO|3795"),
    ("fphys-711", "pchem-polymorphism-allotropy", [0, 3, 2, 0, 0], 0, 4, 6, 1, 1,
     r"allotrop|polymorph|graphite|diamond|fullerene|quartz|912|1394|1\.897|95\.6|13\.2|tin|iron|carbon"),
]

PAGE_JS = """// e2e-{label}.page.js — targeted interactivity for PHYSICAL-CHEMISTRY ch.7 lesson
// {slug} (quiz key {key}; RUN 24 close chain, CHEMISTRY LANE, 2026-12-19).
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
# e2e-fphys7.sh — per-lesson E2E for PHYSICAL-CHEMISTRY ch.7
# "The Solid State" (CHEMISTRY LANE RUN 24 close chain, 2026-12-19) — all
# eleven lessons, desktop 1280 + mobile 390 + dark-mode; quiz interactivity
# on the shipped keys + KaTeX + console-error capture + solution-figure
# expansion + raster scroll-into-view + overflow checks (the e2e-fphys5.sh
# pattern, run on the PROD STANDALONE per the dev-OOM wall precedent).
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
driver = DRIVER_HEAD + "\n" + calls + '\necho "e2e-fphys7 complete."\n'
with open(os.path.join(ROOT, "scripts", "e2e-fphys7.sh"), "w", encoding="utf-8") as fh:
    fh.write(driver)
os.chmod(os.path.join(ROOT, "scripts", "e2e-fphys7.sh"), 0o755)
print("wrote scripts/e2e-fphys7.sh")
print("done")
