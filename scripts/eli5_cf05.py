#!/usr/bin/env python3
"""ELI5 RETROFIT RUN 5 — the ch-05 split / assemble tool (the eli5_cf04.py
pattern, ch-05 bounds — 4 lessons + the 5R F-fig helper tail). WIP:
docs/research/eli5-cf-ch05-wip/

python3 scripts/eli5_cf05.py split|assemble
"""
import sys, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CH = os.path.join(ROOT, 'src/data/library/books/computer-science/computer-fundamentals/ch-05.ts')
WIP = os.path.join(ROOT, 'docs/research/eli5-cf-ch05-wip')

BOUNDS = {
    'header': (1, 57),
    'helpers51': (58, 441), 'lesson51': (442, 971),
    'helpers52': (972, 1387), 'lesson52': (1388, 1921),
    'helpers53': (1922, 2363), 'lesson53': (2364, 2749),
    'helpers5R': (2750, 2764), 'lesson5R': (2765, 3131), 'figs5Rb': (3132, 3439),
    'tail': (3440, None),
}
PARTS = {
    'part-eli5-51.ts': ['helpers51', 'lesson51'],
    'part-eli5-52.ts': ['helpers52', 'lesson52'],
    'part-eli5-53.ts': ['helpers53', 'lesson53'],
    'part-eli5-5R.ts': ['helpers5R', 'lesson5R', 'figs5Rb'],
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
        print('usage: eli5_cf05.py split|assemble'); sys.exit(1)
    if sys.argv[1] == 'split':
        split()
    else:
        assemble()
