#!/usr/bin/env bash
# route-probe.sh — boot the standalone server once, curl-probe a lesson route,
# grep for a fresh-content token (route 200 + fresh-content proof without chrome)
set -u
cd /home/z/my-project
BASE=http://localhost:3000/book/data-structures/lesson
SLUG=$1
TOKEN=$2
pkill -f "standalone/server.js" 2>/dev/null; sleep 2
node --max-old-space-size=1750 .next/standalone/server.js > server.log 2>&1 &
SRV=$!
CODE=000
for i in $(seq 1 60); do
  CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 20 "$BASE/$SLUG" 2>/dev/null)
  [ "$CODE" = "200" ] && break
  sleep 1
done
echo "ROUTE $SLUG: $CODE"
if [ "$CODE" = "200" ]; then
  HIT=$(curl -s --max-time 30 "$BASE/$SLUG" | grep -c "$TOKEN" || true)
  echo "FRESH-CONTENT '$TOKEN' hits: $HIT"
fi
kill $SRV 2>/dev/null
