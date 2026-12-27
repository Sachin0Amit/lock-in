#!/usr/bin/env python3
"""assemble_tm7.py — the ENG RUN 49 ship assembler for theory-of-machines
ch.7 'Flywheels, Turning Moments and Governors' — the CHAPTER CLOSE: seat
7.3 'Sensitiveness, Stability, Hunting' (tom703) authored whole by the
orchestrator direct-write on the banked spec (spec-tom703.md) after the
swarm wave died empty FOUR times across RUNS 48-49 (the degraded-gateway
law; the RUN 47/41-48 direct-write precedent). BORN ELI5 (amendment 17,
2026-12-28): docs/project/ELI5_PEDAGOGY.md voice, every formal anchor and
Cengage staircase kept, every pin intact.

Seats banked as docs/research/tm-ch07-wip/part-tom70{1,2,3}.ts (every
number riding scripts/pin_check_tm7.py 75/75 GREEN — C1-C7 carried + the
new C8 solution-figure sub-registers). Builds ch-07.ts from the wip parts
byte-pass-through after in-memory surgery (the WIP import strip + the
chapter7 export with status 'complete' and plannedLessons FOLDED), then
swaps the book.ts census comment for the closed state.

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

PARTS = ["part-tom701.ts", "part-tom702.ts", "part-tom703.ts"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 7 "Flywheels, Turning Moments and
 * Governors" — COMPLETE (3 of 3), the close of ENG RUN 49.
 *
 * AUTHORED IN ENG RUN 47 (2026-12-27, the 07:35 IST fire): seat 7.1
 * 'Turning-Moment Diagrams and the Flywheel' (tom701) authored whole by
 * the orchestrator direct-write on the banked spec after the wave died
 * empty twice (cycles nine and ten — the degraded-gateway law).
 * AUTHORED IN ENG RUN 48 (2026-12-27, the 13:35 IST fire): seat 7.2
 * 'The Governor Family' (tom702) authored whole by the swarm first-try
 * (7,554 counted words, key [0,0,1,0,3], 6 body + 2 solution figures);
 * the ch.5 90-issue SVG audit bank PAID at source (re-audit 0 × 24).
 * AUTHORED IN ENG RUN 49 (2026-12-28, the 01:35 IST fire): seat 7.3
 * 'Sensitiveness, Stability, Hunting' (tom703) authored whole by the
 * orchestrator direct-write on its banked spec after the swarm died
 * empty FOUR times across RUNS 48-49 — and BORN ELI5 (amendment 17,
 * 2026-12-28): the docs/project/ELI5_PEDAGOGY.md voice carries the
 * whole seat (tiny sentences, home-first analogies, name-and-gloss,
 * warm coach), with the formal definition anchors ("X is said to be…"
 * + "In five-year-old words: …" glosses) and the Cengage solution
 * staircase kept, and EVERY pin intact — the transitional voice state
 * before the ELI5 retrofit campaign reaches this book.
 * The verify-first ground was banked pre-prose (the pin
 * engine scripts/pin_check_tm7.py — now 75/75 GREEN, every witness
 * recomputed from the raw registers at double precision — C1-C7 + the
 * new C8 solution-figure sub-registers) and the master plan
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
 * 2388.444; the FRICTION dead-band (banked): 0.101937 / 0.050968; the
 * 7.3 CHARACTER READ (banked): sensitiveness 30/300 = 0.1 EXACT, the
 * Porter companion 0.025978, the isochronous comparator N = 402.633696
 * rpm for ALL radii (omega^2 = a/m = 1777.778), the intercept -158.163
 * (the stable form F = ar - b; F = 0 at r = 0.044482), the crossings
 * r1 = 0.100000 EXACT and r2 = 0.135517; the S1 sub-register — the third
 * parabola N3 = 360 rpm, slope m*omega3^2 = 2842.446068, crossing
 * r3 = 0.221794; the S2 sub-register — F = 20 N re-price 0.169895 /
 * 0.084947 (the band rides the friction, x20/12 = 1.667); the carried
 * law omega_P = -omega_S/(2r) glanced back in the chapter close.
 * THE SEATS SHIPPED: 7.1 (tom-turning-moment-flywheel, key [0,0,0,2,4],
 * helper tomU c406/f406), 7.2 (tom-governor-family, key [0,0,1,0,3],
 * helper tomV c407/f407) and 7.3 (tom-sensitiveness-stability-hunting,
 * key [0,0,2,3,2], helper tomW c408/f408, BORN ELI5) — each 6 body +
 * 2 solution figures.
 * THE ARC THE CHAPTER CARRIED: the diary read and the wheel sized (7.1),
 * the governor family seated (7.2), the quality of the watch priced —
 * sensitiveness, stability, isochronism, hunting, the dead-band, the
 * design tension, the ledger closed (7.3).
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is
 * OUR OWN from OUR registers; no book figure or example appears here.
 */

export const chapter7: Chapter = {
  number: 7,
  slug: 'flywheels-and-governers',
  title: 'Flywheels, Turning Moments and Governors',
  summary:
    'Turning-moment diagrams against crank angle; coefficient of fluctuation of speed and energy; flywheel rim and spoke sizing for engines and presses; then the governor family — Porter, Proell, Hartnell and Wilson-Hartnell with sensitiveness, stability, isochronism and hunting priced; governor effort and power.',
  status: 'complete',
  lessons: [lessonTom701, lessonTom702, lessonTom703],
  plannedLessons: [],
}
"""


def main():
    book = READ(BOOK)
    assert "import { chapter7 } from './ch-07'" in book, "book.ts lost the ch.7 import"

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

    book_new = book.replace(
        "STATUS: IN PROGRESS (ENG RUN 48, 2026-12-27) \u2014 ch.1 'Mechanisms and Inversion'",
        "STATUS: IN PROGRESS (ENG RUN 49, 2026-12-28) \u2014 ch.1 'Mechanisms and Inversion'",
        1,
    )
    book_new = book_new.replace(
        "ch.7 'Flywheels, Turning Moments and Governors' OPEN (2 of 3 \u2014\n * staged ENG RUN 48: 7.1-7.2 shipped, 7.3 banked for RUN 49);\n * ch.8 'Balancing' through ch.10 'Vibrations' planned (21 planned\n * lessons remaining).",
        "ch.7 'Flywheels, Turning Moments and Governors' COMPLETE\n * (3 of 3 \u2014 closed ENG RUN 49, seat 7.3 BORN ELI5);\n * ch.8 'Balancing' through ch.10 'Vibrations' planned (20 planned\n * lessons remaining).",
        1,
    )
    if book_new != book:
        assert "COMPLETE\n * (3 of 3 \u2014 closed ENG RUN 49" in book_new, "census comment not closed"
        WRITE(BOOK, book_new)
        print("book.ts swapped: ch.7 -> COMPLETE 3 of 3 (closed ENG RUN 49)")
    else:
        assert "ch.7 'Flywheels, Turning Moments and Governors' COMPLETE" in book, "book.ts neither old nor closed state"
        print("book.ts already carries the closed state (idempotent re-run)")
    print("ch-07.ts written:", os.path.getsize(CH07), "bytes")


if __name__ == "__main__":
    main()
