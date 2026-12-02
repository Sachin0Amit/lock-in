#!/usr/bin/env bash
# audit-book-strict.sh — dump a book's figure harness, run the halo-strict
# overlap detector, print the digest (optionally filtered by chapter prefix).
# Usage: bash scripts/audit-book-strict.sh <bookId> [chPrefix]
set -u
BOOK=$1
PREFIX=${2:-}
cd /home/z/my-project
bun run scripts/dump-book-harness.ts "$BOOK" >/dev/null 2>&1
agent-browser open "file:///tmp/book-harness/$BOOK/index.html" >/dev/null 2>&1
agent-browser wait 1500 >/dev/null 2>&1
PAGE_JS=$(cat scripts/audit-svg-overlaps-strict.page.js)
agent-browser eval "$PAGE_JS" > "/tmp/strict-$BOOK.json" 2>/dev/null
python3 - "$BOOK" "$PREFIX" <<'PYEOF'
import json, sys
book, prefix = sys.argv[1], sys.argv[2]
d = json.loads(open(f'/tmp/strict-{book}.json').read().strip())
d = json.loads(d) if isinstance(d, str) else d
tot = figs = 0
for f in sorted(d, key=lambda x: -len(x['issues'])):
    if not f['issues']:
        continue
    if prefix and not f['file'].startswith(prefix):
        continue
    tot += len(f['issues']); figs += 1
    print(f"--- {f['file']} (W={f['W']} H={f['H']}) texts={f['texts']}")
    for i in f['issues']:
        if i['type'] == 'TEXT/TEXT':
            print(f"   TEXT/TEXT '{i['a'][:36]}' x '{i['b'][:36]}' ov={i['ov']}")
        else:
            print(f"   {i['type']} '{str(i.get('a', i.get('g')))[:44]}' at={i.get('at')} box={i.get('aAt')} vb={i.get('vb','')}")
print(f'== {book}{" " + prefix if prefix else ""}: {tot} issues in {figs} figures ==')
PYEOF
