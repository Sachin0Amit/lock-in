#!/usr/bin/env bash
# e2e-md4.sh — ENG RUN 58's battery: machine-design ch.4 CLOSED COMPLETE (4 of 4)
# — the four seats 4.1/4.2/4.3/4.4 (keys [0,3,3,2,1] / [4,1,4,2,3] / [1,0,3,0,2]
# / [4,2,1,0,1]) on the PROD STANDALONE (the dev-server OOM law; server lives
# INSIDE this invocation, chrome killed first). KaTeX + console + overflow +
# raw-dollar + caret; and the amendment-16 zero-overlap detector
# (audit-svg-overlaps.page.js) over every lesson with solutions expanded —
# the 15 repaired solution figures ride the same audit as the 24 body figures.
set -u
declare -A SLUGS KEYS
SLUGS[401]="md-bolt-preloaded-spring";      KEYS[401]="[0,3,3,2,1]"
SLUGS[402]="md-riveted-joints-efficiency";  KEYS[402]="[4,1,4,2,3]"
SLUGS[403]="md-fillet-butt-welds";          KEYS[403]="[1,0,3,0,2]"
SLUGS[404]="md-eccentric-weld-groups";      KEYS[404]="[4,2,1,0,1]"
OUT=/tmp/e2e-md4
mkdir -p "$OUT"
PAGE_JS=$(cat /home/z/my-project/lock-in/scripts/e2e-tm4-lesson.page.js)
AUDIT_JS=$(cat /home/z/my-project/lock-in/scripts/audit-svg-overlaps.page.js)
BB="http://127.0.0.1:3000/book/machine-design/lesson"

# memory hygiene: kill the browser fleet, free the box for the server
pkill -f "agent-browser" >/dev/null 2>&1 || true
pkill -f "chrom" >/dev/null 2>&1 || true
sleep 1
free -m | awk 'NR==2{print "free MB:", $7}'

# boot the standalone server INSIDE the invocation
if ! curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
  (setsid nohup node --max-old-space-size=2200 .next/standalone/server.js > /tmp/prod-md4.log 2>&1 < /dev/null &)
  for i in $(seq 1 40); do
    sleep 2
    curl -s -o /dev/null "$BB/${SLUGS[401]}" 2>/dev/null && break
  done
fi
CODE=$(curl -s -o /dev/null -w '%{http_code}' "$BB/${SLUGS[401]}")
echo "server lesson route: $CODE"

for N in 401 402 403 404; do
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
  # mobile 390
  agent-browser set viewport 390 844 >/dev/null 2>&1
  agent-browser wait 900 >/dev/null 2>&1
  agent-browser eval "window.__mobOverflow=(function(){var b=document.documentElement;return b.scrollWidth>b.clientWidth?b.scrollWidth-b.clientWidth:0})();'ok'" >/dev/null 2>&1
  agent-browser eval "JSON.stringify({overflowX:window.__mobOverflow||0})" > "$OUT/l$N-mobile.json" 2>/dev/null
  agent-browser eval "$PAGE_JS" > "$OUT/l$N-mobile-page.json" 2>/dev/null
  # dark desktop
  agent-browser set viewport 1280 900 >/dev/null 2>&1
  agent-browser eval "document.documentElement.dataset.theme='dark';document.documentElement.classList.add('dark');'dark'" >/dev/null 2>&1
  agent-browser wait 900 >/dev/null 2>&1
  agent-browser eval "$PAGE_JS" > "$OUT/l$N-dark.json" 2>/dev/null
  agent-browser eval "JSON.stringify({consoleErrors:(window.__e2eErrors||[]).length})" > "$OUT/l$N-dark-console.txt" 2>/dev/null
  echo "seat $N captured"
done

python3 - << 'PYEOF'
import json

def load(p):
    try:
        raw = json.loads(open(p).read().strip())
        if isinstance(raw, str):
            raw = json.loads(raw)
        return raw
    except Exception:
        return None

total_flags = 0
lessons_ok = 0
for n in (401, 402, 403, 404):
    slug = {'401': 'md-bolt-preloaded-spring', '402': 'md-riveted-joints-efficiency',
            '403': 'md-fillet-butt-welds', '404': 'md-eccentric-weld-groups'}[str(n)]
    desk = load(f'/tmp/e2e-md4/l{n}-desktop.json') or {}
    dark = load(f'/tmp/e2e-md4/l{n}-dark.json') or {}
    mob  = load(f'/tmp/e2e-md4/l{n}-mobile.json') or {}
    mobp = load(f'/tmp/e2e-md4/l{n}-mobile-page.json') or {}
    con  = load(f'/tmp/e2e-md4/l{n}-console.txt') or {}
    dcon = load(f'/tmp/e2e-md4/l{n}-dark-console.txt') or {}
    flags = []
    if desk.get('quizClicked') != 5: flags.append(f"quiz-desktop {desk.get('quizClicked')}")
    if dark.get('quizClicked') != 5: flags.append(f"quiz-dark {dark.get('quizClicked')}")
    if mobp.get('quizClicked') != 5: flags.append(f"quiz-mobile {mobp.get('quizClicked')}")
    if mob.get('overflowX', 0): flags.append(f"overflowX {mob.get('overflowX')}")
    ce = (con.get('consoleErrors') or 0) + (dcon.get('consoleErrors') or 0)
    if ce: flags.append(f'consoleErrors {ce}')
    if desk.get('katexErrors') or dark.get('katexErrors'): flags.append('katex errors')
    if desk.get('dollarInText') or desk.get('rawDollarInSvg'): flags.append('raw-$ in page')
    if desk.get('svgAll', 0) < 8: flags.append(f"svgs {desk.get('svgAll')}")
    if '^' in json.dumps(desk) + json.dumps(dark) + json.dumps(mobp): flags.append('caret in rendered page')
    if flags:
        print(f'{slug}: FAIL — ' + '; '.join(flags))
        total_flags += len(flags)
    else:
        lessons_ok += 1
        print(f"{slug}: LESSON OK — quiz 5/5 desktop+mobile+dark, svg {desk.get('svgCount')}/{desk.get('svgAll')}, katex 0, console 0, overflow 0, caret 0, raw-$ 0")
    aud = load(f'/tmp/e2e-md4/l{n}-audit.json')
    if aud is None:
        print(f'  audit {slug}: NO OUTPUT')
        total_flags += 1
    else:
        cnt = 0
        for entry in aud:
            issues = entry.get('issues', []) if isinstance(entry, dict) else []
            for it in issues:
                cnt += 1
                if cnt <= 6:
                    print('   ', json.dumps(it)[:180])
        if cnt:
            print(f'  audit {slug}: {cnt} overlap flags')
            total_flags += cnt
        else:
            print(f'  audit {slug}: 0 issues')

print(f'\nTOTAL: {lessons_ok}/4 LESSON OK | audit flags: {total_flags}')
raise SystemExit(0 if lessons_ok == 4 and total_flags == 0 else 1)
PYEOF
