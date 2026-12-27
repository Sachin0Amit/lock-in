#!/usr/bin/env python3
"""assemble_cg5.py — the MATHS LANE RUN 160 assembler for the LockIn Library.

CLOSES COORDINATE GEOMETRY (mathematics shelf, book 6) chapter 5
'The Parabola' COMPLETE: builds ch-05.ts from the staged wip parts
(part-cg5NN-helpers.ts + part-cg5NN-body.ts for NN=501/502/503 — seats 5.1
and 5.2 banked orchestrator-writes in RUN 159, seat 5.3 orchestrator-writes
in RUN 160 after the staged fast-tier agent returned empty, 7 consecutive
empty deaths across fires), swaps book.ts's planned ch.5 object for the
shipped chapter5 (5 of 13).

  JOB 1  build src/.../mathematics/coordinate-geometry/ch-05.ts (three lessons + chapter export)
  JOB 2  swap book.ts chapter5 (planned object -> shipped chapter)

Run:  cd /home/z/my-project && python3 scripts/assemble_cg5.py
"""

import os
import re

ROOT = "/home/z/my-project"
CG = os.path.join(ROOT, "src/data/library/books/mathematics/coordinate-geometry")
WIP = os.path.join(ROOT, "docs/research/cg-ch05-wip")
CH05 = os.path.join(CG, "ch-05.ts")
BOOK = os.path.join(CG, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

SEATS = ["501", "502", "503"]
LESSONS = ["lessonCg501", "lessonCg502", "lessonCg503"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


SUMMARY = (
    "The first conic, met as the locus of a point equidistant from focus and "
    "directrix: the standard equation and its four forms, the latus rectum and "
    "shifted axes, the parametric point (at², 2at) and the focal chord condition "
    "t₁t₂ = −1, the harmonic mean of focal segments, the tangent in point, slope "
    "and parametric forms, the pair of tangents T² = SS₁ and the chord of contact, "
    "tangents meeting on the directrix, the normal in all three dresses with its "
    "constant subnormal 2a, the three-normals cubic with conormal points summing "
    "to zero, and the reflection property that powers every headlight."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Coordinate Geometry — chapter 5 "The Parabola" (OPENED + CLOSED COMPLETE by
 * the MATHS LANE RUNS 159-160, 2026-12-24/28 — the whole chapter as a
 * three-seat authoring swarm, one lesson per seat, per
 * docs/project/RUN_PROTOCOL.md's WHOLE-CHAPTER CADENCE).
 *
 * The three seats: 5.1 'Focus, Directrix and the Standard Parabola' (cg501 —
 * the equidistance definition, the derivation of y^2 = 4ax, the four standard
 * forms, latus rectum 4a, shifted-axis forms, equation from focus+directrix,
 * position of a point S1, chord bisected at a point T = S1, focal distance
 * x + a, key 34012); 5.2 'Focal Chords and the Parametric Form' (cg502 — the
 * parametric point (at^2, 2at), the focal chord condition t1t2 = -1, focal
 * segments and the harmonic mean 2a, the length formula 4a(1+m^2)/m^2,
 * perpendicular focal chords 1/L + 1/L' = 1/(4a), the slope-1 chord of length
 * 24, key 41203); 5.3 'Tangents and Normals to the Parabola' (cg503 — the
 * point form yy1 = 2a(x + x1), the slope form y = mx + a/m with contact
 * (a/m^2, 2a/m), the parametric tangent ty = x + at^2, the directrix meeting
 * theorem (at1t2, a(t1+t2)), perpendicular tangents, the pair of tangents
 * T^2 = SS1 from (-1, 2) factoring (y - x - 3)(y + 3x + 1), the chord of
 * contact y = 3x - 3, the normal in point/parametric/slope forms with its
 * constant subnormal 2a, the three-normals cubic 3m(m^2 - 2) = 0 from (12, 0)
 * with conormal sum 0, the reflection property, key 20431; ELI5-voiced per
 * amendment 17, the first maths-lane lesson authored under the owner's
 * 2026-12-28 pedagogy law).
 *
 * THE PIN REGISTER: scripts/pin_check_cg5.py (96/96 GREEN at RUN 159,
 * re-run this fire). Keys 34012/41203/20431 probed FREE vs the live library
 * census at RUN 159 (verified disjoint at assembly).
 *
 * Reference ground (v9.2 amendment 9 — books AND internet, SOURCE_LOG
 * cg-ch05-cengage-m3-05 + cg-ch05-web-ground): the Cengage M3-05 module
 * (Tesseract-OCR'd, method shapes only), OpenStax College Algebra 2e section
 * 8.3, the AMSI chords-tangents-normals notes; the sibling ch.3/ch.4
 * cross-refs.
 *
 * The assembler keeps each seat's prefixed helpers (cg501..cg503) and its
 * own palette consts (cg501C..cg503C); the shipped lesson objects are
 * byte-pass-through from the merged parts. Equation tags partitioned per
 * seat: cg501 (5.1)-(5.10), cg502 (5.11)-(5.20), cg503 (5.21)-(5.30).
 * Seats 5.1/5.2 authored pre-amendment-17 (grown-up voice, queued for the
 * ELI5 retrofit campaign); seat 5.3 authored ELI5.
 */


/* ------------------------------------------------------------------ */
/* seat 1 palette + font (the DLD slate family, per BOOK_FORMAT)        */
/* ------------------------------------------------------------------ */
"""

CHAPTER_TAIL = """
export const chapter5: Chapter = {
  number: 5,
  slug: 'the-parabola',
  title: 'The Parabola',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonCg501, lessonCg502, lessonCg503],
}
""" % SUMMARY


def build_ch05() -> str:
    chunks = []
    for seat, lesson in zip(SEATS, LESSONS):
        helpers = READ(os.path.join(WIP, f"part-cg{seat}-helpers.ts"))
        body = strip_import(READ(os.path.join(WIP, f"part-cg{seat}-body.ts")))
        m = re.search(r"^export const %s: Lesson" % lesson, body, flags=re.M)
        assert m, f"lesson export not found in part-cg{seat}-body.ts"
        preamble = body[: m.start()].rstrip() + "\n\n"
        body = body[m.start():].rstrip() + "\n"
        for text in (helpers, body):
            for name in re.findall(r"^const ([A-Za-z0-9_]+)", text, flags=re.M):
                assert name not in SEEN, f"duplicate const {name} in seat {seat}"
                SEEN.add(name)
        for name in re.findall(r"^export const ([A-Za-z0-9_]+)", helpers, flags=re.M):
            assert name not in SEEN, f"duplicate export const {name} in seat {seat}"
            SEEN.add(name)
        chunks.append("/* ================== seat %s ================== */\n\n" % seat)
        chunks.append(helpers.rstrip() + "\n\n")
        chunks.append(preamble)
        chunks.append(body + "\n")
    out = [CHAPTER_HEAD]
    out.extend(chunks)
    out.append(CHAPTER_TAIL)
    return "".join(out)


def swap_book() -> None:
    book = READ(BOOK)
    if "import { chapter5 } from './ch-05'" not in book:
        book = book.replace(
            "import { chapter4 } from './ch-04'",
            "import { chapter4 } from './ch-04'\nimport { chapter5 } from './ch-05'",
            1,
        )
    if "  chapter5,\n" not in book:
        m = re.search(r"  \{\n    number: 5,\n    slug: 'the-parabola',.*?\n  \},\n", book, flags=re.S)
        assert m, "planned ch.5 object not found in book.ts"
        book = book[: m.start()] + "  chapter5,\n" + book[m.end():]
    book = book.replace(
        " * STATUS: IN-PROGRESS (maths lane RUNS 148-158, 2026-12-08/12-23) — ch.1 'The",
        " * STATUS: IN-PROGRESS (maths lane RUNS 148-160, 2026-12-08/12-28) — ch.1 'The",
    )
    book = book.replace(
        " * Coordinate System and the Locus Idea' COMPLETE (6/6), ch.2 'Straight Lines'\n"
        " * COMPLETE (5/5, RUNS 150-152), ch.3 'Pair of Straight Lines' COMPLETE (3/3,\n"
        " * RUNS 155-156) and ch.4 'The Circle' COMPLETE (5/5, RUNS 157-158).\n"
        " * Chapters 5-13 planned.",
        " * Coordinate System and the Locus Idea' COMPLETE (6/6), ch.2 'Straight Lines'\n"
        " * COMPLETE (5/5, RUNS 150-152), ch.3 'Pair of Straight Lines' COMPLETE (3/3,\n"
        " * RUNS 155-156), ch.4 'The Circle' COMPLETE (5/5, RUNS 157-158) and ch.5 'The\n"
        " * Parabola' COMPLETE (3/3, RUNS 159-160 — seat 5.3 ELI5-voiced per amendment 17).\n"
        " * Chapters 6-13 planned.",
    )
    WRITE(BOOK, book)


def main() -> None:
    ch = build_ch05()
    WRITE(CH05, ch)
    print(f"ch-05.ts written: {len(ch)} chars, {len(SEATS)} lessons, {len(SEEN)} helper consts")
    swap_book()
    print("book.ts swapped: ch.5 -> complete (import + planned object replaced)")


if __name__ == "__main__":
    main()
