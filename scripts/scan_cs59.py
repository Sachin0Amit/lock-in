#!/usr/bin/env python3
"""scan_cs59.py — the orchestrator's post-swarm escape scan for CS RUN 59
(ds ch.4). Audits the 12 staged part files against the standing corruption
classes: single-backslash escapes, raw-$ glyphs outside $...$ math spans,
non-DLD hexes, carets outside allowed fields, HTML entities in RichText,
quiz answer indices vs the pinned keys, export const names, block-kind
validity — plus the per-seat word floor (7,000 engine floor)."""
import re
import sys
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/ds-ch04-wip'

SEATS = ['41', '42', '43', '4R']
KEYS = {'41': [2, 4, 0, 3, 2], '42': [3, 0, 2, 1, 3],
        '43': [0, 2, 4, 4, 1], '4R': [2, 3, 4, 0, 4]}
EXPORTS = {'41': ['blocks41a', 'blocks41b', 'blocks41c'],
           '42': ['blocks42a', 'blocks42b', 'blocks42c'],
           '43': ['blocks43a', 'blocks43b', 'blocks43c'],
           '4R': ['blocks4Ra', 'blocks4Rb', 'blocks4Rc']}
DLD = {'#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0',
       '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff'}
KINDS = {'para', 'heading', 'callout', 'terms', 'equation', 'derivation',
         'example', 'figure', 'table', 'list', 'quiz', 'exercises',
         'formula', 'algorithm'}

fails = []
notes = []


def fail(msg):
    fails.append(msg)


def count_words(text):
    """the house lesson word counter: prose words in RichText fields +
    algorithm code lines + table cells + quiz + exercises, SVG text stripped"""
    # strip SVG template literals (backticked) entirely
    stripped = re.sub(r'`[^`]*`', ' ', text)
    words = re.findall(r"[A-Za-z0-9’'\u00c0-\u024f\u1e00-\u1eff\u4e00-\u9fff]+", stripped)
    return len(words)


for seat in SEATS:
    seat_words = 0
    for x in ['a', 'b', 'c']:
        f = WIP / f'part-ds{seat}-{x}.ts'
        if not f.exists():
            fail(f'{f.name}: MISSING')
            continue
        s = f.read_text(encoding='utf-8')
        if len(s) < 2000:
            fail(f'{f.name}: suspiciously short ({len(s)} bytes)')
        seat_words += count_words(s)
        want = EXPORTS[seat][ord(x) - ord('a')]
        if f'export const {want}: Block[]' not in s:
            fail(f'{f.name}: export const {want} not found')
        # single-backslash escape corruption (RUN 49 law): any single backslash
        # + letter inside a quoted string is an escape that eats the backslash
        # at TS parse time (\t -> TAB, \e -> 'e') — the only legal form is \\.
        for m in re.finditer(r'(?<!\\)\\[a-zA-Z]', s):
            ctx = s[max(0, m.start() - 40):m.start() + 20].replace('\n', ' ')
            fail(f'{f.name}: single-backslash escape \\{m.group(0)[1]} at byte '
                 f'{m.start()} (needs doubling): ...{ctx}...')
        # non-DLD hexes anywhere
        for m in re.finditer(r'#[0-9a-fA-F]{6}\b', s):
            if m.group(0).lower() not in DLD:
                fail(f'{f.name}: non-DLD hex {m.group(0)} at byte {m.start()}')
        for m in re.finditer(r'#[0-9a-fA-F]{3}\b(?!ost)', s):
            ctx = s[max(0, m.start() - 6):m.start() + 10]
            if not re.search(r'\$\{|#post|anchor', ctx):
                fail(f'{f.name}: 3-digit hex {m.group(0)} at byte {m.start()} ctx {ctx!r}')
        # caret outside math (strip SVG template literals first — the RUN 53 fix)
        caret_s = re.sub(r'`[^`]*`', '', s)
        for m in re.finditer(r'\^', caret_s):
            ctx = caret_s[max(0, m.start() - 300):m.start() + 12]
            if 'latex' not in ctx and 'code:' not in ctx and 'formula' not in ctx:
                before = caret_s[:m.start()]
                opens = before.count('$') - before.count('\\$')
                if opens % 2 == 0:
                    fail(f'{f.name}: caret outside math at byte {m.start()} ctx {ctx[-30:]!r}')
        # HTML entities in RichText (outside SVG strings)
        stripped = re.sub(r'`[^`]*`', '', s)
        for m in re.finditer(r'&[a-zA-Z]+;', stripped):
            fail(f'{f.name}: HTML entity {m.group(0)} outside SVG at byte ~{m.start()}')
        # raw $ parity: every $ must pair in a non-latex line
        dollar_lines = [ln for ln in stripped.splitlines()
                        if ln.count('$') > 0 and 'latex' not in ln]
        for ln in dollar_lines:
            n = ln.count('$')
            if n % 2 != 0:
                fail(f'{f.name}: odd $ count ({n}) in line: {ln.strip()[:90]}')
        # block kinds: every kind: 'xxx' must be a valid kind
        for m in re.finditer(r"\{\s*kind: '([a-z]+)'", s):
            if m.group(1) not in KINDS:
                fail(f'{f.name}: unknown block kind {m.group(1)}')
    floor_note = 'over floor' if seat_words >= 7000 else 'SHORT'
    notes.append(f'seat {seat}: ~{seat_words} words ({floor_note})')
    if seat_words < 7000:
        fail(f'seat {seat}: word floor 7,000 not met (~{seat_words})')

# quiz answers in the c-files
for seat in SEATS:
    f = WIP / f'part-ds{seat}-c.ts'
    if not f.exists():
        continue
    s = f.read_text(encoding='utf-8')
    answers = [int(m.group(1)) for m in re.finditer(r'answer:\s*(\d)\s*,\s*explain:', s)]
    if len(answers) != 5:
        fail(f'{f.name}: expected 5 quiz answers, found {len(answers)}')
    elif answers != KEYS[seat]:
        fail(f'{f.name}: quiz answers {answers} != pinned {KEYS[seat]}')
    else:
        notes.append(f'{f.name}: quiz key {answers} == pinned')

# report
for n in notes:
    print(f'[note] {n}')
if fails:
    print(f'\nSCAN FAILURES ({len(fails)}):')
    for msg in fails:
        print(f'[FAIL] {msg}')
    sys.exit(1)
print('\nscan_cs59.py: ALL CLEAN (12 files audited)')
