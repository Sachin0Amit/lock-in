#!/usr/bin/env bash
# fire60-e2e.sh — E2E basics for elementary-algebra 3.3 on prod standalone:
# 1280 + 390 viewports, quiz render, solutions expand, 8 figures, KaTeX 0,
# overflow 0, dark-mode card check. Mirrors the e2e-al-23.sh house pattern.
set -u
BASE=http://localhost:3000/book/elementary-algebra/lesson/al-special-products-the-identities-proved
OUT=/tmp/e2e-fire60
mkdir -p "$OUT"
PAGE_JS=$(cat /home/z/my-project/scripts/fire60-e2e.page.js)
L=al-special-products-the-identities-proved

agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
agent-browser open "$BASE" >/dev/null 2>&1 || true
agent-browser wait --load networkidle >/dev/null 2>&1 || true
agent-browser wait 1500 >/dev/null 2>&1 || true
LOC=$(agent-browser eval "location.pathname" 2>/dev/null | tr -d '"' || true)
case "$LOC" in *"$L") ;; *) echo "NAV FAIL (on $LOC)"; exit 1 ;; esac

echo "== 1280 desktop =="
agent-browser eval "$PAGE_JS" > "$OUT/desktop.json" 2>/dev/null
python3 -c "import json;d=json.load(open('$OUT/desktop.json'));d=eval(d) if isinstance(d,str) else d;print(d)" 2>/dev/null || cat "$OUT/desktop.json"

# expand every Show solution (radix-safe: real clicks via refs)
REFS=$(agent-browser snapshot 2>/dev/null | grep -oE 'button "Show solution" \[expanded=false, ref=e[0-9]+\]' | grep -oE 'ref=e[0-9]+' | cut -d= -f2 | sort -u)
NREFS=$(echo $REFS | wc -w)
for r in $REFS; do agent-browser click @$r >/dev/null 2>&1 || true; done
agent-browser wait 1200 >/dev/null 2>&1 || true
echo "refs-clicked=$NREFS"
agent-browser eval "({expandedSvg: document.querySelectorAll('figure svg').length, overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth, katexErrors: document.querySelectorAll('.katex-error').length})" > "$OUT/expanded.json" 2>/dev/null
cat "$OUT/expanded.json"; echo

echo "== 390 mobile =="
agent-browser set viewport 390 844 >/dev/null 2>&1 || true
agent-browser wait 900 >/dev/null 2>&1 || true
agent-browser eval "$PAGE_JS" > "$OUT/mobile.json" 2>/dev/null
cat "$OUT/mobile.json"; echo

echo "== dark =="
agent-browser set viewport 1280 900 >/dev/null 2>&1 || true
agent-browser eval "document.documentElement.classList.add('dark');'on'" >/dev/null 2>&1 || true
agent-browser wait 700 >/dev/null 2>&1 || true
agent-browser eval "({dark: document.documentElement.classList.contains('dark'), cardBg: (function(){var c=document.querySelector('figure svg');if(!c)return '';var e=c.closest('div');while(e){var b=getComputedStyle(e).backgroundColor;if(b&&b!=='rgba(0, 0, 0, 0)')return b;e=e.parentElement;}return '';})()})" > "$OUT/dark.json" 2>/dev/null
cat "$OUT/dark.json"; echo

echo "== server log tail =="
tail -5 /tmp/prod-server.log | grep -iE "error|warn" || echo "server-log-clean"
