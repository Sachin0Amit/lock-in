#!/usr/bin/env bash
# e2e-eli5-ds1-perlesson.sh — the data-structures ch.1 gate battery (the
# per-lesson-boot OOM-riding pattern): boots the standalone server PER LESSON,
# desktop 1280 quiz check on the seated keys, mobile 390 overflow check, then a
# VLM sample (1.1 light+dark).
set -u
cd /home/z/my-project
BASE=http://localhost:3000/book/data-structures/lesson
OUT=/tmp/e2e-eli5ds1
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

declare -a LESSONS=(
  ds-why-organisation-beats-brute-force:2,0,3,1,0
  ds-abstract-data-type-idea:1,3,0,4,3
  ds-complexity-contract-borrowed:4,1,3,0,4
  ds-unit-1-completion-review:0,2,4,1,2
)

PASS=0; FAIL=0
for ENTRY in "${LESSONS[@]}"; do
  SLUG="${ENTRY%%:*}"; KEYS="${ENTRY#*:}"
  echo "== $SLUG =="
  pkill -f "standalone/server.js" 2>/dev/null; sleep 1
  node --max-old-space-size=2200 .next/standalone/server.js > server.log 2>&1 &
  SRV=$!
  CODE=000
  for i in $(seq 1 40); do
    CODE=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/$SLUG" 2>/dev/null)
    [ "$CODE" = "200" ] && break
    sleep 1
  done
  if [ "$CODE" != "200" ]; then echo "  FAIL boot ($CODE)"; FAIL=$((FAIL+1)); kill $SRV 2>/dev/null; continue; fi
  agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
  agent-browser open "$BASE/$SLUG" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2000 >/dev/null 2>&1 || true
  agent-browser eval "$PREP" >/dev/null 2>&1 || true
  agent-browser eval "window.__eli5Keys=[$KEYS]; $SOLVE; JSON.stringify({katex:document.querySelectorAll('.katex').length, h1:(document.querySelector('h1')||{}).textContent||''})" > "$OUT/$SLUG.json" 2>/dev/null || true
  agent-browser wait 1500 >/dev/null 2>&1 || true
  agent-browser eval "JSON.stringify({score:(document.body.textContent.match(/You scored \d+\/\d+/g)||[])[0]||'none', overflowX:(document.documentElement.scrollWidth-document.documentElement.clientWidth), errors:(window.__e2eErrors||[]).length})" > "$OUT/$SLUG.score" 2>/dev/null || true
  VERDICT=$(node -e "
    const fs=require('fs');
    const rd=(p)=>{try{let r=fs.readFileSync(p,'utf8').trim();let d=JSON.parse(r);if(typeof d==='string')d=JSON.parse(d);return d}catch(e){return null}}
    const d=rd('$OUT/$SLUG.json'), s=rd('$OUT/$SLUG.score');
    if(!d||!s){console.log('missing-data');process.exit(1)}
    const ok=(d.katex||0)>0 && /5\/5/.test(s.score||'') && (s.overflowX||0)<=1 && (s.errors||0)===0;
    console.log((ok?'PASS':'FAIL')+' :: quiz '+(s.score||'?')+', katex '+(d.katex||0)+', overflowX '+(s.overflowX??'?')+', consoleErr '+(s.errors??'?'));
    process.exit(ok?0:1)
  " 2>/dev/null) && PASS=$((PASS+1)) || FAIL=$((FAIL+1))
  echo "  $VERDICT"
  agent-browser set viewport 390 844 >/dev/null 2>&1 || true
  agent-browser open "$BASE/$SLUG" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 1000 >/dev/null 2>&1 || true
  OX=$(agent-browser eval "document.documentElement.scrollWidth-document.documentElement.clientWidth" 2>/dev/null | tr -d '"')
  if [ -n "$OX" ] && [ "$OX" -le 1 ] 2>/dev/null; then echo "  PASS mobile 390 overflowX $OX"; PASS=$((PASS+1)); else echo "  FAIL mobile overflowX ${OX:-none}"; FAIL=$((FAIL+1)); fi
  kill $SRV 2>/dev/null || true
  sleep 2
done

echo "== ch.1 VLM sample: 1.1 light + dark =="
pkill -f "standalone/server.js" 2>/dev/null; sleep 1
node --max-old-space-size=2200 .next/standalone/server.js > server.log 2>&1 &
SRV=$!
for i in $(seq 1 40); do
  CODE=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/ds-why-organisation-beats-brute-force" 2>/dev/null)
  [ "$CODE" = "200" ] && break
  sleep 1
done
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
agent-browser open "$BASE/ds-why-organisation-beats-brute-force" >/dev/null 2>&1 || true
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 2500 >/dev/null 2>&1 || true
agent-browser screenshot "$OUT/light-ds11.png" >/dev/null 2>&1 || true
agent-browser eval "document.documentElement.classList.add('dark');'on'" >/dev/null 2>&1 || true
agent-browser wait 1800 >/dev/null 2>&1 || true
DK=$(agent-browser eval "getComputedStyle(document.body).backgroundColor + ' / ' + document.documentElement.classList.contains('dark')" 2>/dev/null | tr -d '"')
if [[ "$DK" == *"255, 255, 255"* ]]; then
  agent-browser wait 2000 >/dev/null 2>&1 || true
  DK=$(agent-browser eval "getComputedStyle(document.body).backgroundColor + ' / ' + document.documentElement.classList.contains('dark')" 2>/dev/null | tr -d '"')
fi
agent-browser screenshot "$OUT/dark-ds11.png" >/dev/null 2>&1 || true
echo "dark: $DK"
kill $SRV 2>/dev/null || true
echo "== BATTERY DONE: PASS=$PASS FAIL=$FAIL =="
