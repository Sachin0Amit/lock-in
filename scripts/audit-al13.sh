#!/usr/bin/env bash
# audit-al13.sh — expand every Show-solution on lesson 1.3 (scroll-prime each,
# selective hydration law) then run the DOM overlap detector on the expanded page.
set -u
BASE="http://localhost:3000/book/elementary-algebra/lesson/al-evaluating-expressions-substitution-and-formulas"
OUT=/tmp/overlap-audit
mkdir -p "$OUT"
PAGE_JS=$(cat "$(dirname "$0")/audit-svg-overlaps.page.js")

agent-browser open "$BASE" >/dev/null 2>&1
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 1500 >/dev/null 2>&1 || true
echo "path: $(agent-browser eval 'location.pathname' 2>/dev/null | tr -d '"')"

# scroll-prime the whole page so every lazy island hydrates
agent-browser eval "window.scrollTo(0, document.body.scrollHeight)" >/dev/null 2>&1
agent-browser wait 800 >/dev/null 2>&1 || true
agent-browser eval "window.scrollTo(0, 0)" >/dev/null 2>&1
agent-browser wait 500 >/dev/null 2>&1 || true

# expand every "Show solution" toggle via SNAPSHOT refs (trusted clicks —
# radix collapsibles ignore programmatic .click() and tags get wiped by
# progressive hydration; refs from the accessibility snapshot are stable)
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 1500 >/dev/null 2>&1 || true
REFS=$(agent-browser snapshot 2>/dev/null | grep -oE 'button "Show solution" \[expanded=false, ref=e[0-9]+\]' |  grep -oE 'ref=e[0-9]+' | cut -d= -f2 | sort -u)
echo "show-solution refs: $(echo "$REFS" | wc -l)"
for r in $REFS; do agent-browser click @$r >/dev/null 2>&1 || true; done
agent-browser wait 800 >/dev/null 2>&1 || true

EXP=$(agent-browser eval "Array.from(document.querySelectorAll('button')).filter(b => b.getAttribute('aria-expanded')==='true').length" 2>/dev/null | tr -d '"')
echo "expanded: $EXP"
SVCOUNT=$(agent-browser eval "document.querySelectorAll('figure svg').length" 2>/dev/null | tr -d '"')
echo "figure svg count: $SVCOUNT"

agent-browser eval "$PAGE_JS" > "$OUT/al13.json" 2>"$OUT/al13.err"
node -e "
  const fs = require('fs');
  let raw = fs.readFileSync('$OUT/al13.json', 'utf8').trim();
  let data;
  try { let s = raw; for (let i = 0; i < 3; i++) { if (typeof s === 'string') { try { s = JSON.parse(s); } catch (e) { break; } } } data = s; } catch (e) { data = null; }
  if (!Array.isArray(data)) { console.log('PARSE FAIL — raw head:', raw.slice(0, 300)); process.exit(0); }
  let total = 0;
  for (const r of data) {
    const n = r.issues.length; total += n;
    console.log('svg' + r.svg + ' [' + r.W + 'x' + r.H + '] texts=' + r.texts + ' issues=' + n + '  «' + String(r.cap).slice(0, 70) + '…»');
    for (const i of r.issues) console.log('   - ' + i.type + '  ' + JSON.stringify(i.a) + (i.b ? ' × ' + JSON.stringify(i.b) : '') + (i.g ? ' vs ' + i.g : '') + '  ' + JSON.stringify(i.aAt || ''));
  }
  console.log('TOTAL ISSUES: ' + total + ' across ' + data.length + ' svgs');
"
