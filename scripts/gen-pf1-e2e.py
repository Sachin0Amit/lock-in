#!/usr/bin/env python3
"""gen-pf1-e2e.py — PHYSICS LANE RUN 3 E2E generator (the gen-fchem2-e2e.py
pattern, mirrored exactly): emits the six per-lesson .page.js probes + the
e2e-pf1.sh driver for FOUNDATION-PHYSICS ch.1 'What Physics Measures'
(all six lessons shipped by this close: 1.1-1.5 + 1.R).

Pins calibrated from the source census (docs/research/pf-ch01-wip parts,
2026-12-01): quiz keys, body-figure counts, KaTeX node floors, table counts,
per-lesson vocabulary regexes.
"""
import os

ROOT = "/home/z/my-project/lock-in"

SEATS = [
    # slug, label, quiz key, katex_min, fig_min (body svg), svgall_min, tables_min, vocab
    ("pf-the-scope-of-physics", "pf-11", [2, 0, 1, 3, 0], 20, 2, 6, 2,
     r"physics|measure|ladder|Planck|orders|length|mass|time|scope"),
    ("pf-the-si-system", "pf-12", [1, 3, 2, 0, 1], 25, 2, 6, 2,
     r"SI|base unit|second|metre|kilogram|cesium|prefix|ampere|kelvin|candela|mole"),
    ("pf-estimation-and-order-of-magnitude", "pf-13", [0, 1, 3, 2, 3], 20, 2, 6, 1,
     r"estimation|order of magnitude|light-year|parsec|astronomical unit|Eratosthenes|Fermi|powers of ten"),
    ("pf-the-physicists-tool-kit", "pf-14", [3, 0, 2, 1, 2], 20, 2, 6, 2,
     r"triangle|tangent|slope|rate|graph|trigonometry|shadow|instantaneous|average"),
    ("pf-laws-theories-and-guesses", "pf-15", [1, 2, 0, 3, 1], 20, 2, 6, 1,
     r"law|theory|hypothesis|falsifiab|pendulum|period|reproducib|uncertainty|Galileo"),
    ("pf-unit-1-completion-review", "pf-1R", [2, 3, 1, 0, 3], 25, 1, 4, 0,
     r"review|constant|formula|parsec|light-year|prefix|period|orders|ladder|SI"),
]

PAGE_JS = """// e2e-{label}.page.js — targeted interactivity for FOUNDATION-PHYSICS lesson
// {slug} (quiz keys {key}; pins calibrated from the source census, PHYSICS LANE RUN 3, 2026-12-01).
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
  .filter(function (b) {{ return /show/i.test(b.textContent || '') && /solution|answer/i.test(b.textContent || ''); }});
var expanded = 0;
showBtns.slice(0, 4).forEach(function (b) {{ b.click(); expanded++; }});
r.showButtons = showBtns.length;

r.katexNodes = document.querySelectorAll('.lesson-body .katex').length;
r.katexErrors = (window.katexRenderErrors || []).length;
r.dollarInText = (body ? body.textContent.split('$').length - 1 : 0);
r.svgCount = body ? body.querySelectorAll('svg').length : 0;
var lessonSvgs = Array.prototype.slice.call((body || document).querySelectorAll('svg'));
r.svgAll = lessonSvgs.length;
r.rawDollarInSvg = lessonSvgs.filter(function (s) {{ return (s.textContent || '').indexOf('$') !== -1; }}).length;
r.tables = body ? body.querySelectorAll('table').length : 0;
r.images = body ? Array.prototype.slice.call(body.querySelectorAll('img')).filter(function (i) {{ return i.naturalWidth > 0; }}).length : 0;
r.vocabHit = /{vocab_re}/.test(body ? body.textContent : '');
r.chips = document.querySelectorAll('a[href*="/lesson/"]').length;
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
JSON.stringify(r);
"""

SH = r"""#!/usr/bin/env bash
# e2e-pf1.sh — per-lesson E2E for FOUNDATION-PHYSICS ch.1
# "What Physics Measures" (PHYSICS LANE RUN 3 close, 2026-12-01) — all six
# lessons, desktop 1280 + mobile 390 + dark-mode; quiz interactivity + KaTeX +
# console-error capture + solution-figure expansion + overflow checks
# (the e2e-fchem2.sh pattern).
set -u

run_lesson () {  # $1 label, $2 slug, $3 pagejs, $4 katex_min, $5 fig_min, $6 svgall_min, $7 tables_min
  local LABEL="$1" SLUG="$2" PAGE_JS_PATH="scripts/$3"
  local KATEX_MIN="$4" FIG_MIN="$5" SVGALL_MIN="$6" TABLES_MIN="$7"
  local BASE="http://localhost:3000/book/foundation-physics/lesson/$SLUG"
  local OUT="/tmp/e2e-$LABEL"
  mkdir -p "$OUT"
  local PAGE_JS
  PAGE_JS=$(cat "$PAGE_JS_PATH")

  if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
    setsid nohup bun run dev > dev.log 2>&1 &
    for i in $(seq 1 30); do
      sleep 2
      curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break
    done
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
    agent-browser wait 600 >/dev/null 2>&1 || true
    agent-browser eval "JSON.stringify({scoreText:(document.body.textContent.match(/You scored[^·]*/g)||[]).slice(0,1),solPills:Array.prototype.slice.call(document.querySelectorAll('span')).filter(function(s){return s.textContent.trim()==='Sol.';}).length,consoleErrors:(window.__e2eErrors||[]).length})" > "$OUT/$1.score" 2>"$OUT/$1.score.err"
  }

  validate () {  # $1 = pass label
    local P="$1"
    node -e "
      const fs=require('fs');
      const parse=(p)=>{let raw=fs.readFileSync(p,'utf8').trim();let d=JSON.parse(raw);if(typeof d==='string')d=JSON.parse(d);return d};
      let d;try{d=parse('$OUT/'+process.argv[1]+'.json')}catch(e){console.log('  FAIL page script raw: '+fs.readFileSync('$OUT/'+process.argv[1]+'.json','utf8').slice(0,200));process.exit(0)}
      let sc={};try{sc=parse('$OUT/'+process.argv[1]+'.score')}catch(e){}
      const pass=(c,m)=>console.log((c?'  PASS ':'  FAIL ')+m);
      pass(d.hasBody,'lesson body');
      pass(d.quizClicked===5,'quiz: 5 answers clicked on intended keys (got '+d.quizClicked+')');
      pass(d.showButtons>=6,'show-solution buttons >= 6 (got '+d.showButtons+')');
      pass(d.katexNodes>=$KATEX_MIN,'KaTeX nodes >= $KATEX_MIN (got '+d.katexNodes+')');
      pass(d.dollarInText===0,'raw $ in text 0 (got '+d.dollarInText+')');
      pass(d.svgCount>=$FIG_MIN,'body figures rendered >= $FIG_MIN (got '+d.svgCount+')');
      pass(d.svgAll>=$SVGALL_MIN,'body + SOLUTION figures >= $SVGALL_MIN (v9.0) (got '+d.svgAll+')');
      pass(d.rawDollarInSvg===0,'no raw LaTeX in SVG text (got '+d.rawDollarInSvg+')');
      pass(d.tables>=$TABLES_MIN,'teaching tables present >= $TABLES_MIN (got '+d.tables+')');
      pass(d.vocabHit,'lesson vocabulary present');
      pass(d.chips>=1,'nav/prereq chips >= 1 (got '+d.chips+')');
      pass(d.docScrollW<=d.innerWidth+1,'no horizontal overflow ('+d.docScrollW+' vs '+d.innerWidth+')');
      if(sc.scoreText) pass(/5\/5/.test(sc.scoreText[0]||''),'quiz scored 5/5 live ('+(sc.scoreText&&sc.scoreText[0])+')');
      pass((sc.solPills||0)>=3,'Sol. pills >= 3 after expansion (got '+(sc.solPills||0)+')');
      pass(!(sc.consoleErrors||0),'console errors 0 (got '+(sc.consoleErrors||0)+')');
    " "$P"
  }

  echo "== $LABEL (desktop 1280) =="
  agent-browser set viewport 1280 900 >/dev/null 2>&1
  run_pass desktop
  validate desktop
  echo "== $LABEL (mobile 390) =="
  agent-browser set viewport 390 844 >/dev/null 2>&1
  run_pass mobile
  validate mobile
  echo "== $LABEL (dark) =="
  agent-browser set viewport 1280 900 >/dev/null 2>&1
  agent-browser eval "document.documentElement.classList.add('dark');'dark'" >/dev/null 2>&1
  run_pass dark
  validate dark
  agent-browser eval "document.documentElement.classList.remove('dark');'light'" >/dev/null 2>&1
}

run_lesson "pf-11" "pf-the-scope-of-physics" "e2e-pf-11.page.js" 20 2 6 2
run_lesson "pf-12" "pf-the-si-system" "e2e-pf-12.page.js" 25 2 6 2
run_lesson "pf-13" "pf-estimation-and-order-of-magnitude" "e2e-pf-13.page.js" 20 2 6 1
run_lesson "pf-14" "pf-the-physicists-tool-kit" "e2e-pf-14.page.js" 20 2 6 2
run_lesson "pf-15" "pf-laws-theories-and-guesses" "e2e-pf-15.page.js" 20 2 6 1
run_lesson "pf-1R" "pf-unit-1-completion-review" "e2e-pf-1R.page.js" 25 1 4 0
echo "e2e-pf1 complete."
"""


def main() -> None:
    for slug, label, key, katex_min, fig_min, svgall_min, tables_min, vocab in SEATS:
        page = PAGE_JS.format(label=label, slug=slug, key=key, vocab_re=vocab)
        path = os.path.join(ROOT, "scripts", f"e2e-{label}.page.js")
        open(path, "w", encoding="utf-8").write(page)
        print("wrote", path)
    sh_path = os.path.join(ROOT, "scripts", "e2e-pf1.sh")
    open(sh_path, "w", encoding="utf-8").write(SH)
    os.chmod(sh_path, 0o755)
    print("wrote", sh_path)


if __name__ == "__main__":
    main()
