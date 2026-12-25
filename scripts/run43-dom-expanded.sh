#!/usr/bin/env bash
# run43-dom-expanded.sh — ENG RUN 43: expanded-solution DOM overlap audit for
# the theory-of-machines ch.3 close (seats 3.3 + 3.4). Opens the lesson on the
# PROD STANDALONE, clicks every 'Show solution' button (snapshot-ref clicks),
# then runs the layer-1 detector (audit-svg-overlaps.page.js) over the FULLY
# EXPANDED page so the solution figures are mounted and audited too.
# Usage: bash scripts/run43-dom-expanded.sh <lessonId> [<lessonId> ...]
set -u
BASE="http://localhost:3000/book/theory-of-machines/lesson"
OUT=/tmp/overlap-audit
SCRIPT_DIR=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
PAGE_JS=$(cat "$SCRIPT_DIR/audit-svg-overlaps.page.js")
mkdir -p "$OUT"

if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
  (setsid nohup node .next/standalone/server.js > /tmp/prod-tm43.log 2>&1 < /dev/null &)
  for i in $(seq 1 40); do
    sleep 2
    curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null && break
  done
fi

for L in "$@"; do
  echo "== $L (expanded) =="
  agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
  agent-browser open "$BASE/$L" >/dev/null 2>&1 || true
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 1500 >/dev/null 2>&1 || true
  LOC=$(agent-browser eval "location.pathname" 2>/dev/null | tr -d '"' || true)
  case "$LOC" in
    *"$L") ;;
    *) echo "  NAV FAIL (on $LOC) — skipping"; continue ;;
  esac

  REFS=$(agent-browser snapshot 2>/dev/null | grep -oE 'button "Show solution" \[expanded=false, ref=e[0-9]+\]' | grep -oE 'ref=e[0-9]+' | cut -d= -f2 | sort -u)
  echo "expand buttons: $(echo "$REFS" | grep -c . )"
  for r in $REFS; do agent-browser click @$r >/dev/null 2>&1 || true; done
  agent-browser wait 1500 >/dev/null 2>&1 || true

  agent-browser eval "$PAGE_JS" > "$OUT/$L.expanded.json" 2>"$OUT/$L.expanded.err"
done

for L in "$@"; do
  [ -f "$OUT/$L.expanded.json" ] || continue
  node -e "
    const fs = require('fs');
    let raw = fs.readFileSync('$OUT/$L.expanded.json', 'utf8').trim();
    let data;
    try {
      let s = raw;
      for (let i = 0; i < 3; i++) { if (typeof s === 'string') { try { s = JSON.parse(s); } catch (e) { break; } } }
      data = s;
    } catch (e) { data = null; }
    if (!Array.isArray(data)) { console.log('$L PARSE FAIL — raw head:', raw.slice(0, 200)); process.exit(0); }
    let total = 0;
    for (const r of data) {
      const n = r.issues.length;
      total += n;
      console.log('  svg' + r.svg + ' [' + r.W + 'x' + r.H + '] texts=' + r.texts + ' issues=' + n);
      for (const i of r.issues) console.log('     - ' + i.type + '  ' + JSON.stringify(i.a) + (i.b ? ' × ' + JSON.stringify(i.b) : '') + (i.g ? ' vs ' + i.g : '') + '  ' + JSON.stringify(i.aAt || '') + (i.ov ? ' ov=' + JSON.stringify(i.ov) : ''));
    }
    console.log('$L TOTAL: ' + total + ' issues across ' + data.length + ' figures');
  "
done
agent-browser close >/dev/null 2>&1 || true
