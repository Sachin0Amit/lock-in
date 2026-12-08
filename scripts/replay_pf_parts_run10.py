#!/usr/bin/env python3
"""RIDER (PHYSICS RUN 10, 2026-12-08): the a36e7c5/replay_fchem1_parts-style
part replay for the physics shelf. The THIN-LINE LAW commit (dd2976e0) and the
small-book overlap-fix commit (9bf35cdb) polished the SHIPPED foundation-physics
chapters (stroke-width remaps 2.6->2.0, label re-homes) but replayed only the
ch.2 part mirrors — ch.1 (all six), ch.4 lesson 6 and ch.5 lesson 1 mirrors went
stale, so verify-pf-ch01 PT1-PT6, verify-pf-ch04 PT6 and verify-pf-ch05 PT1
deep-compares fail. This transplants the shipped lesson blocks (family + export)
verbatim into the stale part files so the JSON deep-compares pass again — the
shipped chapters are the live truth (they passed the chapter verifiers, the
e2e battery and the VLM sweeps); the WIP mirrors follow them.

Usage: python3 scripts/replay_pf_parts_run10.py
"""
import re
from pathlib import Path

REPO = Path('/home/z/my-project/lock-in')
BOOKS = REPO / 'src/data/library/books/physics/foundation-physics'

# (shipped chapter file, [ (export name, part file) ])
TARGETS = [
    ('ch-01.ts', [
        ('lessonPf101', 'part-pf101.ts'),
        ('lessonPf102', 'part-pf102.ts'),
        ('lessonPf103', 'part-pf103.ts'),
        ('lessonPf104', 'part-pf104.ts'),
        ('lessonPf105', 'part-pf105.ts'),
        ('lessonPf1R', 'part-pf1R.ts'),
    ]),
    ('ch-04.ts', [('lessonPf406', 'part-pf406.ts')]),
    ('ch-05.ts', [('lessonPf501', 'part-pf501.ts')]),
]

IMPORT_LINE = "import type { Lesson } from '../../../src/data/library/types'"


def transplant(ch_file: str, pairs: list) -> None:
    src = (BOOKS / ch_file).read_text()
    lines = src.split('\n')

    palette_starts = [i for i, ln in enumerate(lines) if re.match(r'^const c\w+ = \{', ln)]
    export_starts = {}
    for i, ln in enumerate(lines):
        m = re.match(r'^export const (lessonPf\w+): Lesson = \{', ln)
        if m:
            export_starts[m.group(1)] = i
    chapter_export = next(i for i, ln in enumerate(lines) if re.match(r'^export const chapter\w+', ln))

    for export_name, part_name in pairs:
        e = export_starts[export_name]
        fam = max(i for i in palette_starts if i < e)  # this seat's palette const
        # segment boundary: the next palette start AFTER the export, else the chapter export
        later_pals = [i for i in palette_starts if i > e]
        bound = min(later_pals) if later_pals else chapter_export
        seg = '\n'.join(lines[fam:bound]).rstrip('\n')
        assert f'export const {export_name}' in seg, f'{export_name}: export missing from segment'
        assert f'const c' in seg, f'{export_name}: family missing from segment'
        out = IMPORT_LINE + '\n\n' + seg.rstrip() + '\n'
        (REPO / 'docs/research' / wip_dir(ch_file) / part_name).write_text(out)
        print(f'transplanted {part_name} <- {ch_file} lines {fam + 1}..{bound} '
              f'({len(seg.splitlines())} lines, {export_name})')


def wip_dir(ch_file: str) -> str:
    n = ch_file.split('-')[1].split('.')[0]
    return f'pf-ch{n.zfill(2)}-wip'


for ch_file, pairs in TARGETS:
    transplant(ch_file, pairs)
print('replay_pf_parts_run10: done')
