#!/usr/bin/env bash
# e2e-box-ctrl-drag.sh — BOX HIGHLIGHTER: the Ctrl+drag activation + the
# corner-pill removal (owner directive 2026-12-06: "make the box highliter
# be when i press ctrl and drag then it should highlite and remove that box
# highliter icon from the corner which click t strt highliting everything
# elses is good").
#
# Verifies on a live lesson page, desktop 1280:
#   C1  the corner pill is GONE — no Box-highlighter / Drawing-on button
#   C2  a plain drag (no Ctrl) earns nothing (no draft, no palette)
#   C3  Ctrl keydown arms the pane (crosshair) · keyup disarms it
#   C4  Ctrl+drag over an SVG figure → live draft mid-drag, palette after
#   C5  colour commit → box painted + hl-box-fresh + 8 handles visible
#   C6  localStorage v2 carries kind:'box'
#   C7  the footer panel lists the box with its Figure label
#   C8  ~3s later the fresh state retires (handles hidden again)
#   C9  drag the se handle → the box RESIZES (+120/+100, ±4px)
#   C10 drag the committed box → it MOVES to the clamped position, and the
#       trailing click a browser fires after a drag opens NO popover
#   C11 reload → the moved+resized box persists at its position (±5px)
#   C12 a clean click still opens the box popover (recolour/note/erase)
#   C13 right-click ON the box → ONLY the Erase row → box gone from DOM+store
#   C14 right-click on prose → NO custom menu (the native menu survives)
#   C15 Ctrl+drag over a raster <img> → green box commits
#   C16 Ctrl+drag ON a committed box → no draft (the box owns the gesture)
#   C17 text highlighter regression — select → palette → blue mark
#   C18 console errors 0
#
# NOTE (the stale-transpile law): the dev server must be running THIS tree's
# code — restart it after source edits before trusting a failure.
set -u

BASE="${1:-http://localhost:3000/book/foundation-chemistry/lesson/fchem-bohr-spectrum}"
OUT="/tmp/e2e-box-ctrl-drag"
mkdir -p "$OUT"

if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  echo "dev server not running — start it first (bun run dev)"
  exit 2
fi

agent-browser set viewport 1280 900 >/dev/null 2>&1
agent-browser open "$BASE" >/dev/null 2>&1 || true

# Hard reset FIRST (a bare removeItem can race the live store re-persisting).
agent-browser eval 'localStorage.removeItem("lockin-highlights"); "wiped"' >/dev/null 2>&1
agent-browser open "$BASE" >/dev/null 2>&1 || true
agent-browser wait --load networkidle >/dev/null 2>&1 || true

# Hydration gate: the overlay layer renders once the effects are live.
HYD=""
for i in $(seq 1 20); do
  HYD=$(agent-browser eval 'document.querySelectorAll(".hl-box-layer").length + ":" + document.querySelectorAll(".lesson-body figure").length' 2>/dev/null | python3 -c "import sys; s=sys.stdin.read().strip(); s=s.strip('\"'); print(s)" 2>/dev/null)
  if [ "$HYD" = "1:2" ] || [ "$HYD" = "1:3" ] || [ "$HYD" = "1:4" ]; then break; fi
  agent-browser wait 1000 >/dev/null 2>&1
done
echo "hydration gate (.hl-box-layer:figures): ${HYD:-none}"

agent-browser eval 'window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(" "));_ce.apply(console,arguments)};"installed"' >/dev/null 2>&1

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

# ---------- shared helpers injected as page globals ----------
# THE gesture of this suite: a Ctrl+drag on the pane root, split in halves so
# the live draft preview can be asserted mid-flight (start leaves the drag
# open at the mid-point; end finishes it)
agent-browser eval 'window.__ctrlDrawStart = function(targetSel, fx0, fy0, fx1, fy1) {
  var el = document.querySelector(targetSel);
  if (!el) return JSON.stringify({err:"no-target"});
  el.scrollIntoView({block:"center", behavior:"instant"});
  var r = el.getBoundingClientRect();
  var x0 = r.left + r.width * fx0, y0 = r.top + r.height * fy0;
  var xm = r.left + r.width * (fx0 + (fx1-fx0)/2), ym = r.top + r.height * (fy0 + (fy1-fy0)/2);
  var x1 = r.left + r.width * fx1, y1 = r.top + r.height * fy1;
  var root = document.querySelector(".lesson-body");
  if (!root) return JSON.stringify({err:"no-root"});
  function pe(type, x, y) {
    root.dispatchEvent(new PointerEvent(type, {
      bubbles: true, cancelable: true, composed: true,
      clientX: x, clientY: y, pointerId: 3, pointerType: "mouse", button: 0,
      buttons: 1, isPrimary: true, ctrlKey: true
    }));
  }
  pe("pointerdown", x0, y0);
  for (var m = 1; m <= 6; m++) pe("pointermove", x0 + (xm-x0)*m/6, y0 + (ym-y0)*m/6);
  window.__ctrlDrawState = {root: root, xm: xm, ym: ym, x1: x1, y1: y1};
  return JSON.stringify({x0:Math.round(x0), y0:Math.round(y0)});
}; "ctrl-draw-start-ready"' >/dev/null 2>&1
agent-browser eval 'window.__ctrlDrawEnd = function() {
  var s = window.__ctrlDrawState;
  if (!s) return JSON.stringify({err:"no-state"});
  function pe(type, x, y) {
    s.root.dispatchEvent(new PointerEvent(type, {
      bubbles: true, cancelable: true, composed: true,
      clientX: x, clientY: y, pointerId: 3, pointerType: "mouse", button: 0,
      buttons: type === "pointerup" ? 0 : 1, isPrimary: true, ctrlKey: true
    }));
  }
  for (var m = 1; m <= 6; m++) pe("pointermove", s.xm + (s.x1-s.xm)*m/6, s.ym + (s.y1-s.ym)*m/6);
  pe("pointerup", s.x1, s.y1);
  window.__ctrlDrawState = null;
  return JSON.stringify({x1:Math.round(s.x1), y1:Math.round(s.y1)});
}; "ctrl-draw-end-ready"' >/dev/null 2>&1
agent-browser eval 'window.__ctrlDraw = function(targetSel, fx0, fy0, fx1, fy1) {
  var a = window.__ctrlDrawStart(targetSel, fx0, fy0, fx1, fy1);
  if (a.indexOf("err") >= 0) return a;
  return window.__ctrlDrawEnd();
}; "ctrl-draw-ready"' >/dev/null 2>&1

# a plain drag — the negative control (no Ctrl anywhere in it)
agent-browser eval 'window.__plainDrag = function(targetSel, fx0, fy0, fx1, fy1) {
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
      clientX: x, clientY: y, pointerId: 4, pointerType: "mouse", button: 0,
      buttons: type === "pointerup" ? 0 : 1, isPrimary: true
    }));
  }
  pe("pointerdown", x0, y0);
  for (var m = 1; m <= 12; m++) pe("pointermove", x0 + (x1-x0)*m/12, y0 + (y1-y0)*m/12);
  pe("pointerup", x1, y1);
  return JSON.stringify({ok:true});
}; "plain-drag-ready"' >/dev/null 2>&1

# right-click at a fraction of an element (bubbles to the pane root)
agent-browser eval 'window.__rc = function(sel, fx, fy) {
  var el = document.querySelector(sel || ".lesson-body p, .lesson-body div");
  if (!el) return JSON.stringify({err:"no-target"});
  el.scrollIntoView({block:"center", behavior:"instant"});
  var r = el.getBoundingClientRect();
  var x = r.left + r.width * (fx === undefined ? 0.4 : fx);
  var y = r.top + r.height * (fy === undefined ? 0.5 : fy);
  el.dispatchEvent(new MouseEvent("contextmenu", {
    bubbles: true, cancelable: true, composed: true, button: 2, buttons: 2,
    clientX: x, clientY: y
  }));
  return JSON.stringify({x: Math.round(x), y: Math.round(y)});
}; "rc-ready"' >/dev/null 2>&1

# ---------- C1: the corner pill is gone ----------
check "C1 the corner pill is GONE (no Box-highlighter / Drawing-on button)" \
  'JSON.stringify((function(){var bs=[].slice.call(document.querySelectorAll("button")); var pill=bs.filter(function(b){return b.textContent.indexOf("Box highlighter")>=0 || b.textContent.indexOf("Drawing on")>=0;}); return {n: pill.length};})())' \
  "d['n']==0"

# ---------- C2: a plain drag earns nothing ----------
agent-browser eval 'window.__plainDrag(".lesson-body p", 0.2, 0.3, 0.8, 0.9)' > "$OUT/c2" 2>/dev/null
if grep -q ok "$OUT/c2"; then pass "C2a plain drag dispatched"; else fail "C2a dispatch ($(cat "$OUT/c2"))"; fi
agent-browser wait 600 >/dev/null 2>&1
check "C2b no Ctrl → no draft, no palette, no armed pane" \
  'JSON.stringify((function(){var root=document.querySelector(".lesson-body"); return {d: !!document.querySelector(".hl-box-draft"), p: !!document.querySelector("[aria-label=\"Box highlighter colours\"]"), b: document.querySelectorAll(".hl-box-layer .hl-box").length, armed: root? root.classList.contains("hl-box-armed") : true};})())' \
  "not d['d'] and not d['p'] and d['b']==0 and not d['armed']"

# ---------- C3: Ctrl held arms the pane; released disarms it ----------
agent-browser eval 'window.dispatchEvent(new KeyboardEvent("keydown", {key: "Control"})); "down"' >/dev/null 2>&1
agent-browser wait 200 >/dev/null 2>&1
check "C3a Ctrl keydown arms the pane (crosshair)" \
  'JSON.stringify((function(){var root=document.querySelector(".lesson-body"); return {armed: root? root.classList.contains("hl-box-armed") : false, cur: root? getComputedStyle(root).cursor : ""};})())' \
  "d['armed'] and d['cur']=='crosshair'"
agent-browser eval 'window.dispatchEvent(new KeyboardEvent("keyup", {key: "Control"})); "up"' >/dev/null 2>&1
agent-browser wait 200 >/dev/null 2>&1
check "C3b Ctrl keyup disarms the pane" \
  'JSON.stringify((function(){var root=document.querySelector(".lesson-body"); return {armed: root? root.classList.contains("hl-box-armed") : true};})())' \
  "not d['armed']"

# ---------- C4: Ctrl+drag over the SVG figure → live draft → palette ----------
agent-browser eval 'window.__ctrlDrawStart(".lesson-body figure svg", 0.25, 0.3, 0.75, 0.8)' > "$OUT/c4a" 2>/dev/null
if grep -q x0 "$OUT/c4a"; then pass "C4a Ctrl+drag dispatched over the SVG figure"; else fail "C4a dispatch ($(cat "$OUT/c4a"))"; fi
agent-browser wait 300 >/dev/null 2>&1
check "C4b the live draft is on screen mid-drag" \
  'JSON.stringify((function(){var d=document.querySelector(".hl-box-draft"); return {d: !!d, w: d? Math.round(d.getBoundingClientRect().width) : 0, h: d? Math.round(d.getBoundingClientRect().height) : 0};})())' \
  "d['d'] and d['w']>40 and d['h']>40"
agent-browser screenshot /home/z/my-project/download/box-highlighter-ctrl-drag-draft.png >/dev/null 2>&1 || true
agent-browser eval 'window.__ctrlDrawEnd()' > "$OUT/c4c" 2>/dev/null
agent-browser wait 700 >/dev/null 2>&1
check "C4c box palette appears (6 colours + discard)" \
  'JSON.stringify({p: !!document.querySelector("[aria-label=\"Box highlighter colours\"]"), n: document.querySelectorAll("[aria-label=\"Box highlighter colours\"] .hl-swatch-btn").length, d: !!document.querySelector("[title=\"Discard this box\"]")})' \
  "d['p'] and d['n']==6 and d['d']"

# ---------- C5: commit yellow → painted + FRESH + handles ----------
agent-browser eval 'document.querySelector("[title=\"Yellow box highlighter\"]").click(); "clicked"' >/dev/null 2>&1
agent-browser wait 500 >/dev/null 2>&1
check "C5 yellow box committed, FRESH, 8 handles visible the moment the ink lands" \
  'JSON.stringify((function(){var b=document.querySelector(".hl-box-layer .hl-box"); var h=b? b.querySelector(".hl-h-se") : null; return {b: !!b, cls: b? b.className : "", op: h? getComputedStyle(h).opacity : "-1", n: b? b.querySelectorAll(".hl-box-handle").length : 0, w: b? Math.round(b.getBoundingClientRect().width) : 0, lab: b? b.getAttribute("aria-label") : ""};})())' \
  "d['b'] and 'hl-yellow' in d['cls'] and 'hl-box-fresh' in d['cls'] and d['op']=='1' and d['n']==8 and d['w']>100 and 'Figure' in d['lab']"
agent-browser screenshot /home/z/my-project/download/box-highlighter-ctrl-drag-committed.png >/dev/null 2>&1 || true

# stash the committed size for C9's resize comparison
W0=$(agent-browser eval 'JSON.stringify((function(){var b=document.querySelector(".hl-box-layer .hl-box"); var r=b.getBoundingClientRect(); return {w: Math.round(r.width), h: Math.round(r.height)};})())' 2>/dev/null | python3 -c "import json,sys; d=json.loads(json.loads(sys.stdin.read().strip())); print(d['w'], d['h'])" 2>/dev/null)
W0W=$(echo "$W0" | cut -d' ' -f1); W0H=$(echo "$W0" | cut -d' ' -f2)
echo "  (committed box: ${W0W}x${W0H})"

# ---------- C6: localStorage v2 carries kind:'box' ----------
check "C6 localStorage v2 carries kind:'box'" \
  'JSON.stringify((function(){var s=JSON.parse(localStorage.getItem("lockin-highlights")||"{}"); return {v: s.version, k: JSON.stringify(s).indexOf("\"kind\":\"box\"")>=0};})())' \
  "d['v']==2 and d['k']"

# ---------- C7: the panel lists the box with its Figure label ----------
agent-browser eval 'var tr=[].slice.call(document.querySelectorAll("button")).find(function(b){return b.textContent.indexOf("Highlights")>=0;}); if(tr){tr.click(); "opened"} else "no-trigger"' >/dev/null 2>&1
agent-browser wait 500 >/dev/null 2>&1
check "C7 panel lists the box with its Figure label" \
  'JSON.stringify((function(){var rows=[].slice.call(document.querySelectorAll("footer li")); var boxRows=rows.filter(function(x){return x.textContent.indexOf("Box")>=0;}); return {boxRows: boxRows.length, fig: boxRows.length? /Figure \d/.test(boxRows[0].textContent) : false};})())' \
  "d['boxRows']>=1 and d['fig']"

# ---------- C8: ~3s later the fresh state retires ----------
agent-browser wait 3600 >/dev/null 2>&1
check "C8 fresh retires after ~3s (handles hidden again, box kept)" \
  'JSON.stringify((function(){var b=document.querySelector(".hl-box-layer .hl-box"); var h=b? b.querySelector(".hl-h-se") : null; return {fresh: b? b.classList.contains("hl-box-fresh") : true, op: h? getComputedStyle(h).opacity : "1", b: !!b};})())' \
  "not d['fresh'] and d['op']=='0' and d['b']"

# ---------- C9: drag the se handle → the box RESIZES ----------
agent-browser eval 'window.__resize = function(dx, dy) {
  var b = document.querySelector(".hl-box-layer .hl-box");
  var h = b ? b.querySelector(".hl-h-se") : null;
  if (!h) return JSON.stringify({err:"no-handle"});
  var r = h.getBoundingClientRect();
  var x = r.left + r.width/2, y = r.top + r.height/2;
  function pe(type, px, py) {
    h.dispatchEvent(new PointerEvent(type, {
      bubbles: true, cancelable: true, composed: true,
      clientX: px, clientY: py, pointerId: 9, pointerType: "mouse", button: 0,
      buttons: type === "pointerup" ? 0 : 1, isPrimary: true
    }));
  }
  pe("pointerdown", x, y);
  for (var m = 1; m <= 12; m++) pe("pointermove", x + dx*m/12, y + dy*m/12);
  pe("pointerup", x + dx, y + dy);
  return JSON.stringify({x: Math.round(x), y: Math.round(y)});
}; "resize-ready"' >/dev/null 2>&1
agent-browser eval 'window.__resize(120, 100)' > "$OUT/c9" 2>/dev/null
if ! grep -qE 'no-target|no-root|no-handle' "$OUT/c9"; then pass "C9a se-handle drag dispatched"; else fail "C9a handle drag ($(cat "$OUT/c9"))"; fi
agent-browser wait 700 >/dev/null 2>&1
check "C9b box resized by the handle drag (+120/+100, ±4px)" \
  'JSON.stringify((function(){var b=document.querySelector(".hl-box-layer .hl-box"); var r=b.getBoundingClientRect(); return {w: Math.round(r.width), h: Math.round(r.height)};})())' \
  "abs(d['w'] - ($W0W + 120)) <= 4 and abs(d['h'] - ($W0H + 100)) <= 4"

# ---------- C10: drag the committed box → it MOVES ----------
agent-browser eval 'window.__boxDrag = function(dx, dy) {
  var b = document.querySelector(".hl-box-layer .hl-box");
  if (!b) return JSON.stringify({err:"no-box"});
  var root = document.querySelector(".lesson-body");
  if (!root) return JSON.stringify({err:"no-root"});
  var r = b.getBoundingClientRect(), rr = root.getBoundingClientRect();
  var cx = r.left + r.width/2, cy = r.top + r.height/2;
  function pe(type, x, y) {
    b.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, composed: true, clientX: x, clientY: y, pointerId: 7, pointerType: "mouse", button: 0, buttons: type === "pointerup" ? 0 : 1, isPrimary: true }));
  }
  pe("pointerdown", cx, cy);
  for (var m = 1; m <= 12; m++) pe("pointermove", cx + dx*m/12, cy + dy*m/12);
  pe("pointerup", cx + dx, cy + dy);
  b.click();
  return JSON.stringify({left0: Math.round(r.left - rr.left), top0: Math.round(r.top - rr.top), w: Math.round(r.width), h: Math.round(r.height), paneW: Math.round(rr.width), paneH: Math.round(rr.height)});
}; "drag-helper-ready"' >/dev/null 2>&1
agent-browser eval 'window.__boxDrag(80, 60)' > "$OUT/c10a" 2>/dev/null
if grep -q left0 "$OUT/c10a"; then pass "C10a move-drag dispatched on the committed box"; else fail "C10a drag dispatch ($(cat "$OUT/c10a"))"; fi
agent-browser wait 700 >/dev/null 2>&1
EXP_LT=$(python3 -c "
import json
d = json.loads(json.loads(open('$OUT/c10a').read().strip()))
def clamp(v, m): return max(0, min(v, max(0, m)))
print(round(clamp(d['left0']+80, d['paneW']-d['w'])), round(clamp(d['top0']+60, d['paneH']-d['h'])))" 2>/dev/null)
EXP_L=$(echo "$EXP_LT" | cut -d' ' -f1)
EXP_T=$(echo "$EXP_LT" | cut -d' ' -f2)
check "C10b box moved to the dragged position (clamped, ±3px)" \
  'JSON.stringify((function(){var b=document.querySelector(".hl-box-layer .hl-box"); var root=document.querySelector(".lesson-body"); if(!b||!root) return {left:-999,top:-999}; var r=b.getBoundingClientRect(), rr=root.getBoundingClientRect(); return {left: Math.round(r.left-rr.left), top: Math.round(r.top-rr.top)};})())' \
  "abs(d['left'] - $EXP_L) <= 3 and abs(d['top'] - $EXP_T) <= 3"
check "C10c trailing click after the drag suppressed (no popover)" \
  'JSON.stringify({p: !!document.querySelector(".hl-popover")})' \
  "not d['p']"

# ---------- C11: reload → the moved+resized box persists ----------
FIN_LT=$(agent-browser eval 'JSON.stringify((function(){var b=document.querySelector(".hl-box-layer .hl-box"); var root=document.querySelector(".lesson-body"); var r=b.getBoundingClientRect(), rr=root.getBoundingClientRect(); return {left: Math.round(r.left-rr.left), top: Math.round(r.top-rr.top)};})())' 2>/dev/null | python3 -c "import json,sys; d=json.loads(json.loads(sys.stdin.read().strip())); print(d['left'], d['top'])" 2>/dev/null)
FIN_L=$(echo "$FIN_LT" | cut -d' ' -f1)
FIN_T=$(echo "$FIN_LT" | cut -d' ' -f2)
agent-browser open "$BASE" >/dev/null 2>&1 || true
agent-browser wait --load networkidle >/dev/null 2>&1 || true
HYD=""
for i in $(seq 1 20); do
  HYD=$(agent-browser eval 'document.querySelectorAll(".hl-box-layer .hl-box.hl-yellow").length' 2>/dev/null | python3 -c "import sys; s=sys.stdin.read().strip(); s=s.strip('\"'); print(s)" 2>/dev/null)
  [ "$HYD" = "1" ] && break
  agent-browser wait 1000 >/dev/null 2>&1
done
agent-browser eval 'if(!window.__e2eTrap){window.__e2eErrors=window.__e2eErrors||[];window.__e2eTrap=1;var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(" "));_ce.apply(console,arguments)};}; "trap2"' >/dev/null 2>&1
check "C11 the moved+resized box persists at its position after reload (±5px)" \
  'JSON.stringify((function(){var b=document.querySelector(".hl-box-layer .hl-box.hl-yellow"); var root=document.querySelector(".lesson-body"); if(!b||!root) return {left:-999,top:-999}; var r=b.getBoundingClientRect(), rr=root.getBoundingClientRect(); return {left: Math.round(r.left-rr.left), top: Math.round(r.top-rr.top)};})())' \
  "abs(d['left'] - $FIN_L) <= 5 and abs(d['top'] - $FIN_T) <= 5"

# reload wiped the page globals — re-inject the ones the rest of the suite uses
agent-browser eval 'window.__rc = function(sel, fx, fy) {
  var el = document.querySelector(sel || ".lesson-body p, .lesson-body div");
  if (!el) return JSON.stringify({err:"no-target"});
  el.scrollIntoView({block:"center", behavior:"instant"});
  var r = el.getBoundingClientRect();
  var x = r.left + r.width * (fx === undefined ? 0.4 : fx);
  var y = r.top + r.height * (fy === undefined ? 0.5 : fy);
  el.dispatchEvent(new MouseEvent("contextmenu", {bubbles: true, cancelable: true, composed: true, button: 2, buttons: 2, clientX: x, clientY: y}));
  return JSON.stringify({x: Math.round(x), y: Math.round(y)});
}; "rc2-ready"' >/dev/null 2>&1
agent-browser eval 'window.__ctrlDrawStart = function(targetSel, fx0, fy0, fx1, fy1) {
  var el = document.querySelector(targetSel);
  if (!el) return JSON.stringify({err:"no-target"});
  el.scrollIntoView({block:"center", behavior:"instant"});
  var r = el.getBoundingClientRect();
  var x0 = r.left + r.width * fx0, y0 = r.top + r.height * fy0;
  var xm = r.left + r.width * (fx0 + (fx1-fx0)/2), ym = r.top + r.height * (fy0 + (fy1-fy0)/2);
  var x1 = r.left + r.width * fx1, y1 = r.top + r.height * fy1;
  var root = document.querySelector(".lesson-body");
  if (!root) return JSON.stringify({err:"no-root"});
  function pe(type, x, y) { root.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, composed: true, clientX: x, clientY: y, pointerId: 3, pointerType: "mouse", button: 0, buttons: 1, isPrimary: true, ctrlKey: true })); }
  pe("pointerdown", x0, y0);
  for (var m = 1; m <= 6; m++) pe("pointermove", x0 + (xm-x0)*m/6, y0 + (ym-y0)*m/6);
  window.__ctrlDrawState = {root: root, xm: xm, ym: ym, x1: x1, y1: y1};
  return JSON.stringify({x0:Math.round(x0), y0:Math.round(y0)});
}; "cds2"' >/dev/null 2>&1
agent-browser eval 'window.__ctrlDrawEnd = function() {
  var s = window.__ctrlDrawState;
  if (!s) return JSON.stringify({err:"no-state"});
  function pe(type, x, y) { s.root.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, composed: true, clientX: x, clientY: y, pointerId: 3, pointerType: "mouse", button: 0, buttons: type === "pointerup" ? 0 : 1, isPrimary: true, ctrlKey: true })); }
  for (var m = 1; m <= 6; m++) pe("pointermove", s.xm + (s.x1-s.xm)*m/6, s.ym + (s.y1-s.ym)*m/6);
  pe("pointerup", s.x1, s.y1);
  window.__ctrlDrawState = null;
  return JSON.stringify({x1:Math.round(s.x1), y1:Math.round(s.y1)});
}; "cde2"' >/dev/null 2>&1
agent-browser eval 'window.__ctrlDraw = function(targetSel, fx0, fy0, fx1, fy1) {
  var a = window.__ctrlDrawStart(targetSel, fx0, fy0, fx1, fy1);
  if (a.indexOf("err") >= 0) return a;
  return window.__ctrlDrawEnd();
}; "cd2"' >/dev/null 2>&1
agent-browser eval 'window.__ctrlOnBoxStart = function(dx, dy) {
  var b = document.querySelector(".hl-box-layer .hl-box");
  if (!b) return JSON.stringify({err:"no-box"});
  var r = b.getBoundingClientRect();
  var cx = r.left + r.width/2, cy = r.top + r.height/2;
  function pe(type, x, y) { b.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, composed: true, clientX: x, clientY: y, pointerId: 11, pointerType: "mouse", button: 0, buttons: 1, isPrimary: true, ctrlKey: true })); }
  pe("pointerdown", cx, cy);
  for (var m = 1; m <= 12; m++) pe("pointermove", cx + dx*m/12, cy + dy*m/12);
  window.__ctrlOnBoxState = {b: b, cx: cx, cy: cy, dx: dx, dy: dy};
  return JSON.stringify({x: Math.round(cx), y: Math.round(cy)});
}; "cobs2"' >/dev/null 2>&1
agent-browser eval 'window.__ctrlOnBoxEnd = function() {
  var s = window.__ctrlOnBoxState;
  if (!s) return JSON.stringify({err:"no-state"});
  function pe(type, x, y) { s.b.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, composed: true, clientX: x, clientY: y, pointerId: 11, pointerType: "mouse", button: 0, buttons: type === "pointerup" ? 0 : 1, isPrimary: true, ctrlKey: true })); }
  pe("pointerup", s.cx + s.dx, s.cy + s.dy);
  s.b.click();
  window.__ctrlOnBoxState = null;
  return JSON.stringify({ok: true});
}; "cobe2"' >/dev/null 2>&1

# ---------- C12: a clean click still opens the box popover ----------
agent-browser eval 'var b=document.querySelector(".hl-box-layer .hl-box.hl-yellow"); if(b){b.scrollIntoView({block:"center",behavior:"instant"}); b.click(); "clicked"} else "no-box"' >/dev/null 2>&1
agent-browser wait 600 >/dev/null 2>&1
check "C12 clean click opens the box popover (recolour/note/erase)" \
  'JSON.stringify((function(){var p=document.querySelector(".hl-popover"); return {p: !!p, h: p? p.textContent.indexOf("Box highlight")>=0 : false, l: p? p.textContent.indexOf("Box over")>=0 : false};})())' \
  "d['p'] and d['h'] and d['l']"
agent-browser eval 'document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape", bubbles: true})); "escaped"' >/dev/null 2>&1
agent-browser wait 300 >/dev/null 2>&1

# ---------- C13: right-click ON the box → the erase-only menu ----------
agent-browser eval 'window.__rc(".hl-box-layer .hl-box.hl-yellow", 0.5, 0.5)' > "$OUT/c13a" 2>/dev/null
if ! grep -qE 'no-target|no-root' "$OUT/c13a"; then pass "C13a contextmenu dispatched on the committed box"; else fail "C13a dispatch ($(cat "$OUT/c13a"))"; fi
agent-browser wait 400 >/dev/null 2>&1
check "C13b menu carries ONLY the Erase-this-box row (no Box-highlighter switch)" \
  'JSON.stringify((function(){var m=document.querySelector(".hl-boxmenu"); var e=m? m.querySelector("[role=\"menuitem\"]") : null; var s=m? m.querySelector("[role=\"menuitemcheckbox\"]") : null; return {m: !!m, e: !!e, t: e? e.textContent.indexOf("Erase this box")>=0 : false, s: !!s};})())' \
  "d['m'] and d['e'] and d['t'] and not d['s']"
agent-browser screenshot /home/z/my-project/download/box-highlighter-erase-menu.png >/dev/null 2>&1 || true
agent-browser eval 'document.querySelector(".hl-boxmenu [role=\"menuitem\"]").click(); "erased"' >/dev/null 2>&1
agent-browser wait 500 >/dev/null 2>&1
check "C13c erase removes the box from DOM + store" \
  'JSON.stringify({n: document.querySelectorAll(".hl-box-layer .hl-box").length, c: JSON.stringify(JSON.parse(localStorage.getItem("lockin-highlights")||"{}")).indexOf("\"kind\":\"box\"")<0})' \
  "d['n']==0 and d['c']"

# ---------- C14: right-click on prose → NO custom menu ----------
agent-browser eval 'window.__rc(".lesson-body p")' > "$OUT/c14" 2>/dev/null
if ! grep -qE 'no-target|no-root' "$OUT/c14"; then pass "C14a contextmenu dispatched on prose"; else fail "C14a dispatch ($(cat "$OUT/c14"))"; fi
agent-browser wait 400 >/dev/null 2>&1
check "C14b no custom menu on prose (the native menu survives)" \
  'JSON.stringify({m: !!document.querySelector(".hl-boxmenu")})' \
  "not d['m']"

# ---------- C15: Ctrl+drag over a raster image → green box ----------
agent-browser eval 'window.__ctrlDraw(".lesson-body figure img", 0.3, 0.35, 0.85, 0.85)' > "$OUT/c15" 2>/dev/null
if grep -q x1 "$OUT/c15"; then pass "C15a Ctrl+drag dispatched over the raster image"; else fail "C15a dispatch ($(cat "$OUT/c15"))"; fi
agent-browser wait 700 >/dev/null 2>&1
check "C15b box palette appears over the image" \
  'JSON.stringify({p: !!document.querySelector("[aria-label=\"Box highlighter colours\"]")})' \
  "d['p']"
agent-browser eval 'document.querySelector("[title=\"Green box highlighter\"]").click(); "clicked"' >/dev/null 2>&1
agent-browser wait 700 >/dev/null 2>&1
check "C15c green box committed over the image" \
  'JSON.stringify((function(){var b=document.querySelector(".hl-box-layer .hl-box"); return {b: !!b, g: b? b.className.indexOf("hl-green")>=0 : false, lab: b? b.getAttribute("aria-label") : ""};})())' \
  "d['b'] and d['g'] and ('Image' in d['lab'] or 'Figure' in d['lab'])"

# ---------- C16: Ctrl+drag ON a committed box draws NO draft ----------
agent-browser eval 'window.__ctrlOnBoxStart(40, 30)' > "$OUT/c16a" 2>/dev/null
if ! grep -qE 'no-box|no-root' "$OUT/c16a"; then pass "C16a Ctrl+drag started on the committed box"; else fail "C16a start ($(cat "$OUT/c16a"))"; fi
agent-browser wait 300 >/dev/null 2>&1
check "C16b no draft mid-gesture (the box owns the pointer)" \
  'JSON.stringify((function(){return {d: !!document.querySelector(".hl-box-draft"), n: document.querySelectorAll(".hl-box-layer .hl-box").length};})())' \
  "not d['d'] and d['n']==1"
agent-browser eval 'window.__ctrlOnBoxEnd()' > "$OUT/c16c" 2>/dev/null
agent-browser wait 500 >/dev/null 2>&1
check "C16c after the gesture: still one box, no palette, no draft" \
  'JSON.stringify((function(){return {n: document.querySelectorAll(".hl-box-layer .hl-box").length, p: !!document.querySelector("[aria-label=\"Box highlighter colours\"]"), d: !!document.querySelector(".hl-box-draft")};})())' \
  "d['n']==1 and not d['p'] and not d['d']"
agent-browser eval 'document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape", bubbles: true})); "escaped"' >/dev/null 2>&1
agent-browser wait 300 >/dev/null 2>&1

# ---------- C17: text highlighter regression ----------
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
})()' > "$OUT/c17a" 2>/dev/null
C17A=$(python3 -c "import json; s=json.loads(open('$OUT/c17a').read().strip()); print(s)" 2>/dev/null)
echo "$C17A" | grep -q "^selected:" && pass "C17a text selected in a data-hl host" || fail "C17a selection ($C17A)"
agent-browser wait 600 >/dev/null 2>&1
check "C17b text palette still appears (no regression)" \
  'JSON.stringify({p: !!document.querySelector("[aria-label=\"Highlighter colours\"]"), n: document.querySelectorAll("[aria-label=\"Highlighter colours\"] .hl-swatch-btn").length})' \
  "d['p'] and d['n']==6"
agent-browser eval 'document.querySelector("[title=\"Blue highlighter\"]").click(); "clicked"' >/dev/null 2>&1
agent-browser wait 700 >/dev/null 2>&1
check "C17c blue text mark painted" \
  'JSON.stringify({m: document.querySelectorAll("mark.hl-mark.hl-blue").length})' \
  "d['m']>=1"

# ---------- C18: console errors ----------
check "C18 console errors" \
  'JSON.stringify({e: (window.__e2eErrors||[]).length, first: (window.__e2eErrors||[]).slice(0,2)})' \
  "d['e']==0"

# ---------- cleanup: leave the device store as we found it ----------
agent-browser eval 'localStorage.removeItem("lockin-highlights"); "clean"' >/dev/null 2>&1

echo "----------------------------------------"
echo "BOX CTRL+DRAG E2E: $PASS PASS / $FAIL FAIL"
[ "$FAIL" = "0" ]
