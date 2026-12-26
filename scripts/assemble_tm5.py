#!/usr/bin/env python3
"""assemble_tm5.py — the ENG RUN 45 ship assembler for theory-of-machines
ch.5 'Toothed Gearing' (COMPLETE close per the whole-chapter cadence:
seats 5.1-5.3 authored whole by the orchestrator direct-write on the
banked specs after the wave died empty 3 launches — the RUN 41/42/43/44
degraded-gateway law held a fifth cycle — and the ninth recycle was ridden
mid-run, the tree restored ff onto origin/main 823ff516).

Seats banked as docs/research/tm-ch05-wip/part-tom50{1,2,3}.ts (every
number riding scripts/pin_check_tm5.py 77/77 GREEN). Builds ch-05.ts
from the wip part byte-pass-through after in-memory surgery (the WIP
import strip + the chapter5 export with number/slug/title/summary read
verbatim from book.ts's planned ch.5 object, status 'complete',
plannedLessons folded, lessons seated 5.1-5.3). Swaps the book.ts planned
chapter-5 object for the chapter5 import and refreshes the STATUS comment
to the 5/10-chapter census.

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_tm5.py
"""

import os
import re

ROOT = "/home/z/my-project/lock-in"
TM = os.path.join(ROOT, "src/data/library/books/engineering/theory-of-machines")
WIP = os.path.join(ROOT, "docs/research/tm-ch05-wip")
CH05 = os.path.join(TM, "ch-05.ts")
BOOK = os.path.join(TM, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-tom501.ts", "part-tom502.ts", "part-tom503.ts"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 5 "Toothed Gearing" — COMPLETE (3 of 3).
 *
 * CLOSED IN ENG RUN 45 (2026-12-26, the 13:35 IST fire): the whole-chapter
 * close — seats 5.1 'The Law of Gearing and the Involute' (tom501),
 * 5.2 'Tooth Terminology and Interference' (tom502) and 5.3 'Velocity
 * Ratio Bookkeeping' (tom503) authored whole by the orchestrator
 * direct-write on the banked specs after the wave died empty (3 launches —
 * the RUN 41/42/43/44 degraded-gateway law held a fifth cycle), then
 * assembled 3 of 3, the verifier grown to three seats, the full gate chain
 * run, the chapter closed COMPLETE with ledgers + push per chapter close.
 * The verify-first ground was banked pre-prose (the pin engine
 * scripts/pin_check_tm5.py — 77/77 GREEN, every witness recomputed from
 * the raw SPUR-PAIR register at double precision — the C1-C5 ledger) and
 * the master plan docs/research/tm-ch05-wip/TM_CH05_MASTER_PLAN.md
 * committed + pushed (823ff516) before any prose (the bank-first law).
 * Reference ground: the real book Khurmi & Gupta, Theory of Machines,
 * ch.12 'Toothed Gearing' (printed pp. 382+) read from the downloaded
 * working copy + KHK Gear Technical Reference 'Involute Gear Profile'
 * live-fetched + Wikipedia 'Involute gear' live-fetched (METU OCW probed
 * negative, logged) — SOURCE_LOG key eng-tm-ch05-ground.
 * THE REGISTER: the SPUR-PAIR register (ours) — 20-tooth pinion at the
 * carried omega = 20 rad s^-1, 40-tooth wheel, module 5 mm, pressure angle
 * 20 deg, 20-deg full-depth proportions; contact ledger KP 12.646 / PL
 * 11.490 / KL 24.136 / arc 25.685 / eps 1.635 (stub 1.347); sliding ledger
 * vs = 30*QP with the 0.379/0.344 tips; the rack min-teeth floors 18/32/14
 * derived from raw triangle geometry; the pair's interference margins
 * 21.556 / 5.611 mm.
 * THE THREE SEATS SHIPPED: 5.1 (tom-gearing-law-involute, key [0,2,4,3,3],
 * helper tomP c501/f501), 5.2 (tom-tooth-terms-interference, key
 * [1,1,2,0,4], helper tomQ c502/f502) and 5.3 (tom-velocity-ratio-
 * bookkeeping, key [4,0,1,4,2], helper tomR c503/f503).
 * THE ARC THE CHAPTER CARRIES: the law armed (5.1), the tooth named and
 * the floor priced (5.2), the ledger closed (5.3) — the kinematics of the
 * gear complete, handed to gear trains (ch.6) where the arithmetic runs
 * multiplied.
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is
 * OUR OWN from OUR registers; no book figure or example appears here.
 */

export const chapter5: Chapter = {
  number: 5,
  slug: 'toothed-gearing',
  title: 'Toothed Gearing',
  summary:
    'The law of gearing; gear tooth terminology (module, circular pitch, addendum circle); involute versus cycloidal profiles with the involute\\u2019s honest victory; velocity ratio and slip; tooth interference and undercutting; arc of contact; and the efficiency-and-friction glance GATE prices.',
  status: 'complete',
  lessons: [lessonTom501, lessonTom502, lessonTom503],
  plannedLessons: [
    'The Law of Gearing and the Involute',
    'Tooth Terminology and Interference',
    'Velocity Ratio Bookkeeping',
  ],
}
"""


def main():
    book = READ(BOOK)
    already_swapped = "import { chapter5 } from './ch-05'" in book
    if not already_swapped:
        m = re.search(r"\{\s*number: 5,\s*slug: 'toothed-gearing',(.*?)\n  \},\n", book, re.S)
        assert m, "planned ch.5 object not found in book.ts"
        assert "title: 'Toothed Gearing'" in m.group(1), "ch.5 title mismatch"

    parts_src = []
    for p in PARTS:
        src = READ(os.path.join(WIP, p))
        src = re.sub(r"import type \{ Block, Lesson \}[^\n]*\n", "", src, count=1)
        src = re.sub(r"export default lessonTom\d+\n?", "", src)
        parts_src.append(src)

    body = "\n".join(parts_src)
    head, tail = CHAPTER_HEAD.split("export const chapter5: Chapter = {", 1)
    ch = head + body + "\n\nexport const chapter5: Chapter = {" + tail
    WRITE(CH05, ch)

    if already_swapped:
        book_new = book
    else:
        book_new = re.sub(
            r"  \{\s*number: 5,\s*slug: 'toothed-gearing',.*?\n  \},\n",
            "  chapter5,\n",
            book,
            count=1,
            flags=re.S,
        )
        assert book_new != book, "book.ts swap failed"
    if "import { chapter5 } from './ch-05'" not in book_new:
        book_new = book_new.replace(
            "import { chapter4 } from './ch-04'",
            "import { chapter4 } from './ch-04'\nimport { chapter5 } from './ch-05'",
        )
    assert "import { chapter5 } from './ch-05'" in book_new, "import not wired"
    book_new = book_new.replace(
        "STATUS: IN PROGRESS (ENG RUN 44, 2026-12-26) \u2014 ch.1 'Mechanisms and Inversion'",
        "STATUS: IN PROGRESS (ENG RUN 45, 2026-12-26) \u2014 ch.1 'Mechanisms and Inversion'",
        1,
    )
    book_new = book_new.replace(
        "ch.4 'Cams and Followers' COMPLETE (3 of 3 \u2014 closed ENG RUN 44);\n * ch.5 'Toothed Gearing' through ch.10 'Vibrations' planned (29 planned\n * lessons remaining).",
        "ch.4 'Cams and Followers' COMPLETE (3 of 3) and\n * ch.5 'Toothed Gearing' COMPLETE (3 of 3 \u2014 closed ENG RUN 45);\n * ch.6 'Gear Trains' through ch.10 'Vibrations' planned (26 planned\n * lessons remaining).",
        1,
    )
    WRITE(BOOK, book_new)
    print("ch-05.ts written:", os.path.getsize(CH05), "bytes")
    print("book.ts swapped: ch.5 -> complete 3 of 3")


if __name__ == "__main__":
    main()
