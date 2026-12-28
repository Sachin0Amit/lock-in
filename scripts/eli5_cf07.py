#!/usr/bin/env python3
"""ELI5 RETROFIT RUN 6 (ch-07) — the ch-07 split / assemble tool (the eli5_cf05.py
pattern, ch-06 bounds — 4 lessons, helpers interleaved before each lesson,
the 6R helpers live between lesson63's close and lesson6R). WIP:
docs/research/eli5-cf-ch07-wip/

python3 scripts/eli5_cf06.py split|assemble
"""
import sys, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CH = os.path.join(ROOT, 'src/data/library/books/computer-science/computer-fundamentals/ch-07.ts')
WIP = os.path.join(ROOT, 'docs/research/eli5-cf-ch07-wip')

BOUNDS = {
    'header': (1, 66),
    'helpers71': (67, 478), 'lesson71': (479, 966),
    'helpers72': (967, 1367), 'lesson72': (1368, 1875),
    'helpers73': (1876, 2236), 'lesson73': (2237, 2757),
    'helpers7R': (2758, 3155), 'lesson7R': (3156, 3625),
    'tail': (3626, None),
}
PARTS = {
    'part-eli5-71.ts': ['helpers71', 'lesson71'],
    'part-eli5-72.ts': ['helpers72', 'lesson72'],
    'part-eli5-73.ts': ['helpers73', 'lesson73'],
    'part-eli5-7R.ts': ['helpers7R', 'lesson7R'],
}
IMPORT_FOR_WIP = "import type { Lesson } from '../../src/data/library/types'\n\n"

def lines():
    with open(CH) as f:
        return f.readlines()

def seg(ls, name):
    a, b = BOUNDS[name]
    return ''.join(ls[a-1: (b or len(ls))])

def split():
    os.makedirs(WIP, exist_ok=True)
    ls = lines()
    with open(os.path.join(WIP, 'header.txt'), 'w') as f:
        f.write(seg(ls, 'header'))
    with open(os.path.join(WIP, 'tail.txt'), 'w') as f:
        f.write(seg(ls, 'tail'))
    for part, names in PARTS.items():
        body = IMPORT_FOR_WIP + ''.join(seg(ls, n) for n in names)
        with open(os.path.join(WIP, part), 'w') as f:
            f.write(body)
        print(f'{part}: {len(body)//1024}KB')
    print('split done')

def assemble():
    # assemble from the BANKED split artifacts (header.txt / parts / tail.txt)
    # — never re-read the live chapter file (it was rewritten by a previous
    # assemble, so its line numbers no longer match BOUNDS).
    out = []
    with open(os.path.join(WIP, 'header.txt')) as f:
        h = f.read()
    out.append(h if h.endswith('\n') else h + '\n')
    for part in PARTS:
        with open(os.path.join(WIP, part)) as f:
            body = f.read()
        if body.startswith(IMPORT_FOR_WIP):
            body = body[len(IMPORT_FOR_WIP):]
        out.append(body if body.endswith('\n') else body + '\n')
    with open(os.path.join(WIP, 'tail.txt')) as f:
        t = f.read()
    out.append(t if t.endswith('\n') else t + '\n')
    with open(CH, 'w') as f:
        f.write(''.join(out))
    print('assembled', CH, os.path.getsize(CH) // 1024, 'KB')

if __name__ == '__main__':
    if len(sys.argv) < 2 or sys.argv[1] not in ('split', 'assemble'):
        print('usage: eli5_cf06.py split|assemble'); sys.exit(1)
    if sys.argv[1] == 'split':
        split()
    else:
        assemble()
