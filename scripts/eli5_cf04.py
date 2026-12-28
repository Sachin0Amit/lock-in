#!/usr/bin/env python3
"""ELI5 RETROFIT RUN 4 — the ch-04 split / assemble tool (the eli5_cf03.py
pattern, ch-04 bounds — 5 lessons + the 4R F-fig helper tail). WIP:
docs/research/eli5-cf-ch04-wip/

python3 scripts/eli5_cf04.py split|assemble
"""
import sys, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CH = os.path.join(ROOT, 'src/data/library/books/computer-science/computer-fundamentals/ch-04.ts')
WIP = os.path.join(ROOT, 'docs/research/eli5-cf-ch04-wip')

BOUNDS = {
    'header': (1, 54),
    'helpers41': (55, 471), 'lesson41': (472, 973),
    'helpers42': (974, 1382), 'lesson42': (1383, 1774),
    'helpers43': (1775, 2162), 'lesson43': (2163, 2663),
    'helpers44': (2664, 3062), 'lesson44': (3063, 3466),
    'helpers4R': (3467, 3585), 'lesson4R': (3586, 3952), 'figs4Rb': (3953, 4178),
    'tail': (4179, None),
}
PARTS = {
    'part-eli5-41.ts': ['helpers41', 'lesson41'],
    'part-eli5-42.ts': ['helpers42', 'lesson42'],
    'part-eli5-43.ts': ['helpers43', 'lesson43'],
    'part-eli5-44.ts': ['helpers44', 'lesson44'],
    'part-eli5-4R.ts': ['helpers4R', 'lesson4R', 'figs4Rb'],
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
        print('usage: eli5_cf04.py split|assemble'); sys.exit(1)
    if sys.argv[1] == 'split':
        split()
    else:
        assemble()
