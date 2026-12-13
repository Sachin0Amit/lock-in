#!/usr/bin/env python3
# assemble_run150.py — the maths RUN 152 assembler for COORDINATE GEOMETRY
# ch.2 'Straight Lines': the five staged seats (cg201..cg205) inlined into
# ch-02.ts + the book.ts chapter2 swap (planned object -> shipped import).
# Run: python3 scripts/assemble_run150.py   (idempotent; verifies output)
import re, os, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
WIP = f'{ROOT}/docs/research/cg-ch02-wip'
CHDIR = f'{ROOT}/src/data/library/books/mathematics/coordinate-geometry'
PARTS = ['part-cg201.ts', 'part-cg202.ts', 'part-cg203.ts', 'part-cg204.ts', 'part-cg205.ts']
EXPORTS = ['lessonCg201', 'lessonCg202', 'lessonCg203', 'lessonCg204', 'lessonCg205']

HEADER = '''import type { Chapter, Lesson } from '../../../types'

/**
 * Coordinate Geometry — chapter 2 "Straight Lines" (OPENED + CLOSED COMPLETE
 * by the MATHS LANE RUNS 150-152, 2026-12-10/11 — the whole chapter as a
 * five-seat authoring swarm, one lesson per seat, per
 * docs/project/RUN_PROTOCOL.md's WHOLE-CHAPTER CADENCE).
 *
 * The five seats: 2.1 'Slope and the Forms of a Line's Equation' (cg201 —
 * 11,127 words, six forms of the 3-4-5 spine line L: 3x + 4y - 12 = 0, key
 * 32042 after the RUN 151 re-key); 2.2 'Angles, Distances and Concurrency'
 * (cg202 — 13,371 words, the angle machine, the distance drop derived by
 * the two-area computation, the foot/image lambda-walk, the sign census,
 * the concurrency determinant, the amplitude band, key 42321 after the
 * RUN 153 re-key); 2.3 'The
 * Family of Lines' (cg203 — 13,980 words, the pencil L1 + lambda L2 through
 * I(3/5, 8/5), fixed-point extraction, the centroid identity, the farthest/
 * nearest sweep, the lambda-solver, ORCHESTRATOR-WRITTEN at RUN 152 after
 * nine empty agent deaths, key 40113 — the RUN 151 re-keyed reserve);
 * 2.4 'Shifting the Axes: Transformation to Origin' (cg204 — 14,796 words,
 * the translation machine, the shifted line, the invariants census, key
 * 43104); 2.5 'Rotation of Axes and the Invariants' (cg205 — 12,018 words,
 * the rotation pair, the invariants census, the cross-term honesty, the
 * chapter synthesis, key 43121).
 *
 * Quiz keys re-keyed at RUN 151 (2026-12-11) FIRST-SHIPPED-STANDS after the
 * exam-gap lane's statistics ch.3 shipped the original four tuples, and
 * 2.2 re-keyed AGAIN at RUN 153 (2026-12-13) FIRST-SHIPPED-STANDS after the
 * cs lane's data-structures B-trees lesson shipped 42311: this chapter now
 * carries 32042 / 42321 / 40113 / 43104 / 43121, all verified
 * library-free against the merged census, pairwise distinct. Harnesses at
 * close: v-cg151.ts 93/93 + v-cg204.ts 41/41 + v-cg203.ts 80/80 = 214/214.
 * Chapters 3-13 planned (ch.3 'Pair of Straight Lines' next per the
 * pointer). Lesson ids use the cg- prefix.
 */

'''

def main():
    bodies = []
    for part in PARTS:
        src = open(f'{WIP}/{part}').read()
        lines = src.split('\n')
        # drop the leading type import (ch-02 carries the single import)
        assert lines[0].startswith('import type { Lesson }'), part
        body = '\n'.join(lines[1:]).strip()
        # rewrite any absolute type references (none expected in the bodies)
        body = body.replace("from '../../../src/data/library/types'", "from '../../../types'")
        bodies.append(body)

    chapter = (
        HEADER
        + '\n\n'.join(bodies)
        + '\n\n'
        + '''export const chapter2: Chapter = {
  number: 2,
  slug: 'straight-lines',
  title: 'Straight Lines',
  summary:
    'The line algebraically owned: slope and its readings, every standard form of the equation (slope-intercept, point-slope, two-point, intercept, normal), the angle between two lines, concurrency conditions, the distance of a point from a line, the family of lines through an intersection, and the shifting of axes. The JEE workhorse chapter — built with every formula derived from the two foundations: slope and the distance formula.',
  status: 'complete',
  lessons: [lessonCg201, lessonCg202, lessonCg203, lessonCg204, lessonCg205],
}
'''
    )
    out = f'{CHDIR}/ch-02.ts'
    with open(out, 'w') as f:
        f.write(chapter)
    print(f'wrote {out}: {len(chapter)} bytes')

    # ---- the book.ts swap ----
    bpath = f'{CHDIR}/book.ts'
    book = open(bpath).read()
    # 1) the import
    if "import { chapter2 } from './ch-02'" not in book:
        book = book.replace(
            "import { chapter1 } from './ch-01'",
            "import { chapter1 } from './ch-01'\nimport { chapter2 } from './ch-02'",
        )
    # 2) the planned chapter2 object -> the shipped import (idempotent: the
    #    shipped swap from RUN 152 may already be in place)
    if '  chapter2,\n' not in book:
        m = re.search(r'  \{\n    number: 2,\n    slug: \'straight-lines\'.*?\n  \},\n', book, re.S)
        assert m, 'planned chapter2 object not found'
        book = book[:m.start()] + '  chapter2,\n' + book[m.end():]
    # 3) the STATUS comment refresh
    book = book.replace(
        " * STATUS: IN-PROGRESS (maths lane RUNS 148 + 149, 2026-12-08/09) — ch.1 'The\n * Coordinate System and the Locus Idea' COMPLETE (6/6 lessons, the whole-chapter\n * swarm). Chapters 2-13 planned.",
        " * STATUS: IN-PROGRESS (maths lane RUNS 148-152, 2026-12-08/09-11) — ch.1 'The\n * Coordinate System and the Locus Idea' COMPLETE (6/6) and ch.2 'Straight Lines'\n * COMPLETE (5/5, RUNS 150-152). Chapters 3-13 planned.",
    )
    with open(bpath, 'w') as f:
        f.write(book)
    print(f'wrote {bpath}')
    # verify swap
    assert "import { chapter2 } from './ch-02'" in open(bpath).read()
    assert '  chapter2,' in open(bpath).read()
    print('book.ts swap verified')

if __name__ == '__main__':
    main()
