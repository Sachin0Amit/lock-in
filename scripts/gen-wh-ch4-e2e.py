#!/usr/bin/env python3
"""gen-wh-ch4-e2e.py — generate the ch.4 e2e page probes + driver from the
ch.3 pattern (HSS RUN 7). Four lessons, re-keyed 4-option quiz keys."""

import os

ROOT = "/home/z/my-project/lock-in"

LESSONS = {
    41: {
        "slug": "wh-indian-ocean-world",
        "key": "[1, 3, 2, 0, 1]",
        "terms": r"monsoon|dhow|Kilwa|Sofala|Swahili|Gujarat|Calicut|Malacca|Hormuz|Zheng He|diaspora|treasure ship",
    },
    42: {
        "slug": "wh-trans-saharan-caravans",
        "key": "[2, 0, 1, 3, 2]",
        "terms": r"sand roads|Taghaza|Sijilmasa|Timbuktu|Sahel|camel|Mansa Musa|Mali|Catalan Atlas|gold|salt",
    },
    43: {
        "slug": "wh-goods-technologies-religions-in-motion",
        "key": "[3, 2, 3, 1, 0]",
        "terms": r"Pax Mongolica|paper|gunpowder|compass|Caffa|plague|Black Death|Sufi|Marco Polo|Ibn Battuta|Talas|Messina",
    },
    44: {
        "slug": "wh-land-and-sea-route-comparison",
        "key": "[0, 1, 3, 2, 0]",
        "terms": r"capacity|choke point|oasis node|monsoon|caravan|Zheng He|da Gama|hold proxy|Santa Maria|Malacca|Hormuz",
    },
}

PAGE_TEMPLATE = """// e2e-wh-{n}.page.js — targeted interactivity probe for WORLD HISTORY lesson 4.{n2} (HSS RUN 7)
// '{title}' (quiz key {key}; 4 body figures + 3 solution figures;
// the live census calibrated on the e2e-wh-31.page.js pattern).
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
r.tables = document.querySelectorAll('.lesson-body table').length;
r.termHits = (document.body.textContent.match(/{terms}/gi) || []).length;
r.prereqChips = Array.prototype.slice.call(document.querySelectorAll('a'))
  .filter(function (a) {{ return /world-history\\/lesson\\/wh-/.test(a.href || ''); }}).length;
r.docScrollW = document.documentElement.scrollWidth;
r.innerWidth = window.innerWidth;
JSON.stringify(r);
"""

TITLES = {
    41: "The Indian Ocean World",
    42: "The Trans-Saharan Caravans",
    43: "Goods, Technologies, Religions in Motion",
    44: "The Land and Sea Route Comparison",
}

for n, meta in LESSONS.items():
    page = PAGE_TEMPLATE.format(
        n=n,
        n2=str(n)[1],
        title=TITLES[n],
        key=meta["key"],
        list=meta["key"],
        terms=meta["terms"],
    )
    path = os.path.join(ROOT, f"scripts/e2e-wh-{n}.page.js")
    open(path, "w").write(page)
    print("wrote", path)

DRIVER = """#!/usr/bin/env bash
# e2e-wh-ch4.sh — E2E for WORLD HISTORY ch.4's four lessons — HSS RUN 7.
# 4.1 'The Indian Ocean World' (key [1,3,2,0,1]), 4.2 'The Trans-Saharan
# Caravans' (key [2,0,1,3,2]), 4.3 'Goods, Technologies, Religions in
# Motion' (key [3,2,3,1,0]), 4.4 'The Land and Sea Route Comparison'
# (key [0,1,3,2,0]). Desktop 1280 + TRUE 390px mobile (agent-browser set
# viewport — the open --viewport flag is known broken) + dark mode; quiz
# interactivity + KaTeX + console errors + solution expansion + overflow
# checks. On the e2e-wh-ch3.sh pattern.
set -u
declare -A SLUGS
SLUGS[41]="wh-indian-ocean-world"
SLUGS[42]="wh-trans-saharan-caravans"
SLUGS[43]="wh-goods-technologies-religions-in-motion"
SLUGS[44]="wh-land-and-sea-route-comparison"
declare -A KEYS
KEYS[41]="[1,3,2,0,1]"
KEYS[42]="[2,0,1,3,2]"
KEYS[43]="[3,2,3,1,0]"
KEYS[44]="[0,1,3,2,0]"
OUT=/tmp/e2e-wh-ch4
mkdir -p "$OUT"

# one-shell server guard (the sandbox reaps the dev server between calls)
if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  nohup bun run dev > /tmp/dev.log 2>&1 < /dev/null &
  for i in $(seq 1 40); do
    sleep 2
    curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break
  done
fi

for N in 41 42 43 44; do
  SLUG="${SLUGS[$N]}"
  PAGE_JS=$(cat "scripts/e2e-wh-$N.page.js")
  BASE="http://localhost:3000/book/world-history/lesson/$SLUG"
  CODE=$(curl -s -o /dev/null -w '%{http_code}' "$BASE")
  echo "== lesson 4.$((N-40)) ($SLUG): route warm $CODE =="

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

  # dark mode probe (desktop)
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
      console.log('[4.$((N-40)) '+process.argv[1]+']');
      pass(d.hasBody,'lesson body');
      pass(d.quizClicked===5,'quiz 5/5 on keys ${KEYS[$N]} (got '+d.quizClicked+')');
      pass(d.showButtons>=15,'show-solution buttons >= 15 (got '+d.showButtons+')');
      pass(d.katexNodes>0,'KaTeX renders ('+d.katexNodes+' nodes)');
      pass(d.katexErrors===0,'0 KaTeX errors');
      pass(d.dollarInText===0,'no raw \\$ in prose');
      pass(d.svgAll>=7,'SVGs >= 7 (4 body + 3 solution; got '+d.svgAll+')');
      pass(d.rawDollarInSvg===0,'SVG text hygiene');
      pass(d.termHits>=120,'vocabulary >= 120 hits (got '+d.termHits+')');
      pass(d.docScrollW<=d.innerWidth+2,'no horizontal overflow ('+d.docScrollW+' <= '+d.innerWidth+')');
      pass((sc.consoleErrors||0)===0,'console errors 0 (got '+(sc.consoleErrors||0)+')');
    " "$MODE"
  done
done
agent-browser close >/dev/null 2>&1 || true
echo "e2e-wh-ch4 done"
"""

path = os.path.join(ROOT, "scripts/e2e-wh-ch4.sh")
open(path, "w").write(DRIVER)
os.chmod(path, 0o755)
print("wrote", path)
