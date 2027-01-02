#!/usr/bin/env python3
"""ELI5 RETROFIT RUN 14 — the database-management-systems split/assemble tool.

DBMS chapters use a MIXED layout:
  ch-01/02/03 (CS-lane authored): PER-LESSON GROUPED — `blocks<N>a/b/c`
    arrays contiguous, then the lesson const, then the next lesson's
    arrays (the canonical order DLD's splitter rebuilt).
  ch-04..07 (exam-gap lane authored): helper consts (`c6A = {...}`, SVG
    `function`s) precede a `lessonDb<N><X>` const whose blocks are INLINE
    in the lesson object.
Both layouts are handled by ONE unit walk: every column-0 `const
blocks…` / `const lesson…` declaration is a unit; every OTHER top-level
region (imports, docblocks, helpers, functions) is a GAP forward-assigned
to the FOLLOWING unit's seat; the trailing `export const chapter<N>` and
everything after it is the TAIL. Reassembly = header + parts (manifest
order) + tail; for the per-lesson-grouped chapters this reproduces the
original layout; TDZ is proven by the assertion that every lesson's own
blocks arrays precede its lesson const.

    python3 scripts/eli5_dms.py split|assemble|bounds <NN>
"""
import sys, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BOOK = os.path.join(ROOT, 'src/data/library/books/computer-science/database-management-systems')
WIPROOT = os.path.join(ROOT, 'docs/research')

RE_BLOCKS = re.compile(r'^(?:export )?const blocks(\w+): Block\[\] = \[$')
RE_LESSON = re.compile(r'^(?:export )?const (lesson\w+): Lesson = \{$')

def chapter(nn):
    return os.path.join(BOOK, f'ch-{nn}.ts')

def wipdir(nn):
    return os.path.join(WIPROOT, f'eli5-dms-ch{nn}-wip')

def unit_end(lines, start, closer):
    for i in range(start + 1, len(lines)):
        if lines[i] == closer:
            return i
    raise SystemExit(f'unit starting line {start+1}: closer {closer!r} not found')

def walk_units(lines):
    """Ordered list of (name, kind, start, end_inclusive)."""
    units = []
    i = 0
    while i < len(lines):
        ln = lines[i]
        m = RE_BLOCKS.match(ln)
        if m:
            end = unit_end(lines, i, ']')
            units.append((m.group(1), 'blocks', i, end))
            i = end + 1
            continue
        m = RE_LESSON.match(ln)
        if m:
            end = unit_end(lines, i, '}')
            units.append((m.group(1), 'lesson', i, end))
            i = end + 1
            continue
        i += 1
    return units

def seat_of_name(name):
    """lesson const name -> seat tag: lesson11->11, lesson3R->3R,
    lessonDb4A->4A, lessonDb7C->7C."""
    stem = name[len('lesson'):]
    if stem.startswith('Db'):
        stem = stem[2:]
    return stem

def split(nn):
    src = chapter(nn)
    text = open(src).read()
    lines = text.split('\n')
    units = walk_units(lines)
    if not units:
        raise SystemExit(f'ch{nn}: no units found')
    lessons = [u for u in units if u[1] == 'lesson']
    if not lessons:
        raise SystemExit(f'ch{nn}: no lesson consts found')
    seat_order = [seat_of_name(l[0]) for l in lessons]
    if len(set(seat_order)) != len(seat_order):
        raise SystemExit(f'ch{nn}: duplicate seats {seat_order}')
    wip = wipdir(nn)
    os.makedirs(wip, exist_ok=True)
    header_end = units[0][2]
    header = '\n'.join(lines[:header_end]) + '\n'
    tail_start = units[-1][3] + 1
    tail = '\n'.join(lines[tail_start:])  # exact file ending
    segs = {seat: [] for seat in seat_order}

    def seat_for_unit(u):
        name, kind, s, e = u
        if kind == 'lesson':
            return seat_of_name(name)
        return re.match(r'^(.+)[abc]$', name).group(1)

    prev_end = header_end - 1
    for (name, kind, s, e) in units:
        seat = seat_for_unit((name, kind, s, e))
        if seat not in segs:
            raise SystemExit(f'ch{nn}: unit {name} maps to unknown seat {seat}')
        if s > prev_end + 1:
            segs[seat].append('\n'.join(lines[prev_end + 1:s]) + '\n')
        segs[seat].append('\n'.join(lines[s:e + 1]) + '\n')
        prev_end = e
    for seat in seat_order:
        if not segs[seat]:
            raise SystemExit(f'ch{nn}: seat {seat} got NO segments')
    with open(os.path.join(wip, 'manifest.txt'), 'w') as f:
        f.write('\n'.join(seat_order) + '\n')
    for seat in seat_order:
        with open(os.path.join(wip, f'part-eli5-dms{seat}.ts'), 'w') as f:
            f.write(''.join(segs[seat]))
    with open(os.path.join(wip, 'header.txt'), 'w') as f:
        f.write(header)
    with open(os.path.join(wip, 'tail.txt'), 'w') as f:
        f.write(tail)
    # structural asserts: unit multiset preserved + TDZ (each lesson's own
    # blocks arrays precede its lesson const) + original-order sanity.
    def unit_names(s):
        return [u[0] for u in walk_units(s.split('\n'))]
    rt = header + ''.join(open(os.path.join(wip, f'part-eli5-dms{seat}.ts')).read() for seat in seat_order) + tail
    rt_names = unit_names(rt)
    if sorted(rt_names) != sorted(unit_names(text)):
        raise SystemExit(f'ch{nn}: UNIT MULTISET MISMATCH — split aborted')
    seen_arrays = set()
    for nm in rt_names:
        if nm.startswith('lesson'):
            stem = seat_of_name(nm)
            for suffix in ('a', 'b', 'c'):
                arr = f'{stem}{suffix}'
                blocks_present = any(n == arr for n in unit_names(text))
                if blocks_present and arr not in seen_arrays:
                    raise SystemExit(f'ch{nn}: TDZ ORDER BREAK — {nm} before {arr}')
        else:
            seen_arrays.add(nm)
    print(f'split done ({len(seat_order)} seats: {" ".join(seat_order)}); '
          f'header {header_end} lines, tail from {tail_start + 1}; structural check green')

def assemble(nn):
    wip = wipdir(nn)
    man = [l.strip() for l in open(os.path.join(wip, 'manifest.txt')) if l.strip()]
    out = open(os.path.join(wip, 'header.txt')).read()
    if not out.endswith('\n'):
        out += '\n'
    for seat in man:
        p = open(os.path.join(wip, f'part-eli5-dms{seat}.ts')).read()
        if not p.endswith('\n'):
            p += '\n'
        out += p
    t = open(os.path.join(wip, 'tail.txt')).read()
    if not t.endswith('\n'):
        t += '\n'
    out += t
    with open(chapter(nn), 'w') as f:
        f.write(out)
    print(f'assembled {chapter(nn)} {len(out) // 1024} KB')

def bounds(nn):
    lines = open(chapter(nn)).read().split('\n')
    units = walk_units(lines)
    for (name, kind, s, e) in units:
        print(f'{name} [{kind}]: lines {s + 1}-{e + 1}')
    seats = [seat_of_name(u[0]) for u in units if u[1] == 'lesson']
    print('seats: ' + ', '.join(seats))

if __name__ == '__main__':
    cmd = sys.argv[1]
    nn = sys.argv[2]
    {'split': split, 'assemble': assemble, 'bounds': bounds}[cmd](nn)
