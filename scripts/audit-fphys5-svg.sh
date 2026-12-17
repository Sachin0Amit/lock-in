#!/usr/bin/env bash
# audit-fphys5-svg.sh — CHEMISTRY LANE: the figure-overlap detector on the
# physical-chemistry ch.5 lessons (CHEMISTRY RUN 20 riders-first, the RUN 19
# deferred live gate) (the audit-fphys4-svg.sh pattern with the ch.5 slugs).
# Usage: bash scripts/audit-fphys5-svg.sh <lessonId> [...]
set -u
PAGE_JS=$(cat /home/z/my-project/lock-in/scripts/audit-svg-overlaps.page.js)
OUT=/tmp/overlap-audit-fphys5
mkdir -p "$OUT"
BB="http://localhost:3000/book/physical-chemistry/lesson"
for L in "$@"; do
  echo "== $L (solutions expanded) =="
  agent-browser open "$BB/$L" >/dev/null 2>&1
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 1500 >/dev/null 2>&1 || true
  agent-browser eval "Array.from(document.querySelectorAll('button')).filter(function(b){return /show solution/i.test(b.textContent||'')}).forEach(function(b){b.click()}); 'expanded'" >/dev/null 2>&1
  agent-browser wait 900 >/dev/null 2>&1 || true
  LOC=$(agent-browser eval "location.pathname" 2>/dev/null | tr -d '"' || true)
  case "$LOC" in *"$L") ;; *) echo "  NAV FAIL (on $LOC) — skipping"; continue ;; esac
  agent-browser eval "$PAGE_JS" > "$OUT/$L.expanded.json" 2>"$OUT/$L.expanded.err"
  node -e "
    const fs = require('fs');
    let raw = fs.readFileSync('$OUT/$L.expanded.json', 'utf8').trim();
    let data;
    try {
      let s = raw;
      for (let i = 0; i < 3; i++) { if (typeof s === 'string') { try { s = JSON.parse(s); } catch (e) { break; } } }
      data = s;
    } catch (e) { data = null; }
    if (!Array.isArray(data)) { console.log('  PARSE FAIL — raw head:', raw.slice(0, 200)); process.exit(0); }
    let total = 0;
    for (const r of data) {
      const n = r.issues.length;
      total += n;
      console.log('  svg' + r.svg + ' [' + r.W + 'x' + r.H + '] texts=' + r.texts + ' issues=' + n + '  «' + String(r.cap).slice(0, 60) + '…»');
      for (const i of r.issues) console.log('     - ' + i.type + '  ' + JSON.stringify(i.a) + (i.b ? ' × ' + JSON.stringify(i.b) : '') + (i.g ? ' vs ' + JSON.stringify(i.g) : '') + '  ' + JSON.stringify(i.aAt || '') + (i.ov ? ' ov=' + JSON.stringify(i.ov) : ''));
    }
    console.log('  TOTAL issues: ' + total);
  "
done
echo DONE
