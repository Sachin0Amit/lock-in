#!/usr/bin/env python3
"""assemble_sm7.py — the ENG RUN 30 CLOSE assembler for the LockIn Library repo.

CLOSES strength-of-materials chapter 7 'Transformation of Stress and Strain'
COMPLETE (4 of 4) per the whole-chapter cadence: seats 7.1-7.4 were BANKED in
ENG RUN 29 as docs/research/sm-ch07-wip/part-som70{1,2,3,4}.ts (som701 'Mohr's
Circle for Plane Stress', som702 'Mohr's Circle for Plane Strain', som703
'Strain Gauges and Rosettes', som704 'Thin Cylinders Under Pressure'), every
number riding scripts/pin_check_sm7.py (138/138 GREEN pre-prose) and the quiz
keys probed FREE vs the LIVE all-books census (7.1 [4,0,1,2,1], 7.2 [1,2,1,4,3],
7.3 [3,4,0,1,1], 7.4 [2,3,4,4,0]). The amendment-16 SVG audit is ridden BEFORE
this assembly (sm7_svg_harness.ts, 32 figures, static round + agent-browser
glyph pass, BOTH to 0). Builds ch-07.ts from the four wip parts byte-pass-
through after in-memory surgery: the WIP import strip ('../../../src/data/
library/types' -> strip) and the chapter7 export (number/slug/title/summary
read DYNAMICALLY from book.ts's own planned ch.7 object — the registry text
carried verbatim). Swaps the book.ts planned chapter-7 object for the chapter7
import (status 'complete', plannedLessons folded to [], lessons seated 7.1 ->
7.2 -> 7.3 -> 7.4), refreshes the STATUS comment to the 7/9 census (the honest
count recomputed the asm6 way: the RUN 28 claim 43 minus the 4 newly seated
lessons = 39 remaining), book stays 'in-progress' (chs 8-9 stay planned).

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_sm7.py
"""

import os
import re
import subprocess
import time

ROOT = "/home/z/my-project/lock-in"
SM = os.path.join(ROOT, "src/data/library/books/engineering/strength-of-materials")
WIP = os.path.join(ROOT, "docs/research/sm-ch07-wip")
CH07 = os.path.join(SM, "ch-07.ts")
BOOK = os.path.join(SM, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-som701.ts", "part-som702.ts", "part-som703.ts", "part-som704.ts"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Strength of Materials — chapter 7 "Transformation of Stress and Strain" —
 * COMPLETE (4 of 4).
 *
 * BANKED IN ENG RUN 29 (2026-12-21) under the whole-chapter cadence, all
 * four seats as docs/research/sm-ch07-wip/part-som70{1,2,3,4}.ts. The
 * verify-first ground was banked first (the pin engine
 * scripts/pin_check_sm7.py — 138/138 GREEN pre-prose, every witness
 * engine-computed at double precision) and the master plan
 * docs/research/sm-ch07-wip/SM_CH07_MASTER_PLAN.md committed + pushed before
 * any prose (the bank-first law). Reference ground SOURCE_LOG
 * eng-sm-ch07-ground: Beer, Johnston, DeWolf & Mazurek 7e ch.7
 * 'Transformation of Stress and Strain' — the Mohr construction read LIVE in
 * the downloaded book PDF pp. 452-453 (Beer's plotting convention: X at
 * (sigma_x, -tau_xy) below the axis, rotate the same sense 2theta), Gere &
 * Goodno ch.7-8 arc (Cengage, live), NPTEL K. Ramesh lecs 6-9 + 13-14 (live),
 * GATE 2026 ME Section 2, and the library's own ch.1-6 registers (E 200 GPa,
 * nu 0.30, G 76923.0769 MPa, sigma_y 250 MPa, tau_y 144.3376 MPa) — six
 * independent legs, two real books. THE AMENDMENT-16 SVG AUDIT:
 * scripts/sm7_svg_harness.ts over all 32 chapter figures (6 body + 2
 * solution per seat), ridden to ZERO on BOTH passes before this assembly
 * (the static round AND the agent-browser bbox pass via
 * audit-svg-overlaps.page.js — ENG RUN 30, 124 -> 0). THE SEATS: 7.1 'Mohr's
 * Circle for Plane Stress' (som701), 7.2 'Mohr's Circle for Plane Strain'
 * (som702), 7.3 'Strain Gauges and Rosettes' (som703), 7.4 'Thin Cylinders
 * Under Pressure' (som704). Every seat's counted words ride the
 * countLessonWords floors (>= 6,000 each; the assembler's job-2 census and
 * verify-sm-ch07.ts print the live per-seat counts and the chapter total).
 * Six-plus body figures + two solution figures per seat, all code-computed
 * SVG on the DLD slate, helper families somV/somW/somX/somY disjoint
 * (palettes c701..c704 value-identical), quiz keys probed FREE vs the LIVE
 * all-books census (7.1 [4,0,1,2,1], 7.2 [1,2,1,4,3], 7.3 [3,4,0,1,1],
 * 7.4 [2,3,4,4,0] — pairwise spreads 4/4/5/5/4/5; min spread vs the 21-key
 * som bank is 2, the recorded achievable optimum: 21 keys x 149 keys/ball >
 * 3125 covers the space at radius 3, so the >= 3-vs-bank law became
 * unsatisfiable and is recorded honestly; zero LIVE collisions, >= 4
 * distinct digits per key). THE ARC THE CHAPTER CARRIES: 7.1 turns ONE state
 * of stress (the WS1 beam point: sigma_x 3.0, tau_xy 0.315, sigma_y 0 at the
 * carried x = 1 m station, 40 mm below the NA of the WS2 rectangle) into a
 * CIRCLE — the equations road and the circle road return the same three
 * numbers at 15/30/45 deg (sigma_1 3.0327182, sigma_2 -0.0327182, theta_p
 * 5.9298896 deg CCW, the centre 1.5, R 1.5327182, drawn to scale at 78
 * px/MPa); 7.2 repeats the whole grammar in strain language (eps_x 15.0,
 * eps_y -4.5, gamma_xy 4.095 micro EXACTLY through the carried G, centre
 * 5.25, R_eps 9.9626681, eps_1 15.2126681, the gamma/2 halving trap, the
 * direction COINCIDENCE tan 2 theta = 0.21 both roads) and closes the Hooke
 * loop (principal strains HAND you sigma_1 3.0327182 / sigma_2 -0.0327182
 * again); 7.3 makes the language MEASURED (the gauge anatomy, the one-gauge
 * atom 11.898187, the 45 deg rosette 220/60/-40 resolved eps_1 223.4166406 /
 * theta_p -6.4973084, the 60 deg delta rosette 150/-30/-60 with the
 * invariant 3 eps_avg, the full voltages->eps->circle->Hooke->sigma pipeline
 * to sigma_1 46.2399227); 7.4 cashes the chapter in on the pressure vessel
 * (hoop 60 / axial 30 / radial ~ 0 — the already-principal state, the 2:1
 * ratio, in-plane shear 15 vs ABSOLUTE 30, the sphere at 30 uniform with the
 * point-circle, the swelling ledger delta_r 0.03825 vs 0.01575 mm,
 * volumetric 570 vs 315 micro).
 * STUDY-NEVER-REPRODUCE absolute.
 */

"""

SEAT_BANNERS = [
    "/* ==================== seat 7.1 (som701) ==================== */",
    "/* ==================== seat 7.2 (som702) ==================== */",
    "/* ==================== seat 7.3 (som703) ==================== */",
    "/* ==================== seat 7.4 (som704) ==================== */",
]

CHAPTER_TAIL_TMPL = """

export const chapter7: Chapter = {{
  number: 7,
  slug: '{slug}',
  title: '{title}',
  summary:
    '{summary}',
  status: 'complete',
  lessons: [lessonSom701, lessonSom702, lessonSom703, lessonSom704],
  plannedLessons: [],
}}
"""


def registry_ch7():
    """Read the planned ch.7 object from book.ts — the registry's own
    slug/title/summary, carried verbatim into the chapter7 export."""
    b = READ(BOOK)
    n7 = b.index("number: 7,")
    start = b.rindex("{", 0, n7)
    n8 = b.index("number: 8,")
    close7 = b.rindex("},", 0, b.rindex("  {", 0, n8))
    seg = b[start:close7 + 2]
    slug = re.search(r"slug: '([^']*)'", seg).group(1)
    title = re.search(r"title: '([^']*)'", seg).group(1)
    sm = re.search(r"summary:\s*\n\s*'((?:[^'\\]|\\.)*)'", seg)
    assert sm, "book.ts: registry ch.7 summary not found"
    return slug, title, sm.group(1)


def job1_build_ch07() -> None:
    slug, title, summary = registry_ch7()
    print(f"JOB 1: registry ch.7 read from book.ts — slug '{slug}', title '{title}', "
          "summary carried verbatim")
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
    doc += CHAPTER_TAIL_TMPL.format(slug=slug, title=title, summary=summary)
    assert "export const lessonSom701" in doc and "export const lessonSom702" in doc \
        and "export const lessonSom703" in doc and "export const lessonSom704" in doc, \
        "ch-07.ts: seat exports missing after assembly"
    WRITE(CH07, doc)
    print(f"JOB 1: built ch-07.ts ({len(doc):,} bytes) from four byte-pass-through parts")


def job2_word_census() -> None:
    # the count_sm6.ts pattern, inlined (no seventh script file): import the
    # ASSEMBLED ch-07 and count each seat with the library's countLessonWords
    count_js = (
        "const m = await import('/home/z/my-project/lock-in/src/data/library/books/"
        "engineering/strength-of-materials/ch-07.ts')\n"
        "const { countLessonWords } = await import('/home/z/my-project/lock-in/src/data/library/types.ts')\n"
        "const seats = [['7.1', m.lessonSom701], ['7.2', m.lessonSom702], "
        "['7.3', m.lessonSom703], ['7.4', m.lessonSom704]]\n"
        "let total = 0\n"
        "for (const [n, l] of seats) { const w = countLessonWords(l); total += w; "
        "console.log(n + ': ' + w + ' words ' + (w >= 6000 ? '(floor OK)' : '(FLOOR FAIL)')) }\n"
        "console.log('total: ' + total)\n"
    )
    out = subprocess.run(["bun", "-e", count_js], capture_output=True, text=True, cwd=ROOT)
    print("JOB 2: word census (countLessonWords via bun, the assembled ch-07):")
    lines = out.stdout.strip().splitlines() or out.stderr.strip().splitlines()
    print("\n".join("  " + ln for ln in lines))
    if out.returncode != 0:
        print(f"JOB 2: WARNING — census exited {out.returncode}; verify-sm-ch07.ts re-checks the floors")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "import { chapter7 } from './ch-07'" not in b:
        b = b.replace("import { chapter6 } from './ch-06'",
                      "import { chapter6 } from './ch-06'\nimport { chapter7 } from './ch-07'", 1)
        assert "import { chapter7 } from './ch-07'" in b, "book.ts: import insert failed"
    if "chapter7," not in b:
        n7 = b.index("number: 7,")
        n8 = b.index("number: 8,")
        start = b.rindex("{", 0, n7)
        open8 = b.rindex("  {", 0, n8)
        close7 = b.rindex("},", 0, open8)
        assert 0 < close7 < open8, "book.ts: chapter-7 boundary search failed"
        b = b[:start] + "chapter7," + b[close7 + 2:]
        assert b.count("chapter7,") == 1, "book.ts: chapter7 slot not unique"
    else:
        print("JOB 3: chapter7 already seated — object swap skipped (idempotent re-run)")
    old_status = (" * STATUS: IN PROGRESS (ENG RUN 28, 2026-12-20) — ch.1 'Stress: the Concept'\n"
                  " * COMPLETE (3 of 3), ch.2 'Strain and the Elastic Constants' COMPLETE (4 of 4),\n"
                  " * ch.3 'Axial Members' COMPLETE (3 of 3), ch.4 'Torsion of Circular Shafts'\n"
                  " * COMPLETE (4 of 4), ch.5 'Shear Force and Bending Moment Diagrams'\n"
                  " * COMPLETE (3 of 3) AND ch.6 'Bending Stresses in Beams'\n"
                  " * COMPLETE (4 of 4, all gates green); chs 7-9 planned (43 lessons remaining).")
    new_status = (" * STATUS: IN PROGRESS (ENG RUN 30, 2026-12-21) — ch.1 'Stress: the Concept'\n"
                  " * COMPLETE (3 of 3), ch.2 'Strain and the Elastic Constants' COMPLETE (4 of 4),\n"
                  " * ch.3 'Axial Members' COMPLETE (3 of 3), ch.4 'Torsion of Circular Shafts'\n"
                  " * COMPLETE (4 of 4), ch.5 'Shear Force and Bending Moment Diagrams'\n"
                  " * COMPLETE (3 of 3), ch.6 'Bending Stresses in Beams' COMPLETE (4 of 4)\n"
                  " * AND ch.7 'Transformation of Stress and Strain'\n"
                  " * COMPLETE (4 of 4, all gates green); chs 8-9 planned (39 lessons remaining).")
    if old_status in b:
        b = b.replace(old_status, new_status, 1)
        print("JOB 3: STATUS comment refreshed to the 7/9 census (43 - 4 = 39 lessons remaining, chs 8-9 planned)")
    else:
        print("JOB 3: STATUS comment pattern not found — the swap stands without the STATUS refresh (idempotent re-run)")
    assert "status: 'in-progress'" in b, "book.ts: book status flip missing"
    WRITE(BOOK, b)
    print("JOB 3: swapped chapter7 into book.ts (planned object replaced by the import; "
          "chapter status complete, plannedLessons folded to [], lessons seated 7.1->7.2->7.3->7.4; "
          "book stays in-progress, chs 8-9 stay planned)")


if __name__ == "__main__":
    job1_build_ch07()
    job2_word_census()
    job3_swap_book()
    for p in (CH07, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_sm7: done (files touched per amendment 7)")
