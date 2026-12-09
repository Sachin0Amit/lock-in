#!/usr/bin/env python3
"""assemble_run148.py — the MATHS LANE RUN 148/149 assembler for the LockIn Library.

CLOSES COORDINATE GEOMETRY (mathematics shelf, book 6) chapter 1
'The Coordinate System and the Locus Idea' COMPLETE: builds ch-01.ts from the
six wip parts (all engines green: pin_check_cg148.py 106/106; harnesses
v-cg101+v-cg105 26/26, v-cg102 40/40, v-cg103+v-cg104 54/54, v-cg106 38/38),
swaps book.ts's planned ch.1 object for the shipped chapter1, and flips the
book STATUS planned -> in-progress.

  JOB 1  build src/.../mathematics/coordinate-geometry/ch-01.ts (six lessons + chapter export)
  JOB 2  swap book.ts chapter1 + flip STATUS planned -> in-progress

Run:  cd /home/z/my-project && python3 scripts/assemble_run148.py
"""

import os
import re

ROOT = "/home/z/my-project"
CG = os.path.join(ROOT, "src/data/library/books/mathematics/coordinate-geometry")
WIP = os.path.join(ROOT, "docs/research/cg-ch01-wip")
CH01 = os.path.join(CG, "ch-01.ts")
BOOK = os.path.join(CG, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = [
    "part-cg101.ts",
    "part-cg102.ts",
    "part-cg103.ts",
    "part-cg104.ts",
    "part-cg105.ts",
    "part-cg106.ts",
]
LESSONS = [
    "lessonCg101",
    "lessonCg102",
    "lessonCg103",
    "lessonCg104",
    "lessonCg105",
    "lessonCg106",
]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


SUMMARY = (
    "Elementary Algebra\u2019s graphs become a precise instrument: the rectangular axes, "
    "transformation of axes, the distance formula and the area of a polygon, the section "
    "formula (internal and external), the centres of a triangle (centroid, circumcentre, "
    "orthocentre, incentre, excentres), slope, polar coordinates, and the locus — the curve "
    "as the set of points that satisfy a condition, its equation found by elimination. Every "
    "formula proved, not quoted; Geometry\u2019s figures now carry addresses. The section "
    "formula priced once for internal division and once for external — the one machine behind "
    "every centre-of-gravity and ratio-point problem."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Coordinate Geometry — chapter 1 "The Coordinate System and the Locus Idea"
 * (OPENED + CLOSED COMPLETE by the MATHS LANE RUNS 148 + 149, 2026-12-08/09 —
 * the whole chapter as a six-seat authoring swarm, one lesson per seat, per
 * docs/project/RUN_PROTOCOL.md's WHOLE-CHAPTER CADENCE).
 *
 * The six seats: 1.1 'Axes, Quadrants and the Address of a Point' (cg101 —
 * 12,640 words, the quadrant sign census, reflections, the 5-12-13 origin
 * witness, the oblique-frame comparison, key 43010); 1.2 'Distance, Section
 * and the Area of a Polygon' (cg102 — 14,941 words, the distance formula
 * proved, internal/external division as the two fold sections, the shoelace
 * by trapeziums, Apollonius by placement, the reflection machines, the
 * equilateral impossibility theorem, key 40410); 1.3 'The Centres of a
 * Triangle in Coordinates' (cg103 — 15,918 words, centroid/circumcentre/
 * orthocentre/incentre/excentre example families, the Euler line, key 42112);
 * 1.4 'Polar Coordinates' (cg104 — 8,798 words, the Coordinate Conversion
 * glossary fold, the corrected r = 2a·cos(theta) witness, key 23122); 1.5
 * 'Locus and Its Equation' (cg105 — 12,808 words, the locus machine, the
 * parametric eliminations, key 14123); 1.6 'Cartesian Coordinates' (cg106 —
 * 12,111 words, the shift of origin X = x − h, the invariants census,
 * completing the square as the shift, slope + inclination, the angle between
 * two lines, the chapter machine map, key 13431).
 *
 * THE PIN REGISTER: scripts/pin_check_cg148.py (106/106 GREEN, run BEFORE any
 * prose — every number below machine-pinned: distances 5/5/8.9442719/17,
 * section (2,3)/(−6,−9), shoelace 1/27/24/14.5/0, centroid (2,3), circumcentre
 * (3.5,3.5) R = 3.5355339, incentre (2.0916731, 2.0916731), Euler line HG 4/3
 * GO 2/3, polar pairs, locus curves, the shift witnesses 5.6568542 / slope 1 /
 * area 6, inclination 53.1301024°, angle 36.8698976°, rotation preview
 * (1,0) -> (0.8660254, −0.5000000)). Harnesses ALL GREEN pre-assembly:
 * v-cg101+v-cg105 26/26, v-cg102 40/40, v-cg103+v-cg104 54/54, v-cg106 38/38.
 *
 * Reference ground (v9.2 amendment 9 — books AND internet, SOURCE_LOG
 * cg-ch01-cengage-m3-01 + cg-ch01-web-ground): the Cengage M3 module's
 * Coordinate System chapter (49-page scan, six vision-extraction batches —
 * STUDY-NEVER-REPRODUCE), the library's own geo 12.3 + elementary-algebra
 * ch.10 cross-refs, NCERT 9/10 registers, MathCentre polar notes, OpenStax
 * Calculus V2 7.3, Wikipedia's polar history (re-checked 2026-12-09).
 *
 * The assembler keeps each seat's prefixed helpers (cg101..cg106) and its own
 * palette consts (c101..c106); the shipped lesson objects are byte-pass-through
 * from the parts. Equation tags (1.1)-(1.30) partitioned per seat:
 * cg101 (1.1)-(1.4), cg102 (1.5)-(1.9), cg103 (1.10)-(1.14), cg104
 * (1.15)-(1.19), cg105 (1.20)-(1.25), cg106 (1.26)-(1.30).
 */


/* ------------------------------------------------------------------ */
/* seat 1 palette + font (BOOK_FORMAT vivid table — teal/ink-green     */
/* address-ground family)                                              */
/* ------------------------------------------------------------------ */
"""

CHAPTER_TAIL = """
export const chapter1: Chapter = {
  number: 1,
  slug: 'the-coordinate-system',
  title: 'The Coordinate System and the Locus Idea',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonCg101, lessonCg102, lessonCg103, lessonCg104, lessonCg105, lessonCg106],
}
""" % SUMMARY


def build_ch01() -> str:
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
    # 1) the import
    if "import { chapter1 } from './ch-01'" not in book:
        book = book.replace(
            "import type { Book, Chapter } from '../../../types'",
            "import type { Book, Chapter } from '../../../types'\nimport { chapter1 } from './ch-01'",
            1,
        )
    # 2) replace the inline planned ch.1 object with the shipped chapter (idempotent)
    if "  chapter1,\n" not in book:
        m = re.search(r"  \{\n    number: 1,\n    slug: 'the-coordinate-system',.*?\n  \},\n", book, flags=re.S)
        assert m, "planned ch.1 object not found in book.ts"
        book = book[: m.start()] + "  chapter1,\n" + book[m.end():]
    # 3) refresh the STATUS header
    book = book.replace(
        " * STATUS: PLANNED (full-shelf planning pass, 2026-11-10) — 13 chapters /\n"
        " * 52 planned lessons, zero written. Lesson ids will use the `cg-` prefix\n"
        " * (verified unused across all existing lesson ids).",
        " * STATUS: IN-PROGRESS (maths lane RUNS 148 + 149, 2026-12-08/09) — ch.1 'The\n"
        " * Coordinate System and the Locus Idea' COMPLETE (6/6 lessons, the whole-chapter\n"
        " * swarm). Chapters 2-13 planned. Lesson ids use the `cg-` prefix (verified\n"
        " * unused across all existing lesson ids).",
    )
    # 4) flip the book-level status
    book = book.replace(
        "  status: 'planned',\n  accent: ['#0f766e', '#115e59'],",
        "  status: 'in-progress',\n  accent: ['#0f766e', '#115e59'],",
    )
    WRITE(BOOK, book)


def main() -> None:
    ch = build_ch01()
    WRITE(CH01, ch)
    print(f"ch-01.ts written: {len(ch)} chars, {len(PARTS)} lessons, {len(SEEN)} helper consts")
    swap_book()
    print("book.ts swapped: ch.1 -> complete, STATUS -> IN-PROGRESS")


if __name__ == "__main__":
    main()
