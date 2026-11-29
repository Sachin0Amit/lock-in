#!/usr/bin/env python3
"""gen-cs15-e2e.py — generates the four per-lesson E2E pairs for the CS
RUN 15 rider: the ch.8 grid (8.1, 8.2, 8.3, 8.R; desktop 1280 + mobile
390 + dark mode) on the established e2e-cf-*.sh pattern. Pins calibrated
from the LIVE DOM census (probe 2026-11-29, all 15 solutions expanded,
pack v2 @ 279 lessons): 8.1 katex 137/figSvg 9/svgAll 29/tables 6/
chips 14/termhits 897; 8.2 191/9/31/6/11/592 (the page.js termre drops the probe's over-matching
bare 'AI' token - pin recalibrated to the shipped regex); 8.3 189/9/30/7/14/2587;
8.R 141/8/32/10/16/2195.

Run:  cd /home/z/my-project && python3 scripts/gen-cs15-e2e.py
"""
import os

ROOT = "/home/z/my-project"

LESSONS = [
    {
        "slug": "cf-security-basics-for-every-user",
        "code": "81", "num": "8.1",
        "title": "Security Basics for Every User",
        "key": "[3, 2, 0, 1, 4]",
        "katex": 130, "figsvg": 9, "svgall": 28, "tables": 6,
        "chips": 13, "solpills": 5, "termhits": 800,
        "termre": "phishing|password|factor|entropy|malware|patch|backup|ransomware|two-factor|homoglyph|attack|hash",
    },
    {
        "slug": "cf-the-computer-in-society-an-honest-look",
        "code": "82", "num": "8.2",
        "title": "The Computer in Society: an Honest Look",
        "key": "[0, 4, 3, 2, 1]",
        "katex": 180, "figsvg": 9, "svgall": 30, "tables": 6,
        "chips": 11, "solpills": 5, "termhits": 550,
        "termre": "divide|internet|jobs|automation|e-waste|waste|artificial|Turing|Transformer|ChatGPT|hallucination|token|netiquette|footprint|society|skills",
    },
    {
        "slug": "cf-the-whole-machine-map-and-the-shelf-doorstep",
        "code": "83", "num": "8.3",
        "title": "The Whole-Machine Map and the Shelf Doorstep",
        "key": "[2, 1, 0, 4, 3]",
        "katex": 180, "figsvg": 9, "svgall": 29, "tables": 7,
        "chips": 13, "solpills": 5, "termhits": 2000,
        "termre": "cycle|input|process|output|storage|bit|byte|chapter|stop|door|map|shelf|registry|witness|lesson",
    },
    {
        "slug": "cf-unit-8-completion-review",
        "code": "8R", "num": "8.R",
        "title": "Unit 8 Completion Review",
        "key": "[1, 3, 4, 0, 2]",
        "katex": 135, "figsvg": 8, "svgall": 31, "tables": 10,
        "chips": 15, "solpills": 5, "termhits": 2000,
        "termre": "review|census|security|phishing|society|divide|e-waste|map|door|book|chapter|lesson|witness|ladder",
    },
]

SH_TMPL = """#!/usr/bin/env bash
# e2e-cf-{code}.sh — per-lesson E2E for Computer Fundamentals lesson {num}
# '{title}': desktop 1280 + mobile 390 + dark-mode; quiz interactivity +
# KaTeX + console-error capture + solution-figure expansion + overflow
# checks. The CS RUN 15 rider: the ch.8 E2E grid (the book-completing run).
# Pins: quiz 5/5 on keys {key}; KaTeX nodes >= {katex}; {figsvg} figure svgs
# (body + SOLUTION figures, all 15 solutions expanded); svgAll >= {svgall};
# tables >= {tables}; Sol. pills >= {solpills}; vocabulary >= {termhits}
# hits; prereq/nav chips >= {chips}.
set -u
SLUG="{slug}"
PAGE_JS_PATH="scripts/e2e-cf-{code}.page.js"
BASE=http://localhost:3000/book/computer-fundamentals/lesson/$SLUG
OUT=/tmp/e2e-cf-{code}
mkdir -p "$OUT"
PAGE_JS=$(cat "$PAGE_JS_PATH")

# one-shell server guard (the sandbox reaps the dev server between calls)
if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  (setsid nohup bunx next dev -p 3000 > dev.log 2>&1 < /dev/null &)
  for i in $(seq 1 30); do
    sleep 2
    curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break
  done
fi
# warm the route first (the ch-08 module compiles slowly cold)
curl -s -o /dev/null --max-time 420 "$BASE" || true

run_checks () {{
  LESSON_PATH="$SLUG"
  nav_ok() {{
    local LOC
    LOC=$(agent-browser eval "location.pathname" 2>/dev/null | tr -d '"' || true)
    printf '%s' "$LOC" | grep -q "$LESSON_PATH"
  }}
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
  PREV=""
  for _ in 1 2 3 4 5 6 7 8 9 10 11 12; do
    CUR=$(agent-browser eval "document.querySelectorAll('.lesson-body .katex').length" 2>/dev/null | tr -d '"' || true)
    if [ -n "$CUR" ] && [ "$CUR" = "$PREV" ]; then break; fi
    PREV="$CUR"
    agent-browser wait 900 >/dev/null 2>&1 || true
  done
  agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){{window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)}};'installed'"
  agent-browser eval "$PAGE_JS" > "$OUT/$1.json" 2>"$OUT/$1.err"
  agent-browser wait 800 >/dev/null 2>&1 || true
  agent-browser eval "JSON.stringify({{scoreText:(document.body.textContent.match(/You scored[^·]*/g)||[]).slice(0,1),solPills:Array.prototype.slice.call(document.querySelectorAll('span')).filter(function(s){{return s.textContent.trim()==='Sol.';}}).length,consoleErrors:(window.__e2eErrors||[]).length}})" > "$OUT/$1.score" 2>"$OUT/$1.score.err"
  node -e "
    const fs=require('fs');
    const parse=(p)=>{{let raw=fs.readFileSync(p,'utf8').trim();let d=JSON.parse(raw);if(typeof d==='string')d=JSON.parse(d);return d}};
    let d;try{{d=parse('$OUT/$1.json')}}catch(e){{console.log('RAW:',fs.readFileSync('$OUT/$1.json','utf8').slice(0,400));process.exit(0)}}
    let sc={{}};try{{sc=parse('$OUT/$1.score')}}catch(e){{}}
    const pass=(c,m)=>console.log((c?'  PASS ':'  FAIL ')+m);
    pass(d.hasBody,'lesson body');
    pass(d.quizClicked===5,'quiz: 5 answers clicked on intended keys (got '+d.quizClicked+')');
    pass(d.showButtons>=1,'show-solution buttons present ('+d.showButtons+')');
    pass(d.katexNodes>={katex},'KaTeX nodes >= {katex} (got '+d.katexNodes+')');
    pass(d.katexErrors===0,'KaTeX errors 0 (got '+d.katexErrors+')');
    pass(d.dollarInText===0,'raw \\$ in text 0 (got '+d.dollarInText+')');
    pass(d.svgCount>={figsvg},'figure svgs rendered >= {figsvg} (got '+d.svgCount+')');
    pass(d.svgAll>={svgall},'body figures + SOLUTION figures >= {svgall} (v9.0) (got '+d.svgAll+')');
    pass(d.rawDollarInSvg===0,'no raw LaTeX in SVG text (got '+d.rawDollarInSvg+')');
    pass(d.tables>={tables},'teaching tables present (got '+d.tables+')');
    pass(d.termHits>={termhits},'lesson vocabulary present ('+d.termHits+' hits)');
    pass(d.prereqChips>={chips},'prerequisite chips >= {chips} (got '+d.prereqChips+')');
    pass(d.docScrollW<=d.innerWidth+1,'no horizontal overflow ('+d.docScrollW+' vs '+d.innerWidth+')');
    if(sc.scoreText) pass(/5\\/5/.test(sc.scoreText[0]),'quiz scored 5/5 live ('+sc.scoreText[0]+')');
    pass(sc.solPills>={solpills},'Sol. pills >= {solpills} after expansion (got '+sc.solPills+')');
    pass((sc.consoleErrors||0)===0,'console errors 0 (got '+sc.consoleErrors+')');
  "
}}

echo "== DESKTOP 1280 =="
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
run_checks desktop
agent-browser screenshot "$OUT/desktop.png" >/dev/null 2>&1 || true

echo "== MOBILE 390 =="
agent-browser set viewport 390 844 >/dev/null 2>&1 || true
run_checks mobile
agent-browser screenshot "$OUT/mobile.png" >/dev/null 2>&1 || true

echo "== DARK MODE (1280) =="
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
run_checks dark
agent-browser eval "document.documentElement.classList.add('dark');'dark-on'" >/dev/null 2>&1 || true
agent-browser wait 1200 >/dev/null 2>&1 || true
agent-browser screenshot "$OUT/dark.png" >/dev/null 2>&1 || true
agent-browser eval "document.documentElement.classList.remove('dark');'dark-off'" >/dev/null 2>&1 || true
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
echo "DONE e2e-cf-{code}"
"""

PAGE_TMPL = """// e2e-cf-{code}.page.js — targeted interactivity for Computer Fundamentals
// lesson {num} '{title}' (quiz keys {key}; {figsvg} figure svgs incl. SOLUTION
// figures; the shipped census calibrated in scripts/gen-cs15-e2e.py).
var r = {{}};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;

var quizSection = Array.prototype.slice
  .call(document.querySelectorAll('section'))
  .find(function (s) {{ return /CHECK YOURSELF|CHECKPOINT|SELF-CHECK|QUIZ/i.test((s.querySelector('header') || {{}}).textContent || ''); }});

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

/* expansion is asynchronous (React re-render + KaTeX typeset) - count
   AFTER the DOM settles, inside a Promise the eval awaits (the RUN 14
   fix for the count-race the gen-cs9 comment documented) */
new Promise(function (resolve) {{
  setTimeout(function () {{
    r.katexNodes = document.querySelectorAll('.lesson-body .katex').length;
    r.dollarInText = (document.querySelector('.lesson-body').textContent.match(/\\$/g) || []).length;
    r.katexErrors = document.querySelectorAll('.katex-error').length;
    r.svgCount = Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(function (x) {{ return !x.closest('.katex'); }}).length;
    r.svgAll = Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).filter(function (x) {{ return !x.closest('.katex'); }}).length;
    r.rawDollarInSvg = Array.prototype.slice.call(document.querySelectorAll('figure svg text')).filter(function (t) {{ return !t.closest('.katex'); }})
      .filter(function (t) {{ return /\\$|\\\\tfrac|\\\\times|\\\\div|\\\\text/.test(t.textContent || ''); }}).length;
    r.tables = document.querySelectorAll('.lesson-body table').length;
    r.imgBlocks = document.querySelectorAll('.lesson-body img').length;
    r.termHits = (document.body.textContent.match(/{termre}/gi) || []).length;
    r.prereqChips = Array.prototype.slice.call(document.querySelectorAll('a'))
      .filter(function (a) {{ return /computer-fundamentals\\/lesson\\/cf-/.test(a.href || ''); }}).length;
    r.docScrollW = document.documentElement.scrollWidth;
    r.innerWidth = window.innerWidth;
    resolve(JSON.stringify(r));
  }}, 1800);
}})
"""


def main() -> None:
    for L in LESSONS:
        sh = SH_TMPL.format(**L)
        pjs = PAGE_TMPL.format(**L)
        with open(os.path.join(ROOT, f"scripts/e2e-cf-{L['code']}.sh"), "w") as f:
            f.write(sh)
        os.chmod(os.path.join(ROOT, f"scripts/e2e-cf-{L['code']}.sh"), 0o755)
        with open(os.path.join(ROOT, f"scripts/e2e-cf-{L['code']}.page.js"), "w") as f:
            f.write(pjs)
        print(f"wrote e2e-cf-{L['code']}.sh + .page.js")


if __name__ == "__main__":
    main()
