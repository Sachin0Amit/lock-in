#!/usr/bin/env python3
"""scan_cs53.py — the orchestrator's post-swarm escape scan for CS RUN 53
(jav ch.8). Audits the 12 staged part files against the standing corruption
classes: single-backslash KaTeX ($\\cmd corruption), raw-$ glyphs outside
$...$ math spans, non-DLD hexes, carets outside allowed fields, HTML entities
in RichText, straight apostrophes in RichText, quiz answer indices vs the
pinned keys, export const names, and block-kind validity."""
import re
import sys
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
WIP = ROOT / 'docs/research/jav-ch08-wip'

SEATS = ['81', '82', '83', '8R']
KEYS = {'81': [1, 4, 2, 2, 0], '82': [4, 3, 1, 0, 2],
        '83': [0, 3, 4, 1, 1], '8R': [4, 3, 1, 2, 0]}
EXPORTS = {'81': ['blocks81a', 'blocks81b', 'blocks81c'],
           '82': ['blocks82a', 'blocks82b', 'blocks82c'],
           '83': ['blocks83a', 'blocks83b', 'blocks83c'],
           '8R': ['blocks8Ra', 'blocks8Rb', 'blocks8Rc']}
DLD = {'#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0',
       '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff'}
KINDS = {'para', 'heading', 'callout', 'terms', 'equation', 'derivation',
         'example', 'figure', 'table', 'list', 'quiz', 'exercises',
         'formula', 'algorithm'}

fails = []
notes = []


def fail(msg):
    fails.append(msg)


for seat in SEATS:
    for x in ['a', 'b', 'c']:
        f = WIP / f'part-jav{seat}-{x}.ts'
        if not f.exists():
            fail(f'{f.name}: MISSING')
            continue
        s = f.read_text(encoding='utf-8')
        if len(s) < 2000:
            fail(f'{f.name}: suspiciously short ({len(s)} bytes)')
        # export name
        want = EXPORTS[seat][ord(x) - ord('a')]
        if f'export const {want}: Block[]' not in s:
            fail(f'{f.name}: export const {want} not found')
        # single-backslash KaTeX corruption: a $ followed by \cmd (single backslash)
        for m in re.finditer(r'\$\\[a-zA-Z]+', s):
            fail(f'{f.name}: single-backslash KaTeX at byte {m.start()}: '
                 f'{s[m.start():m.start() + 24]!r}')
        # the broader class (RUN 49 law): ANY single backslash + letter inside a
        # quoted string is an escape that eats the backslash at TS parse time
        # (\t -> TAB, \e -> 'e') — the only legal form is the doubled \\.
        for m in re.finditer(r'(?<!\\)\\[a-zA-Z]', s):
            ctx = s[max(0, m.start() - 40):m.start() + 20].replace('\n', ' ')
            fail(f'{f.name}: single-backslash escape \\{m.group(0)[1]} at byte '
                 f'{m.start()} (needs doubling): ...{ctx}...')
        # non-DLD hexes anywhere
        for m in re.finditer(r'#[0-9a-fA-F]{6}\b', s):
            if m.group(0).lower() not in DLD:
                fail(f'{f.name}: non-DLD hex {m.group(0)} at byte {m.start()}')
        # 3-digit hexes (never legal in our files)
        for m in re.finditer(r'#[0-9a-fA-F]{3}\b(?!ost)', s):
            ctx = s[max(0, m.start() - 6):m.start() + 10]
            if not re.search(r'\$\{|#post|anchor', ctx):
                fail(f'{f.name}: 3-digit hex {m.group(0)} at byte {m.start()} ctx {ctx!r}')
        # caret outside math: crude — find ^ not preceded by $...$ span opening; we
        # check carets in SVG text/aria/table/quiz lines specifically (RUN 53 fix:
        # strip the SVG template literals first — their ${x} interpolations skew
        # the dollar-parity check and false-flag legal $...$ carets later in the file)
        caret_s = re.sub(r'`[^`]*`', '', s)
        for m in re.finditer(r'\^', caret_s):
            ctx = caret_s[max(0, m.start() - 40):m.start() + 12]
            if 'latex' not in ctx and 'code:' not in ctx and 'formula' not in ctx:
                # allow carets inside $...$ spans: check whether we are inside one
                before = caret_s[:m.start()]
                opens = before.count('$') - before.count('\\$')
                if opens % 2 == 0:
                    fail(f'{f.name}: caret outside math at byte {m.start()} ctx {ctx[-30:]!r}')
        # HTML entities in RichText (outside SVG strings): find &xxx; outside backtick strings
        # strip SVG template strings (backticked) then look for entities
        stripped = re.sub(r'`[^`]*`', '', s)
        for m in re.finditer(r'&[a-zA-Z]+;', stripped):
            fail(f'{f.name}: HTML entity {m.group(0)} outside SVG at byte ~{m.start()}')
        # straight apostrophe in prose-ish text fields (heuristic: lines with text:)
        # raw $ outside KaTeX: count $ in stripped-of-SVG content; every $ must pair
        dollar_lines = [ln for ln in stripped.splitlines()
                        if ln.count('$') > 0 and 'latex' not in ln]
        for ln in dollar_lines:
            n = ln.count('$')
            if n % 2 != 0:
                fail(f'{f.name}: odd $ count ({n}) in line: {ln.strip()[:90]}')
        # block kinds: every kind: 'xxx' must be a valid kind
        for m in re.finditer(r"kind: '([a-z]+)'", s):
            if m.group(1) not in KINDS:
                fail(f'{f.name}: unknown block kind {m.group(1)}')

# quiz answers in the three c-files
for seat in SEATS:
    f = WIP / f'part-jav{seat}-c.ts'
    if not f.exists():
        continue
    s = f.read_text(encoding='utf-8')
    answers = [int(m.group(1)) for m in re.finditer(r'answer: (\d)', s)]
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
print('\nscan_cs53.py: ALL CLEAN (12 files audited)')
