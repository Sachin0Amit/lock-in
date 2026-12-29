#!/usr/bin/env bash
# e2e-tm10.sh — ENG RUN 53's battery: theory-of-machines ch.10 CLOSED COMPLETE (4 of 4) —
# — the RUN-50 DEBT-FIRST rider (seat 8.1's e2e, desktop 1280 + mobile 390 +
# dark, quiz 5/5 LIVE on the seated key [4,3,0,0,2]) PLUS the new seats 8.2
# (key [3,0,2,2,1]) and 8.3 (key [0,2,0,4,1]) — on the PROD STANDALONE (the
# dev-server OOM law; server lives INSIDE this invocation, chrome killed
# first). KaTeX + console + overflow + raw-dollar + caret; and the
# amendment-16 zero-overlap detector (audit-svg-overlaps.page.js) over every
# lesson with solutions expanded — the 8.1 rider's SVG audit folds into the
# same pass (18 new figures across the three seats).
set -u
declare -A SLUGS KEYS
SLUGS[101]="tom-natural-frequency-three-engines";  KEYS[101]="[1,2,1,3,4]"
SLUGS[104]="tom-critical-speed-whirling";         KEYS[104]="[2,1,3,2,4]"
SLUGS[102]="tom-damping-three-regimes";           KEYS[102]="[2,0,0,4,3]"
SLUGS[103]="tom-isolation-transmissibility";      KEYS[103]="[1,2,4,4,3]"
OUT=/tmp/e2e-tm10
mkdir -p "$OUT"
PAGE_JS=$(cat /home/z/my-project/lock-in/scripts/e2e-tm4-lesson.page.js)
AUDIT_JS=$(cat /home/z/my-project/lock-in/scripts/audit-svg-overlaps.page.js)
BB="http://127.0.0.1:3000/book/theory-of-machines/lesson"

# memory hygiene: kill the browser fleet, free the box for the server
pkill -f "agent-browser" >/dev/null 2>&1 || true
pkill -f "chrom" >/dev/null 2>&1 || true
sleep 1
free -m | awk 'NR==2{print "free MB:", $7}'

# boot the standalone server INSIDE the invocation
if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  (setsid nohup node .next/standalone/server.js > /tmp/prod-tm10.log 2>&1 < /dev/null &)
  for i in $(seq 1 40); do
    sleep 2
    curl -s -o /dev/null "$BB/${SLUGS[101]}" 2>/dev/null && break
  done
fi
CODE=$(curl -s -o /dev/null -w '%{http_code}' "$BB/${SLUGS[101]}")
echo "server lesson route: $CODE"

for N in 101 102 103 104; do
  SLUG="${SLUGS[$N]}"
  BASE="$BB/$SLUG"
  agent-browser close >/dev/null 2>&1 || true
  agent-browser open "$BASE" >/dev/null 2>&1 || true
  agent-browser set viewport 1280 900 >/dev/null 2>&1
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 1600 >/dev/null 2>&1
  agent-browser eval "window.__e2eErrors=[];var _ce=console.error;console.error=function(){window.__e2eErrors.push([].slice.call(arguments).join(' '));_ce.apply(console,arguments)};'ok'" >/dev/null 2>&1
  agent-browser eval "window.__TM_KEYS__=${KEYS[$N]};'keys'" >/dev/null 2>&1
  agent-browser eval "$PAGE_JS" > "$OUT/l$N-desktop.json" 2>/dev/null
  agent-browser eval "$AUDIT_JS" > "$OUT/l$N-audit.json" 2>/dev/null
  agent-browser wait 700 >/dev/null 2>&1
  agent-browser eval "JSON.stringify({consoleErrors:(window.__e2eErrors||[]).length})" > "$OUT/l$N-console.txt" 2>/dev/null

  agent-browser set viewport 390 844 >/dev/null 2>&1
  agent-browser wait 1200 >/dev/null 2>&1
  agent-browser eval "window.__TM_KEYS__=${KEYS[$N]};'keys'" >/dev/null 2>&1
  agent-browser eval "$PAGE_JS" > "$OUT/l$N-mobile.json" 2>/dev/null

  agent-browser set viewport 1280 900 >/dev/null 2>&1
  agent-browser eval "document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';'dark'" >/dev/null 2>&1
  agent-browser wait 1000 >/dev/null 2>&1
  agent-browser eval "window.__TM_KEYS__=${KEYS[$N]};'keys'" >/dev/null 2>&1
  agent-browser eval "$PAGE_JS" > "$OUT/l$N-dark.json" 2>/dev/null
  agent-browser screenshot "$OUT/lesson-$N-dark.png" >/dev/null 2>&1 || true

  node -e "
    const fs=require('fs');
    const parse=(p)=>{try{let s=fs.readFileSync(p,'utf8').trim();for(let i=0;i<3;i++){if(typeof s==='string'){try{s=JSON.parse(s)}catch(e){break}}}return s}catch(e){return null}};
    const pass=(c,m)=>console.log((c?'  PASS ':'  FAIL ')+m);
    const modes=['desktop','mobile','dark'];
    let allok=true;
    console.log('[tm lesson $N ${SLUGS[$N]}]');
    for(const M of modes){
      const d=parse('$OUT/l$N-'+M+'.json');
      if(!d){console.log('  FAIL '+M+' parse');allok=false;continue}
      const checks=[
        [d.hasBody,'body'],
        [M==='desktop'?d.quizButtons===25:d.quizButtons>=25,'quiz-btns('+(d.quizButtons)+')'],
        [d.quizClicked===5,'quiz-5/5-on-${KEYS[$N]}('+(d.quizClicked)+')'],
        [d.showButtons>=5,'show-btns('+(d.showButtons)+')'],
        [d.katexErrors===0,'katex-err0('+d.katexErrors+')'],
        [d.dollarInText===0,'raw-dollar0('+d.dollarInText+')'],
        [d.svgAll>=8,'svg>=8('+d.svgAll+')'],
        [d.rawDollarInSvg===0,'svg-hygiene'],
        [d.caretInText===0,'caret0('+d.caretInText+')'],
        [d.docScrollW<=d.innerWidth+2,'overflow('+(d.docScrollW)+'<='+(d.innerWidth)+')'],
      ];
      for(const [c,m] of checks){ if(!c) allok=false; pass(c, M+' '+m); }
      if(M==='desktop'){
        const a=parse('$OUT/l$N-audit.json');
        let issues=0, svgs=0;
        if(Array.isArray(a)){ svgs=a.length; for(const r of a) issues+=r.issues.length; }
        pass(Array.isArray(a)&&issues===0, 'audit svgs='+svgs+' issues='+issues);
        if(!(Array.isArray(a)&&issues===0)) allok=false;
        const c=parse('$OUT/l$N-console.txt');
        const ce=(c&&c.consoleErrors)||0;
        pass(ce===0,'console-errors('+ce+')');
        if(ce!==0) allok=false;
      }
    }
    console.log(allok?'  LESSON OK':'  LESSON FAIL');
  "
done
agent-browser close >/dev/null 2>&1 || true
echo "e2e-tm10 done"
