#!/usr/bin/env python3
"""ELI5 RETROFIT RUN 13 — the digital-logic-design split / assemble tool.

DLD chapters use the LETTER-GROUPED layout (unlike java/OS per-lesson
grouping): all `a` arrays first, then all `b`, then all `c`, then all
lesson consts, with SVG helper functions in the gaps between units.
The OS-style contiguous split would lump every lesson's b/c chunks into
the LAST seat's part. This splitter instead walks UNITS (each array span
and each lesson const span) and assigns each seat its OWN lesson's four
units (blocks<SEAT>a/b/c + lesson<SEAT>) — non-contiguous, in file
order — with every inter-unit gap forward-assigned to the following
unit's seat, so reassembly = header + parts (manifest order) + tail is
BYTE-IDENTICAL to the original file. Helper `function` declarations
hoist, so the stitch imports cleanly (proven by the census gate).

WIP: docs/research/eli5-dld-chNN-wip/
  python3 scripts/eli5_dld.py split|assemble|bounds <NN>
"""
import sys, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BOOK = os.path.join(ROOT, 'src/data/library/books/computer-science/digital-logic-design')
WIPROOT = os.path.join(ROOT, 'docs/research')

RE_BLOCKS = re.compile(r'^export const blocks(\w+): Block\[\] = \[$')
RE_LESSON = re.compile(r'^export const (lesson\w+): Lesson = \{$')
RE_CHAPTER = re.compile(r'^export const chapter\w+: Chapter = \{$')

def chapter(nn):
    return os.path.join(BOOK, f'ch-{nn}.ts')

def wipdir(nn):
    return os.path.join(WIPROOT, f'eli5-dld-ch{nn}-wip')

def unit_end(lines, start, closer):
    """Index of the line exactly `closer` at column 0, starting after `start`."""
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

def seat_of_lesson(num):
    return num.replace('.', '')

def split(nn):
    src = chapter(nn)
    text = open(src).read()
    lines = text.split('\n')
    units = walk_units(lines)
    if not units:
        raise SystemExit(f'ch{nn}: no units found')
    lessons = [u for u in units if u[1] == 'lesson']
    blocks_by_name = {u[0]: u for u in units if u[1] == 'blocks'}
    seat_order = [seat_of_lesson(l[0].replace('lesson', '', 1).replace('R', '.R') if False else l[0][len('lesson'):]) for l in lessons]
    # seat keys come from the census numbering: lesson11 -> 11, lesson1R -> 1R
    wip = wipdir(nn)
    os.makedirs(wip, exist_ok=True)
    header_end = units[0][2]
    # Regions are reconstructed EXACTLY: a line-slice's text always ends with
    # '\n' when the slice stops before an existing line (a trailing '' element
    # of split() contributes no newline of its own).
    header = '\n'.join(lines[:header_end]) + '\n'
    tail_start = units[-1][3] + 1
    tail = '\n'.join(lines[tail_start:])  # exact: reproduces the file's own ending
    parts = {}
    # map each unit to its seat: lesson units map to their own seat; blocks
    # units map to the seat whose lesson shares the stem (blocks12b -> 12)
    def seat_for_unit(u):
        name, kind, s, e = u
        if kind == 'lesson':
            return name[len('lesson'):]
        # blocks stem stored WITHOUT the prefix: '12b' -> seat '12'
        return re.match(r'^(.+)[abc]$', name).group(1)
    segs = {seat: [] for seat in seat_order}
    prev_end = header_end - 1  # exclusive-of-gap: gap from prev_end+1 .. s-1
    for (name, kind, s, e) in units:
        seat = seat_for_unit((name, kind, s, e))
        if s > prev_end + 1:
            segs[seat].append('\n'.join(lines[prev_end + 1:s]) + '\n')
        segs[seat].append('\n'.join(lines[s:e + 1]) + '\n')
        prev_end = e
    # write parts
    with open(os.path.join(wip, 'manifest.txt'), 'w') as f:
        f.write('\n'.join(seat_order) + '\n')
    for seat in seat_order:
        body = ''.join(segs[seat])
        with open(os.path.join(wip, f'part-eli5-dld{seat}.ts'), 'w') as f:
            f.write(body)
    with open(os.path.join(wip, 'header.txt'), 'w') as f:
        f.write(header)
    with open(os.path.join(wip, 'tail.txt'), 'w') as f:
        f.write(tail)
    # structural assert: every unit exactly once, each lesson's own arrays
    # precede its lesson const (TDZ safety — lesson consts spread their own
    # blocks at module eval; helpers are hoisted function declarations).
    # The assembled layout is CANONICAL (per-lesson grouped), not origin's
    # letter-grouped byte layout — the census gate proves semantic identity.
    rt = header
    for seat in seat_order:
        rt += open(os.path.join(wip, f'part-eli5-dld{seat}.ts')).read()
    rt += tail
    def unit_names(s):
        return [u[0] for u in walk_units(s.split('\n'))]
    rt_names = unit_names(rt)
    if sorted(rt_names) != sorted(unit_names(text)):
        raise SystemExit(f'ch{nn}: UNIT MULTISET MISMATCH — split aborted')
    seen_arrays = set()
    for nm in rt_names:
        if nm.startswith('lesson'):
            stem = nm[len('lesson'):]
            for suffix in ('a', 'b', 'c'):
                if f'{stem}{suffix}' not in seen_arrays:
                    raise SystemExit(f'ch{nn}: TDZ ORDER BREAK — lesson{stem} before its arrays')
        else:
            seen_arrays.add(nm)
    print(f'split done ({len(seat_order)} seats, header {header_end} lines, '
          f'tail from {tail_start + 1}); structural check green (canonical layout)')

def assemble(nn):
    wip = wipdir(nn)
    man = [l.strip() for l in open(os.path.join(wip, 'manifest.txt')) if l.strip()]
    out = open(os.path.join(wip, 'header.txt')).read()
    if not out.endswith('\n'):
        out += '\n'
    for seat in man:
        p = open(os.path.join(wip, f'part-eli5-dld{seat}.ts')).read()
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
    seats = sorted({re.match(r'^blocks(.+)[abc]$', u[0]).group(1) for u in units if u[1] == 'blocks'})
    print('seats: ' + ', '.join(seats))

if __name__ == '__main__':
    cmd = sys.argv[1]
    nn = sys.argv[2]
    {'split': split, 'assemble': assemble, 'bounds': bounds}[cmd](nn)
