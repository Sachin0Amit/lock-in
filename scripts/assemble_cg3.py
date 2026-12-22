#!/usr/bin/env python3
"""assemble_cg3.py — the MATHS LANE RUN 156 assembler for the LockIn Library.

CLOSES COORDINATE GEOMETRY (mathematics shelf, book 6) chapter 3
'Pair of Straight Lines' COMPLETE: builds ch-03.ts from the three merged
wip parts (pins pin_check_cg3.py 77/77 with the corrected E1; bodies
orchestrator-integrated after the wave deaths), swaps book.ts's planned
ch.3 object for the shipped chapter3.

  JOB 1  build src/.../mathematics/coordinate-geometry/ch-03.ts (three lessons + chapter export)
  JOB 2  swap book.ts chapter3 (planned object -> shipped chapter)

Run:  cd /home/z/my-project && python3 scripts/assemble_cg3.py
"""

import os
import re

ROOT = "/home/z/my-project"
CG = os.path.join(ROOT, "src/data/library/books/mathematics/coordinate-geometry")
WIP = os.path.join(ROOT, "docs/research/cg-ch03-wip")
CH03 = os.path.join(CG, "ch-03.ts")
BOOK = os.path.join(CG, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-cg301.ts", "part-cg302.ts", "part-cg303.ts"]
LESSONS = ["lessonCg301", "lessonCg302", "lessonCg303"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


SUMMARY = (
    "Two lines in one equation: the general second-degree equation that factors, "
    "the pair condition and its honest degenerate readings, the angle between the "
    "pair read straight from the coefficients, the combined equation of the angle "
    "bisectors with its equidistance certificate, and homogenization — the craft "
    "of pairing a curve with a pair of lines through the origin. A short, sharp "
    "chapter that arms the conic chapters ahead."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Coordinate Geometry — chapter 3 "Pair of Straight Lines" (OPENED + CLOSED
 * COMPLETE by the MATHS LANE RUN 155 + 156, 2026-12-21/23 — the whole chapter
 * as a three-seat authoring swarm, one lesson per seat, per
 * docs/project/RUN_PROTOCOL.md's WHOLE-CHAPTER CADENCE).
 *
 * The three seats: 3.1 'One Equation, Two Lines' (cg301 — the pair condition
 * abc+2fgh-af^2-bg^2-ch^2 with the necessary-not-sufficient caution, the two
 * splitting methods, the crossing and its partial-derivative shortcut, the
 * parallel band, key 20441); 3.2 'Angle Bisectors of a Pair' (cg302 — the
 * slope census, the angle formula, the parallel/perpendicular one-glance
 * tests, the bisector equation h(x^2-y^2)=(a-b)xy with its equidistance
 * certificate, the bisector-of-bisectors and the mutually-bisecting pq=-1,
 * key 43114); 3.3 'Homogenization: Curves through the Origin' (cg303 — the
 * OA-OB construction, the substitution machine, the perpendicularity
 * condition r^2(l^2+m^2)=2n^2, the honest miss case with the CORRECTED
 * curve 5x^2+5y^2+10x+10y-8=0, the chapter synthesis, key 40233).
 *
 * THE PIN REGISTER: scripts/pin_check_cg3.py (77/77 GREEN, re-run this fire;
 * the E1 miss-case pin CORRECTED this run — the original pinned curve had
 * its centre ON the pinned line, the seat-3 agent caught it, the corrected
 * curve 5x^2+5y^2+10x+10y-8=0 ships with the same homogenized pair and the
 * same h^2-ab = -55/4 verdict). Keys 20441/43114/40233 probed FREE vs the
 * live library census at RUN 155 (the honest repeated-digit class).
 *
 * Reference ground (v9.2 amendment 9 — books AND internet, SOURCE_LOG
 * cg-ch03-cengage-m3-03 + cg-ch03-web-ground): the Cengage M3-03 module
 * (whole vision-extracted at RUN 155, book misprints flagged), the internet
 * syllabus ground, the sibling ch.1/ch.2 cross-refs.
 *
 * The assembler keeps each seat's prefixed helpers (cg301..cg303) and its
 * own palette consts (cg301C..cg303C); the shipped lesson objects are
 * byte-pass-through from the merged parts. Equation tags partitioned per
 * seat: cg301 (3.1)-(3.10), cg302 (3.11)-(3.20), cg303 (3.21)-(3.30).
 */


/* ------------------------------------------------------------------ */
/* seat 1 palette + font (the DLD slate family, per BOOK_FORMAT)        */
/* ------------------------------------------------------------------ */
"""

CHAPTER_TAIL = """
export const chapter3: Chapter = {
  number: 3,
  slug: 'pair-of-straight-lines',
  title: 'Pair of Straight Lines',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonCg301, lessonCg302, lessonCg303],
}
""" % SUMMARY


def build_ch03() -> str:
    preambles = []
    bodies = []
    for part, lesson in zip(PARTS, LESSONS):
        text = strip_import(READ(os.path.join(WIP, part)))
        m = re.search(r"^export const %s: Lesson" % lesson, text, flags=re.M)
        assert m, f"lesson export not found in {part}"
        preamble = text[: m.start()]
        body = text[m.start():].rstrip() + "\n"
        for name in re.findall(r"^const ([A-Za-z0-9_]+)", preamble, flags=re.M):
            assert name not in SEEN, f"duplicate const {name} in {part}"
            SEEN.add(name)
        preambles.append(preamble.rstrip() + "\n\n")
        bodies.append(body + "\n")
    out = [CHAPTER_HEAD]
    out.extend(preambles)
    out.extend(bodies)
    out.append(CHAPTER_TAIL)
    return "".join(out)


def swap_book() -> None:
    book = READ(BOOK)
    if "import { chapter3 } from './ch-03'" not in book:
        book = book.replace(
            "import { chapter2 } from './ch-02'",
            "import { chapter2 } from './ch-02'\nimport { chapter3 } from './ch-03'",
            1,
        )
    if "  chapter3,\n" not in book:
        m = re.search(r"  \{\n    number: 3,\n    slug: 'pair-of-straight-lines',.*?\n  \},\n", book, flags=re.S)
        assert m, "planned ch.3 object not found in book.ts"
        book = book[: m.start()] + "  chapter3,\n" + book[m.end():]
    book = book.replace(
        " * STATUS: IN-PROGRESS (maths lane RUNS 148-152, 2026-12-08/09-11) — ch.1 'The",
        " * STATUS: IN-PROGRESS (maths lane RUNS 148-156, 2026-12-08/09-23) — ch.3 'Pair",
    )
    WRITE(BOOK, book)


def main() -> None:
    ch = build_ch03()
    WRITE(CH03, ch)
    print(f"ch-03.ts written: {len(ch)} chars, {len(PARTS)} lessons, {len(SEEN)} helper consts")
    swap_book()
    print("book.ts swapped: ch.3 -> complete (import + planned object replaced)")


if __name__ == "__main__":
    main()
