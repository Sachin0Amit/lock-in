#!/usr/bin/env python3
"""fix_db1_collisions.py — RUN 43 relaunch collision repair at the WIP source
(the RUN 37 precedent). Seat 13 declared its SVG helpers tx/box/ln/arrow at
the top of ALL THREE part files (collision on concatenation); seats 14 and 15
redeclared their part-a/b builders inside part-c as self-contained copies.
Rename per-file so every top-level name in the 18 part files is unique."""
import re
from pathlib import Path

WIP = Path('/home/z/my-project/lock-in/docs/research/db-ch01-wip')

RENAMES = {
    'part-db13-a.ts': {'tx': 'tx13a', 'box': 'box13a', 'ln': 'ln13a', 'arrow': 'arrow13a'},
    'part-db13-b.ts': {'tx': 'tx13b', 'box': 'box13b', 'ln': 'ln13b', 'arrow': 'arrow13b'},
    'part-db13-c.ts': {'tx': 'tx13c', 'box': 'box13c', 'ln': 'ln13c', 'arrow': 'arrow13c'},
    'part-db14-c.ts': {'db14ModelTreeSvg': 'db14ModelTreeSolSvg', 'db14ShelfMapSvg': 'db14ShelfMapSolSvg'},
    'part-db15-c.ts': {'db15EngineMapSvg': 'db15EngineMapSolSvg', 'db15ArchitectureSvg': 'db15ArchitectureSolSvg'},
}

for fname, renames in RENAMES.items():
    p = WIP / fname
    t = p.read_text(encoding='utf-8')
    for old, new in renames.items():
        t = re.sub(r'\b' + re.escape(old) + r'\b', new, t)
    p.write_text(t, encoding='utf-8')
    print(f'{fname}: renamed {", ".join(renames.values())}')

# ---- the census assertion: every top-level name across the 18 files unique ----
seen: dict[str, str] = {}
dups: list[str] = []
for f in sorted(WIP.glob('part-db1*.ts')):
    t = f.read_text(encoding='utf-8')
    for m in re.finditer(r'^(?:export )?(?:const|function)\s+([A-Za-z0-9_]+)', t, re.M):
        name = m.group(1)
        if name in seen:
            dups.append(f'{name}: {seen[name]} vs {f.name}')
        seen[name] = f.name
if dups:
    print('DUPLICATES REMAIN:')
    for d in dups:
        print('  ' + d)
    raise SystemExit(1)
print(f'census PASS: {len(seen)} unique top-level names across 18 part files')
