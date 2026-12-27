#!/usr/bin/env python3
"""ELI5 RETROFIT RUN 2 — the ch-02 split / assemble tool (the eli5_cf01.py
pattern, ch-02 bounds). WIP dir: docs/research/eli5-cf-ch02-wip/

python3 scripts/eli5_cf02.py split|assemble
"""
import sys, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CH = os.path.join(ROOT, 'src/data/library/books/computer-science/computer-fundamentals/ch-02.ts')
WIP = os.path.join(ROOT, 'docs/research/eli5-cf-ch02-wip')

BOUNDS = {
    'header': (1, 38),
    'helpers21': (39, 454),
    'lesson21': (455, 1016),
    'helpers22': (1017, 1400),
    'lesson22': (1401, 2302),
    'helpers23': (2303, 2638),
    'lesson23': (2639, 3201),
    'helpers2R': (3202, 3570),
    'lesson2R': (3571, 3907),
    'tail': (3908, None),
}
PARTS = {
    'part-eli5-21.ts': ['helpers21', 'lesson21'],
    'part-eli5-22.ts': ['helpers22', 'lesson22'],
    'part-eli5-23.ts': ['helpers23', 'lesson23'],
    'part-eli5-2R.ts': ['helpers2R', 'lesson2R'],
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
    out = [seg(lines(), 'header')]
    for part in PARTS:
        with open(os.path.join(WIP, part)) as f:
            body = f.read()
        if body.startswith(IMPORT_FOR_WIP):
            body = body[len(IMPORT_FOR_WIP):]
        out.append(body if body.endswith('\n') else body + '\n')
    out.append(seg(lines(), 'tail'))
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
