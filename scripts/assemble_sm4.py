#!/usr/bin/env python3
"""assemble_sm4.py — the ENG RUN 26 CLOSE assembler for the LockIn Library repo.

CLOSES strength-of-materials chapter 4 'Torsion of Circular Shafts'
COMPLETE (4 of 4) per the whole-chapter cadence: all four seats were BANKED
in RUN 25 (the 07:35 IST fire) as docs/research/sm-ch04-wip/part-som401..404.ts
(orchestrator-writes after the wave + fast-tier solo relaunch died empty —
the 28th-31st record; THE NINTH RECYCLE hit mid-seat, state rebuilt from
origin/main per the bank-first law, zero work lost). RUN 26 pre-close
caught the RUN 25 prose drift in the quiz keys (the RUN 22 engine-truth
class, quiz variant) and re-seated the options to the probed-FREE keys per
the hin re-seat law (scripts/reseat_sm4_keys.py, commit ab9bdd14) BEFORE
this assembly. Builds ch-04.ts from the four wip parts byte-pass-through
after in-memory surgery: the WIP import strip
('../../../src/data/library/types' -> strip; the head imports from
'../../../types') and the chapter4 export (the registry's own summary
text). Swaps the book.ts planned chapter-4 object for the chapter4 import
(status 'complete', plannedLessons folded to [], lessons seated
4.1 -> 4.2 -> 4.3 -> 4.4), refreshes the STATUS comment to the 4/9 census,
book stays 'in-progress' (chs 5-9 stay planned).

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_sm4.py
"""

import os
import subprocess
import time

ROOT = "/home/z/my-project/lock-in"
SM = os.path.join(ROOT, "src/data/library/books/engineering/strength-of-materials")
WIP = os.path.join(ROOT, "docs/research/sm-ch04-wip")
CH04 = os.path.join(SM, "ch-04.ts")
BOOK = os.path.join(SM, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-som401.ts", "part-som402.ts", "part-som403.ts", "part-som404.ts"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Strength of Materials — chapter 4 "Torsion of Circular Shafts" —
 * COMPLETE (4 of 4).
 *
 * BANKED IN ENG RUN 25 (2026-12-19, the 07:35 IST fire), CLOSED IN ENG RUN
 * 26 (2026-12-19, the 13:35 IST fire) under the whole-chapter cadence: the
 * verify-first ground was banked first (the pin engine scripts/
 * pin_check_sm4.py — 189/189 GREEN pre-prose, every witness engine-computed
 * at double precision with the engine-truth corrections applied BEFORE any
 * prose: the hollow comparator priced against the SAME-OUTER solid 60 —
 * weight 0.5556 / J 0.8025 / tau 1.2462 — the two-wall split T_A 480 /
 * T_C 320 short-stiff-takes-more, two Bredt twist unit-scale fixes) and
 * the master plan docs/research/sm-ch04-wip/SM_CH04_MASTER_PLAN.md
 * committed + pushed before any prose (the bank-first law). The wave (4
 * parallel authoring agents) + one fast-tier solo relaunch ALL died empty
 * (the 28th-31st record, the degraded-gateway law) — all four seats landed
 * by ORCHESTRATOR-WRITES per the amendment-5 ladder, banked + pushed per
 * seat (31f7a3a3 / ee4a8d41+7fcf286b / 5ba6d64d / 0906e70b). THE RUN 26
 * PRE-CLOSE CATCH: the RUN 25 prose drifted from the probed quiz keys (the
 * RUN 22 engine-truth class, quiz variant) — the as-written keys collided
 * twice vs the LIVE census and broke the spread laws; the options were
 * re-seated to the probed-FREE keys per the hin re-seat law
 * (scripts/reseat_sm4_keys.py, commit ab9bdd14: per-question option swaps,
 * content verbatim, positions moved; explains ride the concept, untouched).
 * THE SEATS: 4.1 'The Torsion Formula Earned' (som401), 4.2 'Angle of
 * Twist and Power Transmission' (som402), 4.3 'Indeterminate Shafts and
 * Design' (som403), 4.4 'The Honest Limits: Noncircular and Thin-Walled'
 * (som404). Every seat's counted words ride the countLessonWords floors
 * (>= 6,000): som401 6,013, som402 6,006, som403 6,014, som404 6,055 —
 * the chapter 24,088. Six-plus body figures + two solution figures per
 * seat, all code-computed SVG on the DLD slate, helper families
 * somK/somL/somM/somN disjoint (palettes c401/c402/c403/c404
 * value-identical), every number riding the 189 GREEN pins at the pinned
 * rounding. THE ARC THE CHAPTER CARRIES: 4.1 earns the torsion formula
 * from the three-step geometry-material-equilibrium read on the witness
 * shaft WS1 (d 40, L 1.5 m, T 800 N·m: J 251327.4123 mm⁴, tau_max
 * 63.6620 MPa with the linear ladder 15.9155/31.8310/47.7465/63.6620,
 * phi 0.0620681 rad = 3.5564 deg, gamma_max 8.2758e-4, Zp 12566.3706);
 * 4.2 turns the crank — phi = TL/(GJ), P = T·omega with the 10 kW/600 rpm
 * register (T 159.1549 N·m), the same-torque twins, the design register
 * where TWIST GOVERNS (tau_allow 40 -> d 27.2632 vs the 2-deg limit ->
 * d 27.8749; chosen d 28 margins 0.9231/0.9823); 4.3 opens indeterminacy
 * (the two-wall split 480/320 short-stiff-takes-more, the mixed
 * flexibility split 304.4599/495.5401, the parallel shares
 * 164.9485/835.0515, release-and-superpose X 320 = T_C) and the design
 * craft (the four-line checklist, stress concentrations K 1.35 fillet /
 * 1.70 keyway); 4.4 names the honest limits — the square read (45.0721
 * approx, corners zero), the rectangle ladder (a/b 2: c1 0.246, c2
 * 0.229), the Bredt box (q 369.8225 N/mm, tau 92.4556 MPa) and the
 * thin-tube identity (Bredt = the exact thin limit, 42.4413 both roads)
 * — and the three-shaft finale (solid FAILS 159.1549, tube PASS FOS
 * 3.4009). STUDY-NEVER-REPRODUCE absolute; reference ground SOURCE_LOG
 * eng-sm-ch04-ground (Beer 8e ch.3 Torsion register incl. Statically
 * Indeterminate Shafts + Design of Transmission Shafts; Gere & Goodno 9e
 * ch.3 via the Cengage faculty TOC; NPTEL IITKGP 105105108 lecs 18-21
 * Torsion-I..IV; MIT 2.001/3.11; GATE 2026 ME + VTU BCV301 — six
 * independent legs, two real books).
 */

"""

CHAPTER_TAIL = """

export const chapter4: Chapter = {
  number: 4,
  slug: 'torsion-of-circular-shafts',
  title: 'Torsion of Circular Shafts',
  summary:
    'The torsion formula earned from the geometry of a twisted circular shaft; angle of twist and power transmission; statically indeterminate shafts; design of transmission shafts; stress concentrations; and the honest limits — noncircular members and thin-walled hollow shafts named, not hidden.',
  status: 'complete',
  lessons: [lessonSom401, lessonSom402, lessonSom403, lessonSom404],
  plannedLessons: [],
}
"""

SEAT_BANNERS = [
    "/* ==================== seat 4.1 (som401) ====================",
    "/* ==================== seat 4.2 (som402) ====================",
    "/* ==================== seat 4.3 (som403) ====================",
    "/* ==================== seat 4.4 (som404) ====================",
]


def job1_build_ch04() -> None:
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
    WRITE(CH04, doc)
    print(f"JOB 1: built ch-04.ts ({len(doc):,} bytes) from four byte-pass-through parts")


def job2_word_census() -> None:
    out = subprocess.run(["bun", "scripts/count_sm4.ts"], capture_output=True, text=True, cwd=ROOT)
    print("JOB 2: word census (countLessonWords via bun):")
    print("\n".join("  " + ln for ln in (out.stdout.strip().splitlines() or [out.stderr.strip()])))


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "import { chapter4 } from './ch-04'" not in b:
        b = b.replace("import { chapter3 } from './ch-03'",
                      "import { chapter3 } from './ch-03'\nimport { chapter4 } from './ch-04'", 1)
        assert "import { chapter4 } from './ch-04'" in b, "book.ts: import insert failed"
    if "chapter4," not in b:
        n4 = b.index("number: 4,")
        n5 = b.index("number: 5,")
        start = b.rindex("{", 0, n4)
        open5 = b.rindex("  {", 0, n5)
        close4 = b.rindex("},", 0, open5)
        assert 0 < close4 < open5, "book.ts: chapter-4 boundary search failed"
        b = b[:start] + "chapter4," + b[close4 + 2:]
        assert b.count("chapter4,") == 1, "book.ts: chapter4 slot not unique"
    else:
        print("JOB 3: chapter4 already seated — object swap skipped (idempotent re-run)")
    old_status = (" * STATUS: IN PROGRESS (ENG RUN 24, 2026-12-19) — ch.1 'Stress: the Concept'\n"
                  " * COMPLETE (3 of 3), ch.2 'Strain and the Elastic Constants' COMPLETE (4 of 4)\n"
                  " * AND ch.3 'Axial Members' COMPLETE (3 of 3, all gates green); chs 4-9 planned\n"
                  " * (54 lessons remaining).")
    new_status = (" * STATUS: IN PROGRESS (ENG RUN 26, 2026-12-19) — ch.1 'Stress: the Concept'\n"
                  " * COMPLETE (3 of 3), ch.2 'Strain and the Elastic Constants' COMPLETE (4 of 4),\n"
                  " * ch.3 'Axial Members' COMPLETE (3 of 3) AND ch.4 'Torsion of Circular Shafts'\n"
                  " * COMPLETE (4 of 4, all gates green); chs 5-9 planned (50 lessons remaining).")
    if old_status in b:
        b = b.replace(old_status, new_status, 1)
        print("JOB 3: STATUS comment refreshed to the 4/9 census")
    else:
        print("JOB 3: STATUS comment pattern not found — the swap stands without the STATUS refresh (idempotent re-run)")
    assert "status: 'in-progress'" in b, "book.ts: book status flip missing"
    WRITE(BOOK, b)
    print("JOB 3: swapped chapter4 into book.ts (planned object replaced by the import; "
          "chapter status complete, plannedLessons folded to [], lessons seated 4.1->4.2->4.3->4.4; "
          "book stays in-progress, chs 5-9 stay planned)")


if __name__ == "__main__":
    job1_build_ch04()
    job2_word_census()
    job3_swap_book()
    for p in (CH04, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_sm4: done (files touched per amendment 7)")
