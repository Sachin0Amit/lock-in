#!/usr/bin/env bash
# e2e-cs17.sh — per-lesson E2E for the CS RUN 17 seats of Digital Logic
# Design ch.1 (1.5 'Error Detection and Correction', 1.6 'Binary Codes
# and Storage Registers', 1.7 'Digital Electronics', 1.R 'Unit 1
# Completion Review'): light-mode interactivity + KaTeX + solution-figure
# expansion + overflow + console-error capture, then a dark-mode pass on
# the overflow/figure/console axes. The e2e-cf-36.sh pattern, CS RUN 17.
set -u
OUT=/tmp/e2e-cs17
mkdir -p "$OUT"

# one-shell server guard (the sandbox reaps the dev server between calls)
if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
  setsid nohup bun run dev > dev.log 2>&1 &
  for i in $(seq 1 40); do
    sleep 2
    curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null && break
  done
fi

run_lesson () {  # $1 slug  $2 label  $3 intended-keys csv  $4 expected inline svg count after expansion
  local SLUG="$1" LABEL="$2" KEYS="$3" EXPECT_SVG="$4"
  local BASE="http://localhost:3000/book/digital-logic-design/lesson/$SLUG"
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'" >/dev/null 2>&1
  local JS="var r={};var body=document.querySelector('.lesson-body');r.hasBody=!!body;
var intended=[$KEYS].map(function(v){return Number(v)});
var quizSection=Array.prototype.slice.call(document.querySelectorAll('section')).find(function(s){return /CHECK YOURSELF/i.test((s.querySelector('header')||{}).textContent||'');});
var clicked=0;
if(quizSection){var allButtons=Array.prototype.slice.call(quizSection.querySelectorAll('button')).filter(function(b){return !/retake/i.test(b.textContent||'')});
var groups={};Array.prototype.forEach.call(allButtons,function(b){var wrap=b.closest('div.px-5')||b.closest('div[class*=space-y]')||b.parentElement;var key=Array.prototype.indexOf.call(Array.prototype.slice.call(quizSection.querySelectorAll('div')).filter(function(d){return d.querySelectorAll('button').length>=5&&d.querySelectorAll('button').length<=6}),wrap);(groups[key]=groups[key]||[]).push(b)});
Object.keys(groups).sort(function(a,b){return a-b}).forEach(function(k,i){var btns=groups[k];var idx=intended[i]!==undefined?intended[i]:0;if(btns[idx]){btns[idx].click();clicked++}});}
r.quizClicked=clicked;
var showBtns=Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'')});
r.showButtons=showBtns.length;Array.prototype.forEach.call(showBtns,function(b){b.click()});
r.katexNodes=document.querySelectorAll('.lesson-body .katex').length;
r.dollarInText=(document.querySelector('.lesson-body').textContent.match(/\\\$/g)||[]).length;
r.katexErrors=document.querySelectorAll('.katex-error').length;
r.svgFigs=Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure svg')).filter(function(x){return !x.closest('.katex')}).length;
var figs=Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure svg')).filter(function(x){return !x.closest('.katex')});
r.svgRendered=figs.filter(function(s){var bb=s.getBoundingClientRect();return bb.width>50&&bb.height>40}).length;
r.tables=document.querySelectorAll('.lesson-body table').length;
r.docScrollW=document.documentElement.scrollW||document.documentElement.scrollWidth;
r.innerWidth=window.innerWidth;
r.consoleErrors=(window.__e2eErrors||[]).length;
JSON.stringify(r)"
  agent-browser eval "$JS" > "$OUT/$LABEL.json" 2>"$OUT/$LABEL.err" || true
  agent-browser wait 1400 >/dev/null 2>&1 || true
  agent-browser eval "var figs=Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure svg')).filter(function(x){return !x.closest('.katex')});JSON.stringify({svgFigs2:figs.length,svgRendered2:figs.filter(function(s){var bb=s.getBoundingClientRect();return bb.width>50&&bb.height>40}).length})" > "$OUT/$LABEL.exp" 2>"$OUT/$LABEL.exp.err" || true
  echo "$LABEL|$EXPECT_SVG" >> "$OUT/manifest.txt"
}

run_lesson dld-error-detection-and-correction 1.5 "4,0,2,1,3" 6
run_lesson dld-binary-codes-and-storage-registers 1.6 "0,3,4,2,1" 6
run_lesson dld-digital-electronics-analog-digital-circuits 1.7 "4,2,0,3,1" 6
run_lesson dld-unit-1-completion-review 1.R "3,4,1,0,2" 4

# ---- dark-mode pass on 1.5 (overflow + figures + console axes) ----
agent-browser open "http://localhost:3000/book/digital-logic-design/lesson/dld-error-detection-and-correction" >/dev/null 2>&1 || true
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser eval "try{localStorage.setItem('theme','dark');localStorage.setItem('color-theme','dark');document.documentElement.classList.add('dark');}catch(e){}'dark-attempted'" >/dev/null 2>&1 || true
agent-browser wait 2000 >/dev/null 2>&1 || true
agent-browser eval "var r={};r.darkClass=document.documentElement.classList.contains('dark');var figs=Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure svg')).filter(function(x){return !x.closest('.katex')});r.svgFigs=figs.length;r.svgRendered=figs.filter(function(s){var bb=s.getBoundingClientRect();return bb.width>50}).length;r.docScrollW=document.documentElement.scrollWidth;r.innerWidth=window.innerWidth;JSON.stringify(r)" > "$OUT/dark-1.5.json" 2>"$OUT/dark-1.5.err" || true

echo "=== RESULTS ==="
node -e '
const fs = require("fs");
const dir = "/tmp/e2e-cs17";
function parse(p) { let t = fs.readFileSync(p, "utf8").trim(); if (t.startsWith("\"")) t = JSON.parse(t); const m = t.match(/\\{[\\s\\S]*\\}/); return JSON.parse(m ? m[0] : t); }
let fails = 0;
const manifest = fs.readFileSync(dir + "/manifest.txt", "utf8").trim().split("\n");
for (const line of manifest) {
  const [label, expect] = line.split("|");
  let j; try { j = parse(dir + "/" + label + ".json"); } catch (e) { console.log("FAIL " + label + " :: no parseable json (" + e.message + ")"); fails++; continue; }
  let ex = {}; try { ex = parse(dir + "/" + label + ".exp"); } catch (e) {}
  j.svgFigs = Math.max(j.svgFigs || 0, ex.svgFigs2 || 0);
  j.svgRendered = Math.max(j.svgRendered || 0, ex.svgRendered2 || 0);
  const checks = [
    ["hasBody", j.hasBody === true],
    ["quizClicked=5", j.quizClicked === 5],
    ["katexErrors=0", j.katexErrors === 0],
    ["dollarInText=0", j.dollarInText === 0],
    ["svgFigs>=" + expect, j.svgFigs >= Number(expect)],
    ["svgRendered>=" + expect, j.svgRendered >= Number(expect)],
    ["noOverflow", j.docScrollW <= j.innerWidth + 1],
    ["consoleErrors=0", j.consoleErrors === 0],
    ["showButtons>0", j.showButtons > 0],
  ];
  const bad = checks.filter(c => !c[1]).map(c => c[0]);
  if (bad.length) { fails++; console.log("FAIL " + label + " :: " + bad.join(", ") + " :: " + JSON.stringify(j)); }
  else console.log("PASS " + label + " :: quiz 5/5, katex " + j.katexNodes + ", svgs " + j.svgRendered + "/" + j.svgFigs + " (expanded), show " + j.showButtons + ", tables " + j.tables + ", no overflow, console clean");
}
try {
  const d = parse(dir + "/dark-1.5.json");
  const okDark = d.svgRendered >= 3 && d.docScrollW <= d.innerWidth + 1;
  console.log((okDark ? "PASS" : "FAIL") + " dark-1.5 :: svgRendered " + d.svgRendered + ", overflow " + (d.docScrollW <= d.innerWidth + 1 ? "none" : d.docScrollW + ">" + d.innerWidth) + (d.darkClass ? " (dark class applied)" : " (dark class NOT applied - site theme mechanism differs; rendered checks still valid)"));
  if (!okDark) fails++;
} catch (e) { console.log("WARN dark-1.5 :: " + e.message); }
process.exit(fails > 0 ? 1 : 0);
'
echo "exit=$?"
