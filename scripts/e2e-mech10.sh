#!/usr/bin/env bash
# e2e-mech10.sh — RUN 19 compact e2e battery: the four engineering-mechanics
# ch.10 lessons x desktop-1280 / mobile-390 / dark, quiz 5/5 LIVE on the
# pinned keys (10.1 [0,1,1,4,2] 10.2 [0,1,4,0,1] 10.3 [0,2,2,0,4] 10.4 [0,3,0,1,1]).
set -u
ROOT=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
CLICK_JS=$(cat "$ROOT/scripts/e2e-mech10-click.page.js")
READ_JS=$(cat "$ROOT/scripts/e2e-mech10-read.page.js")
BB="http://127.0.0.1:3000/book/engineering-mechanics/lesson"
PASS=0; FAIL=0

run_pass() { # $1 label  $2 key-csv  $3 max-scrollW
  local LABEL="$1" KEY="$2" MAXW="$3"
  agent-browser eval "window.__MECH10_KEY=[$KEY];$CLICK_JS" >/dev/null 2>&1
  sleep 1
  local R; R=$(agent-browser eval "$READ_JS" 2>/dev/null)
  local problems=""
  local got
  for chk in hasBody katexErrors rawDollarInSvg; do
    local want="true"; [ "$chk" != "hasBody" ] && want="0"
    got=$(echo "$R" | python3 -c "import sys,json
raw=sys.stdin.read().strip()
d=json.loads(raw)
if isinstance(d,str): d=json.loads(d)
v=d.get('$chk','X')
print(str(v).lower() if isinstance(v,bool) else v)" 2>/dev/null)
    [ "$got" = "$want" ] || problems="$problems $chk=$got(want$want)"
  done
  got=$(echo "$R" | python3 -c "import sys,json
raw=sys.stdin.read().strip()
d=json.loads(raw)
if isinstance(d,str): d=json.loads(d)
print(str(d.get('docScrollW','0')))" 2>/dev/null)
  [ "$got" -le "$MAXW" ] 2>/dev/null || problems="$problems overflow($got>$MAXW)"
  got=$(echo "$R" | python3 -c "import sys,json
raw=sys.stdin.read().strip()
d=json.loads(raw)
if isinstance(d,str): d=json.loads(d)
print(str(d.get('svgCount','0')))" 2>/dev/null)
  [ "$got" -ge 6 ] 2>/dev/null || problems="$problems svgCount=$got"
  echo "$R" | grep -q "5/5" || problems="$problems quiz-not-5of5"
  if [ -z "$problems" ]; then echo "PASS $LABEL"; PASS=$((PASS+1)); else echo "FAIL $LABEL ::$problems"; FAIL=$((FAIL+1)); fi
}

for spec in \
  "mech-generalised-coordinates-constraints 0,1,1,4,2" \
  "mech-lagrange-equations-derived-worked 0,1,4,0,1" \
  "mech-four-formulations-one-mechanics 0,2,2,0,4" \
  "mech-doorstep-rigid-to-deformable 0,3,0,1,1"; do
  L=$(echo "$spec" | cut -d' ' -f1); KEY=$(echo "$spec" | cut -d' ' -f2)
  echo "== $L =="
  agent-browser set viewport 1280 900 >/dev/null 2>&1
  agent-browser open "$BB/$L" >/dev/null 2>&1
  agent-browser wait --load networkidle >/dev/null 2>&1 || true
  agent-browser wait 1200 >/dev/null 2>&1 || true
  LOC=$(agent-browser eval "location.pathname" 2>/dev/null | tr -d '"')
  case "$LOC" in *"$L") ;; *) echo "FAIL $L desktop NAV ($LOC)"; FAIL=$((FAIL+1)); continue ;; esac
  run_pass "$L desktop-1280" "$KEY" 1281
  agent-browser eval "document.documentElement.classList.add('dark');'on'" >/dev/null 2>&1 || true
  run_pass "$L desktop-dark" "$KEY" 1281
  agent-browser eval "document.documentElement.classList.remove('dark');'off'" >/dev/null 2>&1 || true
  agent-browser set viewport 390 844 >/dev/null 2>&1
  agent-browser wait 800 >/dev/null 2>&1 || true
  run_pass "$L mobile-390" "$KEY" 391
done
echo "e2e-mech10: $PASS PASS / $FAIL FAIL"
