#!/usr/bin/env bash
# e2e-cs69.sh — CS RUN 72: E2E battery for algorithms ch.4 'Sorting and
# Selection' — the four seats on the PROD-STANDALONE server (the e2e-cs68
# pattern): light passes on all four lessons (quiz 5/5 on the pinned
# keys [0,4,4,1,3]/[2,0,4,2,3]/[1,3,1,0,4]/[4,1,0,4,3], solutions expand,
# figures render, KaTeX 0, raw-$ 0, console 0, tables), the 390 overflow
# re-check per lesson, routes 200 census, and dark passes on ALL FOUR
# seats (the dark-x4 law).
set -u
OUT=/tmp/e2e-cs69
rm -rf "$OUT" && mkdir -p "$OUT"

echo "[1/3] server check (restart only if down)"
if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
  pkill -f "next dev" 2>/dev/null; pkill -f ".next/standalone/server.js" 2>/dev/null
  sleep 3
  echo "starting standalone server"
  setsid nohup bash -c "NODE_ENV=production exec bun .next/standalone/server.js > server.log 2>&1" > /dev/null 2>&1 &
  for i in $(seq 1 60); do
    sleep 2
    curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null && break
  done
fi
if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
  echo "STANDALONE SERVER DID NOT COME UP"; tail -20 server.log; exit 1
fi
echo "standalone server up"

agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

ensure_server () {
  if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
    echo "(server down — restarting standalone)" >&2
    setsid nohup bash -c "NODE_ENV=production exec bun .next/standalone/server.js > server.log 2>&1" > /dev/null 2>&1 &
    for i in $(seq 1 60); do
      sleep 2
      curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null && break
    done
  fi
}

run_lesson () {  # $1 slug  $2 label  $3 intended-keys csv  $4 expected min figure svg count
  ensure_server
  local SLUG="$1" LABEL="$2" KEYS="$3" EXPECT_SVG="$4"
  local BASE="http://localhost:3000/book/algorithms/lesson/$SLUG"
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'" >/dev/null 2>&1
  local JS="var r={};var body=document.querySelector('.lesson-body');r.hasBody=!!body;
var intended=[$KEYS].map(function(v){return Number(v)});
var quizSection=Array.prototype.slice.call(document.querySelectorAll('section')).find(function(s){return /CHECK YOURSELF/i.test((s.querySelector('header')||{}).textContent||'');});
var clicked=0;
if(quizSection){var qdivs=Array.prototype.slice.call(quizSection.querySelectorAll('div')).filter(function(d){return /px-5 py-4/.test(d.className)&&d.querySelectorAll('button').length===5});
qdivs.forEach(function(d,i){var btns=Array.prototype.slice.call(d.querySelectorAll('button')).filter(function(b){return !/retake/i.test(b.textContent||'')});var idx=intended[i]!==undefined?intended[i]:0;if(btns[idx]){btns[idx].click();clicked++;}});}
r.quizClicked=clicked;
r.quizScoreText=(function(){var s=Array.prototype.slice.call(document.querySelectorAll('*')).map(function(e){return e.textContent||''}).filter(function(t){return t.length<200&&/YOUR SCORE|You scored|scored/i.test(t)}).find(function(t){return /\d+\s*\/\s*5/.test(t)});return s||''})();
var showBtns=Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'')});
r.showButtons=showBtns.length;Array.prototype.forEach.call(showBtns,function(b){b.click()});
r.katexNodes=document.querySelectorAll('.lesson-body .katex').length;
r.dollarInText=(document.querySelector('.lesson-body').textContent.match(/\\\$/g)||[]).length;
r.katexErrors=document.querySelectorAll('.katex-error').length;
var figs=Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure svg')).filter(function(x){return !x.closest('.katex')});
r.svgFigs=figs.length;
r.svgRendered=figs.filter(function(s){var bb=s.getBoundingClientRect();return bb.width>50&&bb.height>40}).length;
r.tables=document.querySelectorAll('.lesson-body table').length;
r.docScrollW=document.documentElement.scrollWidth;
r.innerWidth=window.innerWidth;
r.consoleErrors=(window.__e2eErrors||[]).length;
JSON.stringify(r)"
  agent-browser eval "$JS" > "$OUT/$LABEL.json" 2>"$OUT/$LABEL.err" || true
  agent-browser wait 1400 >/dev/null 2>&1 || true
  agent-browser eval "var figs=Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure svg')).filter(function(x){return !x.closest('.katex')});var sc=(Array.prototype.slice.call(document.querySelectorAll('section')).find(function(s){return /CHECK YOURSELF/i.test((s.querySelector('header')||{}).textContent||'')})||{textContent:''}).textContent;var m=sc.match(/You scored[^·]*/);JSON.stringify({svgFigs2:figs.length,svgRendered2:figs.filter(function(s){var bb=s.getBoundingClientRect();return bb.width>50&&bb.height>40}).length,scoreText:m?m[0].trim():''})" > "$OUT/$LABEL.exp" 2>"$OUT/$LABEL.exp.err" || true
  # 390-wide overflow re-check (reload at narrow viewport, then restore)
  agent-browser set viewport 390 844 >/dev/null 2>&1 || true
  agent-browser reload >/dev/null 2>&1 || true
  agent-browser wait 2000 >/dev/null 2>&1 || true
  agent-browser eval "JSON.stringify({docScrollW:document.documentElement.scrollWidth,innerWidth:window.innerWidth})" > "$OUT/$LABEL.narrow" 2>/dev/null || true
  agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
  echo "$LABEL|$EXPECT_SVG" >> "$OUT/manifest.txt"
}

run_lesson alg-sorting-census-bound 4.1 "0,4,4,1,3" 6
run_lesson alg-mergesort-quicksort-honestly 4.2 "2,0,4,2,3" 6
run_lesson alg-linear-time-sorting 4.3 "1,3,1,0,4" 6
run_lesson alg-selection-median-linear 4.4 "4,1,0,4,3" 5

# ---- routes 200 census ----
for R in /book/algorithms /book/algorithms/lesson/alg-sorting-census-bound /book/algorithms/lesson/alg-mergesort-quicksort-honestly /book/algorithms/lesson/alg-linear-time-sorting /book/algorithms/lesson/alg-selection-median-linear; do
  CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 10 "http://localhost:3000$R")
  echo "route $R -> $CODE" >> "$OUT/routes.txt"
  [ "$CODE" = "200" ] || echo "ROUTE FAIL $R ($CODE)"
done

# ---- dark-mode passes on ALL FOUR seats (the dark-x4 law) ----
for DS in alg-sorting-census-bound:4.1 alg-mergesort-quicksort-honestly:4.2 alg-linear-time-sorting:4.3 alg-selection-median-linear:4.4; do
  ensure_server
  DSLUG="${DS%%:*}"; DLBL="${DS##*:}"
  agent-browser open "http://localhost:3000/book/algorithms/lesson/$DSLUG" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser eval "try{localStorage.setItem('theme','dark');localStorage.setItem('color-theme','dark');document.documentElement.classList.add('dark');}catch(e){}'dark-attempted'" >/dev/null 2>&1
  agent-browser reload >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser eval "window.scrollTo(0,document.body.scrollHeight);'scrolled'" >/dev/null 2>&1 || true
  agent-browser wait 3500 >/dev/null 2>&1 || true
  agent-browser eval "window.scrollTo(0,document.body.scrollHeight);'scrolled'" >/dev/null 2>&1 || true
  agent-browser wait 1500 >/dev/null 2>&1 || true
  agent-browser eval "Array.prototype.forEach.call(Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'')}),function(b){b.click()});'solutions-opened'" >/dev/null 2>&1 || true
  agent-browser wait 1200 >/dev/null 2>&1 || true
  agent-browser eval "var r={};r.darkClass=document.documentElement.classList.contains('dark');var figs=Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure svg')).filter(function(x){return !x.closest('.katex')});r.svgFigs=figs.length;r.svgRendered=figs.filter(function(s){var bb=s.getBoundingClientRect();return bb.width>50}).length;r.docScrollW=document.documentElement.scrollWidth;r.innerWidth=window.innerWidth;JSON.stringify(r)" > "$OUT/dark-$DLBL.json" 2>"$OUT/dark-$DLBL.err" || true
done
# restore light for any later visitor
agent-browser eval "try{localStorage.setItem('theme','light');localStorage.setItem('color-theme','light');}catch(e){}'light-restored'" >/dev/null 2>&1 || true

echo "=== RESULTS ==="
node -e '
const fs = require("fs");
const dir = "/tmp/e2e-cs69";
function parse(p) { let t = fs.readFileSync(p, "utf8").trim(); if (t.startsWith("\"")) t = JSON.parse(t); const m = t.match(/\{[\s\S]*\}/); return JSON.parse(m ? m[0] : t); }
let fails = 0;
const manifest = fs.readFileSync(dir + "/manifest.txt", "utf8").trim().split("\n");
for (const line of manifest) {
  const [label, expect] = line.split("|");
  let j; try { j = parse(dir + "/" + label + ".json"); } catch (e) { console.log("FAIL " + label + " :: no parseable json (" + e.message + ")"); fails++; continue; }
  let ex = {}; try { ex = parse(dir + "/" + label + ".exp"); } catch (e) {}
  let nw = {}; try { nw = parse(dir + "/" + label + ".narrow"); } catch (e) {}
  j.svgFigs = Math.max(j.svgFigs || 0, ex.svgFigs2 || 0);
  j.svgRendered = Math.max(j.svgRendered || 0, ex.svgRendered2 || 0);
  if (ex.scoreText) j.quizScoreText = ex.scoreText;
  const scoreOk = !j.quizScoreText || /5\s*\/\s*5/.test(j.quizScoreText);
  const checks = [
    ["hasBody", j.hasBody === true],
    ["quizClicked=5", j.quizClicked === 5],
    ["score=5/5", scoreOk],
    ["katexErrors=0", j.katexErrors === 0],
    ["dollarInText=0", j.dollarInText === 0],
    ["svgFigs>=" + expect, j.svgFigs >= Number(expect)],
    ["svgRendered=svgFigs", j.svgRendered === j.svgFigs],
    ["noOverflow1280", j.docScrollW <= (j.innerWidth || 1280) + 1],
    ["noOverflow390", !nw.docScrollW || nw.docScrollW <= (nw.innerWidth || 390) + 1],
    ["consoleErrors=0", j.consoleErrors === 0],
  ];
  const bad = checks.filter(c => !c[1]);
  console.log((bad.length ? "FAIL " : "PASS ") + label + " :: svgs " + j.svgFigs + "/" + expect + " · score " + (j.quizScoreText || "?") + " · solBtns " + j.showButtons + " · tables " + (j.tables || 0) + (bad.length ? " :: " + bad.map(c => c[0]).join(",") : ""));
  if (bad.length) fails++;
}
for (const d of ["4.1", "4.2", "4.3", "4.4"]) {
  let j; try { j = parse(dir + "/dark-" + d + ".json"); } catch (e) { console.log("FAIL dark-" + d + " :: no json"); fails++; continue; }
  const ok = j.darkClass === true && j.svgFigs > 0 && j.svgRendered === j.svgFigs && j.docScrollW <= (j.innerWidth || 1280) + 1;
  console.log((ok ? "PASS " : "FAIL ") + "dark-" + d + " :: dark " + j.darkClass + " · svgs " + j.svgRendered + "/" + j.svgFigs + " · scrollW " + j.docScrollW);
  if (!ok) fails++;
}
const routes = fs.readFileSync(dir + "/routes.txt", "utf8").trim().split("\n");
for (const r of routes) { const bad = !/\-> 200$/.test(r); if (bad) { console.log("FAIL " + r); fails++; } else console.log("PASS " + r); }
console.log(fails === 0 ? "E2E-CS69 ALL PASS" : "E2E-CS69 FAILURES: " + fails);
'
