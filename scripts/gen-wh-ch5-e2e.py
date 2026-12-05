#!/usr/bin/env python3
"""gen-wh-ch5-e2e.py — generate the ch.5 e2e page probes + driver from the
ch.4 pattern (HSS RUN 9 debt-first riders + the close gates). Four lessons,
re-keyed 4-option quiz keys 21031/03120/10312/32103. The driver takes an
optional lesson list argument so the riders can probe 5.1-5.3 before the
wh504 seat lands and all four after the close-shape assembly."""

import os

ROOT = "/home/z/my-project/lock-in"

LESSONS = {
    51: {
        "slug": "wh-voyages-and-their-instruments",
        "key": "[2, 1, 0, 3, 1]",
        "terms": r"volta|caravel|carrack|astrolabe|quadrant|portolan|rutter|compass|rudder|Columbus|da Gama|Magellan|Tordesillas|Victoria|Sanl|trade winds|westerlies|dead reckoning",
    },
    52: {
        "slug": "wh-columbian-exchange",
        "key": "[0, 3, 1, 2, 0]",
        "terms": r"Columbian exchange|Crosby|maize|potato|tomato|cacao|turkey|cassava|wheat|sugarcane|cattle|pigs|horse|smallpox|measles|syphilis|Tenochtitlan",
    },
    53: {
        "slug": "wh-atlantic-system-begins",
        "key": "[1, 0, 3, 1, 2]",
        "terms": r"Atlantic system|plantation|sugar|Madeira|Tom|Brazil|slave|Middle Passage|1441|asiento|factory|Caribbean|12.75|10.75|triangle",
    },
    54: {
        "slug": "wh-first-global-silver-economy",
        "key": "[3, 2, 1, 0, 3]",
        "terms": r"Potos|Cerro Rico|patio|amalgamation|mercury|Huancavelica|mita|Zacatecas|Manila|Acapulco|galleon|Urdaneta|single-whip|Ming|silver",
    },
}

PAGE_TEMPLATE = """// e2e-wh-{n}.page.js — targeted interactivity probe for WORLD HISTORY lesson 5.{n2} (HSS RUN 9)
// '{title}' (quiz key {key}; >= 6 body figures + >= 3 solution figures;
// the live census calibrated on the e2e-wh-41.page.js pattern).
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
    51: "The Voyages and Their Instruments",
    52: "The Columbian Exchange",
    53: "The Atlantic System Begins",
    54: "The First Global Silver Economy",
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
# e2e-wh-ch5.sh — E2E for WORLD HISTORY ch.5's lessons — HSS RUN 9.
# 5.1 'The Voyages and Their Instruments' (key [2,1,0,3,1]), 5.2 'The
# Columbian Exchange' (key [0,3,1,2,0]), 5.3 'The Atlantic System Begins'
# (key [1,0,3,1,2]), 5.4 'The First Global Silver Economy' (key [3,2,1,0,3]).
# Desktop 1280 + TRUE 390px mobile (agent-browser set viewport — the open
# --viewport flag is known broken) + dark mode; quiz interactivity + KaTeX +
# console errors + solution expansion + overflow checks. Optional lesson-list
# argument (e.g. `e2e-wh-ch5.sh 51 52 53` for the debt-first riders).
# On the e2e-wh-ch4.sh pattern.
set -u
declare -A SLUGS
SLUGS[51]="wh-voyages-and-their-instruments"
SLUGS[52]="wh-columbian-exchange"
SLUGS[53]="wh-atlantic-system-begins"
SLUGS[54]="wh-first-global-silver-economy"
declare -A KEYS
KEYS[51]="[2,1,0,3,1]"
KEYS[52]="[0,3,1,2,0]"
KEYS[53]="[1,0,3,1,2]"
KEYS[54]="[3,2,1,0,3]"
OUT=/tmp/e2e-wh-ch5
mkdir -p "$OUT"
LESSON_LIST="${@:-51 52 53 54}"

# one-shell server guard (the sandbox reaps the dev server between calls)
if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  nohup bun run dev > /tmp/dev.log 2>&1 < /dev/null &
  for i in $(seq 1 40); do
    sleep 2
    curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break
  done
fi

for N in $LESSON_LIST; do
  SLUG="${SLUGS[$N]}"
  PAGE_JS=$(cat "scripts/e2e-wh-$N.page.js")
  BASE="http://localhost:3000/book/world-history/lesson/$SLUG"
  CODE=$(curl -s -o /dev/null -w '%{http_code}' "$BASE")
  echo "== lesson 5.$((N-50)) ($SLUG): route warm $CODE =="
  if [ "$CODE" != "200" ]; then echo "   SKIP (route not 200 — seat not assembled yet?)"; continue; fi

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
      console.log('[5.$((N-50)) '+process.argv[1]+']');
      pass(d.hasBody,'lesson body');
      pass(d.quizClicked===5,'quiz 5/5 on keys ${KEYS[$N]} (got '+d.quizClicked+')');
      pass(d.showButtons>=15,'show-solution buttons >= 15 (got '+d.showButtons+')');
      pass(d.katexNodes>0,'KaTeX renders ('+d.katexNodes+' nodes)');
      pass(d.katexErrors===0,'0 KaTeX errors');
      pass(d.dollarInText===0,'no raw \\$ in prose');
      pass(d.svgAll>=9,'SVGs >= 9 (6 body + 3 solution; got '+d.svgAll+')');
      pass(d.rawDollarInSvg===0,'SVG text hygiene');
      pass(d.termHits>=120,'vocabulary >= 120 hits (got '+d.termHits+')');
      pass(d.docScrollW<=d.innerWidth+2,'no horizontal overflow ('+d.docScrollW+' <= '+d.innerWidth+')');
      pass((sc.consoleErrors||0)===0,'console errors 0 (got '+(sc.consoleErrors||0)+')');
    " "$MODE"
  done
done
agent-browser close >/dev/null 2>&1 || true
echo "e2e-wh-ch5 done"
"""

path = os.path.join(ROOT, "scripts/e2e-wh-ch5.sh")
open(path, "w").write(DRIVER)
os.chmod(path, 0o755)
print("wrote", path)
