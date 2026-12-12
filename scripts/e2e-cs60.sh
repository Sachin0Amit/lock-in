#!/usr/bin/env bash
# e2e-cs60.sh — CS RUN 60: E2E ride for the seven data-structures ch.5 seats —
# THE BIGGEST CHAPTER battery (the whole chapter on the PROD-STANDALONE
# server: build, standalone start, then all seven light passes and the two
# dark passes; the one-shell server law).
set -u
OUT=/tmp/e2e-cs60
rm -rf "$OUT" && mkdir -p "$OUT"

echo "[1/3] killing any stale server on :3000"
pkill -f "next dev" 2>/dev/null; pkill -f ".next/standalone/server.js" 2>/dev/null
sleep 2
echo "[2/3] prod build"
bun run build > "$OUT/build.log" 2>&1 || { echo "BUILD FAILED"; tail -20 "$OUT/build.log"; exit 1; }
setsid nohup bun run start > server.log 2>&1 &
for i in $(seq 1 60); do
  sleep 2
  curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null && break
done
if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
  echo "STANDALONE SERVER DID NOT COME UP"; tail -20 server.log; exit 1
fi
echo "standalone server up"

agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

ensure_server () {
  if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
    echo "(server down — restarting standalone)" >&2
    setsid nohup bun run start > server.log 2>&1 &
    for i in $(seq 1 60); do
      sleep 2
      curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null && break
    done
  fi
}

run_lesson () {  # $1 slug  $2 label  $3 intended-keys csv  $4 expected min figure svg count
  ensure_server
  local SLUG="$1" LABEL="$2" KEYS="$3" EXPECT_SVG="$4"
  local BASE="http://localhost:3000/book/data-structures/lesson/$SLUG"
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

run_lesson ds-tree-idea-traversal-census 5.1 "0,0,2,4,3" 4
run_lesson ds-binary-trees-properties 5.2 "0,3,1,4,1" 4
run_lesson ds-bst-search-as-structure 5.3 "1,2,0,2,3" 4
run_lesson ds-avl-balance-problem 5.4 "2,3,0,0,1" 4
run_lesson ds-threaded-binary-tree 5.5 "3,2,4,3,1" 4
run_lesson ds-external-balance-b-trees 5.6 "4,2,3,1,1" 4
run_lesson ds-unit-5-completion-review 5R "4,4,1,0,3" 4

# ---- routes 200 census (the chapter's eight routes) ----
for R in /book/data-structures /book/data-structures/lesson/ds-tree-idea-traversal-census /book/data-structures/lesson/ds-binary-trees-properties /book/data-structures/lesson/ds-bst-search-as-structure /book/data-structures/lesson/ds-avl-balance-problem /book/data-structures/lesson/ds-threaded-binary-tree /book/data-structures/lesson/ds-external-balance-b-trees /book/data-structures/lesson/ds-unit-5-completion-review; do
  CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 10 "http://localhost:3000$R")
  echo "route $R -> $CODE" >> "$OUT/routes.txt"
  [ "$CODE" = "200" ] || echo "ROUTE FAIL $R ($CODE)"
done

# ---- dark-mode passes on 5.3 and 5R ----
for DS in ds-bst-search-as-structure:5.3 ds-unit-5-completion-review:5R; do
  ensure_server
  DSLUG="${DS%%:*}"; DLBL="${DS##*:}"
  agent-browser open "http://localhost:3000/book/data-structures/lesson/$DSLUG" >/dev/null 2>&1 || true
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

echo "=== RESULTS ==="
node -e '
const fs = require("fs");
const dir = "/tmp/e2e-cs60";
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
    ["svgRendered>=" + expect, j.svgRendered >= Number(expect)],
    ["noOverflow1280", j.docScrollW <= j.innerWidth + 1],
    ["noOverflow390", nw.docScrollW !== undefined ? nw.docScrollW <= nw.innerWidth + 1 : true],
    ["consoleErrors=0", j.consoleErrors === 0],
  ];
  const bad = checks.filter((c) => !c[1]).map((c) => c[0]);
  if (bad.length) { console.log("FAIL " + label + " :: " + bad.join(", ")); fails++; }
  else console.log("PASS " + label + " (quiz " + (j.quizScoreText.match(/\d+\s*\/\s*5/) || ["?"])[0] + ", katex " + j.katexNodes + ", svgs " + j.svgFigs + "/" + j.svgRendered + " rendered)");
}
for (const D of ["5.3", "5R"]) {
  let j; try { j = parse(dir + "/dark-" + D + ".json"); } catch (e) { console.log("FAIL dark-" + D + " :: no json"); fails++; continue; }
  const minSvg = 4;
  const ok = j.darkClass === true && j.svgFigs >= minSvg && j.svgRendered >= minSvg && j.docScrollW <= j.innerWidth + 1;
  if (ok) console.log("PASS dark-" + D + " (svgs " + j.svgFigs + "/" + j.svgRendered + ")");
  else { console.log("FAIL dark-" + D + " :: " + JSON.stringify(j)); fails++; }
}
if (fs.existsSync(dir + "/routes.txt")) {
  const bad = fs.readFileSync(dir + "/routes.txt", "utf8").trim().split("\n").filter((l) => !/-> 200$/.test(l));
  if (bad.length) { console.log("FAIL routes :: " + bad.join("; ")); fails++; }
  else console.log("PASS routes 200 x8 (book + seven lessons)");
}
console.log(fails === 0 ? "E2E RUN 60 — THE BIGGEST CHAPTER: ALL PASS" : "E2E RUN 60: " + fails + " FAILURES");
process.exit(fails === 0 ? 0 : 1);
'
