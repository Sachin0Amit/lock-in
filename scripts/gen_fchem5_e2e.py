#!/usr/bin/env python3
"""gen_fchem5_e2e.py — CHEMISTRY LANE RUN 12 close-chain rider generator (the
gen_fchem4_e2e.py pattern): emits the six per-lesson .page.js probes + the
e2e-fchem5.sh driver for FOUNDATION-CHEMISTRY ch.5 'Chemical Bonding at First
Pass' (all six lessons, the RUN 11 deferral paid).

Pins (verified against the shipped ch-05.ts 2026-12-12): quiz keys
[1,2,0,3,0]/[2,3,1,2,0]/[0,2,0,1,3]/[3,0,0,2,1]/[1,1,3,0,2]/[0,2,3,2,1]
(verify-book-fchem5 key census, pairwise distinct); KaTeX floors from the
source body-zone $-pair census (5/6/35/0/2/3 — the live-DOM KaTeX contract:
the app renders the BODY-zone $..$ pairs one .katex node each; quiz explains
and exercise solutions render as plain text, the ch.3/ch.4 calibration
precedent; 5.4 carries zero KaTeX by design — all numbers plain/Unicode);
body-figure floors 3/2/3/4/3/2; svgAll floors body+solution 5/4/5/6/5/4
(the ch.5 solution-figure census 2/2/2/2/2/2); table floors 2/2/2/0/1/3;
raster images 1 per lesson (the six instrument-mixed rasters, scroll-into-view
census).
"""
import os

ROOT = "/home/z/my-project/lock-in"

SEATS = [
    # label, lesson id (route slug), quiz key, katex_min, fig_min, svgall_min, tables_min, images_min, vocab
    ("fchem-51", "fchem-octet-rule", [1, 2, 0, 3, 0], 5, 3, 5, 2, 1,
     r"octet|Lewis|noble|valence|electron|census|exception|expanded|odd|share"),
    ("fchem-52", "fchem-ionic-dress", [2, 3, 1, 2, 0], 6, 2, 4, 2, 1,
     r"ionic|lattice|Born|Haber|enthalpy|Fajans|cation|anion|transfer|Coulomb"),
    ("fchem-53", "fchem-covalent-ledger", [0, 2, 0, 1, 3], 35, 3, 5, 2, 1,
     r"covalent|Lewis|bond|formal|resonance|lone|pair|double|triple|electronegativ"),
    ("fchem-54", "fchem-metallic-sea", [3, 0, 0, 2, 1], 0, 4, 6, 0, 1,
     r"metallic|sea|electron|alloy|steel|brass|ductile|conductor|core|glide"),
    ("fchem-55", "fchem-hydrogen-glue", [1, 1, 3, 0, 2], 2, 3, 5, 1, 1,
     r"hydrogen|glue|anomaly|boiling|ice|density|water|nitrophenol|bridge|lone"),
    ("fchem-5R", "fchem-unit-5-review", [0, 2, 3, 2, 1], 3, 2, 4, 3, 1,
     r"review|register|station|octet|ionic|covalent|metallic|glue|bench|map"),
]

PAGE_JS = """// e2e-{label}.page.js — targeted interactivity for FOUNDATION-CHEMISTRY ch.5 lesson
// {slug} (quiz key {key}; RUN 12 close-chain rider, CHEMISTRY LANE, 2026-12-12).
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

DRIVER = """#!/usr/bin/env bash
# e2e-fchem5.sh — per-lesson E2E for FOUNDATION-CHEMISTRY ch.5
# "Chemical Bonding at First Pass" (CHEMISTRY LANE RUN 12 close-chain rider,
# 2026-12-12 — the RUN 11 deferral paid) — all six lessons, desktop 1280 +
# mobile 390 + dark-mode; quiz interactivity on the shipped keys + KaTeX +
# console-error capture + solution-figure expansion + raster scroll-into-view +
# overflow checks (the e2e-fchem4.sh pattern).
set -u

run_lesson () {  # $1 label, $2 slug, $3 pagejs, $4 katex_min, $5 fig_min, $6 svgall_min, $7 tables_min, $8 images_min
  local LABEL="$1" SLUG="$2" PAGE_JS_PATH="scripts/$3"
  local KATEX_MIN="$4" FIG_MIN="$5" SVGALL_MIN="$6" TABLES_MIN="$7" IMAGES_MIN="$8"
  local BASE="http://localhost:3000/book/foundation-chemistry/lesson/$SLUG"
  local OUT="/tmp/e2e-$LABEL"
  mkdir -p "$OUT"
  local PAGE_JS
  PAGE_JS=$(cat "$PAGE_JS_PATH")

  if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
    bash scripts/e2e-fchem5-server.sh || exit 1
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
      pass(d.chips>=1,'fchem nav/prereq chips >= 1 (got '+d.chips+')');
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

run_lesson "fchem-51" "fchem-octet-rule" "e2e-fchem-51.page.js" 5 3 5 2 1
run_lesson "fchem-52" "fchem-ionic-dress" "e2e-fchem-52.page.js" 6 2 4 2 1
run_lesson "fchem-53" "fchem-covalent-ledger" "e2e-fchem-53.page.js" 35 3 5 2 1
run_lesson "fchem-54" "fchem-metallic-sea" "e2e-fchem-54.page.js" 0 4 6 0 1
run_lesson "fchem-55" "fchem-hydrogen-glue" "e2e-fchem-55.page.js" 2 3 5 1 1
run_lesson "fchem-5R" "fchem-unit-5-review" "e2e-fchem-5R.page.js" 3 2 4 3 1
echo "e2e-fchem5 complete."
"""

SERVER = """#!/usr/bin/env bash
# e2e-fchem5-server.sh — start the PROD-STANDALONE server for the ch.5 battery
# (the e2e-pf10-server.sh pattern; `bun run dev` OOMs on the 4 GB box; the
# nested-root fix from chemistry RUN 10 carried).
set -u
cd /home/z/my-project/lock-in

if curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
  echo "server already up on :3000"
  exit 0
fi

if [ ! -f .next/standalone/server.js ] && [ ! -f .next/standalone/lock-in/server.js ]; then
  echo "no standalone build — run: bun run build"
  exit 1
fi

if [ -f .next/standalone/lock-in/server.js ]; then
  ROOT=.next/standalone/lock-in
  mkdir -p "$ROOT/.next" "$ROOT"
  [ -d .next/standalone/.next/static ] && [ ! -d "$ROOT/.next/static" ] && cp -r .next/standalone/.next/static "$ROOT/.next/static"
  [ ! -d "$ROOT/public" ] && cp -r public "$ROOT/public"
else
  ROOT=.next/standalone
fi

if [ ! -d "$ROOT/.next/static" ] && [ -d .next/static ]; then
  mkdir -p "$ROOT/.next"
  cp -r .next/static "$ROOT/.next/static"
fi
[ ! -d "$ROOT/public" ] && cp -r public "$ROOT/public" || true

echo "serving root: $ROOT"
cd "$ROOT"
PORT=3000 HOSTNAME=0.0.0.0 setsid nohup node server.js > /tmp/fchem5-server.log 2>&1 &
for i in $(seq 1 30); do
  sleep 2
  curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null && { echo "server up on :3000"; exit 0; }
done
echo "server failed to start — see /tmp/fchem5-server.log"
exit 1
"""

for label, slug, key, katex, fig, svgall, tables, images, vocab in SEATS:
    page = PAGE_JS.format(label=label, slug=slug, key=key, vocab=vocab)
    with open(os.path.join(ROOT, "scripts", f"e2e-{label}.page.js"), "w", encoding="utf-8") as fh:
        fh.write(page)
    print(f"wrote scripts/e2e-{label}.page.js ({len(page):,} bytes)")

for name, body, mode in [("e2e-fchem5.sh", DRIVER, 0o755), ("e2e-fchem5-server.sh", SERVER, 0o755)]:
    with open(os.path.join(ROOT, "scripts", name), "w", encoding="utf-8") as fh:
        fh.write(body)
    os.chmod(os.path.join(ROOT, "scripts", name), mode)
    print(f"wrote scripts/{name}")
print("done")
