#!/usr/bin/env python3
"""ELI5 RETROFIT RUN 9 — the operating-systems split / assemble tool
(the eli5_ds.py pattern, java twin for the blocks-array chapter layout:
blocks live in `export const blocksXXa/b/c` arrays ABOVE the tiny
`export const lessonXX` consts, then the chapter const).

Layout of a java chapter file:
  [header: import + doc comment]
  [blocksXXa/b/c arrays per lesson, in lesson order]
  [// --- separator --- Lesson X.X export comment] [export const lessonXX]
  ... more lesson consts ...
  [// --- separator --- Chapter N export] [export const chapterN + end]

Each seat's part file carries: the lesson's BLOCKS span + the LESSON const
(its separator included), split by the marker line. The assembler
re-orders byte-exact: header + all blocks spans + all lesson spans + tail.

WIP: docs/research/eli5-os-chNN-wip/
  python3 scripts/eli5_jav.py split|assemble|bounds <NN>
"""
import sys, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BOOK = os.path.join(ROOT, 'src/data/library/books/computer-science/operating-systems')
WIPROOT = os.path.join(ROOT, 'docs/research')

IMPORT_FOR_WIP = "import type { Block, Lesson } from '../../src/data/library/types'\n"
MARKER = "/* __ELI5_OS_LESSON_CONST_SPLIT__ */"

def chapter(nn):
    return os.path.join(BOOK, f'ch-{nn}.ts')

def wipdir(nn):
    return os.path.join(WIPROOT, f'eli5-os-ch{nn}-wip')

RE_BLOCKS = re.compile(r'^export const blocks(\w+)([abc]): Block\[\] = \[$')
RE_LESSON = re.compile(r'^export const (lesson\w+): Lesson = \{$')
RE_CHAPTER = re.compile(r'^export const chapter\w+: Chapter = \{$')
RE_SEP_DASH = re.compile(r'^// -{10,}$')

def sep_begin(ls, target):
    """First line of the contiguous comment separator run immediately above
    `target` (blank lines BETWEEN the comment run and target stay in the sep;
    blank lines ABOVE the comment run belong to the previous span)."""
    i = target - 1
    while i >= 0 and ls[i].strip() == '':
        i -= 1
    end = i  # last comment line of the run
    while i >= 0 and (ls[i].lstrip().startswith('//')):
        i -= 1
    first = i + 1
    if first > end:
        # no comment run — sep starts at the first blank above target
        j = target - 1
        while j >= 0 and ls[j].strip() == '':
            j -= 1
        first = j + 1
        if first == target:
            first = target
    return first

def bounds(nn):
    ls = open(chapter(nn)).readlines()
    blocks_starts = []   # (seat, line_idx of blocksXXa)
    lesson_starts = []   # (lesson_name, line_idx of export const lessonXX)
    chap_idx = None
    for i, l in enumerate(ls):
        m = RE_BLOCKS.match(l)
        if m and m.group(2) == 'a':
            blocks_starts.append((m.group(1), i))
        m = RE_LESSON.match(l)
        if m:
            lesson_starts.append((m.group(1), i))
        if RE_CHAPTER.match(l):
            chap_idx = i
    if not blocks_starts or not lesson_starts or chap_idx is None:
        raise SystemExit('layout parse failed: blocks=%d lessons=%d chapter=%s'
                         % (len(blocks_starts), len(lesson_starts), chap_idx))
    first_blocks = blocks_starts[0][1]
    chap_sep = sep_begin(ls, chap_idx)
    header = (0, first_blocks - 1)
    tail = (chap_sep, len(ls) - 1)
    seats = []
    for k, (seat_tag, bstart) in enumerate(blocks_starts):
        if k + 1 < len(blocks_starts):
            bend = blocks_starts[k + 1][1] - 1
        else:
            bend = sep_begin(ls, lesson_starts[0][1]) - 1
        lname = lesson_starts[k][0] if k < len(lesson_starts) else None
        lstart = lesson_starts[k][1]
        lsep = sep_begin(ls, lstart)
        if k + 1 < len(lesson_starts):
            lend = sep_begin(ls, lesson_starts[k + 1][1]) - 1
        else:
            lend = chap_sep - 1
        seats.append((seat_tag, lname, (bstart, bend), (lsep, lend)))
    return header, seats, tail, len(ls)

def split(nn):
    os.makedirs(wipdir(nn), exist_ok=True)
    ls = open(chapter(nn)).readlines()
    header, seats, tail, n = bounds(nn)
    with open(os.path.join(wipdir(nn), 'header.txt'), 'w') as f:
        f.writelines(ls[header[0]:header[1] + 1])
    with open(os.path.join(wipdir(nn), 'tail.txt'), 'w') as f:
        f.writelines(ls[tail[0]:tail[1] + 1])
    manifest = []
    for (seat_tag, lname, bs, lg) in seats:
        body = IMPORT_FOR_WIP
        body += ''.join(ls[bs[0]:bs[1] + 1])
        if not body.endswith('\n'):
            body += '\n'
        body += MARKER + '\n'
        body += ''.join(ls[lg[0]:lg[1] + 1])
        fn = f'part-eli5-os{seat_tag}.ts'
        with open(os.path.join(wipdir(nn), fn), 'w') as f:
            f.write(body)
        manifest.append((fn, seat_tag, lname,
                         f'blocks {bs[0] + 1}-{bs[1] + 1}, lesson {lg[0] + 1}-{lg[1] + 1}',
                         len(body) // 1024))
        print(f'{fn}: {manifest[-1][3]}, {manifest[-1][4]}KB')
    with open(os.path.join(wipdir(nn), 'manifest.txt'), 'w') as f:
        for t in manifest:
            f.write(' '.join(str(x) for x in t) + '\n')
    print(f'split done ({len(seats)} seats, header {header[1] + 1} lines, tail from {tail[0] + 1})')

def assemble(nn):
    W = wipdir(nn)
    out = []
    with open(os.path.join(W, 'header.txt')) as f:
        h = f.read()
    out.append(h if h.endswith('\n') else h + '\n')
    man = [l.split()[0] for l in open(os.path.join(W, 'manifest.txt')) if l.strip()]
    blocks_segs = []
    lesson_segs = []
    for part in man:
        with open(os.path.join(W, part)) as f:
            body = f.read()
        if body.startswith(IMPORT_FOR_WIP):
            body = body[len(IMPORT_FOR_WIP):]
        if MARKER not in body:
            raise SystemExit(f'{part}: marker missing — corrupt part')
        bseg, lseg = body.split(MARKER, 1)
        # bseg keeps its exact trailing newlines (span boundary blank lines);
        # lseg loses exactly the ONE newline that terminated the marker line
        if lseg.startswith('\n'):
            lseg = lseg[1:]
        if not bseg.endswith('\n'):
            bseg += '\n'
        if not lseg.endswith('\n'):
            lseg += '\n'
        blocks_segs.append(bseg)
        lesson_segs.append(lseg)
    out.extend(blocks_segs)
    out.extend(lesson_segs)
    with open(os.path.join(W, 'tail.txt')) as f:
        t = f.read()
    out.append(t if t.endswith('\n') else t + '\n')
    chp = chapter(nn)
    with open(chp, 'w') as f:
        f.write(''.join(out))
    print('assembled', chp, os.path.getsize(chp) // 1024, 'KB')

if __name__ == '__main__':
    if len(sys.argv) < 3 or sys.argv[1] not in ('split', 'assemble', 'bounds') or sys.argv[2] not in [f'{i:02d}' for i in range(1, 11)]:
        print('usage: eli5_jav.py split|assemble|bounds <NN 01-09>'); sys.exit(1)
    if sys.argv[1] == 'split':
        split(sys.argv[2])
    elif sys.argv[1] == 'assemble':
        assemble(sys.argv[2])
    else:
        header, seats, tail, n = bounds(sys.argv[2])
        print('header lines:', header[0] + 1, '-', header[1] + 1)
        for (tag, lname, bs, lg) in seats:
            print(f'seat {tag} ({lname}): blocks {bs[0] + 1}-{bs[1] + 1}, lesson {lg[0] + 1}-{lg[1] + 1}')
        print('tail:', tail[0] + 1, '-', tail[1] + 1)
