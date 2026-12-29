#!/usr/bin/env python3
"""ELI5 RETROFIT RUN 7 — the data-structures generic split / assemble tool
(the eli5_cf06.py pattern, generalized marker-based for all 9 chapters).
Parts carry `export const lessonX` so the seats' word counter can import the
lesson; the assembler strips it back byte-exact.
WIP: docs/research/eli5-ds-chNN-wip/

python3 scripts/eli5_ds.py split|assemble|bounds <NN>
"""
import sys, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BOOK = os.path.join(ROOT, 'src/data/library/books/computer-science/data-structures')
WIPROOT = os.path.join(ROOT, 'docs/research')

IMPORT_FOR_WIP = "import type { Lesson } from '../../src/data/library/types'\n"

def chapter(nn):
    return os.path.join(BOOK, f'ch-{nn}.ts')

def wipdir(nn):
    return os.path.join(WIPROOT, f'eli5-ds-ch{nn}-wip')

MARK = re.compile(r'^const (lesson\w+): Lesson = \{')

def scan_markers(ls):
    """Return [(lesson_name, start_line_idx, end_line_idx_inclusive)] with the
    lesson OBJECT span (brace-depth scan), in file order."""
    out = []
    i = 0
    while i < len(ls):
        m = MARK.match(ls[i])
        if m:
            name = m.group(1)
            depth = 0
            j = i
            while j < len(ls):
                line = ls[j]
                depth += line.count('{') - line.count('}')
                if depth == 0 and j > i:
                    break
                j += 1
            out.append((name, i, j))
            i = j + 1
        else:
            i += 1
    return out

def header_end(ls):
    """First part starts right after the top file doc comment (the first
    */ line after an import); imports+doc stay in the header."""
    seen_import = False
    for i, l in enumerate(ls):
        if l.startswith('import '):
            seen_import = True
        if seen_import and l.strip() == '*/':
            j = i + 1
            while j < len(ls) and ls[j].strip() == '':
                j += 1
            return j
    return 0

def bounds(nn):
    ls = open(chapter(nn)).readlines()
    marks = scan_markers(ls)
    he = header_end(ls)
    parts = []
    prev_end = None
    for (name, s, e) in marks:
        start = he if prev_end is None else prev_end + 1
        parts.append((name, start, e))
        prev_end = e
    tail_start = prev_end + 1 if marks else he
    return he, parts, tail_start, len(ls)

def split(nn):
    os.makedirs(wipdir(nn), exist_ok=True)
    ls = open(chapter(nn)).readlines()
    he, parts, tail_start, n = bounds(nn)
    with open(os.path.join(wipdir(nn), 'header.txt'), 'w') as f:
        f.writelines(ls[:he])
    with open(os.path.join(wipdir(nn), 'tail.txt'), 'w') as f:
        f.writelines(ls[tail_start:])
    manifest = []
    for (name, s, e) in parts:
        seg = ''.join(ls[s:e + 1])
        # parts carry an export so the seats' word counter can import the lesson;
        # the assembler strips it back byte-exact
        seg = re.sub(r'^const (lesson\w+): Lesson', r'export const \1: Lesson', seg, flags=re.M)
        body = IMPORT_FOR_WIP + seg
        seat = name.replace('lesson', '')
        fn = f'part-eli5-ds{seat}.ts'
        with open(os.path.join(wipdir(nn), fn), 'w') as f:
            f.write(body)
        manifest.append((fn, f'lines {s + 1}-{e + 1}', len(body) // 1024))
        print(f'{fn}: lines {s + 1}-{e + 1}, {len(body) // 1024}KB')
    with open(os.path.join(wipdir(nn), 'manifest.txt'), 'w') as f:
        for t in manifest:
            f.write(' '.join(str(x) for x in t) + '\n')
    print(f'split done ({len(parts)} parts, header {he} lines, tail from {tail_start + 1})')

def assemble(nn):
    W = wipdir(nn)
    out = []
    with open(os.path.join(W, 'header.txt')) as f:
        h = f.read()
    out.append(h if h.endswith('\n') else h + '\n')
    man = [l.split()[0] for l in open(os.path.join(W, 'manifest.txt')) if l.strip()]
    for part in man:
        with open(os.path.join(W, part)) as f:
            body = f.read()
        if body.startswith(IMPORT_FOR_WIP):
            body = body[len(IMPORT_FOR_WIP):]
        body = re.sub(r'^export const (lesson\w+): Lesson', r'const \1: Lesson', body, flags=re.M)
        out.append(body if body.endswith('\n') else body + '\n')
    with open(os.path.join(W, 'tail.txt')) as f:
        t = f.read()
    out.append(t if t.endswith('\n') else t + '\n')
    chp = chapter(nn)
    with open(chp, 'w') as f:
        f.write(''.join(out))
    print('assembled', chp, os.path.getsize(chp) // 1024, 'KB')

if __name__ == '__main__':
    if len(sys.argv) < 3 or sys.argv[1] not in ('split', 'assemble', 'bounds') or sys.argv[2] not in [f'0{i}' for i in range(1, 10)]:
        print('usage: eli5_ds.py split|assemble|bounds <NN 01-09>'); sys.exit(1)
    if sys.argv[1] == 'split':
        split(sys.argv[2])
    elif sys.argv[1] == 'assemble':
        assemble(sys.argv[2])
    else:
        he, parts, ts, n = bounds(sys.argv[2])
        print('header lines:', he)
        for (name, s, e) in parts:
            print(f'{name}: {s + 1}-{e + 1}')
        print('tail:', ts + 1, '-', n)
