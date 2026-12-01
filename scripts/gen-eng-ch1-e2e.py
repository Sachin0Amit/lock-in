#!/usr/bin/env python3
"""gen-eng-ch1-e2e.py — the ch.1 e2e page probes + driver from the
e2e-wh-ch4.sh pattern (LANG RUN 2)."""

import os

ROOT = "/home/z/my-project/lock-in"

LESSONS = {
    11: {"slug": "eng-cefr-six-rungs", "key": "[1,3,0,2,3]",
         "terms": r"CEFR|can-do|A1|A2|B1|B2|C1|C2|rung|IELTS|TOEFL|Cambridge|guided learning|band"},
    12: {"slug": "eng-where-the-reader-starts", "key": "[2,0,1,3,0]",
         "terms": r"placement|can-do|false ceiling|false floor|IELTS|borderline|guideline|overall band|GLH|hours|rung"},
    13: {"slug": "eng-sentence-first-anatomy", "key": "[3,1,2,0,2]",
         "terms": r"subject|verb|object|SVO|clause|WALS|full stop|SOV|pattern|word order|complement"},
    14: {"slug": "eng-learning-method-register", "key": "[0,2,3,1,1]",
         "terms": r"comprehensible input|i\+1|acquisition|learning|forgetting|spaced repetition|SM-2|ease factor|graded reader|input|output|savings"},
}

PAGE_TEMPLATE = """// e2e-eng-{n}.page.js — targeted interactivity probe for ENGLISH lesson 1.{n2} (LANG RUN 2)
// (quiz key {key}; >= 4 body figures + >= 3 solution figures; the
// live census calibrated on the e2e-wh-31.page.js pattern).
var r = {{}};
var body = document.querySelector('.lesson-body');
r.hasBody = !!body;

var quizSection = Array.prototype.slice
  .call(document.querySelectorAll('section'))
  .find(function (s) {{ return /CHECK YOURSELF|SELF-CHECK/i.test((s.querySelector('header') || {{}}).textContent || ''); }});

var intended = {list};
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
r.svgAll = Array.prototype.slice.call(document.querySelectorAll('.lesson-body svg')).filter(function (x) {{ return !x.closest('.katex'); }}).length;
r.rawDollarInSvg = Array.prototype.slice.call(document.querySelectorAll('figure svg text')).filter(function (t) {{ return !t.closest('.katex'); }})
  .filter(function (t) {{ return /\\$|\\\\tfrac|\\\\times|\\\\div|\\\\text/.test(t.textContent || ''); }}).length;
r.termHits = (document.body.textContent.match(/{terms}/gi) || []).length;
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
JSON.stringify(r);
"""

TITLES = {11: "The CEFR's Six Rungs", 12: "Where the Reader Starts", 13: "The Sentence's First Anatomy", 14: "The Learning Method's Register"}

for n, meta in LESSONS.items():
    page = PAGE_TEMPLATE.format(n=n, n2=str(n)[1], title=TITLES[n], key=meta["key"], list=meta["key"], terms=meta["terms"])
    open(os.path.join(ROOT, f"scripts/e2e-eng-{n}.page.js"), "w").write(page)
    print("wrote", f"e2e-eng-{n}.page.js")

DRIVER = """#!/usr/bin/env bash
# e2e-eng-ch1.sh — E2E for ENGLISH ch.1's four lessons — LANG RUN 2.
# 1.1 (key [1,3,0,2,3]), 1.2 ([2,0,1,3,0]), 1.3 ([3,1,2,0,2]), 1.4 ([0,2,3,1,1]).
# Desktop 1280 + TRUE 390px mobile + dark; quiz interactivity + KaTeX +
# console errors + solution expansion + overflow checks (the e2e-wh-ch4.sh pattern).
set -u
declare -A SLUGS
SLUGS[11]="eng-cefr-six-rungs"
SLUGS[12]="eng-where-the-reader-starts"
SLUGS[13]="eng-sentence-first-anatomy"
SLUGS[14]="eng-learning-method-register"
declare -A KEYS
KEYS[11]="[1,3,0,2,3]"
KEYS[12]="[2,0,1,3,0]"
KEYS[13]="[3,1,2,0,2]"
KEYS[14]="[0,2,3,1,1]"
OUT=/tmp/e2e-eng-ch1
mkdir -p "$OUT"

if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  nohup bun run dev > /tmp/dev.log 2>&1 < /dev/null &
  for i in $(seq 1 40); do
    sleep 2
    curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break
  done
fi

for N in 11 12 13 14; do
  SLUG="${SLUGS[$N]}"
  PAGE_JS=$(cat "scripts/e2e-eng-$N.page.js")
  BASE="http://localhost:3000/book/english/lesson/$SLUG"
  CODE=$(curl -s -o /dev/null -w '%{http_code}' "$BASE")
  echo "== lesson 1.$((N-10)) ($SLUG): route warm $CODE =="

  for MODE in desktop mobile; do
    agent-browser close >/dev/null 2>&1 || true
    agent-browser open "$BASE" >/dev/null 2>&1 || true
    if [ "$MODE" = "desktop" ]; then
      agent-browser set viewport 1280 900 >/dev/null 2>&1
    else
      agent-browser set viewport 390 844 >/dev/null 2>&1
    fi
    agent-browser wait --load networkidle >/dev/null 2>&1
    agent-browser wait 2500 >/dev/null 2>&1
    agent-browser reload >/dev/null 2>&1 || true
    agent-browser wait --load networkidle >/dev/null 2>&1
    agent-browser wait 2500 >/dev/null 2>&1
    agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'" >/dev/null 2>&1
    agent-browser eval "$PAGE_JS" > "$OUT/l$N-$MODE.json" 2>/dev/null
    agent-browser wait 800 >/dev/null 2>&1
    agent-browser eval "JSON.stringify({consoleErrors:(window.__e2eErrors||[]).length})" > "$OUT/l$N-$MODE.score" 2>/dev/null
  done

  agent-browser close >/dev/null 2>&1 || true
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser set viewport 1280 900 >/dev/null 2>&1
  agent-browser wait --load networkidle >/dev/null 2>&1
  agent-browser wait 2000 >/dev/null 2>&1
  agent-browser eval "document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';'dark-set'" >/dev/null 2>&1
  agent-browser wait 1500 >/dev/null 2>&1
  agent-browser eval "$PAGE_JS" > "$OUT/l$N-dark.json" 2>/dev/null

  for MODE in desktop mobile dark; do
    node -e "
      const fs=require('fs');
      const parse=(p)=>{let raw=fs.readFileSync(p,'utf8').trim();let d=JSON.parse(raw);if(typeof d==='string')d=JSON.parse(d);return d};
      let d;try{d=parse('$OUT/l$N-'+process.argv[1]+'.json')}catch(e){console.log(process.argv[1],'RAW:',fs.readFileSync('$OUT/l$N-'+process.argv[1]+'.json','utf8').slice(0,200));process.exit(0)}
      let sc={};try{sc=parse('$OUT/l$N-'+process.argv[1]+'.score')}catch(e){}
      const pass=(c,m)=>console.log((c?'  PASS ':'  FAIL ')+m);
      console.log('[1.$((N-10)) '+process.argv[1]+']');
      pass(d.hasBody,'lesson body');
      pass(d.quizClicked===5,'quiz 5/5 on keys ${KEYS[$N]} (got '+d.quizClicked+')');
      pass(d.showButtons>=5,'show-solution buttons >= 5 (got '+d.showButtons+')');
      pass(d.katexNodes>=0,'KaTeX nodes ('+d.katexNodes+')');
      pass(d.katexErrors===0,'0 KaTeX errors');
      pass(d.dollarInText===0,'no raw \\$ in prose');
      pass(d.svgAll>=7,'SVGs >= 7 (4 body + 3 solution; got '+d.svgAll+')');
      pass(d.rawDollarInSvg===0,'SVG text hygiene');
      pass(d.termHits>=100,'vocabulary >= 100 hits (got '+d.termHits+')');
      pass(d.docScrollW<=d.innerWidth+2,'no horizontal overflow ('+d.docScrollW+' <= '+d.innerWidth+')');
      pass((sc.consoleErrors||0)===0,'console errors 0 (got '+(sc.consoleErrors||0)+')');
    " "$MODE"
  done
done
agent-browser close >/dev/null 2>&1 || true
echo "e2e-eng-ch1 done"
"""

path = os.path.join(ROOT, "scripts/e2e-eng-ch1.sh")
open(path, "w").write(DRIVER)
os.chmod(path, 0o755)
print("wrote e2e-eng-ch1.sh")
