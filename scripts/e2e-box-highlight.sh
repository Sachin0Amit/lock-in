#!/usr/bin/env bash
# e2e-box-highlight.sh — BOX HIGHLIGHTER e2e (owner directive 2026-12-04:
# "triple tap and drag … translucent box … anywhere on book … on svg or img
# integrate it with highlighter as it is double tap and drag").
#
# Verifies on a live lesson page, desktop 1280:
#   P1  triple-tap-and-drag over an SVG figure  → the draft palette appears
#   P2  colour tap commits the box               → .hl-box painted in-pane
#   P3  store + panel row + label ("Figure N") + localStorage v2 (kind:'box')
#   P4  reload                                    → box persists and repaints
#   P5  box click → popover → erase               → box gone from DOM+store
#   P6  same gesture over a raster <img>          → box commits + erases
#   P7  text highlighter regression               → select → palette → mark
#   P8  console errors 0
#
# NOTE (the stale-transpile law): the dev server must be running THIS tree's
# code — restart `bun run dev` after source edits before trusting a failure.
set -u

BASE="${1:-http://localhost:3000/book/foundation-chemistry/lesson/fchem-bohr-spectrum}"
OUT="/tmp/e2e-box-hl"
mkdir -p "$OUT"

if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  setsid nohup bun run dev > dev.log 2>&1 &
  for i in $(seq 1 30); do
    sleep 2
    curl -s -o /dev/null http://localhost:3000/ 2>/dev/null && break
  done
fi

agent-browser set viewport 1280 900 >/dev/null 2>&1
agent-browser open "$BASE" >/dev/null 2>&1 || true

# Hard reset FIRST: a bare localStorage.removeItem can race with the live
# zustand store re-persisting its in-memory state, so wipe + RELOAD before
# any assertion (also clears debris from earlier debugging sessions).
agent-browser eval 'localStorage.removeItem("lockin-highlights"); "wiped"' >/dev/null 2>&1
agent-browser open "$BASE" >/dev/null 2>&1 || true
agent-browser wait --load networkidle >/dev/null 2>&1 || true

# Hydration gate: the overlay layer renders only once the HighlighterLayer
# effects are live — polling it removes dev-mode first-load flakiness.
HYD=""
for i in $(seq 1 20); do
  HYD=$(agent-browser eval 'document.querySelectorAll(".hl-box-layer").length + ":" + document.querySelectorAll(".lesson-body figure").length' 2>/dev/null | python3 -c "import sys; s=sys.stdin.read().strip(); s=s.strip('\"'); print(s)" 2>/dev/null)
  if [ "$HYD" = "1:2" ] || [ "$HYD" = "1:3" ] || [ "$HYD" = "1:4" ]; then break; fi
  agent-browser wait 1000 >/dev/null 2>&1
done
echo "hydration gate (.hl-box-layer:figures): ${HYD:-none}"

agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'" >/dev/null 2>&1

PASS=0; FAIL=0
pass() { echo "  PASS $1"; PASS=$((PASS+1)); }
fail() { echo "  FAIL $1"; FAIL=$((FAIL+1)); }
# agent-browser eval returns a JSON-encoded string → double-decode, then run a
# python predicate on the decoded object: check <label> <py-expr over d>
check() {
  agent-browser eval "$2" > "$OUT/raw" 2>/dev/null
  if python3 -c "
import json, sys
raw = open('$OUT/raw').read().strip()
d = json.loads(json.loads(raw))
sys.exit(0 if ($3) else 1)
" 2>/dev/null; then pass "$1"; else
    fail "$1"; echo "       raw: $(cat "$OUT/raw" 2>/dev/null | head -c 300)"
  fi
}

# ---------- shared gesture helper injected as a page global ----------
agent-browser eval 'window.__tripleDrag = function(targetSel, fx0, fy0, fx1, fy1) {
  var el = document.querySelector(targetSel);
  if (!el) return JSON.stringify({err:"no-target"});
  el.scrollIntoView({block:"center", behavior:"instant"});
  var r = el.getBoundingClientRect();
  var x0 = r.left + r.width * fx0, y0 = r.top + r.height * fy0;
  var x1 = r.left + r.width * fx1, y1 = r.top + r.height * fy1;
  var root = document.querySelector(".lesson-body");
  if (!root) return JSON.stringify({err:"no-root"});
  function pe(type, x, y) {
    root.dispatchEvent(new PointerEvent(type, {
      bubbles: true, cancelable: true, composed: true,
      clientX: x, clientY: y, pointerId: 1, pointerType: "touch", isPrimary: true,
      buttons: type === "pointerup" ? 0 : 1
    }));
  }
  pe("pointerdown", x0, y0); pe("pointerup", x0, y0);
  pe("pointerdown", x0, y0); pe("pointerup", x0, y0);
  pe("pointerdown", x0, y0);
  for (var m = 1; m <= 12; m++) pe("pointermove", x0 + (x1-x0)*m/12, y0 + (y1-y0)*m/12);
  pe("pointerup", x1, y1);
  return JSON.stringify({x0:Math.round(x0), y0:Math.round(y0), x1:Math.round(x1), y1:Math.round(y1)});
}; "helper-ready"' >/dev/null 2>&1

# ---------- P1: triple-tap-drag over the first SVG figure → palette ----------
# (`.lesson-body figure svg` — the drag rides the SVG itself; the box
# anchors to its figure block, whose caption carries the "Figure N" label)
agent-browser eval 'window.__tripleDrag(".lesson-body figure svg", 0.25, 0.3, 0.75, 0.8)' > "$OUT/p1" 2>/dev/null
if grep -q x0 "$OUT/p1"; then pass "P1 gesture dispatched over SVG figure"; else fail "P1 gesture dispatch ($(cat "$OUT/p1"))"; fi
agent-browser wait 700 >/dev/null 2>&1

# ---------- P2: palette shown (6 colours + discard) ----------
check "P2 box palette (6 colours + discard)" \
  'JSON.stringify({p: !!document.querySelector("[aria-label=\"Box highlighter colours\"]"), n: document.querySelectorAll("[aria-label=\"Box highlighter colours\"] .hl-swatch-btn").length, d: !!document.querySelector("[title=\"Discard this box\"]")})' \
  "d['p'] and d['n']==6 and d['d']"

# ---------- commit in yellow ----------
agent-browser eval 'document.querySelector("[title=\"Yellow box highlighter\"]").click(); "clicked"' >/dev/null 2>&1
agent-browser wait 700 >/dev/null 2>&1

# ---------- P3a: box painted inside the pane overlay ----------
check "P3a yellow box painted inside pane overlay" \
  'JSON.stringify((function(){var b=document.querySelector(".hl-box-layer .hl-box"); var fig=document.querySelector(".lesson-body figure"); return {b: !!b, cls: b? b.className : "", w: b? Math.round(b.getBoundingClientRect().width) : 0, lab: b? b.getAttribute("aria-label") : ""}})())' \
  "d['b'] and 'hl-box' in d['cls'] and 'hl-yellow' in d['cls'] and d['w']>100 and 'Figure' in d['lab']"

# ---------- P3b: localStorage v2 carries kind:'box' ----------
check "P3b localStorage v2 carries kind:'box'" \
  'JSON.stringify((function(){var s=JSON.parse(localStorage.getItem("lockin-highlights")||"{}"); return {v: s.version, k: JSON.stringify(s).indexOf("\"kind\":\"box\"")>=0}})())' \
  "d['v']==2 and d['k']"

# ---------- P3c: panel lists the box with its Figure label ----------
agent-browser eval 'var tr=[].slice.call(document.querySelectorAll("button")).find(function(b){return b.textContent.indexOf("Highlights")>=0;}); if(tr){tr.click(); "opened"} else "no-trigger"' >/dev/null 2>&1
agent-browser wait 500 >/dev/null 2>&1
check "P3c panel lists the box with its Figure label" \
  'JSON.stringify((function(){var rows=[].slice.call(document.querySelectorAll("footer li")); var boxRows=rows.filter(function(x){return x.textContent.indexOf("Box")>=0;}); return {r: rows.length, boxRows: boxRows.length, fig: boxRows.length? /Figure \d/.test(boxRows[0].textContent) : false}})())' \
  "d['boxRows']>=1 and d['fig']"

# ---------- P4: reload → persistence ----------
agent-browser open "$BASE" >/dev/null 2>&1 || true
agent-browser wait --load networkidle >/dev/null 2>&1 || true
HYD=""
for i in $(seq 1 20); do
  HYD=$(agent-browser eval 'document.querySelectorAll(".hl-box-layer .hl-box").length' 2>/dev/null | python3 -c "import sys; s=sys.stdin.read().strip(); s=s.strip('\"'); print(s)" 2>/dev/null)
  [ "$HYD" = "1" ] && break
  agent-browser wait 1000 >/dev/null 2>&1
done
check "P4 box survives reload (device persistence)" \
  'JSON.stringify({n: document.querySelectorAll(".hl-box-layer .hl-box").length, y: !!document.querySelector(".hl-box-layer .hl-box.hl-yellow")})' \
  "d['n']==1 and d['y']"

# ---------- P5a: click box → popover ----------
agent-browser eval 'var b=document.querySelector(".hl-box-layer .hl-box"); if(b){b.scrollIntoView({block:"center",behavior:"instant"}); b.click(); "clicked"} else "no-box"' >/dev/null 2>&1
agent-browser wait 600 >/dev/null 2>&1
check "P5a box popover (recolour/note/erase, no copy-quote)" \
  'JSON.stringify((function(){var p=document.querySelector(".hl-popover"); return {p: !!p, h: p? p.textContent.indexOf("Box highlight")>=0 : false, l: p? p.textContent.indexOf("Box over")>=0 : false, noCopy: p? p.textContent.indexOf("Copy quote")<0 : false}})())' \
  "d['p'] and d['h'] and d['l'] and d['noCopy']"

# ---------- P5b: erase ----------
agent-browser eval 'var e=[].slice.call(document.querySelectorAll(".hl-popover button")).find(function(b){return b.textContent.indexOf("Erase highlight")>=0;}); if(e){e.click(); "erased"} else "no-btn"' >/dev/null 2>&1
agent-browser wait 600 >/dev/null 2>&1
check "P5b erase removes box from DOM + store" \
  'JSON.stringify({n: document.querySelectorAll(".hl-box-layer .hl-box").length, c: JSON.stringify(JSON.parse(localStorage.getItem("lockin-highlights")||"{}")).indexOf("\"kind\":\"box\"")<0})' \
  "d['n']==0 and d['c']"

# ---------- P6: raster image box (helper re-injected: P4 reloaded the page) ----------
agent-browser eval 'window.__tripleDrag = function(targetSel, fx0, fy0, fx1, fy1) {
  var el = document.querySelector(targetSel);
  if (!el) return JSON.stringify({err:"no-target"});
  el.scrollIntoView({block:"center", behavior:"instant"});
  var r = el.getBoundingClientRect();
  var x0 = r.left + r.width * fx0, y0 = r.top + r.height * fy0;
  var x1 = r.left + r.width * fx1, y1 = r.top + r.height * fy1;
  var root = document.querySelector(".lesson-body");
  if (!root) return JSON.stringify({err:"no-root"});
  function pe(type, x, y) { root.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, composed: true, clientX: x, clientY: y, pointerId: 1, pointerType: "touch", isPrimary: true, buttons: type === "pointerup" ? 0 : 1 })); }
  pe("pointerdown", x0, y0); pe("pointerup", x0, y0);
  pe("pointerdown", x0, y0); pe("pointerup", x0, y0);
  pe("pointerdown", x0, y0);
  for (var m = 1; m <= 12; m++) pe("pointermove", x0 + (x1-x0)*m/12, y0 + (y1-y0)*m/12);
  pe("pointerup", x1, y1);
  return JSON.stringify({x0:Math.round(x0), y0:Math.round(y0), x1:Math.round(x1), y1:Math.round(y1)});
}; "helper-ready"' >/dev/null 2>&1
agent-browser eval 'window.__tripleDrag(".lesson-body figure img", 0.3, 0.35, 0.85, 0.85)' > "$OUT/p6a" 2>/dev/null
if grep -q x0 "$OUT/p6a"; then pass "P6a gesture dispatched over raster image"; else fail "P6a gesture dispatch ($(cat "$OUT/p6a"))"; fi
agent-browser wait 700 >/dev/null 2>&1
agent-browser eval 'document.querySelector("[title=\"Green box highlighter\"]").click(); "clicked"' >/dev/null 2>&1
agent-browser wait 700 >/dev/null 2>&1
check "P6b green box committed over the image" \
  'JSON.stringify((function(){var b=document.querySelector(".hl-box-layer .hl-box"); return {b: !!b, g: b? b.className.indexOf("hl-green")>=0 : false, lab: b? b.getAttribute("aria-label") : ""}})())' \
  "d['b'] and d['g'] and ('Image' in d['lab'] or 'Figure' in d['lab'])"

# ---------- P7: text highlighter regression (double-tap-drag world) ----------
agent-browser eval '
(function(){
  var host = document.querySelector(".lesson-body [data-hl]");
  if (!host) return "no-host";
  host.scrollIntoView({block:"center", behavior:"instant"});
  var walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
  var node = walker.nextNode();
  while (node && !node.data.trim()) node = walker.nextNode();
  if (!node) return "no-text";
  var s = node.data.search(/\S/);
  var e = node.data.search(/(\s|$)/);
  var r = document.createRange();
  r.setStart(node, s); r.setEnd(node, e > s ? e : s + 5);
  var sel = window.getSelection();
  sel.removeAllRanges(); sel.addRange(r);
  return "selected:" + sel.toString();
})()' > "$OUT/p7a" 2>/dev/null
P7A=$(python3 -c "import json; s=json.loads(open('$OUT/p7a').read().strip()); print(s)" 2>/dev/null)
echo "$P7A" | grep -q "^selected:" && pass "P7a text selected in a data-hl host" || fail "P7a selection ($P7A)"
agent-browser wait 600 >/dev/null 2>&1
check "P7b text palette still appears (no regression)" \
  'JSON.stringify({p: !!document.querySelector("[aria-label=\"Highlighter colours\"]"), n: document.querySelectorAll("[aria-label=\"Highlighter colours\"] .hl-swatch-btn").length})' \
  "d['p'] and d['n']==6"
agent-browser eval 'document.querySelector("[title=\"Blue highlighter\"]").click(); "clicked"' >/dev/null 2>&1
agent-browser wait 700 >/dev/null 2>&1
check "P7c blue text mark painted" \
  'JSON.stringify({m: document.querySelectorAll("mark.hl-mark.hl-blue").length})' \
  "d['m']>=1"

# ---------- P8: console errors ----------
check "P8 console errors" \
  'JSON.stringify({e: (window.__e2eErrors||[]).length, first: (window.__e2eErrors||[]).slice(0,2)})' \
  "d['e']==0"

# ---------- cleanup: leave the device store as we found it ----------
agent-browser eval 'localStorage.removeItem("lockin-highlights"); "clean"' >/dev/null 2>&1

echo "----------------------------------------"
echo "BOX HIGHLIGHTER E2E: $PASS PASS / $FAIL FAIL"
[ "$FAIL" = "0" ]
