#!/usr/bin/env python3
"""assemble_sm2.py — the ENG RUN 22 CLOSE assembler for the LockIn Library repo.

CLOSES strength-of-materials chapter 2 'Strain and the Elastic Constants'
COMPLETE (4 of 4) per the whole-chapter cadence: 2.1 (som201, orchestrator-
writes RUN 22 after the wave died empty), 2.2 (som202, orchestrator-writes
RUN 22 after the wave + fast-tier solo relaunch died empty — the 21st-25th
record), 2.3 (som203, orchestrator-writes RUN 22 after the wave + solo
relaunch died empty — the 26th-27th record; the THIRTEENTH RECYCLE hit
mid-seat and state was rebuilt from origin/main per the bank-first law),
2.4 (som204, orchestrator-writes RUN 22). Builds ch-02.ts from the four wip
parts byte-pass-through after in-memory surgery: the WIP import strip
('../../../src/data/library/types' -> '../../../types') and the chapter2
export (the registry's own summary text). Swaps the book.ts planned chapter-2
object for the chapter2 import (status 'complete', plannedLessons folded to
[], lessons seated 2.1 -> 2.2 -> 2.3 -> 2.4), refreshes the STATUS comment to
the 2/9 census, book stays 'in-progress' (chs 3-9 stay planned).

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_sm2.py
"""

import os
import re
import subprocess
import time

ROOT = "/home/z/my-project/lock-in"
SM = os.path.join(ROOT, "src/data/library/books/engineering/strength-of-materials")
WIP = os.path.join(ROOT, "docs/research/sm-ch02-wip")
CH02 = os.path.join(SM, "ch-02.ts")
BOOK = os.path.join(SM, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-som201.ts", "part-som202.ts", "part-som203.ts", "part-som204.ts"]
SEATS = ["lessonSom201", "lessonSom202", "lessonSom203", "lessonSom204"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Strength of Materials — chapter 2 "Strain and the Elastic Constants" —
 * COMPLETE (4 of 4).
 *
 * OPENED AND CLOSED IN ENG RUN 22 (2026-12-18, the 07:35 IST fire continued
 * the 01:35 IST fire's seats) under the whole-chapter cadence: the
 * verify-first ground was banked first (the pin engine scripts/pin_check_sm2.py
 * — 100/100 GREEN pre-prose; quiz keys probed FREE vs the live 636-key
 * all-books census via dump_quiz_census.ts) and the master plan
 * docs/research/sm-ch02-wip/SM_CH02_MASTER_PLAN.md committed + pushed before
 * any prose (the bank-first law). The seats: 2.1 'The Stress-Strain Diagram,
 * Read Honestly' (som201, orchestrator-writes after the wave died empty +
 * a word-floor top-up), 2.2 'Hooke, Poisson and the Shear Relation'
 * (som202, orchestrator-writes after the wave + fast-tier solo relaunch died
 * empty — the 21st-25th record), 2.3 'The Testing Laboratory: UTM, Hardness,
 * Impact' (som203, orchestrator-writes after the wave + solo relaunch died
 * empty — the 26th-27th record; THE THIRTEENTH RECYCLE hit mid-seat, state
 * rebuilt from origin/main per the bank-first law, zero work lost), 2.4
 * 'Deformation of Solids: Elastic and Plastic' (som204, orchestrator-writes).
 * THE ENGINE-TRUTH CORRECTION: the pre-prose bank's Brinell pin targets
 * 228.7618/550.6341 were 2.4e-5/1.8e-4-relative spec drift against the pin
 * engine's own double-precision computation — fixed to engine truth
 * 228.7671/550.7336 BEFORE any prose rode them (the RUN 21 engine-truth law);
 * pin_check_sm2 re-run ALL GREEN. Every seat's counted words ride the
 * countLessonWords floors (>= 6,000): som201 ~6,1xx, som202 ~6,050, som203
 * 6,187, som204 6,005. Six-plus body figures + two solution figures per
 * seat, all code-computed SVG on the DLD slate, helper families
 * somD/somE/somF/somG disjoint (palettes c201/c202/c203/c204
 * value-identical), every number riding the 100 GREEN pins at the pinned
 * rounding.
 *
 * THE ARC THE CHAPTER CARRIES: ch.1's witness rod (sigma = 200 MPa) is
 * RE-READ as strain (eps 0.001000, delta 2.000 mm, 1000 microstrain) in
 * 2.1 with the chapter's OWN tabulated ductile-steel register (E = 200 GPa,
 * prop limit (0.0011, 220), yield 250.0000 with the plateau 0.00125 -> 0.015,
 * hardening (0.02,330) (0.05,380) (0.10,395) (0.18,400), fracture (0.25,320),
 * elongation 25.0%, R.A. 45.0%) — the 0.2% offset construction and the
 * true-stress bridge to necking included; 2.2 reduces the elastic zone to
 * three constants and one identity (Hooke, Poisson eps_lat = -nu·eps_ax,
 * G = E/(2(1+nu)) = 76923.0769 exact, dilatation e = eps(1-2nu), the
 * nu = 0.5 incompressibility bound); 2.3 walks the laboratory — the UTM's
 * F-delta record converted to the material diagram by /A0 = 78.5398 mm² and
 * /L0 = 50 mm, the extensometer's 0.055 mm leg seating the elastic slope,
 * Brinell 228.7671 with the 3.45x heuristic (HBW 200 -> 690.0; sigma_u 400
 * -> HBW 115.9420) and the Charpy ladder (294.3000 -> 78.4800, absorbed
 * 215.8200 J) with the DBTT shelves 200/10 J and the BCC/FCC divide; 2.4
 * prices the unload ledger (recovery 0.0016500 + set 0.0183500 = 0.0200,
 * gauge 0.0825 + 0.9175 mm), strain hardening as the raised wall (330.0000,
 * +80.0000), the fatigue knee Se = 200.0000 (aluminum no knee) and the two
 * safety ratios 1.6667 / 2.6667 — with the strength-menu reading of the
 * hardening table (marginal rates 4000/1666.6667/300/62.5) and the named
 * plastic-deep territory (residual stresses, Bauschinger). STUDY-NEVER-
 * REPRODUCE absolute; reference ground SOURCE_LOG eng-sm-ch02-ground (Beer
 * ch.2 LC catdir register + NPTEL IITKGP 105105108 lecs 7-14 + MIT 2.001 +
 * the GATE 2026 ME testing line).
 */

"""

CHAPTER_TAIL = """

export const chapter2: Chapter = {
  number: 2,
  slug: 'strain-and-the-elastic-constants',
  title: 'Strain and the Elastic Constants',
  summary:
    'Normal strain under axial loading; the stress-strain diagram for ductile and brittle materials read on a real test — proportional limit, yield, strain hardening, necking, true stress and true strain; Hooke\\u2019s law, the modulus E, Poisson\\u2019s ratio and the shear modulus with the relation among them; the universal testing machine, hardness and impact testing as the laboratory census; elastic versus plastic behaviour and fatigue named.',
  status: 'complete',
  lessons: [lessonSom201, lessonSom202, lessonSom203, lessonSom204],
  plannedLessons: [],
}
"""


def job1_build_ch02() -> None:
    bodies = []
    for part in PARTS:
        src = READ(os.path.join(WIP, part))
        stripped = src.replace("import type { Block, Lesson } from '../../../src/data/library/types'\n", "", 1)
        assert "src/data/library/types" not in stripped, f"{part}: import strip failed"
        bodies.append(stripped.rstrip() + "\n")
    doc = CHAPTER_HEAD \
        + "\n/* ==================== seat 2.1 (som201) ====================\n\n" + bodies[0] \
        + "\n/* ==================== seat 2.2 (som202) ====================\n\n" + bodies[1] \
        + "\n/* ==================== seat 2.3 (som203) ====================\n\n" + bodies[2] \
        + "\n/* ==================== seat 2.4 (som204) ====================\n\n" + bodies[3] \
        + CHAPTER_TAIL
    WRITE(CH02, doc)
    print(f"JOB 1: built ch-02.ts ({len(doc):,} bytes) from four byte-pass-through parts")


def job2_word_census() -> None:
    out = subprocess.run(["bun", "scripts/tmp-sm2/count_sm2.ts"], capture_output=True, text=True, cwd=ROOT)
    print("JOB 2: word census (countLessonWords via bun):")
    print("\n".join("  " + ln for ln in (out.stdout.strip().splitlines() or [out.stderr.strip()])))


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "import { chapter2 } from './ch-02'" not in b:
        b = b.replace("import { chapter1 } from './ch-01'",
                      "import { chapter1 } from './ch-01'\nimport { chapter2 } from './ch-02'", 1)
        assert "import { chapter2 } from './ch-02'" in b, "book.ts: import insert failed"
    if "chapter2," not in b:
        n2 = b.index("number: 2,")
        n3 = b.index("number: 3,")
        start = b.rindex("{", 0, n2)
        open3 = b.rindex("  {", 0, n3)
        close2 = b.rindex("},", 0, open3)
        assert 0 < close2 < open3, "book.ts: chapter-2 boundary search failed"
        b = b[:start] + "chapter2," + b[close2 + 2:]
        assert b.count("chapter2,") == 1, "book.ts: chapter2 slot not unique"
    else:
        print("JOB 3: chapter2 already seated — object swap skipped (idempotent re-run)")
    old_status = (" * STATUS: IN PROGRESS (ENG RUN 21, 2026-12-17) — ch.1 'Stress: the Concept'\n"
                  " * COMPLETE (3 of 3 lessons, 21,419 counted words, all gates green);\n"
                  " * chs 2-9 planned (61 lessons remaining).")
    new_status = (" * STATUS: IN PROGRESS (ENG RUN 22, 2026-12-18) — ch.1 'Stress: the Concept'\n"
                  " * COMPLETE (3 of 3) AND ch.2 'Strain and the Elastic Constants'\n"
                  " * COMPLETE (4 of 4, all gates green); chs 3-9 planned (57 lessons remaining).")
    if old_status in b:
        b = b.replace(old_status, new_status, 1)
        print("JOB 3: STATUS comment refreshed to the 2/9 census")
    else:
        print("JOB 3: STATUS comment pattern not found — the swap stands without the STATUS refresh (idempotent re-run)")
    assert "status: 'in-progress'" in b, "book.ts: book status flip missing"
    WRITE(BOOK, b)
    print("JOB 3: swapped chapter2 into book.ts (planned object replaced by the import; "
          "chapter status complete, plannedLessons folded to [], lessons seated 2.1->2.2->2.3->2.4; "
          "book stays in-progress, chs 3-9 stay planned)")


if __name__ == "__main__":
    job1_build_ch02()
    job2_word_census()
    job3_swap_book()
    for p in (CH02, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_sm2: done (files touched per amendment 7)")
