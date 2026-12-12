#!/usr/bin/env bash
# e2e-pf10-server.sh — start the PROD-STANDALONE server for the pf10 battery
# (the chemistry run-10 route: `bun run dev` OOMs on the 4 GB box).
# The repo-layout lesson from chemistry RUN 10: the standalone server root may
# nest at .next/standalone/lock-in/ — the script probes both roots, makes sure
# .next/static + public sit INSIDE the serving root, then starts server.js on :3000.
set -u
cd /home/z/my-project/lock-in

if curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
  echo "server already up on :3000"
  exit 0
fi

if [ ! -f .next/standalone/server.js ] && [ ! -f .next/standalone/lock-in/server.js ]; then
  echo "no standalone build — run: bun run build"
  exit 1
fi

# fix the nested static+public copies at BOTH levels (idempotent)
if [ -f .next/standalone/lock-in/server.js ]; then
  ROOT=.next/standalone/lock-in
  mkdir -p "$ROOT/.next" "$ROOT"
  [ -d .next/standalone/.next/static ] && [ ! -d "$ROOT/.next/static" ] && cp -r .next/standalone/.next/static "$ROOT/.next/static"
  [ ! -d "$ROOT/public" ] && cp -r public "$ROOT/public"
else
  ROOT=.next/standalone
fi

if [ ! -d "$ROOT/.next/static" ] && [ -d .next/static ]; then
  mkdir -p "$ROOT/.next"
  cp -r .next/static "$ROOT/.next/static"
fi
[ ! -d "$ROOT/public" ] && cp -r public "$ROOT/public" || true

echo "serving root: $ROOT"
cd "$ROOT"
PORT=3000 HOSTNAME=0.0.0.0 setsid nohup node server.js > /tmp/pf15-server.log 2>&1 &
for i in $(seq 1 30); do
  sleep 2
  curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null && { echo "server UP after ~$((i*2))s"; exit 0; }
done
echo "server FAILED to come up — see /tmp/pf15-server.log"
tail -20 /tmp/pf15-server.log
exit 1
