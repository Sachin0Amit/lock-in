#!/usr/bin/env bash
# focused retry: one lesson, boot + desktop quiz + mobile overflow
set -u
cd /home/z/my-project
BASE=http://localhost:3000/book/data-structures/lesson
SLUG=$1
KEYS=$2
node --max-old-space-size=1600 .next/standalone/server.js > server.log 2>&1 &
SRV=$!
CODE=000
for i in $(seq 1 50); do
  CODE=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/$SLUG" 2>/dev/null)
  [ "$CODE" = "200" ] && break
  sleep 1
done
echo "== $SLUG BOOT: $CODE =="
if [ "$CODE" = "200" ]; then
  agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
  agent-browser open "$BASE/$SLUG" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2000 >/dev/null 2>&1 || true
  agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'installed'" >/dev/null 2>&1 || true
  agent-browser eval "window.__eli5Keys=[$KEYS]; (function(){var keys=window.__eli5Keys;var letters=['A','B','C','D','E'];var btns=Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(b){var s=b.querySelector('span');return s && s.textContent.trim().length===1 && letters.indexOf(s.textContent.trim())>=0 && !b.disabled;});var groups=[];var seen=new Map();btns.forEach(function(b){var p=b.parentElement;if(!seen.has(p)){seen.set(p,1);groups.push([b]);}else{groups[groups.length-1].push(b);}});groups.slice(0,keys.length).forEach(function(opts,i){if(opts[keys[i]])opts[keys[i]].click();});return groups.length;})()" >/dev/null 2>&1 || true
  agent-browser wait 1500 >/dev/null 2>&1 || true
  agent-browser eval "JSON.stringify({score:(document.body.textContent.match(/You scored \d+\/\d+/g)||[])[0]||'none', katex:document.querySelectorAll('.katex').length, overflowX:(document.documentElement.scrollWidth-document.documentElement.clientWidth), errors:(window.__e2eErrors||[]).length})" 2>/dev/null
  agent-browser set viewport 390 844 >/dev/null 2>&1 || true
  agent-browser open "$BASE/$SLUG" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 1000 >/dev/null 2>&1 || true
  agent-browser eval "document.documentElement.scrollWidth-document.documentElement.clientWidth" 2>/dev/null
fi
kill $SRV 2>/dev/null
