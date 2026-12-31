#!/usr/bin/env python3
"""assemble_cg6.py — MATHS RUN 162 assembler (orchestrator direct-write path).

OPENS coordinate geometry (mathematics shelf, book 6) chapter 6 'The Ellipse':
builds ch-06.ts from the staged wip parts (part-cg601-helpers.ts +
part-cg601-body.ts — lesson 6.1 complete), swaps book.ts's planned ch.6 object
for the shipped in-progress chapter (plannedLessons trimmed to the three
remaining titles; the 6.2-6.4 seats ride as DEBT-FIRST for the next fire per
the 2027-01-01 whole-book law's honest-wall clause).

  JOB 1  build src/.../mathematics/coordinate-geometry/ch-06.ts
  JOB 2  swap book.ts chapter6 (planned object -> in-progress shipped chapter)

Run:  cd /home/z/my-project && python3 scripts/assemble_cg6.py
"""

import os
import re

ROOT = "/home/z/my-project"
CG = os.path.join(ROOT, "src/data/library/books/mathematics/coordinate-geometry")
WIP = os.path.join(ROOT, "docs/research/cg-ch06-wip")
CH06 = os.path.join(CG, "ch-06.ts")
BOOK = os.path.join(CG, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

SUMMARY = (
    "The stretched circle, met as the locus of a point whose two focal "
    "distances always sum to 2a: the standard equation derived from the string "
    "property with c² = a² − b², the full anatomy on the workhorse "
    "x²/25 + y²/9 = 1 (foci (±4, 0), e = 4/5, directrices x = ±25/4, latus "
    "rectum 18/5), the eccentricity law SP = e·(directrix distance), the "
    "upright and shifted costumes, and the focal-distance formulas "
    "SP = a − e·x₀, SP′ = a + e·x₀ whose sum never moves."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Coordinate Geometry — chapter 6 "The Ellipse" (OPENED by the MATHS LANE
 * RUN 162, 2027-01-01 — lesson 6.1 shipped; 6.2-6.4 staged as DEBT-FIRST for
 * the next fire under the 2027-01-01 whole-book law's honest-wall clause).
 *
 * House style (Cengage-anchored, ELI5-voiced per the 2026-12-28 law):
 *   • every number pre-pinned by scripts/pin_check_cg6.py (67/67 GREEN)
 *   • formal definitions open their callouts, the "In five-year-old words"
 *     gloss follows inside the same callout
 *   • worked solutions as connective-led step chains, no step numbers
 *   • figures: computed SVG, halo labels, zero-overlap audited design
 */

"""


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


def main() -> None:
    helpers = READ(os.path.join(WIP, "part-cg601-helpers.ts"))
    body = strip_import(READ(os.path.join(WIP, "part-cg601-body.ts")))

    ch = CHAPTER_HEAD + helpers.rstrip() + "\n\n/* ================== lesson 6.1 ================== */\n\n" + body.rstrip() + "\n\nexport const chapter6: Chapter = {\n"
    ch += "  number: 6,\n  slug: 'the-ellipse',\n  title: 'The Ellipse',\n"
    ch += "  summary:\n    '" + SUMMARY + "',\n"
    ch += "  status: 'in-progress',\n  lessons: [lessonCg601],\n}\n"
    WRITE(CH06, ch)
    print(f"JOB 1: {CH06} written ({len(ch.splitlines())} lines)")

    book = READ(BOOK)
    planned_pat = re.compile(
        r"  \{\n    number: 6,\n    slug: 'the-ellipse',.*?\n  \},\n",
        re.S,
    )
    m = planned_pat.search(book)
    assert m, "planned ch.6 object not found in book.ts"
    replacement = """  {
    number: 6,
    slug: 'the-ellipse',
    title: 'The Ellipse',
    summary:
      'The stretched circle: standard equations in every orientation, axes-parallel forms, eccentricity, the focal property, auxiliary and director circles, the parametric form, position of a point, chords bisected at a point, tangents and normals (all forms), and the reflection property that makes the ellipse famous in physics. Areas by the elliptical formula meet Integral Calculus\\u2019s doorstep honestly.',
    status: 'in-progress',
    lessons: chapter6.lessons,
    plannedLessons: [
      'Parametric Form, Chords and Position',
      'Tangents, Normals and the Reflection Property',
      'Diameters, Conjugate Diameters and the Auxiliary Circle',
    ],
  },
"""
    book = book[: m.start()] + replacement + book[m.end():]
    # register the chapter6 import
    if "from './ch-06'" not in book:
        book = book.replace(
            "from './ch-05'",
            "from './ch-05'",
        )
        # add import after the ch-05 import line
        book = re.sub(
            r"(import \{ chapter5 \} from './ch-05'\n)",
            r"\1import { chapter6 } from './ch-06'\n",
            book,
        )
        assert "import { chapter6 } from './ch-06'" in book, "ch-06 import not added"
    # the chapters array still reads: chapter5, { number: 6, ... in-progress
    # block ... }, { number: 7, ... } — valid as-is (the in-progress block
    # carries lessons: chapter6.lessons); no array splice needed.
    WRITE(BOOK, book)
    print(f"JOB 2: {BOOK} swapped (ch.6 in-progress, 3 planned lessons remain)")


if __name__ == "__main__":
    main()
