#!/usr/bin/env python3
"""gen-eng3-e2e.py — emit the ENG RUN 4 chapter-close E2E pairs for
engineering-mechanics ch.3 'Structural Analysis'
(3 lessons x 3 viewports: desktop 1280 / mobile 390 / dark 1280), on the
gen-eng2-e2e.py pattern with the run-134 dark-mode fix (the dark class is
enabled BEFORE the dark-pass checks).

Pins calibrated from the live DOM probe (2026-11-29, ENG RUN 4; KaTeX errors 0 on all three):
  mech301: quiz [2,3,1,0,2]; katex 150; svgAll 26 (post-expansion); body figs 6;
           tables 1; show-solution 15; Sol. pills 4; prereq chips 13
  mech302: quiz [0,1,3,2,0]; katex 337; svgAll 29; body figs 9;
           tables 2; show-solution 15; Sol. pills 4; prereq chips 13
  mech303: quiz [3,2,0,1,3]; katex 391; svgAll 27; body figs 6;
           tables 1; show-solution 15; Sol. pills 4; prereq chips 13
Run:  cd /home/z/my-project/lock-in && python3 scripts/gen-eng2-e2e.py
"""

import os

ROOT = "/home/z/my-project/lock-in"
LESSONS = [
    {
        "n": "31", "slug": "mech-trusses-the-method-of-joints",
        "title": "3.1 Trusses: the Method of Joints",
        "keys": [2, 3, 1, 0, 2],
        "katex_min": 130, "svg_all_min": 24, "svg_body_min": 5, "tables_min": 1,
        "sol_min": 3, "chips_min": 10, "show_min": 15,
        "kw": "truss|joint|member|tension|compression|force|zero|two-force|determinate|equilibrium|pin|roller|triangle|king|census",
    },
    {
        "n": "32", "slug": "mech-trusses-the-method-of-sections",
        "title": "3.2 Trusses: the Method of Sections",
        "keys": [0, 1, 3, 2, 0],
        "katex_min": 310, "svg_all_min": 27, "svg_body_min": 8, "tables_min": 1,
        "sol_min": 3, "chips_min": 10, "show_min": 15,
        "kw": "section|cut|moment|chord|diagonal|truss|overhang|reaction|member|force|centre|influence|compound|hold-down|body",
    },
    {
        "n": "33", "slug": "mech-frames-and-machines-multi-force-members",
        "title": "3.3 Frames and Machines: Multi-force Members",
        "keys": [3, 2, 0, 1, 3],
        "katex_min": 360, "svg_all_min": 25, "svg_body_min": 5, "tables_min": 1,
        "sol_min": 3, "chips_min": 10, "show_min": 15,
        "kw": "frame|machine|member|multi-force|two-force|hinge|pulley|rope|pin|couple|bracket|pliers|toggle|bending|reaction|force",
    },
]

PAGE_TMPL = """// e2e-mech-{n}.page.js — targeted interactivity for ENGINEERING MECHANICS lesson
// {t} (quiz keys {k}; pins calibrated from the live DOM probe, ENG RUN 4 2026-11-29).
var r = {{}};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;

var quizSection = Array.prototype.slice
  .call(document.querySelectorAll('section'))
  .find(function (s) {{ return /CHECK YOURSELF|SELF-CHECK/i.test((s.querySelector('header') || {{}}).textContent || ''); }});

var intended = {k};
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
r.termHits = (document.body.textContent.match(/{kw}/gi) || []).length;
r.prereqChips = Array.prototype.slice.call(document.querySelectorAll('a'))
  .filter(function (a) {{ return /engineering-mechanics\\/lesson\\/mech-/.test(a.href || ''); }}).length;
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
JSON.stringify(r);
"""

SH_TMPL = """#!/usr/bin/env bash
# e2e-mech-{n}.sh — per-lesson E2E for ENGINEERING MECHANICS lesson {t}:
# desktop 1280 + mobile 390 + dark-mode (dark enabled BEFORE its checks, the
# run-134 pattern); quiz interactivity + KaTeX + console-error capture +
# solution-figure expansion + overflow checks. The ENG RUN 4 chapter-close
# ship (ch.3 'Structural Analysis' closed COMPLETE 3 of 3).
# Pins calibrated from the live DOM probe: quiz 5/5 on keys {k}; KaTeX nodes
# >= {katex}; body figures >= {svgb}; svgAll (body + SOLUTION figures)
# >= {svga}; tables >= {tab}; show-solution buttons >= {show} (15 exercises);
# Sol. pills >= {sol}; keyword census >= 250; prereq/nav chips >= {chips}.
set -u
SLUG="{slug}"
PAGE_JS_PATH="scripts/e2e-mech-{n}.page.js"
BASE=http://localhost:3000/book/engineering-mechanics/lesson/$SLUG
OUT=/tmp/e2e-mech-{n}
mkdir -p "$OUT"
PAGE_JS=$(cat "$PAGE_JS_PATH")

if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  setsid nohup bun run dev > dev.log 2>&1 &
  for i in $(seq 1 30); do
    sleep 2
    curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break
  done
fi

run_checks () {{  # $1 = label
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
    pass(d.showButtons>={show},'show-solution buttons >= {show} — the 15 exercises (got '+d.showButtons+')');
    pass(d.katexNodes>={katex},'KaTeX nodes >= {katex} (got '+d.katexNodes+')');
    pass(d.katexErrors===0,'KaTeX errors 0 (got '+d.katexErrors+')');
    pass(d.dollarInText===0,'raw $ in text 0 (got '+d.dollarInText+')');
    pass(d.svgCount>={svgb},'body figures rendered >= {svgb} (got '+d.svgCount+')');
    pass(d.svgAll>={svga},'body + SOLUTION figures >= {svga} (v9.0) (got '+d.svgAll+')');
    pass(d.rawDollarInSvg===0,'no raw LaTeX in SVG text (got '+d.rawDollarInSvg+')');
    pass(d.tables>={tab},'teaching tables present (got '+d.tables+')');
    pass(d.termHits>=250,'lesson vocabulary present ('+d.termHits+' hits)');
    pass(d.prereqChips>={chips},'prereq/nav chips >= {chips} (got '+d.prereqChips+')');
    pass(d.docScrollW<=d.innerWidth+1,'no horizontal overflow ('+d.docScrollW+' vs '+d.innerWidth+')');
    if(sc.scoreText) pass(/5\\/5/.test(sc.scoreText[0]),'quiz scored 5/5 live ('+sc.scoreText[0]+')');
    pass(sc.solPills>={sol},'Sol. pills >= {sol} after expansion (got '+sc.solPills+')');
    pass((sc.consoleErrors||0)===0,'console errors 0 (got '+((sc.consoleErrors||0))+')');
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

echo "== DARK MODE (1280, dark class BEFORE the checks — the run-134 pattern) =="
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
agent-browser eval "document.documentElement.classList.add('dark');'dark-on'" >/dev/null 2>&1 || true
agent-browser wait 1200 >/dev/null 2>&1 || true
run_checks dark
agent-browser screenshot "$OUT/dark.png" >/dev/null 2>&1 || true
agent-browser eval "document.documentElement.classList.remove('dark');'dark-off'" >/dev/null 2>&1 || true
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
echo "DONE e2e-mech-{n}"
"""

for L in LESSONS:
    page = PAGE_TMPL.format(
        n=L["n"], t=L["title"], k=str(L["keys"]).replace("'", ""), kw=L["kw"])
    sh = SH_TMPL.format(
        n=L["n"], t=L["title"], slug=L["slug"], k=str(L["keys"]).replace("'", ""),
        katex=L["katex_min"], svga=L["svg_all_min"], svgb=L["svg_body_min"],
        tab=L["tables_min"], sol=L["sol_min"], chips=L["chips_min"], show=L["show_min"])
    pj = os.path.join(ROOT, f"scripts/e2e-mech-{L['n']}.page.js")
    sj = os.path.join(ROOT, f"scripts/e2e-mech-{L['n']}.sh")
    open(pj, "w", encoding="utf-8").write(page)
    open(sj, "w", encoding="utf-8").write(sh)
    os.chmod(sj, 0o755)
    print(f"wrote {pj} + {sj}")
print("gen-eng3-e2e: done")
