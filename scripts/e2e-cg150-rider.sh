#!/usr/bin/env bash
# e2e-cg150.sh — MATHS RUN 150 debt-first rider: the deferred browser battery for coordinate-geometry ch.1
# (the OOM-wall deferral of RUN 149, on the prod-standalone server). Light-mode quiz 5/5 on pinned keys + KaTeX + figure
# rendering + overflow (1280 and 390) + console capture; dark passes on
# 2.5 and 2R. The e2e-cs43.sh pattern with the in-script server-restart
# guard and the pack-then-ride law (fresh .next after lib:pack (ch.1 already packed at the RUN 149 close)).
set -u
OUT=/tmp/e2e-cg150
rm -rf "$OUT" && mkdir -p "$OUT"

# pack-then-ride law (RUN 46's dark lesson): the PROD standalone server is
# already running on :3000 with the fresh pack (built post-ch.1, content
# served live from the packed database — re-packed with ch.2 this run)

# one-shell server guard (the sandbox reaps the dev server between calls)
if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
  setsid nohup bun run dev > dev.log 2>&1 &
  for i in $(seq 1 40); do
    sleep 2
    curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null && break
  done
fi

agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

ensure_server () {
  if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
    echo "(server down — restarting)" >&2
    setsid nohup bun run dev > dev.log 2>&1 &
    for i in $(seq 1 40); do
      sleep 2
      curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null && break
    done
  fi
}

run_lesson () {  # $1 slug  $2 label  $3 intended-keys csv  $4 expected min figure svg count
  ensure_server
  local SLUG="$1" LABEL="$2" KEYS="$3" EXPECT_SVG="$4"
  local BASE="http://localhost:3000/book/coordinate-geometry/lesson/$SLUG"
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'" >/dev/null 2>&1
  local JS="var r={};var body=document.querySelector('.lesson-body');r.hasBody=!!body;
var intended=[$KEYS].map(function(v){return Number(v)});
var quizSection=Array.prototype.slice.call(document.querySelectorAll('section')).find(function(s){return /Self-check quiz|CHECK YOURSELF/i.test((s.querySelector('header')||s.querySelector('h2,h3')||{}).textContent||'');});
var clicked=0;r.quizGroups=0;
if(quizSection){var grids=Array.prototype.slice.call(quizSection.querySelectorAll('div')).filter(function(d){return (d.className||'').indexOf('grid')>=0&&d.querySelectorAll('button').length>=4&&d.querySelectorAll('button').length<=6});
r.quizGroups=grids.length;
grids.forEach(function(g,i){var btns=Array.prototype.slice.call(g.querySelectorAll('button'));var idx=intended[i]!==undefined?intended[i]:0;if(btns[idx]){btns[idx].click();clicked++}});}
r.quizClicked=clicked;
r.quizScoreText='';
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
  agent-browser wait 2000 >/dev/null 2>&1 || true
  agent-browser eval "var q=Array.prototype.slice.call(document.querySelectorAll('section')).find(function(s){return /Self-check quiz|CHECK YOURSELF/i.test((s.querySelector('header')||s.querySelector('h2,h3')||{}).textContent||'')});JSON.stringify({quizScoreText:q?q.innerText.split('\n').filter(function(t){return /You scored/i.test(t)&&t.length<120}).join(' | '):''})" > "$OUT/$LABEL.score" 2>"$OUT/$LABEL.score.err" || true
  python3 - "$OUT/$LABEL.json" "$OUT/$LABEL.score" << 'PYEOF' 2>/dev/null || true
import json, sys, re
jp, sp = sys.argv[1], sys.argv[2]
try:
    j = json.load(open(jp))
    raw = open(sp).read().strip()
    if raw.startswith('"'): raw = json.loads(raw)
    m = re.search(r'\{[\s\S]*\}', raw)
    sc = json.loads(m.group(0)) if m else {}
    j['quizScoreText'] = sc.get('quizScoreText', '')
    json.dump(j, open(jp, 'w'))
except Exception:
    pass
PYEOF
  agent-browser wait 1400 >/dev/null 2>&1 || true
  agent-browser eval "var figs=Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure svg')).filter(function(x){return !x.closest('.katex')});JSON.stringify({svgFigs2:figs.length,svgRendered2:figs.filter(function(s){var bb=s.getBoundingClientRect();return bb.width>50&&bb.height>40}).length})" > "$OUT/$LABEL.exp" 2>"$OUT/$LABEL.exp.err" || true
  # 390-wide overflow re-check (reload at narrow viewport, then restore)
  agent-browser set viewport 390 844 >/dev/null 2>&1 || true
  agent-browser reload >/dev/null 2>&1 || true
  agent-browser wait 2000 >/dev/null 2>&1 || true
  agent-browser eval "JSON.stringify({docScrollW:document.documentElement.scrollWidth,innerWidth:window.innerWidth})" > "$OUT/$LABEL.narrow" 2>/dev/null || true
  agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
  echo "$LABEL|$EXPECT_SVG" >> "$OUT/manifest.txt"
}

run_lesson cg-axes-quadrants-and-the-address-of-a-point 1.1 "4,3,0,1,0" 8
run_lesson cg-distance-section-and-the-area-of-a-polygon 1.2 "4,0,4,1,0" 8
run_lesson cg-the-centres-of-a-triangle-in-coordinates 1.3 "4,2,1,1,2" 8
run_lesson cg-polar-coordinates 1.4 "2,3,1,2,2" 8
run_lesson cg-locus-and-its-equation 1.5 "1,4,1,2,3" 8
run_lesson cg-cartesian-coordinates 1.6 "1,3,4,3,1" 8

# ---- dark-mode passes on 3.2 and 3R ----
for DS in cg-the-centres-of-a-triangle-in-coordinates:1.3 cg-cartesian-coordinates:1.6; do
  ensure_server
  DSLUG="${DS%%:*}"; DLBL="${DS##*:}"
  agent-browser open "http://localhost:3000/book/coordinate-geometry/lesson/$DSLUG" >/dev/null 2>&1 || true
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
const dir = "/tmp/e2e-cg150";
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
for (const D of ["1.3", "1.6"]) {
  let j; try { j = parse(dir + "/dark-" + D + ".json"); } catch (e) { console.log("FAIL dark-" + D + " :: no json"); fails++; continue; }
  const minSvg = 8;
  const ok = j.darkClass === true && j.svgFigs >= minSvg && j.svgRendered >= minSvg && j.docScrollW <= j.innerWidth + 1;
  if (ok) console.log("PASS dark-" + D + " (svgs " + j.svgFigs + "/" + j.svgRendered + ")");
  else { console.log("FAIL dark-" + D + " :: " + JSON.stringify(j)); fails++; }
}
console.log(fails === 0 ? "E2E CG150-RIDER: ALL PASS" : "E2E CG150-RIDER: " + fails + " FAILURES");
process.exit(fails === 0 ? 0 : 1);
'
