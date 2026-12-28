#!/usr/bin/env python3
"""ELI5 RETROFIT RUN 6 (ch-08) — the ch-06 split / assemble tool (the eli5_cf05.py
pattern, ch-06 bounds — 4 lessons, helpers interleaved before each lesson,
the 6R helpers live between lesson63's close and lesson6R). WIP:
docs/research/eli5-cf-ch08-wip/

python3 scripts/eli5_cf06.py split|assemble
"""
import sys, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CH = os.path.join(ROOT, 'src/data/library/books/computer-science/computer-fundamentals/ch-08.ts')
WIP = os.path.join(ROOT, 'docs/research/eli5-cf-ch08-wip')

BOUNDS = {
    'header': (1, 71),
    'helpers81': (72, 482), 'lesson81': (483, 987),
    'helpers82': (988, 1874), 'lesson82': (1875, 1912),
    'helpers83': (1913, 2432), 'lesson83': (2433, 2951),
    'helpers8R': (2952, 3336), 'lesson8R': (3337, 3776),
    'tail': (3777, None),
}
PARTS = {
    'part-eli5-81.ts': ['helpers81', 'lesson81'],
    'part-eli5-82.ts': ['helpers82', 'lesson82'],
    'part-eli5-83.ts': ['helpers83', 'lesson83'],
    'part-eli5-8R.ts': ['helpers8R', 'lesson8R'],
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
