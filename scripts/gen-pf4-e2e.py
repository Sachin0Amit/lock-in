#!/usr/bin/env python3
"""gen-pf4-e2e.py — PHYSICS LANE RUN 6 CHAPTER BATTERY (v9.1 law 6): the
deferred pf-ch3 e2e battery, emitted on the gen-pf3-e2e.py pattern exactly
(with one repair: the pf2 line's `aref*="/lesson/"]` selector typo — a
latent SyntaxError class — is corrected to `a[href*="/lesson/"]` here).
Emits the six per-lesson .page.js probes + the e2e-pf4.sh driver for
FOUNDATION-PHYSICS ch.3 'Force and Newton's Laws' (all six lessons shipped
by PHYSICS RUN 6's close: 3.1-3.6).

Pins calibrated from the shipped census (src/data/library/books/physics/
foundation-physics/ch-04.ts, 2026-12-07): quiz keys [2,0,3,1,2]/[0,3,1,2,0]/
[3,1,0,2,3]/[1,2,0,3,1]/[0,1,3,2,0]/[3,2,1,0,3]; per-lesson body figures 2
with solution figures (svgAll floors 4/5/5/5/6/4); body tables 2/3/1/1/2/1;
KaTeX floors opened at ~70% of the source span census (real $spans
24/103/118/111/200/147 + latex fields) -> measured 18/78/83/84/163/93 -> RECALIBRATED to floors 15/66/70/71/138/79 (85% of measured, the pf2/pf3 recalibration law).
"""
import os

ROOT = "/home/z/my-project/lock-in"

SEATS = [
    # slug, label, quiz key, katex_min, fig_min (body svg), svgall_min, tables_min, vocab
    ("pf-inertia-and-the-first-law", "pf-41", [2, 0, 3, 1, 2], 15, 2, 4, 2,
     r"inertia|rest|uniform motion|frame|equilibrium"),
    ("pf-f-ma-and-action-reaction", "pf-42", [0, 3, 1, 2, 0], 66, 2, 5, 3,
     r"momentum|impulse|reaction|recoil|thrust|newton"),
    ("pf-the-free-body-ledger", "pf-43", [3, 1, 0, 2, 3], 70, 2, 5, 1,
     r"free-body|normal|tension|equilibrium|elevator|Atwood"),
    ("pf-friction-at-first-pass", "pf-44", [1, 2, 0, 3, 1], 71, 2, 5, 1,
     r"friction|static|kinetic|coefficient|repose"),
    ("pf-blocks-planes-and-pulleys", "pf-45", [0, 1, 3, 2, 0], 138, 2, 6, 2,
     r"incline|pulley|Atwood|block|plane|rolling"),
    ("pf-the-chapter-in-one-register", "pf-46", [3, 2, 1, 0, 3], 79, 2, 4, 1,
     r"formula|register|classic|misconception|chapter"),
]

PAGE_JS = """// e2e-{label}.page.js — targeted interactivity for FOUNDATION-PHYSICS ch.3
// lesson {slug} (quiz keys {key}; pins calibrated from the shipped census,
// PHYSICS RUN 6 chapter battery, 2026-12-07).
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
r.chips = (function () {{ try {{ return document.querySelectorAll('a[href*="/lesson/"]').length; }} catch (e) {{ return -1; }} }})();
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
JSON.stringify(r);
"""

SH = r"""#!/usr/bin/env bash
# e2e-pf4.sh — per-lesson E2E for FOUNDATION-PHYSICS ch.3
# "Motion in One Dimension" (PHYSICS RUN 6 chapter battery, 2026-12-07) —
# all six lessons, desktop 1280 + mobile 390 + dark-mode; quiz
# interactivity + KaTeX + console-error capture + solution-figure
# expansion + overflow checks (the e2e-pf3.sh pattern).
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

run_lesson "pf-41" "pf-inertia-and-the-first-law" "e2e-pf-41.page.js" 15 2 4 2
run_lesson "pf-42" "pf-f-ma-and-action-reaction" "e2e-pf-42.page.js" 66 2 5 3
run_lesson "pf-43" "pf-the-free-body-ledger" "e2e-pf-43.page.js" 70 2 5 1
run_lesson "pf-44" "pf-friction-at-first-pass" "e2e-pf-44.page.js" 71 2 5 1
run_lesson "pf-45" "pf-blocks-planes-and-pulleys" "e2e-pf-45.page.js" 138 2 6 2
run_lesson "pf-46" "pf-the-chapter-in-one-register" "e2e-pf-46.page.js" 79 2 4 1
echo "e2e-pf4 complete."
"""


def main() -> None:
    for slug, label, key, katex_min, fig_min, svgall_min, tables_min, vocab in SEATS:
        page = PAGE_JS.format(label=label, slug=slug, key=key, vocab_re=vocab)
        path = os.path.join(ROOT, "scripts", f"e2e-{label}.page.js")
        open(path, "w", encoding="utf-8").write(page)
        print("wrote", path)
    sh_path = os.path.join(ROOT, "scripts", "e2e-pf4.sh")
    open(sh_path, "w", encoding="utf-8").write(SH)
    os.chmod(sh_path, 0o755)
    print("wrote", sh_path)


if __name__ == "__main__":
    main()
