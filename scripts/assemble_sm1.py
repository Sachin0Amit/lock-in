#!/usr/bin/env python3
"""assemble_sm1.py — the ENG RUN 21 CLOSE assembler for the LockIn Library repo.

CLOSES strength-of-materials chapter 1 'Stress: the Concept' COMPLETE (3 of 3)
— the SECOND book's opening chapter, per the whole-chapter cadence: 1.1 (som101,
orchestrator-writes RUN 21 after the wave + solo relaunch died empty — 2 + 1
empty deaths, the 18th-20th consecutive record), 1.2 (som102, swarm-delivered
RUN 20 on the relaunch wave), 1.3 (som103, orchestrator-writes RUN 21). Builds
ch-01.ts from the three wip parts byte-pass-through after in-memory surgery:
the WIP import strip ('../../../src/data/library/types' -> '../../../types')
and the chapter1 export (the registry's own summary text). The seats were
authored clean in final schema (typed : Lesson exports, quiz answer field,
no section-const renaming needed — the assemble_eng10.py surgery is not
required here). Swaps the book.ts planned chapter-1 object for the chapter1
import (status 'complete', plannedLessons folded to [], lessons seated 1.1 ->
1.2 -> 1.3), refreshes the STATUS comment to the 1/9 census, flips the book
status -> 'in-progress' (chs 2-9 stay planned).

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_sm1.py
"""

import os
import re
import subprocess
import time

ROOT = "/home/z/my-project/lock-in"
SM = os.path.join(ROOT, "src/data/library/books/engineering/strength-of-materials")
WIP = os.path.join(ROOT, "docs/research/sm-ch01-wip")
CH01 = os.path.join(SM, "ch-01.ts")
BOOK = os.path.join(SM, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-som101.ts", "part-som102.ts", "part-som103.ts"]
SEATS = ["lessonSom101", "lessonSom102", "lessonSom103"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Strength of Materials — chapter 1 "Stress: the Concept" — COMPLETE (3 of 3).
 *
 * OPENED AND CLOSED ACROSS ENG RUNS 20-21 (2026-12-17, the 07:35 IST fire
 * opened the book, the 13:35 IST fire closed the chapter) under the
 * whole-chapter cadence: the verify-first ground was banked first (the pin
 * engine scripts/pin_check_sm1.py — 134/134 GREEN pre-prose, 13 hand-slip
 * roundings + 1 engine asin-bug caught before any prose; quiz keys probed
 * FREE vs the live 633-key all-books census via dump_quiz_census.ts) and the
 * master plan docs/research/sm-ch01-wip/SM_CH01_MASTER_PLAN.md committed +
 * pushed before any prose (the bank-first law, upgraded after the TENTH
 * recycle). The seats: 1.1 'Sectioning a Body: the Method of Internal Forces'
 * (som101, orchestrator-writes RUN 21 after the wave and the solo fast-tier
 * relaunch both died empty — the 18th-20th consecutive empty-death record),
 * 1.2 'Normal, Shear and Bearing Stress' (som102, swarm-delivered RUN 20),
 * 1.3 'Stress on the Oblique Plane' (som103, orchestrator-writes RUN 21).
 * THE ELEVENTH RECYCLE hit mid-RUN-21 (sandbox rolled back to the pre-pull
 * HEAD; state rebuilt from origin/main per the bank-first law — zero work
 * lost). Every seat's counted words ride the countLessonWords floors
 * (>= 6,000): som101 7,080, som102 7,900, som103 6,439 = 21,419 chapter
 * words. Six body figures + two solution figures per seat, all code-computed
 * SVG on the DLD slate, helper families somA/somB/somC disjoint
 * (palettes c101/c102/c103 value-identical), every number riding the 134
 * GREEN pins at the pinned rounding.
 *
 * THE ARC THE CHAPTER CARRIES: the book opens exactly where engineering-
 * mechanics 10.4 'The Doorstep' handed off — the witness rod (A = 200 mm²,
 * F = 40 kN, E = 200 GPa, L = 2 m -> sigma = 200 MPa, eps = 0.001,
 * delta = 2.000 mm) re-derived from an explicit cut in 1.1, re-read as
 * normal/shear/bearing stress on real joints in 1.2, and slanted onto the
 * oblique plane in 1.3 (the theta census sigma_theta = sigma0 cos²theta,
 * tau_theta = (sigma0/2) sin2theta; the 45° shear summit sigma0/2 = 100 MPa;
 * the perpendicular-pair invariant sigma + sigma' = sigma0; the stress cube
 * and the complementary-shear law tau_xy = tau_yx). STUDY-NEVER-REPRODUCE
 * absolute; reference ground SOURCE_LOG eng-sm-ch01-ground (Beer ch.1 LC
 * catdir register + MIT 2.001 lecs 12-13 + NPTEL IITKGP 105105108).
 */

"""

CHAPTER_TAIL = """

export const chapter1: Chapter = {
  number: 1,
  slug: 'stress-the-concept',
  title: 'Stress: the Concept',
  summary:
    'Internal forces revealed by sectioning; normal, shear and bearing stress with their units and sign conventions; stress on an oblique plane under axial loading; the components of stress under general loading; analysis versus design as two honest postures; and the design considerations that turn a stress into a dimension.',
  status: 'complete',
  lessons: [lessonSom101, lessonSom102, lessonSom103],
  plannedLessons: [],
}
"""


def job1_build_ch01() -> None:
    bodies = []
    for part in PARTS:
        src = READ(os.path.join(WIP, part))
        stripped = src.replace("import type { Block, Lesson } from '../../../src/data/library/types'\n", "", 1)
        assert "src/data/library/types" not in stripped, f"{part}: import strip failed"
        bodies.append(stripped.rstrip() + "\n")
    doc = CHAPTER_HEAD + "\n/* ==================== seat 1.1 (som101) ====================\n\n" \
        + bodies[0] + "\n/* ==================== seat 1.2 (som102) ====================\n\n" \
        + bodies[1] + "\n/* ==================== seat 1.3 (som103) ====================\n\n" \
        + bodies[2] + CHAPTER_TAIL
    WRITE(CH01, doc)
    print(f"JOB 1: built ch-01.ts ({len(doc):,} bytes) from three byte-pass-through parts")


def job2_word_census() -> None:
    out = subprocess.run(["bun", "scripts/tmp-sm1/count_sm1.ts"], capture_output=True, text=True, cwd=ROOT)
    print("JOB 2: word census (countLessonWords via bun):")
    print("\n".join("  " + ln for ln in out.stdout.strip().splitlines()))


def job3_swap_book() -> None:
    b = READ(BOOK)
    # the import
    if "import { chapter1 } from './ch-01'" not in b:
        b = b.replace("import type { Book, Chapter } from '../../../types'",
                      "import type { Book, Chapter } from '../../../types'\n\nimport { chapter1 } from './ch-01'", 1)
        assert "import { chapter1 } from './ch-01'" in b, "book.ts: import insert failed"
    # the chapter-1 planned object -> the imported chapter1 (it is the FIRST array element)
    m = re.search(r"const chapters: Chapter\[\] = \[\n  \{\n    number: 1,", b)
    if "chapter1," not in b and m:
        start = b.index("{", b.index("const chapters: Chapter[] = ["))
        n2 = b.index("number: 2,")
        # back up from number: 2 to the "  {" that opens chapter 2, then to the comma closing chapter 1
        open2 = b.rfind("  {", 0, n2)
        close1 = b.rfind("},", 0, open2)
        assert 0 < close1 < open2, "book.ts: chapter-1 boundary search failed"
        b = b[:start] + "chapter1," + b[close1 + 2:]
        assert b.count("chapter1,") == 1, "book.ts: chapter1 slot not unique"
    else:
        print("JOB 3: chapter1 already seated — object swap skipped (idempotent re-run)")
    # STATUS comment refresh
    old_status = " * STATUS: PLANNED (Engineering full-shelf planning pass, 2026-11-16) — 9 chapters /\n * 64 planned lessons, zero written."
    new_status = (" * STATUS: IN PROGRESS (ENG RUN 21, 2026-12-17) — ch.1 'Stress: the Concept'\n"
                  " * COMPLETE (3 of 3 lessons, 21,419 counted words, all gates green);\n"
                  " * chs 2-9 planned (61 lessons remaining). Registry order honored:")
    if old_status in b:
        b = b.replace(old_status, new_status, 1)
        print("JOB 3: STATUS comment refreshed to the 1/9 census")
    else:
        print("JOB 3: STATUS comment pattern not found — the swap stands without the STATUS refresh (idempotent re-run)")
    # book status -> in-progress (the Book object's own status line; skip on re-run)
    if "status: 'in-progress'" not in b:
        assert b.count("status: 'planned',") == 9, f"book.ts: expected 9 planned statuses (chs 2-9 + book), got {b.count('planned')}"
        # the Book object's status is the LAST 'status:' line in the file
        last = b.rindex("status: 'planned',")
        b = b[:last] + "status: 'in-progress'," + b[last + len("status: 'planned',"):]
    else:
        print("JOB 3: book status already in-progress — flip skipped (idempotent re-run)")
    WRITE(BOOK, b)
    print("JOB 3: swapped chapter1 into book.ts (planned object replaced by the import; "
          "chapter status complete, plannedLessons folded to [], lessons seated 1.1->1.2->1.3; "
          "book status -> in-progress, chs 2-9 stay planned)")


if __name__ == "__main__":
    job1_build_ch01()
    job2_word_census()
    job3_swap_book()
    for p in (CH01, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_sm1: done (files touched per amendment 7)")
