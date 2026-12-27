#!/usr/bin/env python3
"""assemble_tm7.py — the ENG RUN 47 ship assembler for theory-of-machines
ch.7 'Flywheels, Turning Moments and Governors' (STAGED close per the
35-minute law: seat 7.1 authored whole by the orchestrator direct-write on
the banked spec after the wave died empty twice this fire (cycles nine and
ten — the degraded-gateway law), assembled 1 of 3 with the chapter OPEN at
its reached census; seats 7.2-7.3 ride RUN 48 DEBT-FIRST on their banked
specs (spec-tom702.md / spec-tom703.md — bank always-parse, a staged seat
never ships). The RUN 53 staged-close precedent.

Seats banked as docs/research/tm-ch07-wip/part-tom701.ts (every number
riding scripts/pin_check_tm7.py 68/68 GREEN). Builds ch-07.ts from the wip
parts byte-pass-through after in-memory surgery (the WIP import strip +
the chapter7 export with number/slug/title/summary read verbatim from
book.ts's planned ch.7 object, status 'in-progress', plannedLessons carrying
the two remaining seats), then swaps the book.ts planned chapter-7 object
for the chapter7 import and refreshes the STATUS comment.

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_tm7.py
"""

import os
import re

ROOT = "/home/z/my-project/lock-in"
TM = os.path.join(ROOT, "src/data/library/books/engineering/theory-of-machines")
WIP = os.path.join(ROOT, "docs/research/tm-ch07-wip")
CH07 = os.path.join(TM, "ch-07.ts")
BOOK = os.path.join(TM, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-tom701.ts", "part-tom702.ts"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 7 "Flywheels, Turning Moments and
 * Governors" — OPEN (2 of 3), the staged close of ENG RUN 48.
 *
 * AUTHORED IN ENG RUN 47 (2026-12-27, the 07:35 IST fire): seat 7.1
 * 'Turning-Moment Diagrams and the Flywheel' (tom701) authored whole by
 * the orchestrator direct-write on the banked spec after the wave died
 * empty twice (cycles nine and ten — the degraded-gateway law).
 * AUTHORED IN ENG RUN 48 (2026-12-27, the 13:35 IST fire): seat 7.2
 * 'The Governor Family' (tom702) authored whole by the swarm first-try
 * (the wave landed — 7,554 counted words, key [0,0,1,0,3], 6 body + 2
 * solution figures, programmatic bbox audit 0 text overlaps); seat 7.3's
 * agent died empty twice and the 35-minute law closed the run — 7.3 rides
 * RUN 49 DEBT-FIRST on its banked spec (spec-tom703.md — bank
 * always-parse, a staged seat never ships; the RUN 53 staged-close
 * precedent). RUN 48 also PAID the thrice-ridden ch.5 90-issue SVG audit
 * bank at source (ch-05.ts re-audit 0 issues × 24 figures via the run-48
 * file:// harness).
 * The verify-first ground was banked pre-prose (the pin
 * engine scripts/pin_check_tm7.py — 68/68 GREEN, every witness recomputed
 * from the raw registers at double precision — C1-C7) and the master plan
 * docs/research/tm-ch07-wip/TM_CH07_MASTER_PLAN.md committed + pushed
 * (ddc9fdd4) before any prose (the bank-first law).
 * Reference ground (reference-scan-first): the Governors chapter PDF
 * (rskr.irimee.in, 18 pp, live-fetched) + Roy Mech 'Flywheels' + the
 * exam-register formula sheet — SOURCE_LOG key eng-tm-ch07-ground.
 * THE REGISTERS (ours): the ENGINE-TMD register — 2-stroke single,
 * N = 300 rpm, omega_bar = 10pi = 31.415927 rad s^-1, P = 20 kW,
 * T_mean = 2000/pi = 636.619772 N m, W_cyc = 4000 J EXACT, the energy
 * walk [0,+2000,-800,-1200] -> cumulative [0,2000,1200,0], dE = 2000 J,
 * C_E = 0.5 EXACT, C_s = 0.02 -> I = 1000/pi^2 = 101.321184 kg m^2, rim
 * k = 0.45 m -> m_rim = 500.351439 kg, A 0.024578 m^2, thickness
 * 0.204818 m, omega band 31.101767..31.730086 = 297..303 rpm EXACT; the
 * PRESS register — 30 punches/min (T = 2 s), E_punch 1500 J, motor 1 kW
 * over the 0.1 s stroke -> dE = 1400 J EXACT, omega_bar 20, C_s 0.1 ->
 * I = 35 kg m^2 EXACT, k = 0.5 -> 140 kg EXACT, omega 19..21 EXACT; the
 * WATT-PORTER ledger (7.2's ground, banked): h = g/omega^2, h-N^2 =
 * 894.565 vs the 895 convention, Porter m 4/M 20/h 0.2 -> N 163.819846;
 * the HARTNELL register (banked): Fc1 197.392088, S1 592.176264, s 16000,
 * r2 0.135517, effort 189.424214, power 4.485192, the controlling-force
 * line F = 3555.556 r - 158.163 (stable form), the slope race 3555.556 >
 * 2388.444; the FRICTION dead-band (banked): 0.101937 / 0.050968.
 * THE SEATS SHIPPED: 7.1 (tom-turning-moment-flywheel, key [0,0,0,2,4],
 * helper tomU c406/f406) and 7.2 (tom-governor-family, key [0,0,1,0,3],
 * helper tomV c407/f407) — each 6 body + 2 solution figures.
 * THE ARC THE CHAPTER CARRIES: the diary read and the wheel sized (7.1),
 * the governor family and its character traits seated next (7.2-7.3).
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is
 * OUR OWN from OUR registers; no book figure or example appears here.
 */

export const chapter7: Chapter = {
  number: 7,
  slug: 'flywheels-and-governers',
  title: 'Flywheels, Turning Moments and Governors',
  summary:
    'Turning-moment diagrams against crank angle; coefficient of fluctuation of speed and energy; flywheel rim and spoke sizing for engines and presses; then the governor family — Porter, Proell, Hartnell and Wilson-Hartnell with sensitiveness, stability, isochronism and hunting priced; governor effort and power.',
  status: 'in-progress',
  lessons: [lessonTom701, lessonTom702],
  plannedLessons: [
    'Sensitiveness, Stability, Hunting',
  ],
}
"""


def main():
    book = READ(BOOK)
    already_swapped = "import { chapter7 } from './ch-07'" in book
    if not already_swapped:
        m = re.search(r"\{\s*number: 7,\s*slug: 'flywheels-and-governers',(.*?)\n  \},\n", book, re.S)
        assert m, "planned ch.7 object not found in book.ts"
        assert "title: 'Flywheels, Turning Moments and Governors'" in m.group(1), "ch.7 title mismatch"

    parts_src = []
    for p in PARTS:
        src = READ(os.path.join(WIP, p))
        src = re.sub(r"import type \{ Block, Lesson \}[^\n]*\n", "", src, count=1)
        src = re.sub(r"export default lessonTom\d+\n?", "", src)
        parts_src.append(src)

    body = "\n".join(parts_src)
    head, tail = CHAPTER_HEAD.split("export const chapter7: Chapter = {", 1)
    ch = head + body + "\n\nexport const chapter7: Chapter = {" + tail
    WRITE(CH07, ch)

    if already_swapped:
        book_new = book
    else:
        book_new = re.sub(
            r"  \{\s*number: 7,\s*slug: 'flywheels-and-governers',.*?\n  \},\n",
            "  chapter7,\n",
            book,
            count=1,
            flags=re.S,
        )
        assert book_new != book, "book.ts swap failed"
    if "import { chapter7 } from './ch-07'" not in book_new:
        book_new = book_new.replace(
            "import { chapter6 } from './ch-06'",
            "import { chapter6 } from './ch-06'\nimport { chapter7 } from './ch-07'",
        )
    assert "import { chapter7 } from './ch-07'" in book_new, "import not wired"
    book_new = book_new.replace(
        "STATUS: IN PROGRESS (ENG RUN 46, 2026-12-27) \u2014 ch.1 'Mechanisms and Inversion'",
        "STATUS: IN PROGRESS (ENG RUN 47, 2026-12-27) \u2014 ch.1 'Mechanisms and Inversion'",
        1,
    )
    book_new = book_new.replace(
        "ch.6 'Gear Trains' COMPLETE (2 of 2 \u2014 closed ENG RUN 46);\n * ch.7 'Flywheels, Turning Moments and Governors' through ch.10\n * 'Vibrations' planned (24 planned lessons remaining).",
        "ch.6 'Gear Trains' COMPLETE (2 of 2 \u2014 closed ENG RUN 46) and\n * ch.7 'Flywheels, Turning Moments and Governors' OPEN (1 of 3 \u2014\n * staged ENG RUN 47: 7.1 shipped, 7.2-7.3 banked for RUN 48);\n * ch.8 'Balancing' through ch.10 'Vibrations' planned (22 planned\n * lessons remaining).",
        1,
    )
    book_new = book_new.replace(
        "STATUS: IN PROGRESS (ENG RUN 47, 2026-12-27) \u2014 ch.1 'Mechanisms and Inversion'",
        "STATUS: IN PROGRESS (ENG RUN 48, 2026-12-27) \u2014 ch.1 'Mechanisms and Inversion'",
        1,
    )
    book_new = book_new.replace(
        "ch.7 'Flywheels, Turning Moments and Governors' OPEN (1 of 3 \u2014\n * staged ENG RUN 47: 7.1 shipped, 7.2-7.3 banked for RUN 48);\n * ch.8 'Balancing' through ch.10 'Vibrations' planned (22 planned\n * lessons remaining).",
        "ch.7 'Flywheels, Turning Moments and Governors' OPEN (2 of 3 \u2014\n * staged ENG RUN 48: 7.1-7.2 shipped, 7.3 banked for RUN 49);\n * ch.8 'Balancing' through ch.10 'Vibrations' planned (21 planned\n * lessons remaining).",
        1,
    )
    WRITE(BOOK, book_new)
    print("ch-07.ts written:", os.path.getsize(CH07), "bytes")
    print("book.ts swapped: ch.7 -> in-progress 2 of 3")


if __name__ == "__main__":
    main()
