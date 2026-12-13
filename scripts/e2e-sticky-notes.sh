#!/usr/bin/env bash
# e2e-sticky-notes.sh — STICKY NOTES (owner directive 2026-12-12: "create a
# sticky notes feature like where every my mouse pointer is in my books there
# i press ctrl + s and stricky notes box appear which can be resizes etcs ,
# i can add text , copy paste text , paste image , so make such a advanced
# feature for my books").
#
# Verifies on a live lesson page, desktop 1280:
#   C1  clean lesson — no notes, the panel empty-state teaches Ctrl+S, the
#       footer kbd hint row mentions the sticky-note shortcut
#   C2  Ctrl+S AT THE POINTER — a yellow note appears within ±6px of the
#       pointer, inside the pane, and its pad takes focus (caret ready)
#   C3  typing lands in the store (debounced): localStorage html carries it
#   C4  reload → the note persists at the same pane-relative position (±6px)
#       with its text intact
#   C5  drag the header → the note moves (+80/+60, ±6px), re-anchored
#   C6  drag the corner grip → the note resizes (+120/+90, ±6px)
#   C7  reload → the moved+resized geometry persists (±6px)
#   C8  the palette button cycles the paper colour (yellow → green → blue)
#   C9  a second note is created ON TOP (zIndex strictly higher)
#   C10 an EMPTY note that loses focus is auto-erased (accident cleanup)
#   C11 the footer panel — count badge, Jump (flash), Erase, empty state back
#   C12 image PASTE, small PNG — passes through as data:image/png, natural
#       size 60×40, persisted in the store
#   C13 image PASTE, big PNG — downscaled through the canvas to a 1000px
#       JPEG (the storage guard)
#   C14 image DROP on the lesson — a fresh note is created AT THE DROP
#       POINT carrying the image, sized to it
#   C15 box-highlighter regression — Ctrl+drag still draws + commits with
#       the sticky layer mounted (paneBlocks indices intact)
#   C16 console errors 0
#
# NOTE (the stale-transpile law): the server must be running THIS tree's
# code. NOTE (the reload law): every navigation wipes the page globals —
# helpers are RE-INJECTED after each reload.
set -u

BASE="${1:-http://localhost:3000/book/foundation-mathematics/lesson/fm-numbers-digits-place-value}"
OUT="/tmp/e2e-sticky-notes"
mkdir -p "$OUT"

if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  echo "server not running — start it first (bun run dev / prod standalone)"
  exit 2
fi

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
jnum() {
  python3 -c "
import json
raw = open('$1').read().strip()
d = json.loads(json.loads(raw))
print(d['$2'])
" 2>/dev/null
}

# ---------- the page-gesture helpers (re-injected after every reload) ----------

inject_helpers() {
  # THE gesture of this suite: a pointermove to (fx,fy) of the pane's visible
  # band, then a Ctrl+S keydown/keyup pair on the window. Point remembered.
  agent-browser eval 'window.__snCreate = function(fx, fy) {
    var pane = document.querySelector(".lesson-body");
    if (!pane) return JSON.stringify({err: "no-pane"});
    pane.scrollIntoView({block: "start", behavior: "instant"});
    var r = pane.getBoundingClientRect();
    var x = r.left + r.width * fx;
    var y = Math.max(r.top, 0) + 140 + 240 * fy;
    window.dispatchEvent(new PointerEvent("pointermove", {
      bubbles: false, cancelable: false, clientX: x, clientY: y,
      pointerId: 2, pointerType: "mouse", isPrimary: true
    }));
    window.dispatchEvent(new KeyboardEvent("keydown", {
      key: "s", code: "KeyS", ctrlKey: true, bubbles: true, cancelable: true
    }));
    window.dispatchEvent(new KeyboardEvent("keyup", {
      key: "s", code: "KeyS", ctrlKey: true, bubbles: true
    }));
    window.__snLastPoint = {x: x, y: y, pl: r.left, pt: r.top};
    return JSON.stringify({ok: true});
  }; "sn-create-ready"' >/dev/null 2>&1

  # a drag gesture on any element (header, resize grip) with window-level
  # pointermove/up — the gesture law the note handlers follow
  agent-browser eval 'window.__snDrag = function(sel, dx, dy) {
    var el = document.querySelector(sel);
    if (!el) return JSON.stringify({err: "no-el"});
    el.scrollIntoView({block: "center", behavior: "instant"});
    var r = el.getBoundingClientRect();
    var x0 = r.left + r.width / 2, y0 = r.top + r.height / 2;
    var x1 = x0 + dx, y1 = y0 + dy;
    function pe(target, type, x, y, buttons) {
      target.dispatchEvent(new PointerEvent(type, {
        bubbles: true, cancelable: true, composed: true, clientX: x, clientY: y,
        pointerId: 9, pointerType: "mouse", button: 0, buttons: buttons, isPrimary: true
      }));
    }
    pe(el, "pointerdown", x0, y0, 1);
    for (var m = 1; m <= 8; m++) pe(window, "pointermove", x0 + (x1 - x0) * m / 8, y0 + (y1 - y0) * m / 8, 1);
    pe(window, "pointerup", x1, y1, 0);
    return JSON.stringify({ok: true});
  }; "sn-drag-ready"' >/dev/null 2>&1

  # type into the focused pad via execCommand — the real input event fires
  agent-browser eval 'window.__snType = function(text) {
    var body = document.querySelector(".sn-layer .sn-note:last-child .sn-body");
    if (!body) return JSON.stringify({err: "no-body"});
    body.focus();
    var ok = document.execCommand("insertText", false, text);
    return JSON.stringify({ok: ok});
  }; "sn-type-ready"' >/dev/null 2>&1

  # a synthetic clipboard-image paste on the newest pad — kind "small"
  # (60x40 PNG, passes through) or "big" (1200x800, must downscale to JPEG)
  agent-browser eval 'window.__snPaste = function(kind) {
    var body = document.querySelector(".sn-layer .sn-note:last-child .sn-body");
    if (!body) return JSON.stringify({err: "no-body"});
    body.focus();
    var c = document.createElement("canvas");
    c.width = kind === "big" ? 1200 : 60;
    c.height = kind === "big" ? 800 : 40;
    var x = c.getContext("2d");
    x.fillStyle = "#22c55e";
    x.fillRect(0, 0, c.width, c.height);
    fetch(c.toDataURL("image/png")).then(function (r) { return r.blob(); }).then(function (blob) {
      var file = new File([blob], kind === "big" ? "big.png" : "small.png", {type: "image/png"});
      var dt = new DataTransfer();
      dt.items.add(file);
      body.dispatchEvent(new ClipboardEvent("paste", {clipboardData: dt, bubbles: true, cancelable: true}));
      window.__snPasted = true;
    });
    return JSON.stringify({dispatched: true});
  }; "sn-paste-ready"' >/dev/null 2>&1

  # a synthetic image-file DROP on the lesson pane — must create a fresh note
  # AT THE DROP POINT, sized to the image (point remembered in __snLastDrop)
  agent-browser eval 'window.__snDrop = function() {
    var pane = document.querySelector(".lesson-body");
    if (!pane) return JSON.stringify({err: "no-pane"});
    var c = document.createElement("canvas");
    c.width = 1200; c.height = 800;
    var x = c.getContext("2d");
    x.fillStyle = "#f97316";
    x.fillRect(0, 0, 1200, 800);
    var r = pane.getBoundingClientRect();
    var ex = r.left + r.width * 0.5, ey = Math.max(r.top, 0) + 330;
    fetch(c.toDataURL("image/png")).then(function (r2) { return r2.blob(); }).then(function (blob) {
      var file = new File([blob], "dropped.png", {type: "image/png"});
      var dt = new DataTransfer();
      dt.items.add(file);
      pane.dispatchEvent(new DragEvent("drop", {dataTransfer: dt, bubbles: true, cancelable: true, clientX: ex, clientY: ey}));
      window.__snDropped = true;
    });
    window.__snLastDrop = {x: ex, y: ey, pl: r.left, pt: Math.max(r.top, 0)};
    return JSON.stringify({dropped: true});
  }; "sn-drop-ready"' >/dev/null 2>&1

  # the box highlighter's Ctrl+drag (the regression control — C15)
  agent-browser eval 'window.__ctrlDraw = function(targetSel, fx0, fy0, fx1, fy1) {
    var el = document.querySelector(targetSel);
    if (!el) return JSON.stringify({err: "no-target"});
    el.scrollIntoView({block: "center", behavior: "instant"});
    var r = el.getBoundingClientRect();
    var x0 = r.left + r.width * fx0, y0 = r.top + r.height * fy0;
    var x1 = r.left + r.width * fx1, y1 = r.top + r.height * fy1;
    var root = document.querySelector(".lesson-body");
    if (!root) return JSON.stringify({err: "no-root"});
    function pe(type, x, y) {
      root.dispatchEvent(new PointerEvent(type, {
        bubbles: true, cancelable: true, composed: true,
        clientX: x, clientY: y, pointerId: 3, pointerType: "mouse", button: 0,
        buttons: type === "pointerup" ? 0 : 1, isPrimary: true, ctrlKey: true
      }));
    }
    pe("pointerdown", x0, y0);
    for (var m = 1; m <= 12; m++) pe("pointermove", x0 + (x1 - x0) * m / 12, y0 + (y1 - y0) * m / 12);
    pe("pointerup", x1, y1);
    return JSON.stringify({ok: true});
  }; "ctrl-draw-ready"' >/dev/null 2>&1
}

# reload the lesson, wait for the note count, re-arm the error hook + helpers
reload_lesson() {
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  local want="${1:-1}"
  for i in $(seq 1 15); do
    # the reload greets every note as its PIN (.sn-chip) — count both forms
    N=$(agent-browser eval "document.querySelectorAll(\".sn-chip,.sn-note\").length" 2>/dev/null | python3 -c "import sys;print(sys.stdin.read().strip().strip('\"'))" 2>/dev/null)
    [ "$N" = "$want" ] && break
    agent-browser wait 800 >/dev/null 2>&1
  done
  agent-browser eval 'window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(" "));_ce.apply(console,arguments)};"hooked"' >/dev/null 2>&1
  inject_helpers
}

# ---------- start: open, wipe, hydrate ----------
agent-browser set viewport 1280 900 >/dev/null 2>&1
agent-browser open "$BASE" >/dev/null 2>&1 || true
agent-browser eval 'localStorage.removeItem("lockin-sticky-notes"); localStorage.removeItem("lockin-highlights"); "wiped"' >/dev/null 2>&1
reload_lesson 0
HYD=""
for i in $(seq 1 25); do
  HYD=$(agent-browser eval 'document.querySelectorAll(".sn-layer").length' 2>/dev/null | python3 -c "import sys; s=sys.stdin.read().strip(); print(s.strip('\"'))" 2>/dev/null)
  [ "$HYD" = "1" ] && break
  agent-browser wait 1000 >/dev/null 2>&1
done
echo "hydration gate (.sn-layer present): ${HYD:-none}"

# ---------- C1: clean lesson — the empty state teaches the gesture ----------
check "C1a no notes on a clean lesson" \
  'JSON.stringify({n: document.querySelectorAll(".sn-note").length})' \
  "d['n']==0"
check "C1b the panel empty-state teaches Ctrl+S + sticky notes" \
  'JSON.stringify({t: (document.body.textContent||"").indexOf("sticky note") >= 0 && (document.body.textContent||"").indexOf("Ctrl") >= 0})' \
  "d['t']==True"
check "C1c the footer kbd hint row carries the shortcut" \
  'JSON.stringify({t: (document.querySelector("footer")||{textContent:""}).textContent.indexOf("sticky note at the pointer") >= 0})' \
  "d['t']==True"

# ---------- C2: Ctrl+S AT THE POINTER ----------
agent-browser eval 'window.__snCreate(0.55, 0.5)' > "$OUT/c2" 2>/dev/null
agent-browser wait 600 >/dev/null 2>&1
check "C2a one note appears (yellow paper, inside the pane's sticky layer)" \
  'JSON.stringify((function(){var n=document.querySelector(".sn-note"); if(!n) return {n:0}; var r=n.getBoundingClientRect(); var p=document.querySelector(".lesson-body").getBoundingClientRect(); return {n: document.querySelectorAll(".sn-note").length, cls: n.className, inPane: r.left>=p.left-2 && r.right<=p.right+2 && r.top>=p.top-2};})())' \
  "d['n']==1 and 'sn-yellow' in d['cls'] and d['inPane']==True"
check "C2b the note sits AT THE POINTER (±6px of the point - 12/16)" \
  'JSON.stringify((function(){var q=window.__snLastPoint; var n=document.querySelector(".sn-note"); if(!n||!q) return {err:1}; var r=n.getBoundingClientRect(); return {dx: Math.round(r.left-q.pl-(q.x-q.pl-12)), dy: Math.round(r.top-q.pt-(q.y-q.pt-16))};})())' \
  "d.get('err')!=1 and abs(d['dx'])<=6 and abs(d['dy'])<=6"
check "C2c the pad auto-focuses (caret ready for typing)" \
  'JSON.stringify({f: (document.activeElement||{className:""}).className.indexOf("sn-body")>=0})' \
  "d['f']==True"

# ---------- C3: typing lands in the store ----------
agent-browser eval 'window.__snType("Margin note: place value repeats in groups of three.")' > "$OUT/c3" 2>/dev/null
agent-browser wait 1100 >/dev/null 2>&1
check "C3a the text is in the pad" \
  'JSON.stringify({t: (document.querySelector(".sn-body").textContent||"").indexOf("place value repeats")>=0})' \
  "d['t']==True"
check "C3b the debounced store carries the html (localStorage)" \
  'JSON.stringify({t: (localStorage.getItem("lockin-sticky-notes")||"").indexOf("place value repeats")>=0})' \
  "d['t']==True"

agent-browser screenshot /home/z/my-project/download/sticky-notes-fresh-typed.png >/dev/null 2>&1

# ---------- C4: reload → persists at the same pane-relative position ----------
agent-browser eval 'JSON.stringify((function(){var n=document.querySelector(".sn-note").getBoundingClientRect(); var p=document.querySelector(".lesson-body").getBoundingClientRect(); return {l: Math.round(n.left-p.left), t: Math.round(n.top-p.top)};})())' > "$OUT/c4pre" 2>/dev/null
L4=$(jnum "$OUT/c4pre" l); T4=$(jnum "$OUT/c4pre" t)
reload_lesson 1
# the reload greets the note as its PIN — hover it open before asserting
agent-browser hover ".sn-chip" >/dev/null 2>&1 || true
agent-browser wait 700 >/dev/null 2>&1
check "C4a reload → the note is back with its text" \
  'JSON.stringify({n: document.querySelectorAll(".sn-note").length, t: (document.querySelector(".sn-body").textContent||"").indexOf("place value repeats")>=0})' \
  "d['n']==1 and d['t']==True"
check "C4b the same pane-relative position (±6px)" \
  'JSON.stringify((function(){var n=document.querySelector(".sn-note").getBoundingClientRect(); var p=document.querySelector(".lesson-body").getBoundingClientRect(); return {l: Math.round(n.left-p.left), t: Math.round(n.top-p.top)};})())' \
  "abs(d['l']-$L4)<=6 and abs(d['t']-$T4)<=6"

# ---------- C5: drag the header → the note moves (pane-relative both ends:
# the gesture helper scrolls the header into view first, so viewport coords
# would measure the scroll, not the move) ----------
agent-browser eval 'window.__c5pre=(function(){var n=document.querySelector(".sn-note").getBoundingClientRect(); var p=document.querySelector(".lesson-body").getBoundingClientRect(); return {l:Math.round(n.left-p.left), t:Math.round(n.top-p.top)};})(); "set"' >/dev/null 2>&1
agent-browser eval 'window.__snDrag(".sn-head", 80, 60)' > "$OUT/c5d" 2>/dev/null
agent-browser wait 700 >/dev/null 2>&1
check "C5 the note moved +80/+60 (±6px), re-anchored" \
  'JSON.stringify((function(){var n=document.querySelector(".sn-note").getBoundingClientRect(); var p=document.querySelector(".lesson-body").getBoundingClientRect(); var q=window.__c5pre; if(!q) return {err:1}; return {dl: Math.round((n.left-p.left)-q.l-80), dt: Math.round((n.top-p.top)-q.t-60)};})())' \
  "d.get('err')!=1 and abs(d['dl'])<=6 and abs(d['dt'])<=6"

# ---------- C6: drag the corner grip → the note resizes ----------
agent-browser eval 'window.__c6pre=(function(){var n=document.querySelector(".sn-note").getBoundingClientRect(); return {w:Math.round(n.width), h:Math.round(n.height)};})(); "set"' >/dev/null 2>&1
agent-browser eval 'window.__snDrag(".sn-resize", 120, 90)' > "$OUT/c6d" 2>/dev/null
agent-browser wait 700 >/dev/null 2>&1
check "C6 the note grew +120/+90 (±6px)" \
  'JSON.stringify((function(){var n=document.querySelector(".sn-note").getBoundingClientRect(); var p=window.__c6pre; if(!p) return {err:1}; return {dw: Math.round(n.width-p.w-120), dh: Math.round(n.height-p.h-90)};})())' \
  "d.get('err')!=1 and abs(d['dw'])<=6 and abs(d['dh'])<=6"

# ---------- C7: reload → the moved+resized geometry persists ----------
agent-browser eval 'JSON.stringify((function(){var n=document.querySelector(".sn-note").getBoundingClientRect(); var p=document.querySelector(".lesson-body").getBoundingClientRect(); return {l: Math.round(n.left-p.left), t: Math.round(n.top-p.top), w: Math.round(n.width), h: Math.round(n.height)};})())' > "$OUT/c7pre" 2>/dev/null
L7=$(jnum "$OUT/c7pre" l); T7=$(jnum "$OUT/c7pre" t); W7=$(jnum "$OUT/c7pre" w); H7=$(jnum "$OUT/c7pre" h)
reload_lesson 1
# the reload greets the note as its PIN — hover it open before measuring
agent-browser hover ".sn-chip" >/dev/null 2>&1 || true
agent-browser wait 700 >/dev/null 2>&1
check "C7 the moved+resized note persists (±6px each)" \
  'JSON.stringify((function(){var n=document.querySelector(".sn-note").getBoundingClientRect(); var p=document.querySelector(".lesson-body").getBoundingClientRect(); return {l: Math.round(n.left-p.left), t: Math.round(n.top-p.top), w: Math.round(n.width), h: Math.round(n.height)};})())' \
  "abs(d['l']-$L7)<=6 and abs(d['t']-$T7)<=6 and abs(d['w']-$W7)<=6 and abs(d['h']-$H7)<=6"

# ---------- C8: the palette button cycles the paper colour ----------
agent-browser eval 'document.querySelector(".sn-head button[title=\"Change colour\"]").click(); "clicked"' >/dev/null 2>&1
agent-browser wait 400 >/dev/null 2>&1
check "C8a yellow → green" \
  'JSON.stringify({cls: document.querySelector(".sn-note").className})' \
  "'sn-green' in d['cls'] and 'sn-yellow' not in d['cls']"
agent-browser eval 'document.querySelector(".sn-head button[title=\"Change colour\"]").click(); "clicked"' >/dev/null 2>&1
agent-browser wait 400 >/dev/null 2>&1
check "C8b green → blue" \
  'JSON.stringify({cls: document.querySelector(".sn-note").className})' \
  "'sn-blue' in d['cls'] and 'sn-green' not in d['cls']"

# ---------- C9: a second note lands ON TOP (the fold law: the older note
# may already be a pin — the NEWEST must hold the top of the stack) ----------
agent-browser eval 'window.__snCreate(0.3, 0.2)' >/dev/null 2>&1
agent-browser wait 600 >/dev/null 2>&1
check "C9 two notes, the newest strictly on top" \
  'JSON.stringify((function(){var els=[].slice.call(document.querySelectorAll(".sn-chip,.sn-note")); var zs=els.map(function(e){return parseInt(e.style.zIndex||"0",10)}); var top=zs.length?Math.max.apply(null,zs):-1; var card=document.querySelector(".sn-note"); return {total: els.length, n: document.querySelectorAll(".sn-note").length, topIsCard: !!card && parseInt(card.style.zIndex,10)===top};})())' \
  "d['total']==2 and d['topIsCard']==True"

# ---------- C10: an EMPTY note that loses focus is auto-erased ----------
agent-browser eval 'document.activeElement.blur(); "blurred"' >/dev/null 2>&1
agent-browser wait 600 >/dev/null 2>&1
check "C10 the empty note vanished (accident cleanup), the typed one stayed" \
  'JSON.stringify({total: document.querySelectorAll(".sn-chip,.sn-note").length, t: (localStorage.getItem("lockin-sticky-notes")||"").indexOf("place value repeats")>=0})' \
  "d['total']==1 and d['t']==True"

# ---------- C11: the footer panel ----------
agent-browser scroll down 6000 >/dev/null 2>&1
agent-browser wait 700 >/dev/null 2>&1
check "C11a the panel shows the Sticky notes section with its count" \
  'JSON.stringify((function(){var f=document.querySelector("footer"); var t=f?f.textContent:""; return {t: t.indexOf("Sticky notes")>=0};})())' \
  "d['t']==True"
# the list rows live inside the collapsed Radix section — open it first
agent-browser eval 'var t=[].slice.call(document.querySelectorAll("footer button")).filter(function(b){return b.textContent.indexOf("Sticky notes")>=0;}); if(t.length){t[0].click(); "opened"} else "no-trigger"' > "$OUT/c11o" 2>/dev/null
agent-browser wait 600 >/dev/null 2>&1
if grep -q opened "$OUT/c11o"; then pass "C11b the panel section opens (trigger present)"; else fail "C11b panel trigger missing ($(cat "$OUT/c11o"))"; fi
agent-browser eval 'var rows=[].slice.call(document.querySelectorAll("footer button")).filter(function(b){return b.textContent.indexOf("Jump")>=0;}); if(rows.length){rows[0].click(); "jumped"} else "no-row"' > "$OUT/c11j" 2>/dev/null
if grep -q jumped "$OUT/c11j"; then pass "C11c Jump scrolls to the note (row present + clickable)"; else fail "C11c Jump row missing ($(cat "$OUT/c11j"))"; fi
agent-browser wait 350 >/dev/null 2>&1   # the card flash lands a frame after the jump's unfold
check "C11d the jump flashed the note" \
  'JSON.stringify({f: (document.querySelector(".sn-note")||{className:""}).className.indexOf("sn-flash")>=0})' \
  "d['f']==True"
agent-browser wait 2800 >/dev/null 2>&1
agent-browser eval 'var ers=[].slice.call(document.querySelectorAll("footer button")).filter(function(b){return b.textContent.indexOf("Erase")>=0;}); if(ers.length){ers[0].click(); "erased"} else "no-btn"' > "$OUT/c11e" 2>/dev/null
if grep -q erased "$OUT/c11e"; then pass "C11e panel Erase removes the note"; else fail "C11e panel Erase missing"; fi
agent-browser wait 600 >/dev/null 2>&1
check "C11f back to the empty state (hint returns)" \
  'JSON.stringify({n: document.querySelectorAll(".sn-note").length, h: (document.body.textContent||"").indexOf("sticky note")>=0})' \
  "d['n']==0 and d['h']==True"

# ---------- C12: image PASTE — small PNG passes through ----------
agent-browser eval 'window.__snCreate(0.6, 0.4)' >/dev/null 2>&1
agent-browser wait 600 >/dev/null 2>&1
agent-browser eval 'window.__snPaste("small")' > "$OUT/c12p" 2>/dev/null
agent-browser wait 1800 >/dev/null 2>&1
check "C12a the small image landed in the pad as data:image/png" \
  'JSON.stringify((function(){var i=document.querySelector(".sn-note .sn-img"); if(!i) return {n:0}; return {n:1, src: i.src.slice(0,27), w: i.naturalWidth, h: i.naturalHeight};})())' \
  "d['n']==1 and d['src']=='data:image/png;base64,iVBOR' and d['w']==60 and d['h']==40"
check "C12b the image is persisted in the store" \
  'JSON.stringify({t: (localStorage.getItem("lockin-sticky-notes")||"").indexOf("data:image/png")>=0})' \
  "d['t']==True"

agent-browser screenshot /home/z/my-project/download/sticky-notes-image-pasted.png >/dev/null 2>&1

# ---------- C13: image PASTE — big PNG downscales to a 1000px JPEG ----------
agent-browser eval 'window.__snCreate(0.25, 0.6)' >/dev/null 2>&1
agent-browser wait 600 >/dev/null 2>&1
agent-browser eval 'window.__snPaste("big")' > "$OUT/c13p" 2>/dev/null
agent-browser wait 2200 >/dev/null 2>&1
check "C13 the 1200px PNG became a 1000px JPEG (the storage guard)" \
  'JSON.stringify((function(){var is=[].slice.call(document.querySelectorAll(".sn-note .sn-img")); var i=is[is.length-1]; if(!i) return {n:0}; return {n:1, src: i.src.slice(0,27), w: i.naturalWidth, h: i.naturalHeight};})())' \
  "d['n']==1 and d['src']=='data:image/jpeg;base64,/9j/' and d['w']==1000"

# ---------- C14: image DROP on the lesson creates a note at the drop point ----------
agent-browser eval 'window.__snDrop()' > "$OUT/c14d" 2>/dev/null
agent-browser wait 2200 >/dev/null 2>&1
check "C14a the drop created a fresh note (3 notes; older ones may rest as pins per the fold law)" \
  'JSON.stringify((function(){var ns=[].slice.call(document.querySelectorAll(".sn-note")); var last=ns[ns.length-1]; return {total: document.querySelectorAll(".sn-chip,.sn-note").length, lastHasImg: !!(last && last.querySelector(".sn-img")), imgs: document.querySelectorAll(".sn-note .sn-img").length};})())' \
  "d['total']==3 and d['lastHasImg']==True and d['imgs']>=1"
check "C14b the dropped note is sized to its image (bigger than the default)" \
  'JSON.stringify((function(){var ns=[].slice.call(document.querySelectorAll(".sn-note")); var r=ns[ns.length-1].getBoundingClientRect(); return {w: Math.round(r.width), h: Math.round(r.height)};})())' \
  "d['w']>320 and d['h']>400"
check "C14c the dropped note sits at its clamp-aware position (±6px)" \
  'JSON.stringify((function(){var q=window.__snLastDrop; var pane=document.querySelector(".lesson-body"); var ns=[].slice.call(document.querySelectorAll(".sn-note")); var r=ns[ns.length-1].getBoundingClientRect(); var pr=pane.getBoundingClientRect(); if(!q) return {err:1}; var el=Math.max(8, Math.min(q.x-q.pl-12, pr.width-r.width-8)); var et=Math.max(8, Math.min(q.y-q.pt-16, pr.height-r.height-8)); return {dx: Math.round((r.left-pr.left)-el), dy: Math.round((r.top-pr.top)-et)};})())' \
  "d.get('err')!=1 and abs(d['dx'])<=6 and abs(d['dy'])<=6"

agent-browser screenshot /home/z/my-project/download/sticky-notes-dropped-image.png >/dev/null 2>&1

# ---------- C15: box-highlighter regression (Ctrl+drag still draws) ----------
agent-browser eval 'window.__ctrlDraw(".lesson-body p", 0.2, 0.2, 0.85, 0.8)' > "$OUT/c15d" 2>/dev/null
agent-browser wait 700 >/dev/null 2>&1
check "C15a the box palette appeared after the Ctrl+drag" \
  'JSON.stringify({n: document.querySelectorAll(".hl-floating").length})' \
  "d['n']>=1"
agent-browser eval 'var b=document.querySelector(".hl-floating .hl-swatch-btn"); if(b){b.click(); "committed"} else "no-palette"' > "$OUT/c15c" 2>/dev/null
agent-browser wait 600 >/dev/null 2>&1
if grep -q committed "$OUT/c15c"; then pass "C15b colour committed"; else fail "C15b palette missing"; fi
check "C15c the box highlight is painted (paneBlocks indices intact)" \
  'JSON.stringify({n: document.querySelectorAll(".hl-box").length})' \
  "d['n']==1"

# ---------- C16: console errors ----------
check "C16 zero console errors" \
  'JSON.stringify({n: (window.__e2eErrors||[]).length})' \
  "d['n']==0"

echo
echo "RESULT: $PASS passed, $FAIL failed"
[ "$FAIL" = "0" ] || exit 1
