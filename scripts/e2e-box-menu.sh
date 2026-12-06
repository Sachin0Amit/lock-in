#!/usr/bin/env bash
# SUPERSEDED by scripts/e2e-box-ctrl-drag.sh (owner directive 2026-12-06:
# activation moved to Ctrl+drag; the corner pill and the menu's
# Box-highlighter switch are removed) — M1-M5/M9/M10 below drive dead
# paths. The M8 erase-row path lives on in the new suite (C13). Kept for
# the record; do not run it against the current tree.
#
# e2e-box-menu.sh — BOX HIGHLIGHTER: the right-click context-menu activation
# + the fresh-commit resize affordance (owner directive 2026-12-06: "the box
# highliter should [have an]other method to activete it using cursor and it
# should have resize feature so that after i highlite using box i should be
# able to resize the box").
#
# Verifies on a live lesson page, desktop 1280:
#   M1  right-click on prose            → .hl-boxmenu at the cursor, the
#                                        "Box highlighter" row, NO erase row
#   M2  right-click on a real control   → NO custom menu (native survives)
#   M3  menu row click                  → pane arms (hl-box-armed + crosshair)
#   M4  plain press-drag in the pane    → box palette (6 colours + discard)
#   M5  colour commit                   → box painted + hl-box-fresh +
#                                        handles computed opacity 1
#   M6  ~3s later                       → fresh retires (opacity back to 0)
#   M7  drag the se handle              → box RESIZES by the drag (±3px)
#   M8  right-click ON the box          → menu gains "Erase this box" → gone
#   M9  menu re-arm → Escape            → disarms (class off)
#   M10 the pill still toggles          → regression
#   M11 console errors                  → 0
#
# NOTE (the stale-transpile law): the dev server must be running THIS tree's
# code — restart it after source edits before trusting a failure.
set -u

BASE="${1:-http://localhost:3000/book/foundation-chemistry/lesson/fchem-bohr-spectrum}"
OUT="/tmp/e2e-box-menu"
mkdir -p "$OUT"

if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  echo "dev server not running — start it first (next dev -p 3000)"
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
  HYD=$(agent-browser eval 'document.querySelectorAll(".hl-box-layer").length' 2>/dev/null | python3 -c "import sys; s=sys.stdin.read().strip(); s=s.strip('\"'); print(s)" 2>/dev/null)
  [ "$HYD" = "1" ] && break
  agent-browser wait 1000 >/dev/null 2>&1
done
echo "hydration gate (.hl-box-layer): ${HYD:-none}"

agent-browser eval 'window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(" "));_ce.apply(console,arguments)};"installed"' >/dev/null 2>&1

PASS=0; FAIL=0
pass() { echo "  PASS $1"; PASS=$((PASS+1)); }
fail() { echo "  FAIL $1"; FAIL=$((FAIL+1)); }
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
# right-click at a fraction of an element — the event is dispatched ON the
# element itself (prose, or a committed box) and bubbles to the pane root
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

# a plain press-DRAG on the pane root (the armed draw gesture)
agent-browser eval 'window.__draw = function(sel, fx0, fy0, fx1, fy1) {
  var el = document.querySelector(sel);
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
      clientX: x, clientY: y, pointerId: 3, pointerType: "mouse", button: 0,
      buttons: type === "pointerup" ? 0 : 1, isPrimary: true
    }));
  }
  pe("pointerdown", x0, y0);
  for (var m = 1; m <= 12; m++) pe("pointermove", x0 + (x1-x0)*m/12, y0 + (y1-y0)*m/12);
  pe("pointerup", x1, y1);
  return JSON.stringify({x0:Math.round(x0), y0:Math.round(y0), x1:Math.round(x1), y1:Math.round(y1)});
}; "draw-ready"' >/dev/null 2>&1

# ---------- M1: right-click on prose → the context menu ----------
agent-browser eval 'window.__rc(".lesson-body p, .lesson-body div")' > "$OUT/m1" 2>/dev/null
if ! grep -qE 'no-target|no-root' "$OUT/m1"; then pass "M1a contextmenu dispatched on prose"; else fail "M1a dispatch ($(cat "$OUT/m1"))"; fi
agent-browser wait 400 >/dev/null 2>&1
check "M1b menu open at the cursor with the Box-highlighter row, no erase row" \
  'JSON.stringify((function(){var m=document.querySelector(".hl-boxmenu"); var r=document.querySelector(".hl-boxmenu [role=\"menuitemcheckbox\"]"); return {m: !!m, r: !!r, t: r? r.textContent.indexOf("Box highlighter")>=0 : false, chk: r? r.getAttribute("aria-checked") : "", e: !!document.querySelector(".hl-boxmenu [role=\"menuitem\"]")};})())' \
  "d['m'] and d['r'] and d['t'] and d['chk']=='false' and not d['e']"

# ---------- M2: right-click on a real control → NO custom menu ----------
# (the M1 menu is open; a contextmenu on a control must dismiss it and open
# nothing — React needs a beat to apply the dismissal)
agent-browser eval '(function(){var root=document.querySelector(".lesson-body"); var b=document.createElement("button"); b.textContent="probe-control"; b.className="e2e-probe"; root.appendChild(b); b.dispatchEvent(new MouseEvent("contextmenu", {bubbles:true, cancelable:true, composed:true, button:2, buttons:2, clientX:0, clientY:0})); b.remove(); return "probed";})()' >/dev/null 2>&1
agent-browser wait 400 >/dev/null 2>&1
check "M2 right-click on a control keeps the native menu (no .hl-boxmenu)" \
  'JSON.stringify({had: !!document.querySelector(".hl-boxmenu")})' \
  "not d['had']"

# ---------- M3: the menu row arms the pane ----------
# (M2 dismissed the menu — right-click the prose again to reopen it)
agent-browser eval 'window.__rc(".lesson-body p, .lesson-body div")' >/dev/null 2>&1
agent-browser wait 400 >/dev/null 2>&1
agent-browser eval 'document.querySelector(".hl-boxmenu [role=\"menuitemcheckbox\"]").click(); "clicked"' >/dev/null 2>&1
agent-browser wait 400 >/dev/null 2>&1
check "M3 menu row arms the pane (crosshair, menu closed)" \
  'JSON.stringify((function(){var root=document.querySelector(".lesson-body"); return {armed: root? root.classList.contains("hl-box-armed") : false, cur: root? getComputedStyle(root).cursor : "", m: !!document.querySelector(".hl-boxmenu")};})())' \
  "d['armed'] and d['cur']=='crosshair' and not d['m']"

# ---------- M4: plain press-drag draws → the palette ----------
agent-browser eval 'window.__draw(".lesson-body p, .lesson-body div", 0.2, 0.25, 0.8, 0.85)' > "$OUT/m4" 2>/dev/null
if grep -q x0 "$OUT/m4"; then pass "M4a armed drag dispatched"; else fail "M4a drag dispatch ($(cat "$OUT/m4"))"; fi
agent-browser wait 600 >/dev/null 2>&1
check "M4b box palette appears (6 colours + discard)" \
  'JSON.stringify({p: !!document.querySelector("[aria-label=\"Box highlighter colours\"]"), n: document.querySelectorAll("[aria-label=\"Box highlighter colours\"] .hl-swatch-btn").length, d: !!document.querySelector("[title=\"Discard this box\"]")})' \
  "d['p'] and d['n']==6 and d['d']"

# ---------- M5: commit → fresh box with visible handles ----------
agent-browser eval 'document.querySelector("[title=\"Yellow box highlighter\"]").click(); "clicked"' >/dev/null 2>&1
agent-browser wait 500 >/dev/null 2>&1
check "M5 box committed, FRESH: handles on screen the moment the ink lands" \
  'JSON.stringify((function(){var b=document.querySelector(".hl-box-layer .hl-box"); var h=b? b.querySelector(".hl-h-se") : null; return {b: !!b, fresh: b? b.classList.contains("hl-box-fresh") : false, op: h? getComputedStyle(h).opacity : "-1", n: b? b.querySelectorAll(".hl-box-handle").length : 0, w: b? Math.round(b.getBoundingClientRect().width) : 0, hgt: b? Math.round(b.getBoundingClientRect().height) : 0};})())' \
  "d['b'] and d['fresh'] and d['op']=='1' and d['n']==8"
agent-browser screenshot /home/z/my-project/download/box-highlighter-context-menu.png >/dev/null 2>&1 || true

# stash the committed size for M7's resize comparison
W0=$(agent-browser eval 'JSON.stringify((function(){var b=document.querySelector(".hl-box-layer .hl-box"); var r=b.getBoundingClientRect(); return {w: Math.round(r.width), h: Math.round(r.height)};})())' 2>/dev/null | python3 -c "import json,sys; d=json.loads(json.loads(sys.stdin.read().strip())); print(d['w'], d['h'])" 2>/dev/null)
W0W=$(echo "$W0" | cut -d' ' -f1); W0H=$(echo "$W0" | cut -d' ' -f2)
echo "  (committed box: ${W0W}x${W0H})"

# ---------- M6: ~3s later the fresh state retires ----------
agent-browser wait 3600 >/dev/null 2>&1
check "M6 fresh retires after ~3s (handles hidden again, box kept)" \
  'JSON.stringify((function(){var b=document.querySelector(".hl-box-layer .hl-box"); var h=b? b.querySelector(".hl-h-se") : null; return {fresh: b? b.classList.contains("hl-box-fresh") : true, op: h? getComputedStyle(h).opacity : "1", b: !!b};})())' \
  "not d['fresh'] and d['op']=='0' and d['b']"

# ---------- M7: drag the se handle → the box RESIZES ----------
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
agent-browser eval 'window.__resize(120, 100)' > "$OUT/m7" 2>/dev/null
if ! grep -qE 'no-target|no-root|no-handle' "$OUT/m7"; then pass "M7a se-handle drag dispatched"; else fail "M7a handle drag ($(cat "$OUT/m7"))"; fi
agent-browser wait 700 >/dev/null 2>&1
check "M7b box resized by the handle drag (+120/+100, ±4px)" \
  'JSON.stringify((function(){var b=document.querySelector(".hl-box-layer .hl-box"); var r=b.getBoundingClientRect(); return {w: Math.round(r.width), h: Math.round(r.height)};})())' \
  "abs(d['w'] - ($W0W + 120)) <= 4 and abs(d['h'] - ($W0H + 100)) <= 4"

# ---------- M8: right-click ON the box → erase row → gone ----------
agent-browser eval 'window.__rc(".hl-box-layer .hl-box", 0.5, 0.5)' > "$OUT/m8" 2>/dev/null
if ! grep -qE 'no-target|no-root' "$OUT/m8"; then pass "M8a contextmenu dispatched on the committed box"; else fail "M8a dispatch ($(cat "$OUT/m8"))"; fi
agent-browser wait 400 >/dev/null 2>&1
check "M8b menu carries the Erase-this-box row" \
  'JSON.stringify((function(){var e=document.querySelector(".hl-boxmenu [role=\"menuitem\"]"); return {e: !!e, t: e? e.textContent.indexOf("Erase this box")>=0 : false};})())' \
  "d['e'] and d['t']"
agent-browser eval 'document.querySelector(".hl-boxmenu [role=\"menuitem\"]").click(); "erased"' >/dev/null 2>&1
agent-browser wait 500 >/dev/null 2>&1
check "M8c erase removes the box from DOM + store" \
  'JSON.stringify({n: document.querySelectorAll(".hl-box-layer .hl-box").length, c: JSON.stringify(JSON.parse(localStorage.getItem("lockin-highlights")||"{}")).indexOf("\"kind\":\"box\"")<0})' \
  "d['n']==0 and d['c']"

# ---------- M9: menu re-arm → Escape disarms ----------
agent-browser eval 'window.__rc(".lesson-body p, .lesson-body div")' >/dev/null 2>&1
agent-browser wait 400 >/dev/null 2>&1
agent-browser eval 'document.querySelector(".hl-boxmenu [role=\"menuitemcheckbox\"]").click(); "armed"' >/dev/null 2>&1
agent-browser wait 300 >/dev/null 2>&1
agent-browser eval 'document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape", bubbles: true})); "escaped"' >/dev/null 2>&1
agent-browser wait 300 >/dev/null 2>&1
check "M9 menu re-arms; Escape disarms" \
  'JSON.stringify((function(){var root=document.querySelector(".lesson-body"); return {armed: root? root.classList.contains("hl-box-armed") : true};})())' \
  "not d['armed']"

# ---------- M10: the pill still toggles (regression) ----------
agent-browser eval 'var p=[].slice.call(document.querySelectorAll("button")).find(function(b){return b.getAttribute("aria-pressed")==="false" && b.textContent.indexOf("Box highlighter")>=0;}); if(p){p.click(); "clicked"} else "no-pill"' >/dev/null 2>&1
agent-browser wait 300 >/dev/null 2>&1
check "M10a pill arms the pane" \
  'JSON.stringify((function(){var root=document.querySelector(".lesson-body"); return {armed: root? root.classList.contains("hl-box-armed") : false};})())' \
  "d['armed']"
agent-browser eval 'var p=[].slice.call(document.querySelectorAll("button")).find(function(b){return b.getAttribute("aria-pressed")==="true" && b.textContent.indexOf("Drawing on")>=0;}); if(p){p.click(); "clicked"} else "no-pill"' >/dev/null 2>&1
agent-browser wait 300 >/dev/null 2>&1
check "M10b pill disarms the pane" \
  'JSON.stringify((function(){var root=document.querySelector(".lesson-body"); return {armed: root? root.classList.contains("hl-box-armed") : true};})())' \
  "not d['armed']"

# ---------- M11: console errors ----------
check "M11 console errors" \
  'JSON.stringify({e: (window.__e2eErrors||[]).length, first: (window.__e2eErrors||[]).slice(0,2)})' \
  "d['e']==0"

# ---------- cleanup ----------
agent-browser eval 'localStorage.removeItem("lockin-highlights"); "clean"' >/dev/null 2>&1

echo "----------------------------------------"
echo "BOX-MENU E2E: $PASS PASS / $FAIL FAIL"
[ "$FAIL" = "0" ]
