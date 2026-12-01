#!/usr/bin/env python3
"""gen-fchem1-e2e.py — CHEMISTRY LANE RUN 3 E2E generator (the gen-cs15-e2e.py
pattern): emits the six per-lesson .page.js probes + the e2e-fchem1.sh driver
for FOUNDATION-CHEMISTRY ch.1 (all six lessons new this close).

Pins calibrated from the source census (docs/research/fchem-ch01-wip parts,
2026-12-01): quiz keys, body/solution figure counts, KaTeX node floors,
table counts, per-lesson vocabulary regexes.
"""
import os

ROOT = "/home/z/my-project/lock-in"

SEATS = [
    # slug, label, quiz key, katex_min, fig_min (body), svgall_min, tables_min, vocab
    ("fchem-the-classification", "fchem-11", [1, 3, 0, 2, 0], 55, 4, 5, 1,
     r"matter|classification|mixture|pure|substance|element|compound|state"),
    ("fchem-particulate-nature", "fchem-12", [3, 0, 2, 1, 3], 40, 4, 6, 2,
     r"particle|diffusion|Brownian|kinetic|latent|evaporation|melting|boiling"),
    ("fchem-pure-against-mixed", "fchem-13", [0, 2, 1, 3, 2], 30, 4, 6, 1,
     r"pure|mixed|solution|colloid|suspension|Tyndall|homogeneous|heterogeneous"),
    ("fchem-separation-census", "fchem-14", [2, 1, 3, 0, 1], 22, 4, 7, 3,
     r"filtration|distillation|crystallis|chromatograph|separation|sublimation"),
    ("fchem-properties-read", "fchem-15", [1, 0, 3, 2, 0], 22, 4, 7, 2,
     r"property|physical|chemical|density|melting|boiling|conduct"),
    ("fchem-unit-1-review", "fchem-1R", [0, 1, 3, 2, 1], 18, 2, 3, 1,
     r"matter|pure|separation|particle|classification|census|review"),
]

PAGE_JS = """// e2e-{label}.page.js — targeted interactivity for FOUNDATION-CHEMISTRY lesson
// {slug} (quiz keys {key}; pins calibrated from the source census, CHEMISTRY LANE RUN 3, 2026-12-01).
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
r.termHits = (document.body.textContent.match(/{vocab}/gi) || []).length;
r.chips = Array.prototype.slice.call(document.querySelectorAll('a'))
  .filter(function (a) {{ return /\\/foundation-chemistry\\/lesson\\/fchem-/.test(a.href || ''); }}).length;
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
JSON.stringify(r);
"""

SH_HEAD = """#!/usr/bin/env bash
# e2e-fchem1.sh — per-lesson E2E for FOUNDATION-CHEMISTRY ch.1
# "Matter and Its Purity" (CHEMISTRY LANE RUN 3 close, 2026-12-01) — all six
# lessons, desktop 1280 + mobile 390 + dark-mode; quiz interactivity + KaTeX +
# console-error capture + solution-figure expansion + overflow checks
# (the e2e-stat2.sh pattern).
set -u

run_lesson () {  # $1 label, $2 slug, $3 pagejs, $4 katex_min, $5 fig_min, $6 svgall_min, $7 tables_min
  local LABEL="$1" SLUG="$2" PAGE_JS_PATH="scripts/$3"
  local KATEX_MIN="$4" FIG_MIN="$5" SVGALL_MIN="$6" TABLES_MIN="$7"
  local BASE="http://localhost:3000/book/foundation-chemistry/lesson/$SLUG"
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
      pass(d.dollarInText===0,'raw \\$ in text 0 (got '+d.dollarInText+')');
      pass(d.svgCount>=$FIG_MIN,'body figures rendered >= $FIG_MIN (got '+d.svgCount+')');
      pass(d.svgAll>=$SVGALL_MIN,'body + SOLUTION figures >= $SVGALL_MIN (v9.0) (got '+d.svgAll+')');
      pass(d.rawDollarInSvg===0,'no raw LaTeX in SVG text (got '+d.rawDollarInSvg+')');
      pass(d.tables>=$TABLES_MIN,'teaching tables present >= $TABLES_MIN (got '+d.tables+')');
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

"""

SH_TAIL = """echo "e2e-fchem1 complete."
"""


def main() -> None:
    lines = [SH_HEAD]
    for slug, label, key, katex, fig, svgall, tables, vocab in SEATS:
        page = PAGE_JS.format(
            label=label, slug=slug, key=str(key).replace("'", ""), vocab=vocab,
        )
        path = os.path.join(ROOT, "scripts", f"e2e-{label}.page.js")
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(page)
        print(f"wrote {path}")
        lines.append(
            f'run_lesson "{label}" "{slug}" "e2e-{label}.page.js" {katex} {fig} {svgall} {tables}\n'
        )
    lines.append(SH_TAIL)
    sh = os.path.join(ROOT, "scripts", "e2e-fchem1.sh")
    with open(sh, "w", encoding="utf-8") as fh:
        fh.write("".join(lines))
    os.chmod(sh, 0o755)
    print(f"wrote {sh}")


if __name__ == "__main__":
    main()
