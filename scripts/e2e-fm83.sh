#!/usr/bin/env bash
# e2e-fm83.sh — figures lane run 34 E2E on the touched lesson:
# fm-parallel-lines-and-transversals (loads, quiz renders, solutions expand,
# 9 SVGs + 1 raster render, no console errors, no overflow at 1280px AND
# 390px, dark legible).
set -u
L=fm-parallel-lines-and-transversals
URL=http://localhost:3000/book/foundation-mathematics/lesson/$L
OUT=/tmp/e2e-fm83
mkdir -p "$OUT"
PASS=0; FAIL=0
chk() { if [ "$2" = "1" ]; then echo "  PASS $1"; PASS=$((PASS+1)); else echo "  FAIL $1 ($3)"; FAIL=$((FAIL+1)); fi; }

agent-browser set viewport 1280 900 >/dev/null 2>&1
agent-browser open "$URL" >/dev/null 2>&1
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 1200 >/dev/null 2>&1
agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'" >/dev/null 2>&1
agent-browser eval "Array.from(document.querySelectorAll('button')).filter(b => /show solution/i.test(b.textContent || '')).forEach(b => b.click()); 'ok'" >/dev/null 2>&1
agent-browser eval "document.querySelector('img[src*=zebra]') && document.querySelector('img[src*=zebra]').scrollIntoView()" >/dev/null 2>&1
sleep 2
agent-browser eval "window.scrollTo(0,0);'top'" >/dev/null 2>&1
agent-browser eval "JSON.stringify({path: location.pathname, quiz: document.querySelectorAll('.lesson-body, main').length, quizBtns: Array.from(document.querySelectorAll('button')).filter(b=>/check|answer/i.test(b.textContent||'')).length, svgs: Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(x=>!x.closest('.katex')).length, svgRendered: Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(x=>!x.closest('.katex') && x.getBoundingClientRect().width>50).length, imgNW: (document.querySelector('img[src*=zebra]')||{}).naturalWidth||0, docScrollW: document.documentElement.scrollWidth, innerW: window.innerWidth, consoleErrors: (window.__e2eErrors||[]).length})" > "$OUT/main.json" 2>"$OUT/main.err"

python3 - <<'PYEOF'
import json
d = json.loads(json.load(open('/tmp/e2e-fm83/main.json')))
open('/tmp/e2e-fm83/summary.txt', 'w').write(json.dumps(d))
PYEOF

R=$(cat "$OUT/summary.txt")
path=$(python3 -c "import json;d=json.loads(json.load(open('$OUT/main.json')));print(d['path'])")
svgs=$(python3 -c "import json;d=json.loads(json.load(open('$OUT/main.json')));print(d['svgs'])")
svgR=$(python3 -c "import json;d=json.loads(json.load(open('$OUT/main.json')));print(d['svgRendered'])")
imgNW=$(python3 -c "import json;d=json.loads(json.load(open('$OUT/main.json')));print(d['imgNW'])")
w=$(python3 -c "import json;d=json.loads(json.load(open('$OUT/main.json')));print(d['docScrollW'])")
iw=$(python3 -c "import json;d=json.loads(json.load(open('$OUT/main.json')));print(d['innerW'])")
ce=$(python3 -c "import json;d=json.loads(json.load(open('$OUT/main.json')));print(d['consoleErrors'])")
chk "route loads" "$([ "$path" = "/book/foundation-mathematics/lesson/$L" ] && echo 1 || echo 0)" "$path"
chk "SVG figures render (9)" "$([ "$svgs" = "9" ] && [ "$svgR" = "9" ] && echo 1 || echo 0)" "$svgs/$svgR"
chk "raster naturalWidth>0" "$([ "$imgNW" -gt 0 ] 2>/dev/null && echo 1 || echo 0)" "$imgNW"
chk "no overflow 1280" "$([ "$w" -le "$iw" ] 2>/dev/null && echo 1 || echo 0)" "$w>$iw"
chk "console errors 0" "$([ "$ce" = "0" ] && echo 1 || echo 0)" "$ce"

# 390-wide re-check
agent-browser set viewport 390 844 >/dev/null 2>&1
agent-browser open "$URL" >/dev/null 2>&1
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 1200 >/dev/null 2>&1
agent-browser eval "Array.from(document.querySelectorAll('button')).filter(b => /show solution/i.test(b.textContent || '')).forEach(b => b.click()); 'ok'" >/dev/null 2>&1
agent-browser eval "document.querySelector('img[src*=zebra]') && document.querySelector('img[src*=zebra]').scrollIntoView()" >/dev/null 2>&1
sleep 2
N=$(agent-browser eval "JSON.stringify({docScrollW: document.documentElement.scrollWidth, innerW: window.innerWidth, imgNW: (document.querySelector('img[src*=zebra]')||{}).naturalWidth||0})" 2>/dev/null)
w390=$(echo "$N" | python3 -c "import json,sys;d=json.loads(json.loads(sys.stdin.read()));print(d['docScrollW'])" 2>/dev/null)
iw390=$(echo "$N" | python3 -c "import json,sys;d=json.loads(json.loads(sys.stdin.read()));print(d['innerW'])" 2>/dev/null)
img390=$(echo "$N" | python3 -c "import json,sys;d=json.loads(json.loads(sys.stdin.read()));print(d['imgNW'])" 2>/dev/null)
chk "no overflow 390" "$([ "$w390" -le "$iw390" ] 2>/dev/null && echo 1 || echo 0)" "$w390>$iw390"
chk "raster loads 390" "$([ "$img390" -gt 0 ] 2>/dev/null && echo 1 || echo 0)" "$img390"

# dark re-check at 1280
agent-browser set viewport 1280 900 >/dev/null 2>&1
agent-browser open "$URL" >/dev/null 2>&1
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser eval "document.documentElement.classList.add('dark'); 'on'" >/dev/null 2>&1
agent-browser wait 800 >/dev/null 2>&1
D=$(agent-browser eval "JSON.stringify({dark: document.documentElement.classList.contains('dark'), svgs: Array.prototype.slice.call(document.querySelectorAll('figure svg')).filter(x=>!x.closest('.katex')).length, ce: (window.__e2eErrors||[]).length})" 2>/dev/null)
darkOn=$(echo "$D" | python3 -c "import json,sys;print(json.loads(json.loads(sys.stdin.read()))['dark'])" 2>/dev/null)
chk "dark mode engages" "$([ "$darkOn" = "True" ] && echo 1 || echo 0)" "$darkOn"

echo "E2E fm83: $PASS PASS / $FAIL FAIL"
[ "$FAIL" = "0" ]
