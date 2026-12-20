#!/usr/bin/env python3
"""assemble_sm5.py — the ENG RUN 27 CONTINUATION CLOSE assembler for the
LockIn Library repo.

CLOSES strength-of-materials chapter 5 'Shear Force and Bending Moment
Diagrams' COMPLETE (3 of 3) per the whole-chapter cadence: seats 5.1 + 5.2
were BANKED in ENG RUN 27 (the 01:35 IST fire, orchestrator-writes — the
32nd-34th empty-death record) and seat 5.3 was BANKED in this fire
(orchestrator-writes per the amendment-5 ladder; commit 8296155a), all as
docs/research/sm-ch05-wip/part-som50{1,2,3}.ts. The amendment-16 SVG audit
was ridden BEFORE this assembly (sm5_svg_harness.ts, 24 figures, 61 -> 5 ->
1 -> 0 across three at-source rounds). Builds ch-05.ts from the three wip
parts byte-pass-through after in-memory surgery: the WIP import strip
('../../../src/data/library/types' -> strip; the head imports from
'../../../types') and the chapter5 export (the registry's own summary
text). Swaps the book.ts planned chapter-5 object for the chapter5 import
(status 'complete', plannedLessons folded to [], lessons seated
5.1 -> 5.2 -> 5.3), refreshes the STATUS comment to the 5/9 census, book
stays 'in-progress' (chs 6-9 stay planned).

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_sm5.py
"""

import os
import subprocess
import time

ROOT = "/home/z/my-project/lock-in"
SM = os.path.join(ROOT, "src/data/library/books/engineering/strength-of-materials")
WIP = os.path.join(ROOT, "docs/research/sm-ch05-wip")
CH05 = os.path.join(SM, "ch-05.ts")
BOOK = os.path.join(SM, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-som501.ts", "part-som502.ts", "part-som503.ts"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Strength of Materials — chapter 5 "Shear Force and Bending Moment
 * Diagrams" — COMPLETE (3 of 3).
 *
 * BANKED IN ENG RUN 27 (2026-12-20, the 01:35 IST fire: seats 5.1 + 5.2) AND
 * ITS CONTINUATION FIRE (the 07:35 IST slot: seat 5.3) under the whole-chapter
 * cadence, CLOSED in the continuation run. The verify-first ground was banked
 * first (the pin engine scripts/pin_check_sm5.py — 116/116 GREEN pre-prose,
 * every witness engine-computed at double precision) and the master plan
 * docs/research/sm-ch05-wip/SM_CH05_MASTER_PLAN.md committed + pushed before
 * any prose (the bank-first law). Reference ground SOURCE_LOG
 * eng-sm-ch05-ground: Beer & Johnston 7e ch.5 'Analysis and Design of Beams
 * for Bending' (web re-confirmed 2026-12-20), Gere & Goodno 9e ch.4 'Shear
 * Forces and Bending Moments' (WebAssign TOC live 2026-12-20 — the
 * singularity-function bookkeeping arc), MIT OCW 2.001 LEC 5-6 + MIT 1.050,
 * NPTEL IITM 112106319 (K. Ramesh) + 112107147 lec25 (S.P. Harsha, live on
 * digimat), GATE 2026 ME Section 2 — six independent legs, two real books.
 * The authoring wave + fast-tier solo relaunch died empty across both fires
 * (the 32nd-34th record, the degraded-gateway law) — all three seats landed
 * by ORCHESTRATOR-WRITES per the amendment-5 ladder. THE AMENDMENT-16 SVG
 * AUDIT: scripts/sm5_svg_harness.ts over all 24 chapter figures, 61 -> 5 ->
 * 1 -> 0 across three at-source rounds before assembly. THE SEATS: 5.1 'The
 * Diagrams as a Fluent Craft' (som501), 5.2 'Load, Shear and Moment: the
 * Differential Relations' (som502), 5.3 'Singularity Functions for Beam
 * Bookkeeping' (som503). Every seat's counted words ride the countLessonWords
 * floors (>= 6,000): som501 6,029, som502 6,148, som503 6,361 — the chapter
 * 18,538. Six-plus body figures + two solution figures per seat, all
 * code-computed SVG on the DLD slate, helper families somO/somP/somQ disjoint
 * (palettes c501/c502/c503 value-identical), quiz keys probed FREE vs the LIVE
 * all-books census (5.1 [2,3,2,3,0], 5.2 [3,1,4,1,0], 5.3 [1,4,3,0,0] —
 * pairwise spreads 4/4/4, >= 4 vs the som bank). THE ARC THE CHAPTER CARRIES:
 * 5.1 draws the diagrams fluently on WS1 (P 12 at midspan of L 6: reactions
 * 6/6, V +6/-6, M ladder 6/12/18/12/6, M_max 18 = P·L/4) and WS4 (the
 * overhang: reactions 3.3333333/8.6666667, M 10 at x 3, -4 at B, the free-end
 * closures, contraflexure at 5.1428571); 5.2 states the differential
 * relations dV/dx = -w and dM/dx = V and prices them on WS2 (w 4: the vertex
 * 18 = wL²/8 at x 3), WS3 (the mixed load: R 10.5/11.5, the vertex
 * 22.0416667 at x 4.1666667, the signed-area walk 21/1/0.0416667/-22.0416667)
 * and WS5 (the couple: V continuous, M jumping +15); 5.3 compresses every
 * witness into one-line bracket form — WS6 = WS3 in brackets
 * (V = 10.5<x>⁰ − 10<x−2>⁰ − 3<x−4>¹, M = 10.5<x>¹ − 10<x−2>¹ −
 * 1.5<x−4>², true Unicode superscripts in prose and comments alike)
 * brute-forced EQUAL to the piecewise road on a 33-point lattice, the degree
 * ladder from q to V to M (each integration raises the bracket degree by
 * one), the couple rungs, and the closure bookkeeping that signs every line.
 * STUDY-NEVER-REPRODUCE absolute.
 */

"""

CHAPTER_TAIL = """

export const chapter5: Chapter = {
  number: 5,
  slug: 'shear-force-and-bending-moment',
  title: 'Shear Force and Bending Moment Diagrams',
  summary:
    'The beam vocabulary (support and load types); internal forces in beams; shear and bending-moment diagrams drawn fluently with the load-shear-moment differential relations; singularity functions as the compact notation; design of prismatic beams for bending introduced — the craft every later structural and machine chapter assumes.',
  status: 'complete',
  lessons: [lessonSom501, lessonSom502, lessonSom503],
  plannedLessons: [],
}
"""

SEAT_BANNERS = [
    "/* ==================== seat 5.1 (som501) ====================",
    "/* ==================== seat 5.2 (som502) ====================",
    "/* ==================== seat 5.3 (som503) ====================",
]


def job1_build_ch05() -> None:
    bodies = []
    for part in PARTS:
        src = READ(os.path.join(WIP, part))
        stripped = src.replace("import type { Block, Lesson } from '../../../src/data/library/types'\n", "", 1)
        assert "src/data/library/types" not in stripped, f"{part}: import strip failed"
        assert "export const lessonSom" in stripped, f"{part}: lesson export missing"
        bodies.append(stripped.rstrip() + "\n")
    doc = CHAPTER_HEAD
    for i, body in enumerate(bodies):
        doc += "\n" + SEAT_BANNERS[i] + "\n\n" + body
    doc += CHAPTER_TAIL
    WRITE(CH05, doc)
    print(f"JOB 1: built ch-05.ts ({len(doc):,} bytes) from three byte-pass-through parts")


def job2_word_census() -> None:
    out = subprocess.run(["bun", "scripts/count_sm5.ts"], capture_output=True, text=True, cwd=ROOT)
    print("JOB 2: word census (countLessonWords via bun):")
    print("\n".join("  " + ln for ln in (out.stdout.strip().splitlines() or [out.stderr.strip()])))


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "import { chapter5 } from './ch-05'" not in b:
        b = b.replace("import { chapter4 } from './ch-04'",
                      "import { chapter4 } from './ch-04'\nimport { chapter5 } from './ch-05'", 1)
        assert "import { chapter5 } from './ch-05'" in b, "book.ts: import insert failed"
    if "chapter5," not in b:
        n5 = b.index("number: 5,")
        n6 = b.index("number: 6,")
        start = b.rindex("{", 0, n5)
        open6 = b.rindex("  {", 0, n6)
        close5 = b.rindex("},", 0, open6)
        assert 0 < close5 < open6, "book.ts: chapter-5 boundary search failed"
        b = b[:start] + "chapter5," + b[close5 + 2:]
        assert b.count("chapter5,") == 1, "book.ts: chapter5 slot not unique"
    else:
        print("JOB 3: chapter5 already seated — object swap skipped (idempotent re-run)")
    old_status = (" * STATUS: IN PROGRESS (ENG RUN 26, 2026-12-19) — ch.1 'Stress: the Concept'\n"
                  " * COMPLETE (3 of 3), ch.2 'Strain and the Elastic Constants' COMPLETE (4 of 4),\n"
                  " * ch.3 'Axial Members' COMPLETE (3 of 3) AND ch.4 'Torsion of Circular Shafts'\n"
                  " * COMPLETE (4 of 4, all gates green); chs 5-9 planned (50 lessons remaining).")
    new_status = (" * STATUS: IN PROGRESS (ENG RUN 27, 2026-12-20) — ch.1 'Stress: the Concept'\n"
                  " * COMPLETE (3 of 3), ch.2 'Strain and the Elastic Constants' COMPLETE (4 of 4),\n"
                  " * ch.3 'Axial Members' COMPLETE (3 of 3), ch.4 'Torsion of Circular Shafts'\n"
                  " * COMPLETE (4 of 4) AND ch.5 'Shear Force and Bending Moment Diagrams'\n"
                  " * COMPLETE (3 of 3, all gates green); chs 6-9 planned (47 lessons remaining).")
    if old_status in b:
        b = b.replace(old_status, new_status, 1)
        print("JOB 3: STATUS comment refreshed to the 5/9 census")
    else:
        print("JOB 3: STATUS comment pattern not found — the swap stands without the STATUS refresh (idempotent re-run)")
    assert "status: 'in-progress'" in b, "book.ts: book status flip missing"
    WRITE(BOOK, b)
    print("JOB 3: swapped chapter5 into book.ts (planned object replaced by the import; "
          "chapter status complete, plannedLessons folded to [], lessons seated 5.1->5.2->5.3; "
          "book stays in-progress, chs 6-9 stay planned)")


if __name__ == "__main__":
    job1_build_ch05()
    job2_word_census()
    job3_swap_book()
    for p in (CH05, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_sm5: done (files touched per amendment 7)")
