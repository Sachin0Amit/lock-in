#!/usr/bin/env bash
# audit-tm73-rerun.sh — the re-audit of seat 7.3's eight figures only (the
# run's mini re-run after the 10-issue fix at source; server already up).
set -u
PAGE_JS=$(cat /home/z/my-project/lock-in/scripts/audit-svg-overlaps.page.js)
OUT=/tmp/audit-tm73-rerun
mkdir -p "$OUT"
BB="http://127.0.0.1:3000/book/theory-of-machines/lesson/tom-sensitiveness-stability-hunting"
agent-browser close >/dev/null 2>&1 || true
agent-browser open "$BB" >/dev/null 2>&1
agent-browser set viewport 1280 900 >/dev/null 2>&1
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 1800 >/dev/null 2>&1
for round in 1 2 3; do
  NB=$(agent-browser eval "var b=Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(x){return /show solution/i.test(x.textContent||'')&&!/hide/i.test(x.textContent||'')});b.forEach(function(x){x.click()});b.length" 2>/dev/null | tr -d '"')
  [ -z "$NB" ] || [ "$NB" = "0" ] && break
  agent-browser wait 600 >/dev/null 2>&1
done
LOC=$(agent-browser eval "location.pathname" 2>/dev/null | tr -d '"' || true)
case "$LOC" in *tom-sensitiveness*) ;; *) echo "NAV FAIL (on $LOC)"; exit 1 ;; esac
agent-browser eval "$PAGE_JS" > "$OUT/audit.json" 2>/dev/null
node -e "
  const fs=require('fs');
  let s=fs.readFileSync('$OUT/audit.json','utf8').trim();
  for(let i=0;i<3;i++){if(typeof s==='string'){try{s=JSON.parse(s)}catch(e){break}}}
  let total=0;
  if(Array.isArray(s)) for(const r of s){ total+=r.issues.length; console.log('svg'+r.svg+' ['+r.W+'x'+r.H+'] issues='+r.issues.length); for(const i of r.issues) console.log('   ', JSON.stringify(i).slice(0,150)); }
  else { console.log('PARSE FAIL'); process.exit(1); }
  console.log('TOTAL ISSUES: '+total);
"
agent-browser close >/dev/null 2>&1 || true
