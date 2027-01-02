#!/usr/bin/env bash
# e2e-eli5-dms-dev.sh — the dev-server battery variant (the build-OOM
# ride-down law, RUN 11): identical checks to e2e-eli5-dms pattern
# (desktop 1280 quiz on the seated keys, mobile 390 overflow, ELI5
# markers, console errors) but served by ONE `bun run dev` boot instead
# of the standalone build — the 4GB wall killed `next build` at every
# variant (page-gen worker SIGKILL, then clean-.next compile kill), while
# the dev server compiles each route on demand inside the budget.
# Usage: bash scripts/e2e-eli5-dms-dev.sh <NN> <slug:key,...> [...]
set -u
cd /home/z/my-project
NN=$1; shift
BASE=http://localhost:3000/book/database-management-systems/lesson
OUT=/tmp/e2e-eli5-dms-dev$NN
mkdir -p "$OUT"

PREP="window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'"

SOLVE='(function(){
  var keys=window.__eli5Keys;
  var letters=["A","B","C","D","E"];
  var btns=Array.prototype.slice.call(document.querySelectorAll("button")).filter(function(b){
    var s=b.querySelector("span");
    return s && s.textContent.trim().length===1 && letters.indexOf(s.textContent.trim())>=0 && !b.disabled;
  });
  var groups=[];var seen=new Map();
  btns.forEach(function(b){var p=b.parentElement;if(!seen.has(p)){seen.set(p,1);groups.push([b]);}else{groups[groups.length-1].push(b);}});
  groups.slice(0,keys.length).forEach(function(opts,i){if(opts[keys[i]])opts[keys[i]].click();});
  return groups.length;
})()'

# ---- ONE dev boot for the whole battery (retry-capable: each OOM-killed
# compile leaves partial .next/dev cache; the next boot resumes further) --
if [ "${REUSE:-0}" != "1" ]; then
  pkill -9 -f chrome 2>/dev/null; pkill -9 -f "standalone/server.js" 2>/dev/null
  pkill -9 -f "next dev" 2>/dev/null; pkill -9 -f "bun run dev" 2>/dev/null; sleep 2
  setsid nohup bun run dev > /tmp/dev-server.log 2>&1 &
  DEV_PID=$!
fi
FIRST="${1%%:*}"
CODE=000
for i in $(seq 1 300); do
  CODE=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/$FIRST" 2>/dev/null)
  [ "$CODE" = "200" ] && break
  # server died mid-compile? relaunch (resumes from the partial dev cache)
  if ! pgrep -f "next dev" >/dev/null 2>&1 && ! pgrep -f "next-server" >/dev/null 2>&1; then
    pkill -9 -f chrome 2>/dev/null; sleep 1
    setsid nohup bun run dev >> /tmp/dev-server.log 2>&1 &
  fi
  sleep 1
done
if [ "$CODE" != "200" ]; then
  echo "DEV BOOT FAIL ($CODE) — see /tmp/dev-server.log"
  exit 1
fi
echo "dev server up (first route $CODE after ${i}s)"

PASS=0; FAIL=0
for ENTRY in "$@"; do
  SLUG="${ENTRY%%:*}"; KEYS="${ENTRY#*:}"
  echo "== $SLUG (dev) =="
  pkill -9 -f chrome 2>/dev/null; sleep 1
  # server died on a previous lesson? relaunch (warm dev cache = fast boot)
  if ! pgrep -f "next dev" >/dev/null 2>&1 && ! pgrep -f "next-server" >/dev/null 2>&1; then
    setsid nohup bun run dev >> /tmp/dev-server.log 2>&1 &
    sleep 2
  fi
  CODE=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/$SLUG" 2>/dev/null)
  if [ "$CODE" != "200" ]; then
    # one relaunch + wait cycle (the server may have died serving the last lesson)
    if ! pgrep -f "next dev" >/dev/null 2>&1 && ! pgrep -f "next-server" >/dev/null 2>&1; then
      setsid nohup bun run dev >> /tmp/dev-server.log 2>&1 &
    fi
    for i in $(seq 1 90); do
      CODE=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/$SLUG" 2>/dev/null)
      [ "$CODE" = "200" ] && break
      if ! pgrep -f "next dev" >/dev/null 2>&1 && ! pgrep -f "next-server" >/dev/null 2>&1; then
        setsid nohup bun run dev >> /tmp/dev-server.log 2>&1 &
      fi
      sleep 1
    done
  fi
  if [ "$CODE" != "200" ]; then echo "  FAIL route ($CODE)"; FAIL=$((FAIL+1)); continue; fi
  agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
  agent-browser open "$BASE/$SLUG" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  agent-browser eval "$PREP" >/dev/null 2>&1 || true
  agent-browser eval "window.__eli5Keys=[$KEYS]; $SOLVE; JSON.stringify({katex:document.querySelectorAll('.katex').length, h1:(document.querySelector('h1')||{}).textContent||''})" > "$OUT/$SLUG.json" 2>/dev/null || true
  agent-browser wait 1500 >/dev/null 2>&1 || true
  agent-browser eval "JSON.stringify({score:(document.body.textContent.match(/You scored \d+\/\d+/g)||[])[0]||'none', overflowX:(document.documentElement.scrollWidth-document.documentElement.clientWidth), errors:(window.__e2eErrors||[]).length, fiveyo:(document.body.textContent.match(/five-year-old/g)||[]).length})" > "$OUT/$SLUG.score" 2>/dev/null || true
  VERDICT=$(node -e "
    const fs=require('fs');
    const rd=(p)=>{try{let r=fs.readFileSync(p,'utf8').trim();let d=JSON.parse(r);if(typeof d==='string')d=JSON.parse(d);return d}catch(e){return null}}
    const d=rd('$OUT/$SLUG.json'), s=rd('$OUT/$SLUG.score');
    if(!d||!s){console.log('missing-data');process.exit(1)}
    const ok=/5\/5/.test(s.score||'') && (s.overflowX||0)<=1 && (s.errors||0)===0 && (s.fiveyo||0)>=1;
    console.log((ok?'PASS':'FAIL')+' :: quiz '+(s.score||'?')+', overflowX '+(s.overflowX??'?')+', consoleErr '+(s.errors??'?')+', eli5-markers '+(s.fiveyo??'?'));
    process.exit(ok?0:1)
  " 2>/dev/null) && PASS=$((PASS+1)) || FAIL=$((FAIL+1))
  echo "  $VERDICT"
  # mobile 390 overflow
  pkill -9 -f chrome 2>/dev/null; sleep 1
  agent-browser set viewport 390 844 >/dev/null 2>&1 || true
  agent-browser open "$BASE/$SLUG" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2000 >/dev/null 2>&1 || true
  MOB=$(agent-browser eval "JSON.stringify({overflowX:(document.documentElement.scrollWidth-document.documentElement.clientWidth)})" 2>/dev/null | node -e "let r=require('fs').readFileSync(0,'utf8').trim();let d=JSON.parse(r);if(typeof d==='string')d=JSON.parse(d);console.log(d.overflowX??'x')" 2>/dev/null)
  if [ "${MOB:-x}" = "0" ] || [ "${MOB:-x}" = "1" ]; then echo "  PASS mobile 390 overflowX $MOB"; PASS=$((PASS+1)); else echo "  FAIL mobile 390 overflowX ${MOB:-x}"; FAIL=$((FAIL+1)); fi
done

echo "== DEV DMS CH.$NN DONE: PASS=$PASS FAIL=$FAIL =="
exit $FAIL
