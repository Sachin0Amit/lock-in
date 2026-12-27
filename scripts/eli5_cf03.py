#!/usr/bin/env python3
"""ELI5 RETROFIT RUN 3 — the ch-03 split / assemble tool (the eli5_cf02.py
pattern, ch-03 bounds — 9 lessons). WIP: docs/research/eli5-cf-ch03-wip/

python3 scripts/eli5_cf03.py split|assemble
"""
import sys, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CH = os.path.join(ROOT, 'src/data/library/books/computer-science/computer-fundamentals/ch-03.ts')
WIP = os.path.join(ROOT, 'docs/research/eli5-cf-ch03-wip')

BOUNDS = {
    'header': (1, 64),
    'helpers31': (65, 451), 'lesson31': (452, 1011),
    'helpers32': (1012, 1520), 'lesson32': (1521, 2129),
    'helpers33': (2130, 2670), 'lesson33': (2671, 3303),
    'helpers34': (3304, 3713), 'lesson34': (3714, 4263),
    'helpers35': (4264, 4550), 'lesson35': (4551, 5079),
    'helpers36': (5080, 5691), 'lesson36': (5692, 6306),
    'helpers37': (6307, 6898), 'lesson37': (6899, 7519),
    'helpers38': (7520, 8022), 'lesson38': (8023, 8468),
    'helpers3R': (8469, 9056), 'lesson3R': (9057, 9429),
    'tail': (9430, None),
}
PARTS = {
    'part-eli5-31.ts': ['helpers31', 'lesson31'],
    'part-eli5-32.ts': ['helpers32', 'lesson32'],
    'part-eli5-33.ts': ['helpers33', 'lesson33'],
    'part-eli5-34.ts': ['helpers34', 'lesson34'],
    'part-eli5-35.ts': ['helpers35', 'lesson35'],
    'part-eli5-36.ts': ['helpers36', 'lesson36'],
    'part-eli5-37.ts': ['helpers37', 'lesson37'],
    'part-eli5-38.ts': ['helpers38', 'lesson38'],
    'part-eli5-3R.ts': ['helpers3R', 'lesson3R'],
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
    mode = sys.argv[1] if len(sys.argv) > 1 else ''
    if mode == 'split':
        split()
    elif mode == 'assemble':
        assemble()
    else:
        print(__doc__)
        sys.exit(1)
