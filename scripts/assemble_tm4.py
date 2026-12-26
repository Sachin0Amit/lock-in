#!/usr/bin/env python3
"""assemble_tm4.py — the ENG RUN 44 ship assembler for theory-of-machines
ch.4 'Cams and Followers' (COMPLETE close per the whole-chapter cadence:
seats 4.1-4.3 authored whole by the orchestrator direct-write on the
banked specs after the wave died empty 3 launches — the RUN 41/42/43
degraded-gateway law, 4th cycle).

Seats banked as docs/research/tm-ch04-wip/part-tom40{1,2,3}.ts (every
number riding scripts/pin_check_tm4.py 113/113 GREEN). Builds ch-04.ts
from the wip part byte-pass-through after in-memory surgery (the WIP
import strip + the chapter4 export with number/slug/title/summary read
verbatim from book.ts's planned ch.4 object, status 'complete',
plannedLessons folded, lessons seated 4.1-4.3). Swaps the book.ts planned
chapter-4 object for the chapter4 import and refreshes the STATUS comment
to the 4/10-chapter census.

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_tm4.py
"""

import os
import re

ROOT = "/home/z/my-project/lock-in"
TM = os.path.join(ROOT, "src/data/library/books/engineering/theory-of-machines")
WIP = os.path.join(ROOT, "docs/research/tm-ch04-wip")
CH04 = os.path.join(TM, "ch-04.ts")
BOOK = os.path.join(TM, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-tom401.ts", "part-tom402.ts", "part-tom403.ts"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 4 "Cams and Followers" — COMPLETE (3 of 3).
 *
 * CLOSED IN ENG RUN 44 (2026-12-26, the 07:35 IST fire): the whole-chapter
 * close — seats 4.1 'Displacement Diagrams and Their Prices' (tom401),
 * 4.2 'Constructing the Cam Profile' (tom402) and 4.3 'Pressure Angle
 * and Undercutting' (tom403) authored whole by the orchestrator
 * direct-write on the banked specs after the subagent wave died empty
 * (3 launches — the RUN 41/42/43 degraded-gateway law held a fourth
 * cycle), then assembled 3 of 3, the verifier grown to three seats, the
 * full gate chain run, the chapter closed COMPLETE with ledgers + push
 * per chapter close.
 * The verify-first ground was banked pre-prose (the pin engine
 * scripts/pin_check_tm4.py — 113/113 GREEN, every witness recomputed
 * from the raw VALVE-CAM register at double precision with ANALYTIC
 * piecewise derivatives — the C1-C4 ledger) and the master plan
 * docs/research/tm-ch04-wip/TM_CH04_MASTER_PLAN.md committed + pushed
 * (755eb96f) before any prose (the bank-first law).
 * Reference ground: the real book Khurmi & Gupta, Theory of Machines,
 * ch.20 'Cams' (pp. 775+) read from the downloaded working copy + METU
 * OCW ME301 ch.8 8-4a 'Determination of Cam Size' live-fetched + the
 * open-web formula pages — logged in SOURCE_LOG key eng-tm-ch04-ground
 * and docs/research/tm-ch04-wip/refs/REFERENCE_EXTRACT.md.
 * THE REGISTER: the VALVE-CAM register (ours) — radial plate cam at the
 * carried omega = 20 rad s^-1, central translating roller follower,
 * roller 15 mm, base circle 40 mm, prime circle 55 mm, stroke 30 mm;
 * program SHM rise 120 deg / dwell 30 / uarm return 120 / dwell 90.
 * THE THREE SEATS SHIPPED: 4.1 (tom401 — the four-law price ledger on
 * the same 120-deg leg: uniform 286.4789 never raw, SHM 450/13500
 * EXACT, uarm 572.9578/10942.6878, cycloidal 572.9578/17188.7339
 * zero-jerk; the program assembled, key [4,0,1,4,3], helper tomL
 * c401/f401), 4.2 (tom402 — the inversion, the pitch curve 55->85, the
 * roller envelope with the dwell-arc identity and the tangency witness,
 * the variants, key [4,3,4,0,2], helper tomM c402/f402) and 4.3
 * (tom403 — the pressure-angle census with the two-road witness, the
 * sizing lever 49.6196006, the offset trade 6.3488562/32.7281997, the
 * curvature census rho_min 51.1669797, the stressed undercutter and the
 * 90.5 fix, key [0,4,2,1,4], helper tomN c403/f403).
 * THE ARC THE CHAPTER CARRIES: the program priced (4.1), the shape cut
 * (4.2), the force geometry armed (4.3) — the kinematics of the cam
 * complete, handed to gearing (ch.5) where the trace-point-vs-envelope
 * logic runs one mesh further.
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is
 * OUR OWN from OUR registers; no book figure or example appears here.
 */

export const chapter4: Chapter = {
  number: 4,
  slug: 'cams-and-followers',
  title: 'Cams and Followers',
  summary:
    'Cam nomenclature and follower types; displacement diagrams (uniform, SHM, uniform acceleration-retardation, cycloidal) with their velocity/acceleration prices; cam profiles constructed graphically for translating and oscillating followers; pressure angle and undercutting named honestly.',
  status: 'complete',
  lessons: [lessonTom401, lessonTom402, lessonTom403],
  plannedLessons: [
    'Displacement Diagrams and Their Prices',
    'Constructing the Cam Profile',
    'Pressure Angle and Undercutting',
  ],
}
"""


def main():
    book = READ(BOOK)
    already_swapped = "import { chapter4 } from './ch-04'" in book
    if not already_swapped:
        m = re.search(r"\{\s*number: 4,\s*slug: 'cams-and-followers',(.*?)\n  \},\n", book, re.S)
        assert m, "planned ch.4 object not found in book.ts"
        assert "title: 'Cams and Followers'" in m.group(1), "ch.4 title mismatch"

    parts_src = []
    for p in PARTS:
        src = READ(os.path.join(WIP, p))
        src = re.sub(r"import type \{ Block, Lesson \}[^\n]*\n", "", src, count=1)
        src = re.sub(r"export default lessonTom\d+\n?", "", src)
        parts_src.append(src)

    body = "\n".join(parts_src)
    head, tail = CHAPTER_HEAD.split("export const chapter4: Chapter = {", 1)
    ch = head + body + "\n\nexport const chapter4: Chapter = {" + tail
    WRITE(CH04, ch)

    if already_swapped:
        book_new = book
    else:
        book_new = re.sub(
            r"  \{\s*number: 4,\s*slug: 'cams-and-followers',.*?\n  \},\n",
            "  chapter4,\n",
            book,
            count=1,
            flags=re.S,
        )
        assert book_new != book, "book.ts swap failed"
    if "import { chapter4 } from './ch-04'" not in book_new:
        book_new = book_new.replace(
            "import { chapter3 } from './ch-03'",
            "import { chapter3 } from './ch-03'\nimport { chapter4 } from './ch-04'",
        )
    assert "import { chapter4 } from './ch-04'" in book_new, "import not wired"
    book_new = book_new.replace(
        "STATUS: IN PROGRESS (ENG RUN 43, 2026-12-26) \u2014 ch.1 'Mechanisms and Inversion'",
        "STATUS: IN PROGRESS (ENG RUN 44, 2026-12-26) \u2014 ch.1 'Mechanisms and Inversion'",
        1,
    )
    book_new = book_new.replace(
        "COMPLETE (3 of 3) and ch.3 'Acceleration Analysis' COMPLETE (4 of 4 \u2014\n * closed ENG RUN 43); ch.4 'Cam Dynamics' through ch.10 'Vibrations'\n * planned (32 planned lessons remaining).",
        "COMPLETE (3 of 3) and ch.3 'Acceleration Analysis' COMPLETE (4 of 4) and\n * ch.4 'Cams and Followers' COMPLETE (3 of 3 \u2014 closed ENG RUN 44);\n * ch.5 'Toothed Gearing' through ch.10 'Vibrations' planned (29 planned\n * lessons remaining).",
        1,
    )
    WRITE(BOOK, book_new)
    print("ch-04.ts written:", os.path.getsize(CH04), "bytes")
    print("book.ts swapped: ch.4 -> complete 3 of 3")


if __name__ == "__main__":
    main()
