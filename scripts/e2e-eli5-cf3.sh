#!/usr/bin/env bash
# e2e-eli5-cf12.sh — the ELI5 RETROFIT RUN 2 rider battery for the re-voiced
# computer-fundamentals ch.1 + ch.2 (clears the RUN 1 deferred e2e debt).
# SELF-CONTAINED: boots the prod standalone server, waits for 200, runs the
# desktop 1280 checks (quiz 5/5 on pinned keys, KaTeX, console errors,
# overflow), the mobile 390 sweep, the dark toggle + screenshots, then
# kills the server — one invocation, because the sandbox recycles
# processes between tool calls.
set -u
cd /home/z/my-project
BASE=http://localhost:3000/book/computer-fundamentals/lesson
OUT=/tmp/e2e-eli5c3
mkdir -p "$OUT"

echo "== boot =="
pkill -f "server.js" 2>/dev/null; sleep 1
bun --smol .next/standalone/server.js > server.log 2>&1 &
SRV=$!
PROBE="$BASE/cf-bits-why-two-symbols-carry-everything"
for i in $(seq 1 40); do
  CODE=$(curl -s -o /dev/null -w "%{http_code}" "$PROBE" 2>/dev/null)
  [ "$CODE" = "200" ] && break
  sleep 1
done
CODE=$(curl -s -o /dev/null -w "%{http_code}" "$PROBE" 2>/dev/null)
echo "server up (home $CODE, pid $SRV)"
[ "$CODE" = "200" ] || { echo "FAIL boot"; kill $SRV 2>/dev/null; exit 1; }

declare -a LESSONS=(
  cf-bits-why-two-symbols-carry-everything:1,2,0,3,1
  cf-the-numbering-systems-binary-octal-hexadecimal:2,0,3,1,2
  cf-codes-ascii-unicode-and-bcd:0,3,1,2,3
  cf-text-images-and-sound-as-bits:3,1,2,0,1
  cf-compression-lossless-and-lossy:2,3,0,1,0
  cf-decimal-to-binary-conversion:1,0,3,2,2
  cf-binary-to-decimal-conversion:3,2,1,0,3
  cf-decimal-and-binary-number-system:0,2,1,3,0
  cf-unit-3-completion-review:2,1,0,3,1

  cf-the-basic-structure-and-operation-of-the-computer:2,0,1,3,1
  cf-a-census-of-hardware-desktops-to-embedded-chips:1,2,2,0,3
  cf-software-the-invisible-half-of-the-machine:2,1,0,3,2
  cf-unit-1-completion-review:1,3,0,2,1
  cf-input-devices-the-human-handshake:2,0,1,1,3
  cf-output-devices-screens-printers-and-sound:1,2,0,1,3
  cf-interacting-well-the-first-usability-instincts:1,0,3,2,1
  cf-unit-2-completion-review:2,1,3,0,2
)

PREP="window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'"

SOLVE='(function(){
  var keys=window.__eli5Keys;
  var letters=["A","B","C","D"];
  var btns=Array.prototype.slice.call(document.querySelectorAll("button")).filter(function(b){
    var s=b.querySelector("span");
    return s && s.textContent.trim().length===1 && letters.indexOf(s.textContent.trim())>=0 && !b.disabled;
  });
  var groups=[];var seen=new Map();
  btns.forEach(function(b){var p=b.parentElement;if(!seen.has(p)){seen.set(p,1);groups.push([b]);}else{groups[groups.length-1].push(b);}});
  groups.slice(0,keys.length).forEach(function(opts,i){if(opts[keys[i]])opts[keys[i]].click();});
  return groups.length;
})()'

run_one () {  # $1 slug, $2 keys csv
  local SLUG="$1"; local KEYS="$2"
  agent-browser open "$BASE/$SLUG" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 1500 >/dev/null 2>&1 || true
  agent-browser eval "$PREP" >/dev/null 2>&1 || true
  agent-browser eval "window.__eli5Keys=[$KEYS]; $SOLVE; JSON.stringify({katex:document.querySelectorAll('.katex').length, body:document.body.textContent.length, h1:(document.querySelector('h1')||{}).textContent||''})" > "$OUT/$SLUG.json" 2>"$OUT/$SLUG.err" || true
  agent-browser wait 1200 >/dev/null 2>&1 || true
  agent-browser eval "JSON.stringify({score:(document.body.textContent.match(/You scored \d+\/\d+/g)||[])[0]||'none', overflowX:(document.documentElement.scrollWidth-document.documentElement.clientWidth), errors:(window.__e2eErrors||[]).length})" > "$OUT/$SLUG.score" 2>/dev/null || true
}

agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
PASS=0; FAIL=0
echo "== desktop 1280 =="
for ENTRY in "${LESSONS[@]}"; do
  SLUG="${ENTRY%%:*}"; KEYS="${ENTRY#*:}"
  run_one "$SLUG" "$KEYS"
  VERDICT=$(node -e "
    const fs=require('fs');
    const rd=(p)=>{try{let r=fs.readFileSync(p,'utf8').trim();let d=JSON.parse(r);if(typeof d==='string')d=JSON.parse(d);return d}catch(e){return null}}
    const d=rd('$OUT/$SLUG.json'), s=rd('$OUT/$SLUG.score');
    if(!d||!s){console.log('missing-data');process.exit(1)}
    const ok=(d.katex||0)>30 && /5\/5/.test(s.score||'') && (s.overflowX||0)<=1 && (s.errors||0)===0;
    console.log((ok?'PASS':'FAIL')+' :: quiz '+(s.score||'?')+', katex '+(d.katex||0)+', overflowX '+(s.overflowX??'?')+', consoleErr '+(s.errors??'?')+', h1='+(d.h1||'').slice(0,44));
    process.exit(ok?0:1)
  " 2>/dev/null) && PASS=$((PASS+1)) || { FAIL=$((FAIL+1)); echo "  $VERDICT" | head -2; }
  echo "  $(echo $VERDICT | grep -oE '^(PASS|FAIL)') $SLUG :: $(echo $VERDICT | cut -d' ' -f3-)"
done

echo "== mobile 390 =="
agent-browser set viewport 390 844 >/dev/null 2>&1 || true
for ENTRY in "${LESSONS[@]}"; do
  SLUG="${ENTRY%%:*}"
  agent-browser open "$BASE/$SLUG" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 900 >/dev/null 2>&1 || true
  OX=$(agent-browser eval "document.documentElement.scrollWidth-document.documentElement.clientWidth" 2>/dev/null | tr -d '"')
  if [ -n "$OX" ] && [ "$OX" -le 1 ] 2>/dev/null; then echo "  PASS $SLUG :: mobile overflowX $OX"; PASS=$((PASS+1)); else echo "  FAIL $SLUG :: mobile overflowX ${OX:-none}"; FAIL=$((FAIL+1)); fi
done

echo "== dark + screenshots =="
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
agent-browser open "$BASE/cf-the-basic-structure-and-operation-of-the-computer" >/dev/null 2>&1 || true
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 2500 >/dev/null 2>&1 || true
agent-browser screenshot "$OUT/light-1-1.png" >/dev/null 2>&1 || true
agent-browser eval "document.documentElement.classList.add('dark');'on'" >/dev/null 2>&1 || true
agent-browser wait 1500 >/dev/null 2>&1 || true
DK=$(agent-browser eval "getComputedStyle(document.body).backgroundColor + ' / ' + document.documentElement.classList.contains('dark')" 2>/dev/null | tr -d '"')
agent-browser screenshot "$OUT/dark-1-1.png" >/dev/null 2>&1 || true
agent-browser eval "document.documentElement.classList.remove('dark');'off'" >/dev/null 2>&1 || true
echo "  dark bg/class: $DK"

kill $SRV 2>/dev/null || true
sleep 1
pkill -f "server.js" 2>/dev/null || true
echo "DONE e2e-eli5 (passes: $PASS, fails: $FAIL)"
