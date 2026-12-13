#!/usr/bin/env bash
# e2e-sticky-leave.sh — the last unverified half of the fold-to-pin law:
# the pointer leaving an unfolded, unengaged card folds it back after the
# grace. Uses exact mouse-move coordinates (agent-browser mouse move) so
# overlapping pins and actionability checks cannot interfere; the card is
# instrumented with native listeners so the log proves which events fired.
# Everything rides ONE page load — the dev server on this repo is
# OOM-fragile, so no second navigation is allowed.
set -u
BASE=http://localhost:3000
LESSON="$BASE/book/elementary-algebra/lesson/al-from-arithmetic-to-algebra"
PASS=0; FAIL=0
ck () {
  two=${2//\\/}
  if [[ "$two" == *"$3"* ]]; then echo "PASS $1 :: $2"; PASS=$((PASS+1))
  else echo "FAIL $1 :: $2 (want *$3*)"; FAIL=$((FAIL+1)); fi
}
q () { agent-browser eval "$1" 2>/dev/null; }

agent-browser set viewport 1280 900 >/dev/null 2>&1 || true

echo "== 0. one page load =="
code=$(curl -s -o /dev/null -w "%{http_code}" --max-time 20 "$LESSON" || true)
echo "route=$code"
agent-browser open "$LESSON" >/dev/null 2>&1 || true
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 2500 >/dev/null 2>&1 || true
ck "page alive" "$(q "JSON.stringify({b:!!document.querySelector('.lesson-body'),c:document.querySelectorAll('.sn-chip').length})")" '"b":true'

# clear the slate first — this battery counts pins exactly, and previous
# batteries on the same profile leave persisted notes behind
q "var b=Array.from(document.querySelectorAll('button')).find(function(x){return /Sticky notes/.test(x.textContent)});if(b){['pointerdown','mousedown','pointerup','mouseup','click'].forEach(function(ev){b.dispatchEvent(new MouseEvent(ev,{bubbles:true,cancelable:true,view:window}))})};'opened'" >/dev/null 2>&1
agent-browser wait 300 >/dev/null 2>&1
q "var b=Array.from(document.querySelectorAll('footer button')).find(function(x){return /Clear all/.test(x.textContent)});if(b){['pointerdown','mousedown','pointerup','mouseup','click'].forEach(function(ev){b.dispatchEvent(new MouseEvent(ev,{bubbles:true,cancelable:true,view:window}))})};'clear'" >/dev/null 2>&1
agent-browser wait 200 >/dev/null 2>&1
q "var b=Array.from(document.querySelectorAll('footer button')).find(function(x){return /erase all/.test(x.textContent)});if(b){['pointerdown','mousedown','pointerup','mouseup','click'].forEach(function(ev){b.dispatchEvent(new MouseEvent(ev,{bubbles:true,cancelable:true,view:window}))})};'erased'" >/dev/null 2>&1
agent-browser wait 600 >/dev/null 2>&1
ck "slate cleared" "$(q "JSON.stringify({c:document.querySelectorAll('.sn-chip').length,n:document.querySelectorAll('.sn-note').length})")" '"c":0'


echo "== 0c. create + fill + blur one note =="
q "document.body.dispatchEvent(new PointerEvent('pointermove',{clientX:430,clientY:300,bubbles:true}));window.dispatchEvent(new KeyboardEvent('keydown',{key:'s',ctrlKey:true,cancelable:true}));'sent'" >/dev/null 2>&1
agent-browser wait 600 >/dev/null 2>&1
q "var pad=document.querySelector('.sn-note .sn-body');if(pad){pad.textContent='Leave law';pad.dispatchEvent(new InputEvent('input',{bubbles:true}));'typed'}else 'nopad'" >/dev/null 2>&1
q "if(document.activeElement){document.activeElement.blur()};'blurred'" >/dev/null 2>&1
agent-browser wait 700 >/dev/null 2>&1
ck "note folded to pin" "$(q "JSON.stringify({c:document.querySelectorAll('.sn-chip').length,n:document.querySelectorAll('.sn-note').length})")" '"c":1,"n":0'

echo "== 1. move onto the pin (exact coords) =="
CENTER=$(q "var c=document.querySelector('.sn-chip');c?(r=c.getBoundingClientRect(),Math.round(r.left+r.width/2)+' '+Math.round(r.top+r.height/2)):'none'")
CENTER=${CENTER//\"/}
echo "  pin center: $CENTER"
agent-browser mouse move $CENTER
agent-browser wait 450 >/dev/null 2>&1
OPEN=$(q "var n=document.querySelector('.sn-note');JSON.stringify({open:!!n,text:n?((n.querySelector('.sn-body')||{}).textContent||'').slice(0,16):null})")
if [ -z "$OPEN" ]; then
  agent-browser wait 400 >/dev/null 2>&1   # an agent-browser eval occasionally returns empty — retry once
  OPEN=$(q "var n=document.querySelector('.sn-note');JSON.stringify({open:!!n,text:n?((n.querySelector('.sn-body')||{}).textContent||'').slice(0,16):null})")
fi
ck "mouse-on-pin unfolds" "$OPEN" '"open":true'

echo "== 2. instrument the card, then move far off it =="
q "var n=document.querySelector('.sn-note');window.__lv=[];if(n){['pointerenter','pointerleave','pointerover','pointerout','pointermove'].forEach(function(t){n.addEventListener(t,function(e){window.__lv.push(t+':'+e.pointerType)},true)})};'armed'" >/dev/null 2>&1
FAR=$(q "var n=document.querySelector('.sn-note');var r=n.getBoundingClientRect();var fx=Math.min(1250,Math.round(r.right)+320);var fy=Math.min(880,Math.round(r.bottom)+260);if(fx<r.right&&fy<r.bottom){fx=1250;fy=880};fx+' '+fy")
FAR=${FAR//\"/}
echo "  far point: $FAR (card at $(q "var n=document.querySelector('.sn-note');(r=n.getBoundingClientRect(),Math.round(r.left)+','+Math.round(r.top)+' '+Math.round(r.right)+','+Math.round(r.bottom))"))"
agent-browser mouse move $FAR
agent-browser wait 900 >/dev/null 2>&1
LOG=$(q "JSON.stringify({log:(window.__lv||[]).join(' '),notes:document.querySelectorAll('.sn-note').length,chips:document.querySelectorAll('.sn-chip').length})")
ck "leave events fired" "$LOG" 'pointerleave:mouse'
ck "card folded back to pin" "$LOG" '"notes":0'

echo "== 3. jump-lease + move-off fold =="
q "var b=Array.from(document.querySelectorAll('button')).find(function(x){return /Sticky notes/.test(x.textContent)});if(b){b.focus();['pointerdown','mousedown','pointerup','mouseup','click'].forEach(function(ev){b.dispatchEvent(new MouseEvent(ev,{bubbles:true,cancelable:true,view:window}))});'opened-panel'}else 'no-panel'" >/dev/null 2>&1
agent-browser wait 300 >/dev/null 2>&1
q "var b=Array.from(document.querySelectorAll('footer button')).find(function(x){return /Jump/.test(x.textContent)});if(b){b.focus();['pointerdown','mousedown','pointerup','mouseup','click'].forEach(function(ev){b.dispatchEvent(new MouseEvent(ev,{bubbles:true,cancelable:true,view:window}))});'jumped'}else 'no-jump'" >/dev/null 2>&1
agent-browser wait 500 >/dev/null 2>&1
JMPOFF=$(q "JSON.stringify({notes:document.querySelectorAll('.sn-note').length,chips:document.querySelectorAll('.sn-chip').length})")
ck "jump unfolded the pin" "$JMPOFF" '"notes":1'
agent-browser mouse move $FAR >/dev/null 2>&1 || true
agent-browser wait 900 >/dev/null 2>&1
JMPFAR=$(q "JSON.stringify({notes:document.querySelectorAll('.sn-note').length,chips:document.querySelectorAll('.sn-chip').length})")
ck "pointer off folds it" "$JMPFAR" '"notes":0'

echo "SUMMARY pass=$PASS fail=$FAIL"
[[ $FAIL -eq 0 ]] || exit 1
