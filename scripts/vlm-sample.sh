#!/usr/bin/env bash
# vlm-sample.sh — light+dark screenshots of one lesson route (the VLM gate)
set -u
cd /home/z/my-project
BASE=http://localhost:3000/book/data-structures/lesson
SLUG=$1
TAG=$2
OUT=/tmp/vlm-reshoot
mkdir -p "$OUT"
pkill -f "standalone/server.js" 2>/dev/null; sleep 2
node --max-old-space-size=1900 .next/standalone/server.js > server.log 2>&1 &
SRV=$!
CODE=000
for i in $(seq 1 50); do
  CODE=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/$SLUG" 2>/dev/null)
  [ "$CODE" = "200" ] && break
  sleep 1
done
echo "BOOT: $CODE"
if [ "$CODE" = "200" ]; then
  agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
  agent-browser open "$BASE/$SLUG" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 2500 >/dev/null 2>&1 || true
  agent-browser screenshot "$OUT/light-$TAG.png" >/dev/null 2>&1 || true
  agent-browser eval "document.documentElement.classList.add('dark');'on'" >/dev/null 2>&1 || true
  agent-browser wait 1800 >/dev/null 2>&1 || true
  DK=$(agent-browser eval "getComputedStyle(document.body).backgroundColor + ' / ' + document.documentElement.classList.contains('dark')" 2>/dev/null | tr -d '"')
  if [[ "$DK" == *"255, 255, 255"* ]]; then
    agent-browser wait 2000 >/dev/null 2>&1 || true
  fi
  agent-browser screenshot "$OUT/dark-$TAG.png" >/dev/null 2>&1 || true
  echo "dark: $DK"
fi
kill $SRV 2>/dev/null
