#!/bin/bash
# boot_dev_retry.sh — RUN 162: boot-retry the dev server (each OOM'd cold compile
# warms .next/dev further), per the eli5 battery precedent.
cd /home/z/my-project
for i in 1 2 3 4 5 6 7 8; do
  pkill -9 -f "next dev" 2>/dev/null; pkill -9 -f "next-server" 2>/dev/null
  sleep 2
  (setsid nohup bun run dev > /tmp/dev162.log 2>&1 &)
  sleep 75
  c=$(curl -s -o /dev/null -w "%{http_code}" --max-time 60 \
    http://localhost:3000/book/coordinate-geometry/lesson/cg-focal-chords-parametric-form 2>/dev/null)
  echo "$(date +%H:%M:%S) boot$i=$c" >> /tmp/dev162-poll.log
  if [ "$c" = "200" ]; then echo GREEN >> /tmp/dev162-poll.log; exit 0; fi
done
echo DEAD >> /tmp/dev162-poll.log
exit 1
