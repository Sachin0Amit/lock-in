#!/usr/bin/env python3
"""assemble_tm6.py — the ENG RUN 46 ship assembler for theory-of-machines
ch.6 'Gear Trains' (COMPLETE close per the whole-chapter cadence: seats
6.1-6.2 authored whole by the orchestrator direct-write on the banked
specs after the wave died empty — the RUN 41-45 degraded-gateway law held
its eighth cycle — then assembled 2 of 2).

Seats banked as docs/research/tm-ch06-wip/part-tom60{1,2}.ts (every number
riding scripts/pin_check_tm6.py 69/69 GREEN). Builds ch-06.ts from the wip
parts byte-pass-through after in-memory surgery (the WIP import strip +
the chapter6 export with number/slug/title/summary read verbatim from
book.ts's planned ch.6 object, status 'complete', plannedLessons folded,
lessons seated 6.1-6.2). Swaps the book.ts planned chapter-6 object for the
chapter6 import and refreshes the STATUS comment.

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_tm6.py
"""

import os
import re

ROOT = "/home/z/my-project/lock-in"
TM = os.path.join(ROOT, "src/data/library/books/engineering/theory-of-machines")
WIP = os.path.join(ROOT, "docs/research/tm-ch06-wip")
CH06 = os.path.join(TM, "ch-06.ts")
BOOK = os.path.join(TM, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-tom601.ts", "part-tom602.ts"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 6 "Gear Trains" — COMPLETE (2 of 2).
 *
 * CLOSED IN ENG RUN 46 (2026-12-27, the 01:35 IST fire): the whole-chapter
 * close — seats 6.1 'The Epicyclic Craft' (tom601) and 6.2 'Torque in
 * Planetary Drives' (tom602) authored whole by the orchestrator
 * direct-write on the banked specs after the wave died empty (8 launches
 * across RUNS 41-46 — the degraded-gateway law held its eighth cycle),
 * then assembled 2 of 2, the verifier grown to two seats, the gate chain
 * run, the chapter closed COMPLETE with ledgers + push per chapter close.
 * The verify-first ground was banked pre-prose (the pin engine
 * scripts/pin_check_tm6.py — 69/69 GREEN, every witness recomputed from
 * the raw PLANETARY-SET register at double precision — C1-C6 incl. the
 * second register) and the master plan
 * docs/research/tm-ch06-wip/TM_CH06_MASTER_PLAN.md committed + pushed
 * (1ce3d57f, post-rebase) before any prose (the bank-first law).
 * Reference ground: the real book Khurmi & Gupta, Theory of Machines,
 * ch.13 'Gear Trains' (printed pp. 428-479; the FOSSEE companion census)
 * + Roy Mech 'Epicyclic Gears' live-fetched + Wikipedia corroborated —
 * SOURCE_LOG key eng-tm-ch06-ground.
 * THE REGISTER: the PLANETARY-SET register (ours) — sun 30 teeth, planet
 * 27, ring 84, module 4 mm, omega_sun = 20 rad s^-1 carried from the
 * engine line, RING FIXED; row 1 planet -10/9 and ring -5/14; the
 * ring-fixed solve y = 5/14, carrier/sun = 5/19, reduction 19:5 = 3.8
 * EXACT; omega_C = 100/19 = 5.263157895, omega_P = -100/9 =
 * -11.111111 rad s^-1; the three arrangements 19/5, 14/19 (carrier
 * 280/19), -5/14 (star, |2.8|); the assembly law TR = TS + 2TP = 84
 * EXACT (both centre distances 114 mm); the torque ledger T_S 120 ->
 * T_C -456, T_R +336 EXACT, P 2400 W conserved, housing share 14/19;
 * the flip (carrier in 120) T_S -600/19, T_R -1680/19, P 12000/19;
 * the SECOND register (S 36, P 24, R 84): ratio 10/3, omega_C 6,
 * omega_P -15, T_C -1000/3, T_R 700/3, P 2000 W.
 * THE TWO SEATS SHIPPED: 6.1 (tom-epicyclic-craft, key [3,0,3,2,1],
 * helper tomV c404/f404) and 6.2 (tom-torque-planetary-drives, key
 * [4,2,2,1,3], helper tomW c405/f404).
 * THE ARC THE CHAPTER CARRIES: the craft built (6.1), the account closed
 * (6.2) — the trains' arithmetic now feeds the dynamics (ch.7's
 * flywheels and governors).
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is
 * OUR OWN from OUR registers; no book figure or example appears here.
 */

export const chapter6: Chapter = {
  number: 6,
  slug: 'gear-trains',
  title: 'Gear Trains',
  summary:
    'Simple, compound and reverted trains with train-value arithmetic; the epicyclic craft \u2014 tabular and algebraic methods worked on planetary drives; torque relations in epicyclic trains; and the applications census (automotive gearboxes, differentials) that makes the arithmetic worth learning.',
  status: 'complete',
  lessons: [lessonTom601, lessonTom602],
  plannedLessons: [
    'The Epicyclic Craft',
    'Torque in Planetary Drives',
  ],
}
"""


def main():
    book = READ(BOOK)
    already_swapped = "import { chapter6 } from './ch-06'" in book
    if not already_swapped:
        m = re.search(r"\{\s*number: 6,\s*slug: 'gear-trains',(.*?)\n  \},\n", book, re.S)
        assert m, "planned ch.6 object not found in book.ts"
        assert "title: 'Gear Trains'" in m.group(1), "ch.6 title mismatch"

    parts_src = []
    for p in PARTS:
        src = READ(os.path.join(WIP, p))
        src = re.sub(r"import type \{ Block, Lesson \}[^\n]*\n", "", src, count=1)
        src = re.sub(r"export default lessonTom\d+\n?", "", src)
        parts_src.append(src)

    body = "\n".join(parts_src)
    head, tail = CHAPTER_HEAD.split("export const chapter6: Chapter = {", 1)
    ch = head + body + "\n\nexport const chapter6: Chapter = {" + tail
    WRITE(CH06, ch)

    if already_swapped:
        book_new = book
    else:
        book_new = re.sub(
            r"  \{\s*number: 6,\s*slug: 'gear-trains',.*?\n  \},\n",
            "  chapter6,\n",
            book,
            count=1,
            flags=re.S,
        )
        assert book_new != book, "book.ts swap failed"
    if "import { chapter6 } from './ch-06'" not in book_new:
        book_new = book_new.replace(
            "import { chapter5 } from './ch-05'",
            "import { chapter5 } from './ch-05'\nimport { chapter6 } from './ch-06'",
        )
    assert "import { chapter6 } from './ch-06'" in book_new, "import not wired"
    book_new = book_new.replace(
        "STATUS: IN PROGRESS (ENG RUN 45, 2026-12-26) \u2014 ch.1 'Mechanisms and Inversion'",
        "STATUS: IN PROGRESS (ENG RUN 46, 2026-12-27) \u2014 ch.1 'Mechanisms and Inversion'",
        1,
    )
    book_new = book_new.replace(
        "ch.4 'Cams and Followers' COMPLETE (3 of 3) and\n * ch.5 'Toothed Gearing' COMPLETE (3 of 3 \u2014 closed ENG RUN 45);\n * ch.6 'Gear Trains' through ch.10 'Vibrations' planned (26 planned\n * lessons remaining).",
        "ch.4 'Cams and Followers' COMPLETE (3 of 3) and\n * ch.5 'Toothed Gearing' COMPLETE (3 of 3) and\n * ch.6 'Gear Trains' COMPLETE (2 of 2 \u2014 closed ENG RUN 46);\n * ch.7 'Flywheels, Turning Moments and Governors' through ch.10\n * 'Vibrations' planned (24 planned lessons remaining).",
        1,
    )
    WRITE(BOOK, book_new)
    print("ch-06.ts written:", os.path.getsize(CH06), "bytes")
    print("book.ts swapped: ch.6 -> complete 2 of 2")


if __name__ == "__main__":
    main()
