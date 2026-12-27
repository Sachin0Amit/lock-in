#!/usr/bin/env python3
"""ELI5 RETROFIT RUN 1 — the ch-01 split / assemble / pin-extract tool.

Split: ch-01.ts -> 4 part files in docs/research/eli5-cf-ch01-wip/
(one per lesson, SVG helpers riding their own lesson's part), plus the
chapter tail kept aside. Assemble: the reverse. Pin-extract: the per-lesson
pin sections of scripts/verify-cs-book1-ch01.ts copied into spec files so
each swarm seat sees its contract verbatim.

python3 scripts/eli5_cf01.py split|assemble|pins
"""
import sys, os, json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CH = os.path.join(ROOT, 'src/data/library/books/computer-science/computer-fundamentals/ch-01.ts')
WIP = os.path.join(ROOT, 'docs/research/eli5-cf-ch01-wip')
VER = os.path.join(ROOT, 'scripts/verify-cs-book1-ch01.ts')

# 1-indexed line boundaries inside ch-01.ts (verified 2026-12-28)
BOUNDS = {
    'header': (1, 27),          # comment + import
    'helpers11': (28, 347),
    'lesson11': (348, 737),
    'helpers12': (738, 1065),
    'lesson12': (1066, 1878),
    'helpers13': (1879, 2179),
    'lesson13': (2180, 2890),
    'lesson1R': (2891, 3228),
    'tail': (3229, None),       # export const chapter01
}
PARTS = {
    'part-eli5-11.ts': ['helpers11', 'lesson11'],
    'part-eli5-12.ts': ['helpers12', 'lesson12'],
    'part-eli5-13.ts': ['helpers13', 'lesson13'],
    'part-eli5-1R.ts': ['lesson1R'],
}
IMPORT_FOR_WIP = ("import type { Lesson } from '../../src/data/library/types'\n\n")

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
    ls_out = [seg(lines(), 'header')]
    for part, _ in PARTS.items():
        with open(os.path.join(WIP, part)) as f:
            body = f.read()
        # strip the wip import line we added at split time
        body = body.replace(IMPORT_FOR_WIP, '', 1) if body.startswith(IMPORT_FOR_WIP.strip('\n')) else body
        ls_out.append(body if body.endswith('\n') else body + '\n')
    ls_out.append(seg(lines(), 'tail'))
    with open(CH, 'w') as f:
        f.write(''.join(ls_out))
    print('assembled', CH, os.path.getsize(CH) // 1024, 'KB')

def pins():
    """Extract each lesson's pin section verbatim into wip spec files."""
    with open(VER) as f:
        v = f.readlines()
    def cut(a, b):
        b = b or len(v)
        return ''.join(v[a-1:b])
    pin_map = {
        'pins-11.txt': (199, 340),   # sectionB -> lesson 1.1 pins
        'pins-12.txt': (568, 679),   # sectionD
        'pins-13.txt': (796, 944),   # sectionF
        'pins-1R.txt': (1136, 1275), # sectionH
        'pins-census.txt': (1275, 1305),  # sectionZ (chapter-level)
    }
    for name, (a, b) in pin_map.items():
        with open(os.path.join(WIP, name), 'w') as f:
            f.write(cut(a, b))
        print(name, 'written')

if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else ''
    if mode == 'split':
        split()
    elif mode == 'assemble':
        assemble()
    elif mode == 'pins':
        pins()
    else:
        print(__doc__)
        sys.exit(1)
