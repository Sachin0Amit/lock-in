#!/usr/bin/env bash
# fig73-capture-retry.sh — the dev server OOM-dies under the lesson's render
# load; restart and run one capture in one breath, retrying until it lands.
# Usage: bash scripts/fig73-capture-retry.sh <lessonId> <light|dark>
set -u
cd /home/z/my-project
L="${1:-fm-multiplying-integers-sign-rules}"
MODE="${2:-dark}"
URL="http://localhost:3000/book/foundation-mathematics/lesson/$L"
OUT="/tmp/fig/$L.$MODE.f7.png"
for attempt in 1 2 3 4 5 6; do
  (setsid nohup bun run dev > dev.log 2>&1 &)
  sleep 12
  code=$(curl -s -o /dev/null -w "%{http_code}" "$URL" --max-time 60 || echo 000)
  echo "attempt $attempt: server=$code"
  if [ "$code" = "200" ]; then
    sleep 3
    if timeout 240 bash scripts/figure-audit-capture.sh "$L" "$MODE" > /tmp/fig/cap73.log 2>&1; then
      if [ -f "$OUT" ]; then
        echo "capture OK on attempt $attempt: $(tail -2 /tmp/fig/cap73.log | head -1)"
        exit 0
      fi
    fi
    echo "capture failed: $(tail -2 /tmp/fig/cap73.log | tr '\n' ' ' | head -c 200)"
  fi
done
echo "CAPTURE FAILED after 6 attempts"
exit 1
