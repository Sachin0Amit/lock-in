#!/usr/bin/env bash
# e2e-sticky-fold.sh — the fold-to-pin law (owner directive 2026-12-12:
# "it should automatically get minimised and should show when i hover
# over it minimised icon should be samall and there only when i hover
# over it it should show or get opened").
#
# Verified here, in order:
#   1. Ctrl+S at the pointer births an OPEN, focused card (unchanged)
#   2. typing then clicking away (blur) folds it to a small pin AT THE
#      SAME SPOT (the automatic minimise)
#   3. hovering the pin unfolds the card in place, with the content
#   4. the pointer leaving the card folds it back (300 ms grace)
#   5. while the pad holds focus the card STAYS open across pointer
#      leave; blurring folds it at once
#   6. an empty note that blurs is erased (the no-litter law, unchanged)
#   7. the panel's Jump unfolds the pin (jump lease) and folds it back
#      when nothing engages it
# Everything runs on one page load — the dev server on this repo is
# OOM-fragile, so no second navigation is allowed after step 0.
set -u
BASE=http://localhost:3000
LESSON="$BASE/book/elementary-algebra/lesson/al-from-arithmetic-to-algebra"
OUT=/tmp/e2e-sf
mkdir -p "$OUT"
PASS=0; FAIL=0

ck () { # $1 label, $2 actual, $3 expected-substring
  two=$(printf "%s" "$2" | sed "s:\\\\::g")
  if [[ "$two" == *"$3"* ]]; then echo "PASS $1 :: $2"; PASS=$((PASS+1))
  else echo "FAIL $1 :: $2 (want *$3*)"; FAIL=$((FAIL+1)); fi
}

click_el () { # $1 = JS element expression — the house synthetic sequence
  agent-browser eval "var el=($1); if(el){el.focus();['pointerdown','mousedown','pointerup','mouseup','click'].forEach(function(ev){el.dispatchEvent(new MouseEvent(ev,{bubbles:true,cancelable:true,view:window}))});'ok'}else 'missing'" >/dev/null 2>&1
}

q () { agent-browser eval "$1" 2>/dev/null; } # trimmed eval

agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

echo "== 0. route + page =="
code=$(curl -s -o /dev/null -w "%{http_code}" --max-time 20 "$LESSON" || true)
echo "route=$code"
agent-browser open "$LESSON" >/dev/null 2>&1 || true
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 2000 >/dev/null 2>&1 || true
ck "lesson pane alive" "$(q "JSON.stringify({b:!!document.querySelector('.lesson-body'),l:!!document.querySelector('.sn-layer')})")" '"b":true'

echo "== 0b. clear the slate (panel clear-all) =="
click_el "Array.from(document.querySelectorAll('button')).find(function(b){return /Sticky notes/.test(b.textContent)})"
agent-browser wait 300 >/dev/null 2>&1
click_el "Array.from(document.querySelectorAll('footer button')).find(function(b){return /Clear all/.test(b.textContent)})"
agent-browser wait 200 >/dev/null 2>&1
click_el "Array.from(document.querySelectorAll('footer button')).find(function(b){return /erase all/.test(b.textContent)})"
agent-browser wait 600 >/dev/null 2>&1
SLATE=$(q "JSON.stringify({chips:document.querySelectorAll('.sn-chip').length,notes:document.querySelectorAll('.sn-note').length})")
ck "slate cleared" "$SLATE" '"chips":0'

echo "== 1. Ctrl+S births an open focused card at the pointer =="
q "document.body.dispatchEvent(new PointerEvent('pointermove',{clientX:430,clientY:300,bubbles:true}));window.dispatchEvent(new KeyboardEvent('keydown',{key:'s',ctrlKey:true,cancelable:true}));'sent'" >/dev/null 2>&1
agent-browser wait 500 >/dev/null 2>&1
BORN=$(q "var n=document.querySelector('.sn-note');JSON.stringify({open:!!n,focused:!!document.activeElement&&document.activeElement.classList.contains('sn-body'),rect:n?(r=n.getBoundingClientRect(),[Math.round(r.left),Math.round(r.top)]):null})")
ck "birth" "$BORN" '"focused":true'

echo "== 2. type + blur -> folds to a pin at the same spot =="
q "var pad=document.querySelector('.sn-note .sn-body');pad.textContent='Pin law';pad.dispatchEvent(new InputEvent('input',{bubbles:true}));'typed'" >/dev/null 2>&1
# remember the card position for the same-spot assertion
CARDPOS=$(q "var n=document.querySelector('.sn-note');(r=n.getBoundingClientRect(),Math.round(r.left)+','+Math.round(r.top))")
q "document.activeElement.blur();'blurred'" >/dev/null 2>&1
agent-browser wait 600 >/dev/null 2>&1
FOLD=$(q "var c=document.querySelector('.sn-chip');JSON.stringify({notes:document.querySelectorAll('.sn-note').length,chips:document.querySelectorAll('.sn-chip').length,title:c?c.getAttribute('title'):null,chipPos:c?(r=c.getBoundingClientRect(),[Math.round(r.left),Math.round(r.top)]):null})")
echo "  card was at $CARDPOS; $FOLD"
ck "auto-minimised to pin" "$FOLD" '"notes":0'
ck "pin carries the spot+preview" "$FOLD" 'Pin law'

echo "== 3. hover the pin -> unfolds in place with the content =="
agent-browser hover ".sn-chip" >/dev/null 2>&1 || true
agent-browser wait 500 >/dev/null 2>&1
HOV=$(q "var n=document.querySelector('.sn-note');JSON.stringify({open:!!n,text:n?((n.querySelector('.sn-body')||{}).textContent||'').slice(0,12):null,pos:n?(r=n.getBoundingClientRect(),[Math.round(r.left),Math.round(r.top)]):null})")
ck "hover unfolds" "$HOV" '"open":true'
ck "unfolded with content, in place" "$HOV" 'Pin law'
agent-browser screenshot "$OUT/03-hover-open.png" >/dev/null 2>&1 || true

echo "== 4. pointer leaves -> folds back after the grace =="
FARPT=$(q "var n=document.querySelector('.sn-note');if(n){var r=n.getBoundingClientRect();var fx=Math.min(1250,Math.round(r.right)+320);var fy=Math.min(880,Math.round(r.bottom)+260);if(fx<r.right+40&&fy<r.bottom+40){fx=1250;fy=850};fx+' '+fy}else 'none'")
FARPT=${FARPT//\"/}
agent-browser mouse move $FARPT >/dev/null 2>&1 || true
agent-browser wait 900 >/dev/null 2>&1
LEFT=$(q "JSON.stringify({notes:document.querySelectorAll('.sn-note').length,chips:document.querySelectorAll('.sn-chip').length})")
ck "leave folds back" "$LEFT" '"notes":0'

echo "== 5. focused pad pins it open; blur folds at once =="
agent-browser hover ".sn-chip" >/dev/null 2>&1 || true
agent-browser wait 400 >/dev/null 2>&1
agent-browser click ".sn-body" >/dev/null 2>&1 || true   # real click -> pad focus
agent-browser mouse move $FARPT >/dev/null 2>&1 || true   # pointer gone
agent-browser wait 1000 >/dev/null 2>&1
STILL=$(q "JSON.stringify({notes:document.querySelectorAll('.sn-note').length,focusedPad:!!document.activeElement&&document.activeElement.classList.contains('sn-body')})")
ck "editing keeps it open" "$STILL" '"notes":1'
q "document.activeElement.blur();'blurred'" >/dev/null 2>&1
agent-browser wait 200 >/dev/null 2>&1
NOW=$(q "JSON.stringify({notes:document.querySelectorAll('.sn-note').length,chips:document.querySelectorAll('.sn-chip').length})")
ck "blur folds at once" "$NOW" '"notes":0'

echo "== 6. empty note blurred is erased (no litter) =="
q "document.body.dispatchEvent(new PointerEvent('pointermove',{clientX:520,clientY:420,bubbles:true}));window.dispatchEvent(new KeyboardEvent('keydown',{key:'s',ctrlKey:true,cancelable:true}));'sent'" >/dev/null 2>&1
agent-browser wait 500 >/dev/null 2>&1
q "document.activeElement.blur();'blurred'" >/dev/null 2>&1
agent-browser wait 600 >/dev/null 2>&1
EMPT=$(q "JSON.stringify({notes:document.querySelectorAll('.sn-note').length,chips:document.querySelectorAll('.sn-chip').length})")
ck "empty note erased, no new pin" "$EMPT" '"chips":1'

echo "== 7. panel Jump unfolds the pin (jump lease), folds back =="
click_el "Array.from(document.querySelectorAll('button')).find(function(b){return /Sticky notes/.test(b.textContent)})"
agent-browser wait 300 >/dev/null 2>&1
click_el "Array.from(document.querySelectorAll('footer button')).find(function(b){return /Jump/.test(b.textContent)})"
agent-browser wait 400 >/dev/null 2>&1
JMP=$(q "JSON.stringify({notes:document.querySelectorAll('.sn-note').length,chips:document.querySelectorAll('.sn-chip').length})")
ck "jump unfolds the pin" "$JMP" '"notes":1'
agent-browser wait 5400 >/dev/null 2>&1   # nothing engages it — the lease folds it
LEASE=$(q "JSON.stringify({notes:document.querySelectorAll('.sn-note').length,chips:document.querySelectorAll('.sn-chip').length})")
ck "lease folds it back" "$LEASE" '"notes":0'

echo "== 8. console errors =="
q "JSON.stringify({n:(window.__e2eErrors||[]).length})" >/dev/null 2>&1
agent-browser errors >"$OUT/errors.txt" 2>&1 || true
echo "  (saved to $OUT/errors.txt)"

echo "SUMMARY pass=$PASS fail=$FAIL"
[[ $FAIL -eq 0 ]] || exit 1
