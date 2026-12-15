#!/usr/bin/env bash
# dm_svg_severity.sh — run the severity classifier over the 10 DM harness pages.
set -u
REPO=/home/z/my-project/lock-in
PAGE_JS=$(cat "$REPO/scripts/dm_svg_severity.page.js")
OUT=/tmp/dm-svg-audit/results
mkdir -p "$OUT"
for CH in ch-01 ch-02 ch-03 ch-04 ch-05 ch-06 ch-07 ch-08 ch-09 ch-10; do
  agent-browser open "http://localhost:8791/$CH.html" >/dev/null 2>&1
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 900 >/dev/null 2>&1 || true
  agent-browser eval "$PAGE_JS" > "$OUT/$CH.sev.json" 2>"$OUT/$CH.sev.err" || echo "$CH EVAL FAIL"
  echo "$CH done"
done
echo DONE
