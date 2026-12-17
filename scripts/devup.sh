#!/usr/bin/env bash
# devup.sh — ensure the dev server on :3000 is alive; restart if dead; wait for 200.
set -u
cd /home/z/my-project
probe() { curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ --max-time 20; }
if [ "$(probe)" = "200" ]; then echo "dev server up"; exit 0; fi
echo "dev server dead — restarting"
setsid nohup bun run dev > dev.log 2>&1 < /dev/null &
disown || true
for i in $(seq 1 45); do
  sleep 2
  code=$(probe)
  if [ "$code" = "200" ]; then echo "dev server ready after ~$((i*2))s"; exit 0; fi
done
echo "dev server FAILED to come up"; exit 1
