#!/usr/bin/env python3
"""ELI5 RETROFIT RUN 15 — the algorithms split / assemble tool (generalized).

ALG chapters mix FOUR layouts (per-chapter variants):
  ch01-06: `export const blocks<N><L>: Block[] = [...]` (DLD letter-grouped)
  ch07: same, but a lesson may own a..j arrays, consts sit after their
        lesson's arrays, and a few arrays are DEAD (blocks72d/e/f)
  ch08: lesson 8.1 owns only a+b
  ch09/10: `let blocks<X><L>: Block[]` decl + `blocks<X><L> = [...]`
        assignment, each swarm part wrapped in a FLAT block scope
        (`{ // seat NN part X` ... `}`), and the lesson consts carry
        copy-paste names (lesson01..07 in ch-09 = lessons 9.1..9.7)

CANONICAL ASSEMBLY = header + parts (manifest order) + consts.txt + tail:
  - each PART carries its seat's array units (decl/export/assign) + the
    helper gaps between them, in file order — scopes then open AND close
    inside one part, so every part is brace-balanced on its own;
  - consts.txt carries ALL lesson consts in file order (their bodies are
    the pinned metadata; the orchestrator re-voices objectives tails
    there before assembly);
  - the gap between the last array unit and the first const flows to the
    LAST seat's part (that gap may hold the final scope closer);
  - the census gate proves semantic identity: unit multiset + TDZ (every
    array precedes every lesson const) + col-0 brace balance per section.

WIP: docs/research/eli5-alg-chNN-wip/
  python3 scripts/eli5_alg.py split|assemble|bounds <NN>
"""
import sys, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BOOK = os.path.join(ROOT, 'src/data/library/books/computer-science/algorithms')
WIPROOT = os.path.join(ROOT, 'docs/research')

RE_EXPORT_BLOCKS = re.compile(r'^export const blocks(\w+): Block\[\] = \[$')
RE_ASSIGN_BLOCKS = re.compile(r'^blocks(\w+) = \[$')
RE_DECL_BLOCKS = re.compile(r'^let blocks(\w+): Block\[\]$')
RE_LESSON = re.compile(r'^export const (lesson\w*): Lesson = \{$')
RE_NUMFIELD = re.compile(r"^\s+number:\s*'([0-9.]+[R]?)',\s*$")
RE_ARRREF = re.compile(r'blocks(\w+)')

def chapter(nn):
    return os.path.join(BOOK, f'ch-{nn}.ts')

def wipdir(nn):
    return os.path.join(WIPROOT, f'eli5-alg-ch{nn}-wip')

def unit_end(lines, start, closer):
    for i in range(start + 1, len(lines)):
        if lines[i] == closer:
            return i
    raise SystemExit(f'unit starting line {start+1}: closer {closer!r} not found')

def walk_units(lines):
    """Ordered list of (name, kind, start, end_inclusive). kinds: blocks|decl|lesson."""
    units = []
    i = 0
    while i < len(lines):
        ln = lines[i]
        m = RE_EXPORT_BLOCKS.match(ln) or RE_ASSIGN_BLOCKS.match(ln)
        if m:
            end = unit_end(lines, i, ']')
            units.append((m.group(1), 'blocks', i, end))
            i = end + 1
            continue
        m = RE_DECL_BLOCKS.match(ln)
        if m:
            units.append((m.group(1), 'decl', i, i))
            i += 1
            continue
        m = RE_LESSON.match(ln)
        if m:
            end = unit_end(lines, i, '}')
            units.append((m.group(1), 'lesson', i, end))
            i = end + 1
            continue
        i += 1
    return units

def lesson_seat(body_lines):
    for ln in body_lines:
        m = RE_NUMFIELD.match(ln)
        if m:
            return m.group(1).replace('.', '')
    raise SystemExit('lesson const without a number field: ' + '\n'.join(body_lines[:5]))

def arrays_of(body_lines):
    out = []
    for ln in body_lines:
        for m in RE_ARRREF.finditer(ln):
            if m.group(1) not in out:
                out.append(m.group(1))
    return out

def col0_balance(text):
    b = 0
    for ln in text.split('\n'):
        if ln == '}':
            b -= 1
        elif ln.startswith('{'):
            b += 1
    return b

def split(nn):
    src = chapter(nn)
    text = open(src).read()
    lines = text.split('\n')
    units = walk_units(lines)
    if not units:
        raise SystemExit(f'ch{nn}: no units found')
    lesson_units = [u for u in units if u[1] == 'lesson']
    if not lesson_units:
        raise SystemExit(f'ch{nn}: no lesson consts found')
    seat_of = {}
    for u in lesson_units:
        seat_of[u] = lesson_seat(lines[u[2]:u[3] + 1])
    arr_seat = {}
    for u in lesson_units:
        s = seat_of[u]
        for a in arrays_of(lines[u[2]:u[3] + 1]):
            arr_seat.setdefault(a, s)
    def seat_for_unit(u):
        name, kind = u[0], u[1]
        if kind == 'lesson':
            return seat_of[u]
        if kind == 'decl':
            return arr_seat.get(name) or 'ORPHAN-' + name
        if name in arr_seat:
            return arr_seat[name]
        m = re.match(r'^(\d+)', name)
        if m:
            stem = m.group(1)
            for u2 in lesson_units:
                if seat_of[u2].startswith(stem):
                    return seat_of[u2]
        return seat_of[lesson_units[0]]
    seat_order = []
    for u in lesson_units:
        s = seat_of[u]
        if s not in seat_order:
            seat_order.append(s)
    wip = wipdir(nn)
    os.makedirs(wip, exist_ok=True)
    header_end = units[0][2]
    header = '\n'.join(lines[:header_end]) + '\n'
    tail_start = units[-1][3] + 1
    tail = '\n'.join(lines[tail_start:])
    segs = {seat: [] for seat in seat_order}
    consts_lines = []
    prev_end = header_end - 1
    prev_seat = None
    for u in units:
        name, kind, s, e = u
        if kind == 'lesson':
            # the gap before the FIRST const still belongs to the array
            # section (it may hold the final scope closer); const-to-const
            # gaps ride with the consts
            if s > prev_end + 1:
                gap = '\n'.join(lines[prev_end + 1:s]) + '\n'
                if prev_seat is None:
                    raise SystemExit(f'ch{nn}: const before any array unit')
                if not consts_lines:
                    segs[prev_seat].append(gap)
                else:
                    consts_lines.append(gap)
            consts_lines.append('\n'.join(lines[s:e + 1]) + '\n')
        else:
            seat = seat_for_unit(u)
            if s > prev_end + 1:
                segs[seat].append('\n'.join(lines[prev_end + 1:s]) + '\n')
            segs[seat].append('\n'.join(lines[s:e + 1]) + '\n')
            prev_seat = seat
        prev_end = e
    consts = ''.join(consts_lines)
    # ---- structural asserts on the CANONICAL assembly ----
    rt = header
    for seat in seat_order:
        rt += ''.join(segs[seat])
    rt += consts + tail
    rt_units = walk_units(rt.split('\n'))
    if sorted(u[0] for u in rt_units) != sorted(u[0] for u in units):
        raise SystemExit(f'ch{nn}: UNIT MULTISET MISMATCH — split aborted')
    # TDZ: every lesson const comes after every array unit in the assembly
    last_array = max(i for i, u in enumerate(rt_units) if u[1] != 'lesson')
    first_lesson = min(i for i, u in enumerate(rt_units) if u[1] == 'lesson')
    if first_lesson < last_array:
        raise SystemExit(f'ch{nn}: TDZ ORDER BREAK — const before an array')
    # parse validity is proven by the census gate (bun import) at seat-check
    # time — the real oracle; col-0 brace counts are NOT an invariant here
    # (helper functions legitimately close at column 0).
    with open(os.path.join(wip, 'manifest.txt'), 'w') as f:
        f.write('\n'.join(seat_order) + '\n')
    for seat in seat_order:
        with open(os.path.join(wip, f'part-eli5-alg{seat}.ts'), 'w') as f:
            f.write(''.join(segs[seat]))
    with open(os.path.join(wip, 'consts.txt'), 'w') as f:
        f.write(consts)
    with open(os.path.join(wip, 'header.txt'), 'w') as f:
        f.write(header)
    with open(os.path.join(wip, 'tail.txt'), 'w') as f:
        f.write(tail)
    print(f'split done ({len(seat_order)} seats: {", ".join(seat_order)}; header {header_end} lines, '
          f'consts {len(consts_lines)} units, tail from {tail_start + 1}); structural check green')

def assemble(nn):
    wip = wipdir(nn)
    man = [l.strip() for l in open(os.path.join(wip, 'manifest.txt')) if l.strip()]
    out = open(os.path.join(wip, 'header.txt')).read()
    if not out.endswith('\n'):
        out += '\n'
    for seat in man:
        p = open(os.path.join(wip, f'part-eli5-alg{seat}.ts')).read()
        if not p.endswith('\n'):
            p += '\n'
        out += p
    cpath = os.path.join(wip, 'consts.txt')
    if os.path.exists(cpath):
        c = open(cpath).read()
        if not c.endswith('\n'):
            c += '\n'
        out += c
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
    print('lesson seats: ' + ', '.join(dict.fromkeys(
        lesson_seat(lines[u[2]:u[3] + 1]) for u in units if u[1] == 'lesson')))

if __name__ == '__main__':
    cmd, nn = sys.argv[1], sys.argv[2]
    {'split': split, 'assemble': assemble, 'bounds': bounds}[cmd](nn)
