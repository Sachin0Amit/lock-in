#!/usr/bin/env bash
# e2e-ans11.sh — figures-lane run 41 E2E basics on ans-architecture-of-counting-successors-order
set -u
L=ans-architecture-of-counting-successors-order
BASE="http://localhost:3000/book/arithmetic-and-number-systems/lesson/$L"
PASS=0; FAIL=0
ck() { if [ "$1" = "1" ]; then echo "  PASS $2"; PASS=$((PASS+1)); else echo "  FAIL $2 ($3)"; FAIL=$((FAIL+1)); fi; }
jget() { python3 -c "
import json,sys
raw = sys.stdin.read().strip()
s = raw
for _ in range(3):
    if isinstance(s, str):
        try: s = json.loads(s)
        except Exception: break
print(s.get('$1',''))" <<< "$2"; }

agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
agent-browser open "$BASE" >/dev/null 2>&1
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 2000 >/dev/null 2>&1 || true
LOC=$(agent-browser eval "location.pathname" 2>/dev/null | tr -d '"')
case "$LOC" in *"$L") ck 1 "route 200 + lesson mounted" ;; *) ck 0 "route 200 + lesson mounted" "on $LOC"; exit 1 ;; esac

agent-browser eval "window.__e=[];var _e=console.error;console.error=function(){window.__e.push([].slice.call(arguments).join(' '));_e.apply(console,arguments)};'ok'" >/dev/null 2>&1
agent-browser eval "Array.from(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'')}).forEach(function(b){b.click()});'expanded'" >/dev/null 2>&1
agent-browser wait 800 >/dev/null 2>&1 || true

# figures + KaTeX + overflow at 1280 (image probed AFTER a full scroll for lazy-load)
OV1=$(agent-browser eval "document.documentElement.scrollWidth>window.innerWidth+1?0:1" 2>/dev/null | tr -d '"')
[ "$OV1" = "1" ] && ck 1 "no overflow at 1280" || ck 0 "no overflow at 1280" "$OV1"
agent-browser eval "var im=document.querySelector('.lesson-body figure img'); if(im) im.scrollIntoView({block:'center'});'scrolled'" >/dev/null 2>&1
agent-browser wait 2500 >/dev/null 2>&1 || true
R=$(agent-browser eval "JSON.stringify({svg:document.querySelectorAll('.lesson-body figure svg').length,img:document.querySelectorAll('.lesson-body figure img').length,ok:Array.prototype.every.call(document.querySelectorAll('.lesson-body figure img'),function(i){return i.complete&&i.naturalWidth>0}),kx:document.querySelectorAll('.katex').length,ke:document.querySelectorAll('.katex-error').length})" 2>/dev/null)
SVG=$(jget svg "$R"); IMGC=$(jget img "$R"); IMGOK=$(jget ok "$R"); KX=$(jget kx "$R"); KE=$(jget ke "$R")
[ "$SVG" = "11" ] && ck 1 "svg figures render: 11" || ck 0 "svg figures render: 11" "$SVG"
[ "$IMGC" = "1" ] && ck 1 "raster image present" || ck 0 "raster image present" "$IMGC"
{ [ "$IMGOK" = "1" ] || [ "$IMGOK" = "True" ]; } && ck 1 "raster loaded after scroll (naturalWidth>0)" || ck 0 "raster loaded after scroll" "$IMGOK"
[ "$KE" = "0" ] && ck 1 "KaTeX 0 error nodes ($KX nodes)" || ck 0 "KaTeX 0 error nodes" "$KE"

# quiz: 5 grids, intended [2,0,0,1,1], banner You scored 5/5
R=$(agent-browser eval "
var intended=[2,0,0,1,1];
var grids=Array.prototype.slice.call(document.querySelectorAll('.lesson-body div')).filter(function(d){return (d.className||'').indexOf('grid')>=0});
grids=grids.filter(function(d){var b=Array.prototype.slice.call(d.querySelectorAll(':scope > button'));return b.length>=3&&b.length<=6&&b.every(function(x){return !/show solution/i.test(x.textContent||'')})});
var clicked=0;
grids.forEach(function(g,gi){var b=Array.prototype.slice.call(g.querySelectorAll(':scope > button'));var w=intended[gi];if(b[w]){b[w].click();clicked++;}});
JSON.stringify({g:grids.length,c:clicked})" 2>/dev/null)
agent-browser wait 600 >/dev/null 2>&1 || true
B=$(agent-browser eval "
var banner='';
Array.prototype.slice.call(document.querySelectorAll('.lesson-body *')).some(function(el){var t=(el.textContent||'');if(/You scored/i.test(t)&&t.length<140){banner=t.trim().replace(/\s+/g,' ');return true;}return false;});
banner" 2>/dev/null)
G=$(jget g "$R"); C=$(jget c "$R"); B=$(echo "$B" | tr -d '"')
[ "$G" = "5" ] && ck 1 "quiz 5 groups" || ck 0 "quiz 5 groups" "$G"
[ "$C" = "5" ] && ck 1 "quiz picks clicked on keys [2,0,0,1,1]" || ck 0 "quiz picks clicked" "$C"
echo "$B" | grep -q "You scored 5/5" && ck 1 "quiz banner 5/5 ($B)" || ck 0 "quiz banner 5/5" "$B"

CE=$(agent-browser eval "window.__e.filter(function(x){return !/Download the React DevTools/i.test(x)}).length" 2>/dev/null | tr -d '"')
[ "$CE" = "0" ] && ck 1 "console errors 0" || ck 0 "console errors 0" "$CE"

agent-browser set viewport 390 844 >/dev/null 2>&1 || true
agent-browser wait 800 >/dev/null 2>&1 || true
OV2=$(agent-browser eval "document.documentElement.scrollWidth>window.innerWidth+1?0:1" 2>/dev/null | tr -d '"')
[ "$OV2" = "1" ] && ck 1 "no overflow at 390" || ck 0 "no overflow at 390" "$OV2"
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
echo "== E2E done: $PASS PASS / $FAIL FAIL =="
[ "$FAIL" = "0" ]
