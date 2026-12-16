#!/usr/bin/env python3
"""scan_cs68.py — the orchestrator's escape scan for CS RUN 68
(algorithms ch.3 'Divide and Conquer'). Same laws as scan_cs67."""
import re, sys
from pathlib import Path
ROOT = Path('/home/z/my-project'); WIP = ROOT / 'docs/research/algo-ch03-wip'
ALL_SEATS = ['31', '32', '33', '34']
KEYS = {'31': [0, 2, 0, 3, 1], '32': [1, 0, 4, 3, 1], '33': [2, 4, 1, 0, 2], '34': [3, 2, 4, 1, 3]}
DLD = {'#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff'}
KINDS = {'para','heading','callout','terms','equation','derivation','example','figure','table','list','quiz','exercises','formula','algorithm'}
fails, notes = [], []
def fail(m): fails.append(m)
def count_words(t):
    return len(re.findall(r"[A-Za-z0-9\u2019'\u00c0-\u024f\u1e00-\u1eff\u4e00-\u9fff]+", re.sub(r'`[^`]*`', ' ', t)))
arg_seats = ALL_SEATS
if '--seat' in sys.argv: arg_seats = [sys.argv[sys.argv.index('--seat') + 1]]
for seat in arg_seats:
    seat_words = 0
    for x in 'abc':
        f = WIP / f'part-alg{seat}-{x}.ts'
        if not f.exists(): fail(f'{f.name}: MISSING'); continue
        s = f.read_text(encoding='utf-8')
        if len(s) < 2000: fail(f'{f.name}: suspiciously short')
        seat_words += count_words(s)
        want = f'blocks{seat}{x}'
        if f'export const {want}: Block[]' not in s: fail(f'{f.name}: export {want} not found')
        for m in re.finditer(r'(?<!\\)\\[a-zA-Z]', s):
            fail(f'{f.name}: single-backslash escape at byte {m.start()}')
        bi = s.find('export const blocks'); blocks_only = s[bi:] if bi != -1 else s
        for m in re.finditer(r'#[0-9a-fA-F]{6}\b', s):
            if m.group(0).lower() not in DLD: fail(f'{f.name}: non-DLD hex {m.group(0)}')
        caret_s = re.sub(r'`[^`]*`', '', blocks_only)
        for m in re.finditer(r'\^', caret_s):
            ctx = caret_s[max(0, m.start()-300):m.start()+12]
            if 'latex' not in ctx and 'code:' not in ctx and 'formula' not in ctx:
                before = caret_s[:m.start()]
                if ((before.count('$') - before.count('\\$')) % 2) == 0:
                    fail(f'{f.name}: caret outside math at byte {m.start()} ctx {ctx[-30:]!r}')
        stripped = re.sub(r'`[^`]*`', '', blocks_only)
        for m in re.finditer(r'&[a-zA-Z]+;', stripped):
            fail(f'{f.name}: HTML entity {m.group(0)} outside SVG')
        for ln in [l for l in stripped.splitlines() if l.count('$') > 0 and 'latex' not in l]:
            if ln.count('$') % 2 != 0: fail(f'{f.name}: odd $ count: {ln.strip()[:90]}')
        for m in re.finditer(r"\{\s*kind: '([a-z]+)'", s):
            if m.group(1) not in KINDS: fail(f'{f.name}: unknown kind {m.group(1)}')
        # the transform-group law (the getBBox local-frame trap)
        if '<g transform' in s:
            fail(f'{f.name}: nested <g transform> group — the getBBox local-frame law requires absolute coordinates')
    notes.append(f'seat {seat}: ~{seat_words} raw-scan words')
    if seat_words < 7000: fail(f'seat {seat}: word floor 7,000 not met (~{seat_words})')
for seat in arg_seats:
    f = WIP / f'part-alg{seat}-c.ts'
    if not f.exists(): continue
    s = f.read_text(encoding='utf-8')
    answers = [int(m.group(1)) for m in re.finditer(r'answer:\s*(\d)\s*,\s*explain:', s)]
    if len(answers) != 5: fail(f'{f.name}: expected 5 quiz answers, found {len(answers)}')
    elif answers != KEYS[seat]: fail(f'{f.name}: quiz answers {answers} != pinned {KEYS[seat]}')
    else: notes.append(f'{f.name}: quiz key {answers} == pinned')
seen = {}
for seat in arg_seats:
    k = tuple(KEYS[seat])
    if k in seen: fail(f'seat {seat} key duplicates seat {seen[k]}')
    seen[k] = seat
for n in notes: print(f'[note] {n}')
if fails:
    print(f'\nSCAN FAILURES ({len(fails)}):')
    for m in fails: print(f'[FAIL] {m}')
    sys.exit(1)
print(f"\nscan_cs68.py: ALL CLEAN ({', '.join(arg_seats)} audited)")
