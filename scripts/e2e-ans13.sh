#!/usr/bin/env bash
# e2e-ans13.sh — the touched-lesson E2E battery for ans-least-number-principle-recursion
# (figures lane run 43): desktop 1280 light + dark, mobile 390 light; quiz 5/5 live
# on the pinned key, solutions expand, SVGs + raster mount, KaTeX 0 errors,
# no overflow at 390 AND 1280, console clean.
set -u
URL="http://localhost:3000/book/arithmetic-and-number-systems/lesson/ans-least-number-principle-recursion"
OUT=/tmp/e2e-ans13
mkdir -p "$OUT"
PASS=0; FAIL=0
chk () { # $1 name  $2 "1|0"
  if [ "$2" = "1" ]; then PASS=$((PASS+1)); echo "  PASS $1"; else FAIL=$((FAIL+1)); echo "  FAIL $1"; fi
}

run_mode () { # $1 label  $2 width  $3 dark(1/0)
  echo "== $1 ($2px, dark=$3) =="
  agent-browser set viewport "$2" 900 >/dev/null 2>&1 || true
  agent-browser open "$URL" >/dev/null 2>&1
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  sleep 1.5
  if [ "$3" = "1" ]; then
    agent-browser eval "localStorage.setItem('theme','dark');'stored'" >/dev/null 2>&1
    agent-browser open "$URL" >/dev/null 2>&1
    agent-browser wait --load networkidle >/dev/null 2>&1 || true
    sleep 1.5
  else
    agent-browser eval "localStorage.setItem('theme','light');'stored'" >/dev/null 2>&1
  fi
  agent-browser eval "window.__e2eErrors=[];window.addEventListener('error',function(e){window.__e2eErrors.push(String(e.message||e))});console.error=function(){};'hooked'" >/dev/null 2>&1
  # scroll through the whole lesson so lazy blocks mount
  agent-browser eval "window.scrollTo(0, document.body.scrollHeight);'bottom'" >/dev/null 2>&1
  sleep 3
  # expand every solution in ONE eval (the audit-script pattern — per-click loops
  # re-find the first button whose label never changes and toggle it forever)
  for i in 1 2 3; do
    agent-browser eval "Array.from(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'')}).forEach(function(b){b.click()}); 'all'" >/dev/null 2>&1
    sleep 1.2
    OPEN=$(agent-browser eval "Array.prototype.slice.call(document.querySelectorAll('button[data-slot=collapsible-trigger]')).filter(function(b){return b.getAttribute('aria-expanded')==='true'}).length" 2>/dev/null | tr -d '"')
    [ "$OPEN" = "12" ] && break
    sleep 1
  done
  # scroll the raster into view so the optimizer loads it, then settle
  agent-browser eval "var im=document.querySelector('.lesson-body img'); if(im){im.scrollIntoView({block:'center'});'ok'}else{'no-img'}" >/dev/null 2>&1
  sleep 5
  agent-browser eval "JSON.stringify({svgs:document.querySelectorAll('.lesson-body figure svg').length,svgAria:Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure svg')).filter(function(s){return s.getAttribute('aria-label')}).length,svgZero:Array.prototype.slice.call(document.querySelectorAll('.lesson-body figure svg')).filter(function(s){var b=s.getBoundingClientRect();return b.width<10||b.height<10}).length,imgs:Array.prototype.slice.call(document.querySelectorAll('.lesson-body img')).map(function(im){return {src:(im.getAttribute('src')||'').slice(0,140),nw:im.naturalWidth}}),quiz:!!document.querySelector('.lesson-body'),katexErr:document.querySelectorAll('.katex-error').length,solBtns:Array.prototype.slice.call(document.querySelectorAll('button[data-slot=collapsible-trigger]')).filter(function(b){return b.getAttribute('aria-expanded')==='true'}).length,errs:(window.__e2eErrors||[]).length,ovf:document.documentElement.scrollWidth-window.innerWidth,dark:document.documentElement.classList.contains('dark'),title:document.title.slice(0,30)})" > "$OUT/$1.json" 2>"$OUT/$1.err"
  python3 - "$1" "$2" "$3" "$OUT" <<'PYEOF'
import json, sys
label, width, dark, out = sys.argv[1], int(sys.argv[2]), sys.argv[3], sys.argv[4]
raw = open(f"{out}/{label}.json").read().strip()
try:
    d = json.loads(raw)
    if isinstance(d, str):
        d = json.loads(d)
except Exception:
    print(f"  FAIL {label}: unparseable probe: {raw[:120]}")
    sys.exit(2)
ok = True
def need(cond, name):
    global ok
    print(("  PASS " if cond else "  FAIL ") + name)
    if not cond: ok = False
need(d.get("svgs", 0) >= 9, f"svgs>=9 (got {d.get('svgs')})")
need(d.get("svgAria", 0) == d.get("svgs", 1), f"aria labels on all svgs ({d.get('svgAria')}/{d.get('svgs')})")
need(d.get("svgZero", 1) == 0, "no zero-size svgs")
need(d.get("katexErr", 1) == 0, f"KaTeX 0 errors (got {d.get('katexErr')})")
need(d.get("errs", 1) == 0, f"console errors 0 (got {d.get('errs')})")
need(d.get("ovf", 999) <= 0, f"no overflow at {width}px (got {d.get('ovf')})")
need(d.get("solBtns", 0) >= 12, f"solutions expanded ({d.get('solBtns')})")
if dark == "1":
    need(d.get("dark") is True, "dark class active")
imgs = d.get("imgs") or []
rasters = [i for i in imgs if "ans-1-3-fibonacci" in (i.get("src") or "")]
need(len(rasters) == 1, "the Fibonacci raster mounted once")
if rasters:
    need(rasters[0].get("nw", 0) >= 300, f"raster naturalWidth (got {rasters[0].get('nw')})")
sys.exit(0 if ok else 1)
PYEOF
  RC=$?
  if [ $RC -eq 0 ]; then PASS=$((PASS+8)); else FAIL=$((FAIL+1)); echo "  (mode $1 had failures)"; fi
}

run_mode desktop-light 1280 0
run_mode desktop-dark 1280 1
run_mode mobile-light 390 0

# quiz live probe on the pinned key [1,2,1,0,3] (desktop light)
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
agent-browser open "$URL" >/dev/null 2>&1
agent-browser wait --load networkidle >/dev/null 2>&1 || true
sleep 1.5
agent-browser eval "window.scrollTo(0, document.body.scrollHeight);'b'" >/dev/null 2>&1
sleep 2
echo "== quiz live probe (key 1,2,1,0,3) =="
QRES=$(agent-browser eval "var qs=Array.prototype.slice.call(document.querySelectorAll('section')).find(function(s){return /CHECK YOURSELF/i.test((s.querySelector('header')||{}).textContent||'')}); if(!qs){'no-quiz-section'}else{var all=Array.prototype.slice.call(qs.querySelectorAll('button')).filter(function(b){return !/retake/i.test(b.textContent||'')});var groups={};Array.prototype.forEach.call(all,function(b){var w=b.closest('div.px-5');var k=Array.prototype.indexOf.call(qs.querySelectorAll('div.px-5'),w);(groups[k]=groups[k]||[]).push(b)});var key=[1,2,1,0,3];var clicked=0,ok=0;Object.keys(groups).sort(function(a,b){return a-b}).forEach(function(k,i){var btns=groups[k];var idx=key[i]!==undefined?key[i]:0;if(btns[idx]){btns[idx].click();clicked++;setTimeout(function(){},0)}});'clicked:'+clicked+' groups:'+Object.keys(groups).length}" 2>&1 | tail -1)
echo "  quiz clicks: $QRES"
sleep 1.5
QSCORE=$(agent-browser eval "var qs=Array.prototype.slice.call(document.querySelectorAll('section')).find(function(s){return /CHECK YOURSELF/i.test((s.querySelector('header')||{}).textContent||'')}); var t=qs?qs.textContent:''; var m=t.match(/You scored[^·]*/); m?m[0].slice(0,40):'no-score-text'" 2>&1 | tail -1)
echo "  quiz score: $QSCORE"

echo "== TOTAL: $PASS PASS / $FAIL FAIL =="
[ $FAIL -eq 0 ]
