#!/usr/bin/env bash
# audit-eng-ch7-svg.sh — ENG RUN 10 rider: the amendment-16 zero-overlap
# detector (audit-svg-overlaps.page.js) over ENGINEERING MECHANICS ch.5's
# four closed lessons, every solution expanded. On the audit-eng-ch3-svg
# pattern with the engineering-mechanics base baked in. Runs on the
# prod-standalone server (the dev-server OOM law).
set -u
PAGE_JS=$(cat /home/z/my-project/lock-in/scripts/audit-svg-overlaps.page.js)
OUT=/tmp/overlap-audit-engch7
mkdir -p "$OUT"
BB="http://127.0.0.1:3457/book/engineering-mechanics/lesson"
for L in "$@"; do
  echo "== $L (solutions expanded) =="
  agent-browser close >/dev/null 2>&1 || true
  agent-browser open "$BB/$L" >/dev/null 2>&1
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 1800 >/dev/null 2>&1 || true
  for round in 1 2 3; do
    NB=$(agent-browser eval "var b=Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(x){return /show solution/i.test(x.textContent||'')&&!/hide/i.test(x.textContent||'')});b.forEach(function(x){x.click()});b.length" 2>/dev/null | tr -d '"')
    [ -z "$NB" ] || [ "$NB" = "0" ] && break
    agent-browser wait 700 >/dev/null 2>&1
  done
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
    console.log('  TOTAL issues: ' + total + (total === 0 ? '  (P17 CLEAN)' : '  (P17 DEFECTS)'));
  "
done
agent-browser close >/dev/null 2>&1 || true
echo "audit-eng-ch7 done"
