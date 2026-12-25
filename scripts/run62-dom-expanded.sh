#!/usr/bin/env bash
# run62-dom-expanded.sh — figures-lane run 62: expanded-solution DOM overlap
# audit. Opens the lesson, clicks every 'Show solution' button (snapshot-ref
# clicks — radix ignores programmatic .click()), then runs the layer-1
# detector (audit-svg-overlaps.page.js) over the FULLY EXPANDED page so the
# solution figures are mounted and audited too.
set -u
L="${1:-al-common-factors-and-grouping}"
BASE="http://localhost:3000/book/elementary-algebra/lesson"
OUT=/tmp/overlap-audit
SCRIPT_DIR=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
PAGE_JS=$(cat "$SCRIPT_DIR/audit-svg-overlaps.page.js")
mkdir -p "$OUT"

for attempt in 1 2 3; do
  if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/ 2>/dev/null; then
    pkill -f "bun run dev" 2>/dev/null || true
    sleep 2
    (setsid nohup bun run dev > dev.log 2>&1 &)
    for i in $(seq 1 45); do
      sleep 2
      c=$(curl -s -o /dev/null -w "%{http_code}" --max-time 3 http://localhost:3000/ 2>/dev/null)
      [ "$c" = "200" ] && break
    done
  fi

  agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
  agent-browser open "$BASE/$L" >/dev/null 2>&1
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 1500 >/dev/null 2>&1 || true
  LOC=$(agent-browser eval "location.pathname" 2>/dev/null | tr -d '"' || true)
  case "$LOC" in *"$L") ;; *) echo "attempt $attempt NAV FAIL (on $LOC)"; pkill -f "bun run dev" 2>/dev/null || true; sleep 2; continue ;; esac

  REFS=$(agent-browser snapshot 2>/dev/null | grep -oE 'button "Show solution" \[expanded=false, ref=e[0-9]+\]' | grep -oE 'ref=e[0-9]+' | cut -d= -f2 | sort -u)
  echo "expand buttons: $(echo "$REFS" | grep -c . )"
  for r in $REFS; do agent-browser click @$r >/dev/null 2>&1 || true; done
  agent-browser wait 1200 >/dev/null 2>&1 || true

  agent-browser eval "$PAGE_JS" > "$OUT/$L.expanded.json" 2>"$OUT/$L.expanded.err"
  break
done

node -e "
  const fs = require('fs');
  let raw = fs.readFileSync('$OUT/$L.expanded.json', 'utf8').trim();
  let data;
  try {
    let s = raw;
    for (let i = 0; i < 3; i++) { if (typeof s === 'string') { try { s = JSON.parse(s); } catch (e) { break; } } }
    data = s;
  } catch (e) { data = null; }
  if (!Array.isArray(data)) { console.log('PARSE FAIL — raw head:', raw.slice(0, 200)); process.exit(1); }
  let total = 0;
  for (const r of data) {
    const n = r.issues.length;
    total += n;
    console.log('  svg' + r.svg + ' [' + r.W + 'x' + r.H + '] texts=' + r.texts + ' issues=' + n + '  «' + String(r.cap).slice(0, 60) + '…»');
    for (const i of r.issues) console.log('     - ' + i.type + '  ' + JSON.stringify(i.a) + (i.b ? ' × ' + JSON.stringify(i.b) : '') + (i.g ? ' vs ' + i.g : '') + '  ' + JSON.stringify(i.aAt || '') + (i.ov ? ' ov=' + JSON.stringify(i.ov) : ''));
  }
  console.log('EXPANDED TOTAL SVGs: ' + data.length + ' | ISSUES: ' + total);
"
