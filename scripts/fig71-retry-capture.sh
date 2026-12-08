#!/usr/bin/env bash
# fig71-retry-capture.sh — the dev server OOM-dies after a few renders; restart
# and capture in one breath, retrying until the capture lands.
set -u
MODE="$1"
cd /home/z/my-project
for attempt in 1 2 3 4 5; do
  code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/book/foundation-mathematics/lesson/fm-negative-numbers-why-they-exist --max-time 45 || echo 000)
  echo "attempt $attempt: server=$code"
  if [ "$code" = "200" ]; then
    if node scripts/fig71-capture.mjs "$MODE" 2>"/tmp/fig/cap-$MODE.err"; then
      echo "CAPTURE $MODE OK on attempt $attempt"; exit 0
    fi
    echo "capture failed: $(tail -2 /tmp/fig/cap-$MODE.err | head -1)"
  fi
  (setsid nohup bun run dev > dev.log 2>&1 &)
  sleep 10
done
echo "CAPTURE $MODE FAILED after 5 attempts"; exit 1
