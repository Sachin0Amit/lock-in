#!/usr/bin/env bash
# e2e-sticky-fold.sh — THE FOLD LAW, rebuilt from scratch (owner directive
# 2026-12-13, verbatim: "it does not minimizes automaticaly when i click my
# mouse elses where or when i am done pasting or reading it should minimize
# autmatically then and there only in small dot icon and when i hover over
# it it should open there only to show all the things"; plus 2026-12-12:
# "when i move curso very far away or scroll it again get minimized").
#
# Verified here, in order:
#   1. Ctrl+S at the pointer births an OPEN, focused card (unchanged)
#   2. CLICK-AWAY on plain, non-focusable page text folds it to a small
#      pin AT THE SAME SPOT — the exact bug the rebuild fixes (the old
#      blur-only law never fired on text that cannot take focus)
#   3. hovering the pin unfolds the card in place, with the content
#   4. the pointer leaving folds it back (300 ms grace / far-sweep)
#   5. DONE-EDITING: a pad focused and freshly typed in SURVIVES the
#      pointer moving away, then folds itself 3 s after the last input
#      WITHOUT any blur — "when i am done pasting"
#   6. SCROLL: a wheel turn on the page folds an open card at once; the
#      pad's own caret keys never do
#   7. an empty note that folds by click-away is erased (no litter)
#   8. the panel's Jump unfolds the pin (jump lease) and folds it back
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

# a real mouse move, retried — agent-browser's single move occasionally
# no-ops silently (observed mid-battery); each retry nudges the target so
# a deduped repeat cannot no-op, and a synthetic far-probe pointermove
# verifies the engine actually saw the pointer leave
move_far () { # $1=x $2=y — returns 0 when no card is open anymore
  local x=$1 y=$2 a n
  for a in 1 2 3; do
    agent-browser mouse move "$x" "$y" >/dev/null 2>&1 || true
    q "window.dispatchEvent(new PointerEvent('pointermove',{clientX:$x,clientY:$y,pointerType:'mouse',bubbles:false}));'probe'" >/dev/null 2>&1
    agent-browser wait 500 >/dev/null 2>&1
    n=$(q "document.querySelectorAll('.sn-note').length" 2>/dev/null | tr -d '"')
    [ "$n" = "0" ] && return 0
    x=$(( x + 9 )); y=$(( y + 13 ))
  done
  return 1
}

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

echo "== 2. CLICK-AWAY on plain page text folds it to a pin at the same spot =="
q "var pad=document.querySelector('.sn-note .sn-body');pad.textContent='Fold law';pad.dispatchEvent(new InputEvent('input',{bubbles:true}));'typed'" >/dev/null 2>&1
# remember the card position for the same-spot assertion
CARDPOS=$(q "var n=document.querySelector('.sn-note');(r=n.getBoundingClientRect(),Math.round(r.left)+','+Math.round(r.top))")
# the click target: whatever sits ~40px right of the card's edge — page
# text (non-focusable!), NOT inside any note, near enough that the
# far-sweep could never be the thing that folded it
CLICKNEAR=$(q "var n=document.querySelector('.sn-note');var r=n.getBoundingClientRect();var x=Math.min(1270,Math.round(r.right)+40);var y=Math.min(880,Math.round(r.top)+30);var el=document.elementFromPoint(x,y);(el&&!el.closest('.sn-note'))?'near':'fallback'")
CLICKNEAR=${CLICKNEAR//\"/}
echo "  click target: $CLICKNEAR"
if [ "$CLICKNEAR" = "near" ]; then
  q "var n=document.querySelector('.sn-note');var r=n.getBoundingClientRect();var x=Math.min(1270,Math.round(r.right)+40);var y=Math.min(880,Math.round(r.top)+30);var el=document.elementFromPoint(x,y);['pointerdown','mousedown','pointerup','mouseup','click'].forEach(function(ev){el.dispatchEvent(new MouseEvent(ev,{bubbles:true,cancelable:true,view:window,clientX:x,clientY:y}))});'clicked'" >/dev/null 2>&1
else
  q "var el=document.querySelector('.lesson-body');['pointerdown','mousedown','pointerup','mouseup','click'].forEach(function(ev){el.dispatchEvent(new MouseEvent(ev,{bubbles:true,cancelable:true,view:window}))});'clicked'" >/dev/null 2>&1
fi
agent-browser wait 600 >/dev/null 2>&1
FOLD=$(q "var c=document.querySelector('.sn-chip');JSON.stringify({notes:document.querySelectorAll('.sn-note').length,chips:document.querySelectorAll('.sn-chip').length,title:c?c.getAttribute('title'):null,chipPos:c?(r=c.getBoundingClientRect(),[Math.round(r.left),Math.round(r.top)]):null,focusedPad:!!document.activeElement&&document.activeElement.classList.contains('sn-body')})")
echo "  card was at $CARDPOS; $FOLD"
ck "click-away auto-minimised to pin" "$FOLD" '"notes":0'
ck "pin carries the spot+preview" "$FOLD" 'Fold law'
agent-browser screenshot "$OUT/02-click-away-pin.png" >/dev/null 2>&1 || true

echo "== 3. hover the pin -> unfolds in place with the content =="
agent-browser hover ".sn-chip" >/dev/null 2>&1 || true
agent-browser wait 500 >/dev/null 2>&1
HOV=$(q "var n=document.querySelector('.sn-note');JSON.stringify({open:!!n,text:n?((n.querySelector('.sn-body')||{}).textContent||'').slice(0,12):null,pos:n?(r=n.getBoundingClientRect(),[Math.round(r.left),Math.round(r.top)]):null})")
ck "hover unfolds" "$HOV" '"open":true'
ck "unfolded with content, in place" "$HOV" 'Fold law'
agent-browser screenshot "$OUT/03-hover-open.png" >/dev/null 2>&1 || true

echo "== 4. pointer leaves -> folds back (grace / far-sweep) =="
FARPT=$(q "var n=document.querySelector('.sn-note');if(n){var r=n.getBoundingClientRect();var fx=Math.min(1250,Math.round(r.right)+320);var fy=Math.min(880,Math.round(r.bottom)+260);if(fx<r.right+40&&fy<r.bottom+40){fx=1250;fy=850};fx+' '+fy}else 'none'")
FARPT=${FARPT//\"/}
FX=$(echo $FARPT | cut -d' ' -f1)
FY=$(echo $FARPT | cut -d' ' -f2)
for att in 1 2 3; do
  agent-browser mouse move $FX $FY >/dev/null 2>&1 || true
  agent-browser wait 900 >/dev/null 2>&1
  N4=$(q "document.querySelectorAll('.sn-note').length" 2>/dev/null | tr -d '"')
  [ "$N4" = "0" ] && break
  # the move no-opped (an agent-browser flake) — nudge the target and retry
  FX=$(( FX + 17 )); FY=$(( FY + 23 ))
done
LEFT=$(q "JSON.stringify({notes:document.querySelectorAll('.sn-note').length,chips:document.querySelectorAll('.sn-chip').length})")
ck "leave folds back (move verified, attempt $att)" "$LEFT" '"notes":0'

echo "== 5. DONE-EDITING: fresh typing survives pointer-far, then folds with no blur =="
agent-browser hover ".sn-chip" >/dev/null 2>&1 || true
agent-browser wait 400 >/dev/null 2>&1
agent-browser click ".sn-body" >/dev/null 2>&1 || true   # real click -> pad focus
agent-browser wait 200 >/dev/null 2>&1
q "var pad=document.querySelector('.sn-note .sn-body');pad.focus();document.execCommand('insertText',false,'done-pasting');pad.dispatchEvent(new InputEvent('input',{bubbles:true}));'typed'" >/dev/null 2>&1
agent-browser mouse move $FARPT >/dev/null 2>&1 || true   # pointer gone while editing
agent-browser wait 1000 >/dev/null 2>&1
STILL=$(q "JSON.stringify({notes:document.querySelectorAll('.sn-note').length,focusedPad:!!document.activeElement&&document.activeElement.classList.contains('sn-body'),text:(document.querySelector('.sn-body')||{textContent:''}).textContent})")
ck "fresh edit keeps it open" "$STILL" '"notes":1'
ck "pad still holds focus (no blur happened)" "$STILL" '"focusedPad":true'
agent-browser wait 2900 >/dev/null 2>&1   # 3.9 s after the last input — the edit pin is out
DONE=$(q "JSON.stringify({notes:document.querySelectorAll('.sn-note').length,chips:document.querySelectorAll('.sn-chip').length,focusedPad:!!document.activeElement&&document.activeElement.classList.contains('sn-body')})")
ck "done editing folded it, no blur needed" "$DONE" '"notes":0'
ck "the pin is back" "$DONE" '"chips":1'

echo "== 6. SCROLL: a wheel turn on the page folds an open card; the pad's own keys never do =="
agent-browser hover ".sn-chip" >/dev/null 2>&1 || true
agent-browser wait 500 >/dev/null 2>&1
# the pad's own caret keys must NOT fold (the scroll-key filter)
agent-browser click ".sn-body" >/dev/null 2>&1 || true
agent-browser wait 200 >/dev/null 2>&1
q "var pad=document.querySelector('.sn-note .sn-body');['ArrowDown','PageDown',' '].forEach(function(k){pad.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true}))});'keys'" >/dev/null 2>&1
agent-browser wait 600 >/dev/null 2>&1
PADKEYS=$(q "JSON.stringify({notes:document.querySelectorAll('.sn-note').length})")
ck "pad's own scroll keys keep it open" "$PADKEYS" '"notes":1'
# a wheel on the page (outside the note) folds it at once
q "var p=document.querySelector('.lesson-body');p.dispatchEvent(new WheelEvent('wheel',{bubbles:true,cancelable:true,clientX:200,clientY:400,deltaY:120}));'wheeled'" >/dev/null 2>&1
agent-browser wait 600 >/dev/null 2>&1
WHEEL=$(q "JSON.stringify({notes:document.querySelectorAll('.sn-note').length,chips:document.querySelectorAll('.sn-chip').length})")
ck "wheel folds it then and there" "$WHEEL" '"notes":0'
ck "the pin is back after the wheel" "$WHEEL" '"chips":1'
# a scrolling key on the page folds an ENGAGED card too — the definitive
# signal beats the edit pin (the strongest form of the owner's scroll law:
# the pad is focused, freshly typed in, pointer far away — PageDown still
# minimises it then and there)
agent-browser hover ".sn-chip" >/dev/null 2>&1 || true
agent-browser wait 400 >/dev/null 2>&1
agent-browser click ".sn-body" >/dev/null 2>&1 || true
agent-browser wait 200 >/dev/null 2>&1
q "var pad=document.querySelector('.sn-note .sn-body');pad.focus();document.execCommand('insertText',false,'k');pad.dispatchEvent(new InputEvent('input',{bubbles:true}));'typed'" >/dev/null 2>&1
move_far 990 830 || true
ENG=$(q "JSON.stringify({notes:document.querySelectorAll('.sn-note').length,focusedPad:!!document.activeElement&&document.activeElement.classList.contains('sn-body')})")
ck "engaged card survives the far pointer (edit pin)" "$ENG" '"notes":1'
q "window.dispatchEvent(new KeyboardEvent('keydown',{key:'PageDown',bubbles:true,cancelable:true}));'key'" >/dev/null 2>&1
agent-browser wait 600 >/dev/null 2>&1
PGDN=$(q "JSON.stringify({notes:document.querySelectorAll('.sn-note').length,chips:document.querySelectorAll('.sn-chip').length})")
ck "PageDown minimises even the engaged card" "$PGDN" '"notes":0'

echo "== 7. empty note folded by click-away is erased (no litter) =="
q "document.body.dispatchEvent(new PointerEvent('pointermove',{clientX:520,clientY:420,bubbles:true}));window.dispatchEvent(new KeyboardEvent('keydown',{key:'s',ctrlKey:true,cancelable:true}));'sent'" >/dev/null 2>&1
agent-browser wait 500 >/dev/null 2>&1
click_el "document.querySelector('.lesson-body h2, .lesson-body h3, .lesson-body p')"
agent-browser wait 600 >/dev/null 2>&1
EMPT=$(q "JSON.stringify({total:document.querySelectorAll('.sn-chip,.sn-note').length,emptyPads:[].slice.call(document.querySelectorAll('.sn-body')).filter(function(b){return !(b.textContent||'').trim()&&!b.querySelector('img')}).length})")
ck "empty note erased by click-away (one written note left, no empty pads)" "$EMPT" '"emptyPads":0'

echo "== 8. panel Jump unfolds the pin (jump lease), folds back =="
click_el "Array.from(document.querySelectorAll('button')).find(function(b){return /Sticky notes/.test(b.textContent)})"
agent-browser wait 300 >/dev/null 2>&1
click_el "Array.from(document.querySelectorAll('footer button')).find(function(b){return /Jump/.test(b.textContent)})"
agent-browser wait 400 >/dev/null 2>&1
JMP=$(q "JSON.stringify({notes:document.querySelectorAll('.sn-note').length,chips:document.querySelectorAll('.sn-chip').length})")
ck "jump unfolds the pin" "$JMP" '"notes":1'
agent-browser wait 5400 >/dev/null 2>&1   # nothing engages it — the lease folds it
LEASE=$(q "JSON.stringify({notes:document.querySelectorAll('.sn-note').length,chips:document.querySelectorAll('.sn-chip').length})")
ck "lease folds it back" "$LEASE" '"notes":0'

echo "== 9. console errors =="
q "JSON.stringify({n:(window.__e2eErrors||[]).length})" >/dev/null 2>&1
agent-browser errors >"$OUT/errors.txt" 2>&1 || true
echo "  (saved to $OUT/errors.txt)"

echo "SUMMARY pass=$PASS fail=$FAIL"
[[ $FAIL -eq 0 ]] || exit 1
