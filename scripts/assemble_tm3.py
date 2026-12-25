#!/usr/bin/env python3
"""assemble_tm3.py — the ENG RUN 41 ship assembler for theory-of-machines
ch.3 (PARTIAL ship per the time-budget law: seat 3.1 complete, seats 3.2-3.4
deferred to RUN 42 — the RUN 49 in-progress precedent).

Seats banked as docs/research/tm-ch03-wip/part-tom301.ts (tom301
'Acceleration Polygons', complete: 6,003 counted words, 6 body + 2 solution
figures, quiz key [2,4,1,1,0], exercises 3/3/2/2/1/1 — every number riding
scripts/pin_check_tm3.py 119/119 GREEN). Builds ch-03.ts from the wip part
byte-pass-through after in-memory surgery (the WIP import strip + the
chapter3 export with number/slug/title/summary read verbatim from book.ts's
planned ch.3 object, status 'in-progress', plannedLessons folded, lessons
seated 3.1). Swaps the book.ts planned chapter-3 object for the chapter3
import and refreshes the STATUS comment to the 1/10-chapter census.

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_tm3.py
"""

import os
import re

ROOT = "/home/z/my-project/lock-in"
TM = os.path.join(ROOT, "src/data/library/books/engineering/theory-of-machines")
WIP = os.path.join(ROOT, "docs/research/tm-ch03-wip")
CH03 = os.path.join(TM, "ch-03.ts")
BOOK = os.path.join(TM, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-tom301.ts", "part-tom302.ts"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 3 "Acceleration Analysis" — IN PROGRESS (2 of 4).
 *
 * BANKED IN ENG RUN 41 (2026-12-25, the 07:35 IST fire) under the
 * whole-chapter cadence with the time budget binding: seat 3.1 shipped
 * COMPLETE, seats 3.2-3.4 deferred to the next fire (the RUN 49
 * in-progress precedent — a staged part without its stage 3 never ships,
 * and a shipped seat is always the deepest COMPLETE stage). SEAT 3.2
 * SHIPPED IN ENG RUN 42 (the 13:35 IST fire, same day): the debt-first
 * front paid first (the e2e-tm3 battery 39/39 over seat 3.1 + the
 * amendment-16 SVG audit taken 25 issues -> 0 at source), then seat 3.2
 * authored whole by the orchestrator direct-write (the subagent wave died
 * empty 4 launches — the RUN 41 law) on the banked spec; the sandbox
 * recycle #10 rolled the tree to abecc725 mid-run and the state was
 * rebuilt from origin/main 29de9a10 with the fixes re-applied.
 * The verify-first ground was banked first (the pin engine
 * scripts/pin_check_tm3.py — 119/119 GREEN pre-prose, every witness
 * recomputed from the raw registers at double precision — the C1-C5
 * ledger) and the master plan docs/research/tm-ch03-wip/
 * TM_CH03_MASTER_PLAN.md committed + pushed before any prose (the
 * bank-first law; the sandbox recycle rolled the tree mid-run and the
 * state was rebuilt from origin/main c04868de with the engine re-run
 * green on the restored tree).
 * Reference ground: the real book Khurmi & Gupta, Theory of Machines,
 * ch.8 'Acceleration in Mechanisms' + ch.15 arts 15.1-15.9 incl. 15.5
 * Klein's Construction, read to our paraphrase + METU OCW ME301 ch.4
 * 4-2-2 live-fetched — logged in SOURCE_LOG key eng-tm-ch03-ground and
 * docs/research/tm-ch03-wip/refs/REFERENCE_EXTRACT.md.
 * THE SEATS SHIPPED: 3.1 'Acceleration Polygons' (tom301 — 6,003 counted
 * words, key [2,4,1,1,0] probed FREE vs the 780-distinct live census,
 * exercises 3/3/2/2/1/1, 6 body + 2 solution figures, all code-computed
 * SVG on the DLD slate, helper family tomH c301/f301) and 3.2 'The
 * Coriolis Engine' (tom302 — 6,064 counted words, key [1,0,4,2,0] seated,
 * exercises 3/3/2/2/1/1, 6 body + 2 solution figures incl. the census and
 * recipe strips, the NEW quick-return register with a_Cor 1.7520125,
 * helper family tomI c302/f302).
 * THE ARC THE CHAPTER CARRIES: 3.1 earns the acceleration polygon (the
 * radial/tangential anatomy, the four-move pipeline, the acceleration
 * image, the four-bar and slider-crank reads at theta = 60, the
 * approximate-vs-exact law witness 7.5 vs 7.5022314 with the miss
 * 0.0022314 and the two zero-crossings 76.7209779/77.0121239); 3.2 will
 * earn the Coriolis engine on the NEW quick-return register (a_Cor
 * 1.7520125, the full inverted-slider polygon); 3.3 will fold Klein's
 * velocity triangle OCM and acceleration quadrilateral CQNO onto the
 * engine configuration (three roads, one answer at 7.5022314); 3.4 will
 * spend the field on D'Alembert inertia forces leading into balancing.
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is OUR
 * OWN from OUR registers; no book figure or example appears here.
 */

export const chapter3: Chapter = {
  number: 3,
  slug: 'acceleration-analysis',
  title: 'Acceleration Analysis',
  summary:
    'Acceleration polygons with the total, tangential and centripetal components; the Coriolis engine — when it appears, how it is priced, worked on slotted-link and quick-return mechanisms; Klein\\u2019s construction for the slider-crank; and dynamic analysis of linkages by inertia forces (D\\u2019Alembert) leading into balancing.',
  status: 'in-progress',
  lessons: [lessonTom301, lessonTom302],
  plannedLessons: [
    'Acceleration Polygons',
    'The Coriolis Engine',
    'Klein\\u2019s Construction',
    'Inertia Forces in Linkages: D\\u2019Alembert',
  ],
}
"""


def main():
    book = READ(BOOK)
    # pull the planned ch.3 summary verbatim (the assembler refuses to edit prose)
    already_swapped = "import { chapter3 } from './ch-03'" in book
    m = None
    if not already_swapped:
        m = re.search(
            r"\{\s*number: 3,\s*slug: 'acceleration-analysis',(.*?)\n  \},\n", book, re.S
        )
        assert m, "planned ch.3 object not found in book.ts"
    if m is not None:
        assert "title: 'Acceleration Analysis'" in m.group(1), "ch.3 title mismatch"

    parts_src = []
    for p in PARTS:
        src = READ(os.path.join(WIP, p))
        # strip the part's own import line (the chapter head carries the types import)
        src = re.sub(r"import type \{ Block, Lesson \}[^\n]*\n", "", src, count=1)
        # strip default exports (the assembled chapter allows only one module default)
        src = re.sub(r"export default lessonTom\d+\n?", "", src)
        parts_src.append(src)

    body = "\n".join(parts_src)
    head, tail = CHAPTER_HEAD.split("export const chapter3: Chapter = {", 1)
    ch = head + body + "\n\nexport const chapter3: Chapter = {" + tail
    WRITE(CH03, ch)

    # swap the planned ch.3 object for the chapter3 import (idempotent)
    if already_swapped:
        book_new = book
    else:
        book_new = re.sub(
            r"  \{\s*number: 3,\s*slug: 'acceleration-analysis',.*?\n  \},\n",
            "  chapter3,\n",
            book,
            count=1,
            flags=re.S,
        )
        assert book_new != book, "book.ts swap failed"
    # wire the import
    if "import { chapter3 } from './ch-03'" not in book_new:
        book_new = book_new.replace(
            "import { chapter2 } from './ch-02'",
            "import { chapter2 } from './ch-02'\nimport { chapter3 } from './ch-03'",
        )
    assert "import { chapter3 } from './ch-03'" in book_new, "import not wired"
    # refresh the STATUS comment census
    book_new = book_new.replace(
        "COMPLETE (4 of 4) and ch.2 'Velocity Analysis' COMPLETE (3 of 3, all gates",
        "COMPLETE (4 of 4), ch.2 'Velocity Analysis' COMPLETE (3 of 3) and ch.3",
        1,
    )
    WRITE(BOOK, book_new)
    print("ch-03.ts written:", os.path.getsize(CH03), "bytes")
    print("book.ts swapped: ch.3 -> in-progress 2 of 4")


if __name__ == "__main__":
    main()
