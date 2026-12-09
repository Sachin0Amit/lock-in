#!/usr/bin/env bash
# fig72-e2e-retry.sh — the dev server OOM-dies under the lesson's render load;
# restart and run the E2E in one breath, retrying until it lands. All bulky
# output goes to files; stdout stays tiny.
set -u
cd /home/z/my-project
URL=http://localhost:3000/book/foundation-mathematics/lesson/fm-multiplying-integers-sign-rules
for attempt in 1 2 3 4 5 6; do
  (setsid nohup bun run dev > dev.log 2>&1 &)
  sleep 12
  code=$(curl -s -o /dev/null -w "%{http_code}" "$URL" --max-time 60 || echo 000)
  echo "attempt $attempt: server=$code"
  if [ "$code" = "200" ]; then
    sleep 3
    if timeout 420 node scripts/fig73-e2e.mjs > /tmp/fig/e2e73.json 2>/tmp/fig/e2e73.err; then
      echo "E2E OK on attempt $attempt"
      exit 0
    fi
    echo "e2e failed: $(head -3 /tmp/fig/e2e73.err | tr '\n' ' ' | head -c 200)"
  fi
done
echo "E2E FAILED after 6 attempts"
exit 1
