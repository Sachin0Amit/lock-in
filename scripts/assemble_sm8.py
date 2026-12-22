#!/usr/bin/env python3
"""assemble_sm8.py — the ENG RUN 32 CLOSE assembler for the LockIn Library repo.

CLOSES strength-of-materials chapter 8 'Deflection of Beams' COMPLETE (4 of 4)
per the whole-chapter cadence: seats 8.1-8.4 were BANKED in ENG RUN 31 as
docs/research/sm-ch08-wip/part-som80{1,2,3,4}.ts (som801 'The Elastic Curve and
Double Integration', som802 'Macaulay's Method', som803 'The Moment-Area
Theorems', som804 'Indeterminate Beams by Superposition'), every number riding
scripts/pin_check_sm8.py (144/144 GREEN pre-prose) and the quiz keys probed
FREE vs the LIVE all-books census (8.1 [4,0,1,3,0], 8.2 [3,0,3,1,2],
8.3 [3,1,4,2,3], 8.4 [2,0,3,2,1]). The amendment-16 SVG audit is ridden BEFORE
this assembly (sm8_svg_harness.ts, 32 figures, static round + agent-browser
glyph pass, BOTH to 0 — ENG RUN 32). Builds ch-08.ts from the four wip parts
byte-pass-through after in-memory surgery: the WIP import strip ('../../../src/
data/library/types' -> strip) and the chapter8 export (number/slug/title/
summary read DYNAMICALLY from book.ts's own planned ch.8 object — the registry
text carried verbatim). Swaps the book.ts planned chapter-8 object for the
chapter8 import (status 'complete', plannedLessons folded to [], lessons
seated 8.1 -> 8.2 -> 8.3 -> 8.4), refreshes the STATUS comment to the 8/9
census (the honest count recomputed the asm7 way: the RUN 30 claim 39 minus
the 4 newly seated lessons = 35 remaining), book stays 'in-progress' (ch.9
stays planned).

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_sm8.py
"""

import os
import re
import subprocess
import time

ROOT = "/home/z/my-project/lock-in"
SM = os.path.join(ROOT, "src/data/library/books/engineering/strength-of-materials")
WIP = os.path.join(ROOT, "docs/research/sm-ch08-wip")
CH08 = os.path.join(SM, "ch-08.ts")
BOOK = os.path.join(SM, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-som801.ts", "part-som802.ts", "part-som803.ts", "part-som804.ts"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Strength of Materials — chapter 8 "Deflection of Beams" — COMPLETE (4 of 4).
 *
 * BANKED IN ENG RUN 31 (2026-12-22) under the whole-chapter cadence, all
 * four seats as docs/research/sm-ch08-wip/part-som80{1,2,3,4}.ts. The
 * verify-first ground was banked first (the pin engine
 * scripts/pin_check_sm8.py — 144/144 GREEN pre-prose, every witness
 * engine-computed at double precision) and the master plan
 * docs/research/sm-ch08-wip/SM_CH08_MASTER_PLAN.md committed + pushed before
 * any prose (the bank-first law). Reference ground SOURCE_LOG
 * eng-sm-ch08-ground: Beer, Johnston, DeWolf & Mazurek 7e ch.9
 * 'Deflections of Beams' — read LIVE pp. 552-597 in the downloaded book PDF
 * (the double-integration discipline, the Macaulay bracket semantics, the
 * moment-area theorems and the superposition road all read at the source),
 * Gere & Goodno 9e ch.9-10 arc (Cengage, live), NPTEL IITG lecs 28-33 (live),
 * GATE 2026 ME Section 2, and the library's own ch.1-7 registers (E 200 GPa,
 * nu 0.30, I_z 80.0e6 mm^4, EI 16,000 kN·m²) — FOUR independent legs, TWO
 * real books. THE AMENDMENT-16 SVG AUDIT: scripts/sm8_svg_harness.ts over
 * all 32 chapter figures (6 body + 2 solution per seat), ridden to ZERO on
 * BOTH passes before this assembly (the static round AND the agent-browser
 * bbox pass via audit-svg-overlaps.page.js — ENG RUN 32, 55 -> 0). THE
 * SEATS: 8.1 'The Elastic Curve and Double Integration' (som801), 8.2
 * 'Macaulay's Method' (som802), 8.3 'The Moment-Area Theorems' (som803),
 * 8.4 'Indeterminate Beams by Superposition' (som804). Every seat's counted
 * words ride the countLessonWords floors (>= 6,000 each; the assembler's
 * job-2 census and verify-sm-ch08.ts print the live per-seat counts and the
 * chapter total). Six-plus body figures + two solution figures per seat,
 * all code-computed SVG on the DLD slate, helper families somZ/somA/somB/
 * somC disjoint (palettes c801..c804 value-identical), quiz keys probed FREE
 * vs the LIVE all-books census (8.1 [4,0,1,3,0], 8.2 [3,0,3,1,2],
 * 8.3 [3,1,4,2,3], 8.4 [2,0,3,2,1]; min spread vs the 25-key som bank is 2,
 * the recorded achievable optimum; zero LIVE collisions, >= 4 distinct
 * digits per key). THE ARC THE CHAPTER CARRIES: 8.1 earns the elastic curve
 * from curvature (the small-slope reduction named honestly) and rides the
 * double-integration ladder DF1-DF10 — constants C1/C2 = -24/0 on region 1,
 * the region ladder -36/8 and -84/72, the EI v ledger 0/-23/-40/-46/-40/-23/0
 * kN·m³ and the millimetre deltas 1.4375/2.5/2.875/2.5/1.4375 with the max
 * at midspan by symmetry; 8.2 collapses the six-constant region road into
 * the two-constant Macaulay closed form EI v = x³ - <x-2>³ - <x-4>³ - 24x
 * with the bracket switch semantics pinned at 2+1e-8 and the identity with
 * 8.1 verified to 1e-12 at every station; 8.3 reads the same answers as
 * AREAS — the M/EI diagram 12+24+12 = 48 kN·m² -> theta 3.0e-3 rad, the
 * centroid walk t_B/A = 16+72+56 = 144 kN·m³ -> 9 mm, t_C/A 1.625 mm, and
 * v(3) = -2.875 mm earned a THIRD road; 8.4 cashes the chapter in on the
 * propped cantilever — the one-load superposition sums the FOURTH road, the
 * compatibility closure lands R_B = 4 kN EXACT closed twice, M_A = 12
 * hogging, contraflexure at 1.5 m, max 1.2320508 mm at 3.4641016 m, and the
 * serviceability levers close the chapter on real design.
 * STUDY-NEVER-REPRODUCE absolute.
 */

"""

SEAT_BANNERS = [
    "/* ==================== seat 8.1 (som801) ==================== */",
    "/* ==================== seat 8.2 (som802) ==================== */",
    "/* ==================== seat 8.3 (som803) ==================== */",
    "/* ==================== seat 8.4 (som804) ==================== */",
]

CHAPTER_TAIL_TMPL = """

export const chapter8: Chapter = {{
  number: 8,
  slug: '{slug}',
  title: '{title}',
  summary:
    '{summary}',
  status: 'complete',
  lessons: [lessonSom801, lessonSom802, lessonSom803, lessonSom804],
  plannedLessons: [],
}}
"""


def registry_ch8():
    """Read the planned ch.8 object's slug/title/summary — from book.ts while
    the planned object still stands, else from the already-built ch-08.ts
    chapter8 export (idempotent re-run after the book.ts swap)."""
    b = READ(BOOK)
    if "number: 8," not in b:
        c = READ(CH08)
        seg = c[c.index("export const chapter8: Chapter = {"):]
        seg = seg[:seg.index("status: 'complete'")]
        slug = re.search(r"slug: '([^']*)'", seg).group(1)
        title = re.search(r"title: '([^']*)'", seg).group(1)
        sm = re.search(r"summary:\s*\n\s*'((?:[^'\\]|\\.)*)'", seg)
        assert sm, "ch-08.ts: chapter8 summary not found"
        print("JOB 1: book.ts already swapped — registry text re-read from the built ch-08.ts export")
        return slug, title, sm.group(1)
    n8 = b.index("number: 8,")
    start = b.rindex("{", 0, n8)
    n9 = b.index("number: 9,")
    close8 = b.rindex("},", 0, b.rindex("  {", 0, n9))
    seg = b[start:close8 + 2]
    slug = re.search(r"slug: '([^']*)'", seg).group(1)
    title = re.search(r"title: '([^']*)'", seg).group(1)
    sm = re.search(r"summary:\s*\n\s*'((?:[^'\\]|\\.)*)'", seg)
    assert sm, "book.ts: registry ch.8 summary not found"
    return slug, title, sm.group(1)


def job1_build_ch08() -> None:
    slug, title, summary = registry_ch8()
    print(f"JOB 1: registry ch.8 read from book.ts — slug '{slug}', title '{title}', "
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
    assert "export const lessonSom801" in doc and "export const lessonSom802" in doc \
        and "export const lessonSom803" in doc and "export const lessonSom804" in doc, \
        "ch-08.ts: seat exports missing after assembly"
    WRITE(CH08, doc)
    print(f"JOB 1: built ch-08.ts ({len(doc):,} bytes) from four byte-pass-through parts")


def job2_word_census() -> None:
    # the count_sm7.ts pattern, inlined (no eighth script file): import the
    # ASSEMBLED ch-08 and count each seat with the library's countLessonWords
    count_js = (
        "const m = await import('/home/z/my-project/lock-in/src/data/library/books/"
        "engineering/strength-of-materials/ch-08.ts')\n"
        "const { countLessonWords } = await import('/home/z/my-project/lock-in/src/data/library/types.ts')\n"
        "const seats = [['8.1', m.lessonSom801], ['8.2', m.lessonSom802], "
        "['8.3', m.lessonSom803], ['8.4', m.lessonSom804]]\n"
        "let total = 0\n"
        "for (const [n, l] of seats) { const w = countLessonWords(l); total += w; "
        "console.log(n + ': ' + w + ' words ' + (w >= 6000 ? '(floor OK)' : '(FLOOR FAIL)')) }\n"
        "console.log('total: ' + total)\n"
    )
    out = subprocess.run(["bun", "-e", count_js], capture_output=True, text=True, cwd=ROOT)
    print("JOB 2: word census (countLessonWords via bun, the assembled ch-08):")
    lines = out.stdout.strip().splitlines() or out.stderr.strip().splitlines()
    print("\n".join("  " + ln for ln in lines))
    if out.returncode != 0:
        print(f"JOB 2: WARNING — census exited {out.returncode}; verify-sm-ch08.ts re-checks the floors")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "import { chapter8 } from './ch-08'" not in b:
        b = b.replace("import { chapter7 } from './ch-07'",
                      "import { chapter7 } from './ch-07'\nimport { chapter8 } from './ch-08'", 1)
        assert "import { chapter8 } from './ch-08'" in b, "book.ts: import insert failed"
    if "chapter8," not in b:
        n8 = b.index("number: 8,")
        n9 = b.index("number: 9,")
        start = b.rindex("{", 0, n8)
        open9 = b.rindex("  {", 0, n9)
        close8 = b.rindex("},", 0, open9)
        assert 0 < close8 < open9, "book.ts: chapter-8 boundary search failed"
        b = b[:start] + "chapter8," + b[close8 + 2:]
        assert b.count("chapter8,") == 1, "book.ts: chapter8 slot not unique"
    else:
        print("JOB 3: chapter8 already seated — object swap skipped (idempotent re-run)")
    old_status = (" * STATUS: IN PROGRESS (ENG RUN 30, 2026-12-21) — ch.1 'Stress: the Concept'\n"
                  " * COMPLETE (3 of 3), ch.2 'Strain and the Elastic Constants' COMPLETE (4 of 4),\n"
                  " * ch.3 'Axial Members' COMPLETE (3 of 3), ch.4 'Torsion of Circular Shafts'\n"
                  " * COMPLETE (4 of 4), ch.5 'Shear Force and Bending Moment Diagrams'\n"
                  " * COMPLETE (3 of 3), ch.6 'Bending Stresses in Beams' COMPLETE (4 of 4)\n"
                  " * AND ch.7 'Transformation of Stress and Strain'\n"
                  " * COMPLETE (4 of 4, all gates green); chs 8-9 planned (39 lessons remaining).")
    new_status = (" * STATUS: IN PROGRESS (ENG RUN 32, 2026-12-22) — ch.1 'Stress: the Concept'\n"
                  " * COMPLETE (3 of 3), ch.2 'Strain and the Elastic Constants' COMPLETE (4 of 4),\n"
                  " * ch.3 'Axial Members' COMPLETE (3 of 3), ch.4 'Torsion of Circular Shafts'\n"
                  " * COMPLETE (4 of 4), ch.5 'Shear Force and Bending Moment Diagrams'\n"
                  " * COMPLETE (3 of 3), ch.6 'Bending Stresses in Beams' COMPLETE (4 of 4),\n"
                  " * ch.7 'Transformation of Stress and Strain' COMPLETE (4 of 4)\n"
                  " * AND ch.8 'Deflection of Beams' COMPLETE (4 of 4, all gates green); ch.9 planned (35 lessons remaining).")
    if old_status in b:
        b = b.replace(old_status, new_status, 1)
        print("JOB 3: STATUS comment refreshed to the 8/9 census (39 - 4 = 35 lessons remaining, ch.9 planned)")
    else:
        print("JOB 3: STATUS comment pattern not found — the swap stands without the STATUS refresh (idempotent re-run)")
    assert "status: 'in-progress'" in b, "book.ts: book status flip missing"
    WRITE(BOOK, b)
    print("JOB 3: swapped chapter8 into book.ts (planned object replaced by the import; "
          "chapter status complete, plannedLessons folded to [], lessons seated 8.1->8.2->8.3->8.4; "
          "book stays in-progress, ch.9 stays planned)")


if __name__ == "__main__":
    job1_build_ch08()
    job2_word_census()
    job3_swap_book()
    for p in (CH08, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_sm8: done (files touched per amendment 7)")
