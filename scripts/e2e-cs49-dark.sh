#!/usr/bin/env bash
# e2e-cs49-dark.sh — CS RUN 49 dark-mode rider on the PROD-standalone server
# (the RUN 46 law: the dev server OOM-dies on tall lesson pages; the dark
# battery rides the prod build). One shell: build -> start -> dark checks.
set -u
OUT=/tmp/e2e-cs49
mkdir -p "$OUT"

echo "[1/3] killing any stale server on :3000"
pkill -f "next dev" 2>/dev/null; pkill -f ".next/standalone/server.js" 2>/dev/null
sleep 2

echo "[2/3] prod build"
bun run build > "$OUT/build.log" 2>&1 || { echo "BUILD FAILED"; tail -20 "$OUT/build.log"; exit 1; }
echo "build ok"

setsid nohup bun run start > server.log 2>&1 &
for i in $(seq 1 60); do
  sleep 2
  curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null && break
done
if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
  echo "STANDALONE SERVER DID NOT COME UP"; tail -20 server.log; exit 1
fi
echo "standalone server up"

echo "[3/3] dark passes on 4.2 and 4R"
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
for DS in jav-interfaces-default-methods:4.2 jav-unit-4-completion-review:4R; do
  DSLUG="${DS%%:*}"; DLBL="${DS##*:}"
  agent-browser open "http://localhost:3000/book/java-programming/lesson/$DSLUG" >/dev/null 2>&1 || true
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

node -e '
const fs = require("fs");
const dir = "/tmp/e2e-cs49";
function parse(p) { let t = fs.readFileSync(p, "utf8").trim(); if (t.startsWith("\"")) t = JSON.parse(t); const m = t.match(/\{[\s\S]*\}/); return JSON.parse(m ? m[0] : t); }
let fails = 0;
for (const D of ["4.2", "4R"]) {
  let j; try { j = parse(dir + "/dark-" + D + ".json"); } catch (e) { console.log("FAIL dark-" + D + " :: no json"); fails++; continue; }
  const minSvg = 4;
  const ok = j.darkClass === true && j.svgFigs >= minSvg && j.svgRendered >= minSvg && j.docScrollW <= j.innerWidth + 1;
  if (ok) console.log("PASS dark-" + D + " (svgs " + j.svgFigs + "/" + j.svgRendered + ")");
  else { console.log("FAIL dark-" + D + " :: " + JSON.stringify(j)); fails++; }
}
console.log(fails === 0 ? "E2E RUN 49 DARK (prod-standalone): ALL PASS" : "E2E RUN 49 DARK: " + fails + " FAILURES");
process.exit(fails === 0 ? 0 : 1);
'
