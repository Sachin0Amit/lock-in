#!/usr/bin/env python3
"""assemble_sm9.py — the ENG RUN 35 CLOSE assembler for the LockIn Library repo.

CLOSES strength-of-materials chapter 9 'Columns, Buckling and Energy
Methods' COMPLETE (4 of 4) AND CLOSES THE BOOK — the shelf's SECOND book
flips 'in-progress' -> 'complete' here — per the whole-chapter cadence:
seats 9.1-9.4 were BANKED across ENG RUN 33 (verify-first ground + staged
partials) and RUN 34 (enriched to the gate) as
docs/research/sm-ch09-wip/part-som90{1,2,3,4}.ts (som901 'Euler's Column
and the End-Condition Census', som902 'Slenderness: Buckling versus
Crushing', som903 'Castigliano's Theorem', som904 'Strain Energy and
Impact Loading'), every number riding scripts/pin_check_sm9.py (43/43
GREEN pre-prose) and the quiz keys probed FREE vs the LIVE 749-key census
(9.1 [1,0,4,1,3], 9.2 [3,2,0,0,1], 9.3 [3,4,1,0,0], 9.4 [0,3,1,4,4]).
The amendment-16 SVG audit is ridden BEFORE this assembly
(sm9_svg_harness.ts, 33 figures, static round + agent-browser glyph pass,
BOTH to 0 — ENG RUN 35). Builds ch-09.ts from the four wip parts
byte-pass-through after in-memory surgery: the WIP import strip and the
chapter9 export (number/slug/title/summary read DYNAMICALLY from book.ts's
own planned ch.9 object — the registry text carried verbatim). Swaps the
book.ts planned chapter-9 object for the chapter9 import (status
'complete', plannedLessons folded to [], lessons seated 9.1 -> 9.2 ->
9.3 -> 9.4), refreshes the STATUS comment to the 9/9 census (the honest
count: 33 lessons seated, 0 planned remaining) AND FLIPS THE BOOK STATUS
to 'complete' — the second engineering book closes.

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_sm9.py
"""

import os
import re
import subprocess
import time

ROOT = "/home/z/my-project/lock-in"
SM = os.path.join(ROOT, "src/data/library/books/engineering/strength-of-materials")
WIP = os.path.join(ROOT, "docs/research/sm-ch09-wip")
CH09 = os.path.join(SM, "ch-09.ts")
BOOK = os.path.join(SM, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-som901.ts", "part-som902.ts", "part-som903.ts", "part-som904.ts"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Strength of Materials — chapter 9 "Columns, Buckling and Energy Methods"
 * — COMPLETE (4 of 4) — THE BOOK-CLOSING CHAPTER.
 *
 * BANKED ACROSS ENG RUNS 33-34 (2026-12-22/23) under the whole-chapter
 * cadence, all four seats as docs/research/sm-ch09-wip/part-som90{1,2,3,4}.ts.
 * The verify-first ground was banked first (the pin engine
 * scripts/pin_check_sm9.py — 43/43 GREEN pre-prose, every witness
 * engine-computed at the 7-decimal rounding, the C1-C8 ledger) and the
 * master plan docs/research/sm-ch09-wip/SM_CH09_MASTER_PLAN.md committed +
 * pushed before any prose (the bank-first law). Reference ground: Beer,
 * Johnston, DeWolf & Mazurek ch.11/13 arcs and Gere & Goodno ch.10-11 arcs
 * read through the downloaded book PDFs + the LibreTexts 15.1 column
 * census + NPTEL IIT KGP lectures + GATE 2026 ME Section 2 + the library's
 * own ch.1-8 registers (E 200 GPa, nu 0.30, sigma_y 250 MPa, I_z 80.0e6
 * mm⁴ / I_y 28.8e6 mm⁴, EI_z 16,000 kN·m² / EI_y 5,760 kN·m², the WS2
 * rectangle 120x200, the simply supported L 6 m specimen) — logged in
 * SOURCE_LOG + docs/research/sm-ch09-wip/refs/REFERENCE_EXTRACT.md.
 * THE AMENDMENT-16 SVG AUDIT: scripts/sm9_svg_harness.ts over all 33
 * chapter figures (6 body + 2/2/2/3 solution per seat), ridden to ZERO on
 * BOTH passes before this assembly (the static round AND the agent-browser
 * bbox pass via audit-svg-overlaps.page.js — ENG RUN 35).
 * THE SEATS: 9.1 'Euler's Column and the End-Condition Census' (som901),
 * 9.2 'Slenderness: Buckling versus Crushing' (som902), 9.3 'Castigliano's
 * Theorem' (som903), 9.4 'Strain Energy and Impact Loading' (som904).
 * Every seat's counted words ride the countLessonWords floors (>= 6,000
 * each; RUN 34's census 6,140/6,011/6,056/6,051 = 24,258 chapter words,
 * re-printed live by the assembler's job-2 census and verify-sm-ch09.ts).
 * Six-plus body figures + 2/2/2/3 solution figures per seat, all
 * code-computed SVG on the DLD slate, helper families somP/somQ/somR/somS
 * disjoint (palettes c901..c904 value-identical), quiz keys probed FREE vs
 * the LIVE census (9.1 [1,0,4,1,3], 9.2 [3,2,0,0,1], 9.3 [3,4,1,0,0],
 * 9.4 [0,3,1,4,4]; zero LIVE collisions, >= 4 distinct digits per key).
 * THE ARC THE CHAPTER CARRIES: 9.1 earns the instability itself — the
 * rigid-bar stability lesson, the Euler ODE EI v″ + P v = 0, the sine-mode
 * solution, and the END-CONDITION CENSUS on the carried WS2 column at L 4 m
 * both axes (pinned-pinned Le = L, fixed-free Le = 2L, fixed-pinned
 * Le = 0.7L with the exact tan(nL) = nL root 4.4934095 named alongside,
 * fixed-fixed Le = 0.5L; the FD eigenvalue second road); 9.2 prices WHERE
 * Euler is allowed — radius of gyration, slenderness, the two transition
 * reads (yield-intersect 88.8576588, practical cap 125.6637061), the
 * Johnson parabola on the intermediate regime, the 6,000 kN crushing cap,
 * and the secant formula's honest one-read at e = 20 mm (ec/r² = 1 EXACT,
 * the RK4 shooting road agreeing); 9.3 earns Castigliano's second theorem
 * δ = ∂U/∂P and lands THREE ch.8 anchors by a FIFTH independent road —
 * U = 20P²/(3EI) EXACT, δ_load 2.5 mm, δ_mid 2.875 mm by the dummy-load
 * artifice, θ_A 1.5e-3 rad by the dummy couple; 9.4 closes the book's
 * energy story — the member-family energy decks (axial 2.4 kJ, bending
 * 15 J, shear honestly negligible at 0.312%), the modulus of resilience
 * 0.15625 MPa and the 15 kJ yield bank, and the impact ladder (δ_st
 * 8.3333e-3 mm, IF 110.5490758, σ_max 46.0621149 MPa, the energy identity
 * verified, sudden IF = 2 and the exact IF = 12 at h = 0.5 mm) — and hands
 * the shelf to Machine Design.
 * STUDY-NEVER-REPRODUCE absolute.
 */

"""

SEAT_BANNERS = [
    "/* ==================== seat 9.1 (som901) ==================== */",
    "/* ==================== seat 9.2 (som902) ==================== */",
    "/* ==================== seat 9.3 (som903) ==================== */",
    "/* ==================== seat 9.4 (som904) ==================== */",
]

CHAPTER_TAIL_TMPL = """

export const chapter9: Chapter = {{
  number: 9,
  slug: '{slug}',
  title: '{title}',
  summary:
    '{summary}',
  status: 'complete',
  lessons: [lessonSom901, lessonSom902, lessonSom903, lessonSom904],
  plannedLessons: [],
}}
"""


def registry_ch9():
    """Read the planned ch.9 object's slug/title/summary — from book.ts while
    the planned object still stands, else from the already-built ch-09.ts
    chapter9 export (idempotent re-run after the book.ts swap)."""
    b = READ(BOOK)
    if "number: 9," not in b:
        c = READ(CH09)
        seg = c[c.index("export const chapter9: Chapter = {"):]
        seg = seg[:seg.index("status: 'complete'")]
        slug = re.search(r"slug: '([^']*)'", seg).group(1)
        title = re.search(r"title: '([^']*)'", seg).group(1)
        sm = re.search(r"summary:\s*\n\s*'((?:[^'\\]|\\.)*)'", seg)
        assert sm, "ch-09.ts: chapter9 summary not found"
        print("JOB 1: book.ts already swapped — registry text re-read from the built ch-09.ts export")
        return slug, title, sm.group(1)
    n9 = b.index("number: 9,")
    start = b.rindex("{", 0, n9)
    seg = b[start:]
    close9 = b.index("},", seg.index("plannedLessons:"))
    seg = b[start:close9 + 2]
    slug = re.search(r"slug: '([^']*)'", seg).group(1)
    title = re.search(r"title: '([^']*)'", seg).group(1)
    sm = re.search(r"summary:\s*\n\s*'((?:[^'\\]|\\.)*)'", seg)
    assert sm, "book.ts: registry ch.9 summary not found"
    return slug, title, sm.group(1)


def job1_build_ch09() -> None:
    slug, title, summary = registry_ch9()
    print(f"JOB 1: registry ch.9 read from book.ts — slug '{slug}', title '{title}', "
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
    assert "export const lessonSom901" in doc and "export const lessonSom902" in doc \
        and "export const lessonSom903" in doc and "export const lessonSom904" in doc, \
        "ch-09.ts: seat exports missing after assembly"
    WRITE(CH09, doc)
    print(f"JOB 1: built ch-09.ts ({len(doc):,} bytes) from four byte-pass-through parts")


def job2_word_census() -> None:
    # the count_sm7.ts pattern, inlined (no ninth script file): import the
    # ASSEMBLED ch-09 and count each seat with the library's countLessonWords
    count_js = (
        "const m = await import('/home/z/my-project/lock-in/src/data/library/books/"
        "engineering/strength-of-materials/ch-09.ts')\n"
        "const { countLessonWords } = await import('/home/z/my-project/lock-in/src/data/library/types.ts')\n"
        "const seats = [['9.1', m.lessonSom901], ['9.2', m.lessonSom902], "
        "['9.3', m.lessonSom903], ['9.4', m.lessonSom904]]\n"
        "let total = 0\n"
        "for (const [n, l] of seats) { const w = countLessonWords(l); total += w; "
        "console.log(n + ': ' + w + ' words ' + (w >= 6000 ? '(floor OK)' : '(FLOOR FAIL)')) }\n"
        "console.log('total: ' + total)\n"
    )
    out = subprocess.run(["bun", "-e", count_js], capture_output=True, text=True, cwd=ROOT)
    print("JOB 2: word census (countLessonWords via bun, the assembled ch-09):")
    lines = out.stdout.strip().splitlines() or out.stderr.strip().splitlines()
    print("\n".join("  " + ln for ln in lines))
    if out.returncode != 0:
        print(f"JOB 2: WARNING — census exited {out.returncode}; verify-sm-ch09.ts re-checks the floors")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "import { chapter9 } from './ch-09'" not in b:
        b = b.replace("import { chapter8 } from './ch-08'",
                      "import { chapter8 } from './ch-08'\nimport { chapter9 } from './ch-09'", 1)
        assert "import { chapter9 } from './ch-09'" in b, "book.ts: import insert failed"
    if "chapter9," not in b:
        n9 = b.index("number: 9,")
        start = b.rindex("{", 0, n9)
        seg_close = b.index("},", b.index("plannedLessons:", n9))
        b = b[:start] + "chapter9," + b[seg_close + 2:]
        assert b.count("chapter9,") == 1, "book.ts: chapter9 slot not unique"
    else:
        print("JOB 3: chapter9 already seated — object swap skipped (idempotent re-run)")
    old_status = (" * STATUS: IN PROGRESS (ENG RUN 32, 2026-12-22) — ch.1 'Stress: the Concept'\n"
                  " * COMPLETE (3 of 3), ch.2 'Strain and the Elastic Constants' COMPLETE (4 of 4),\n"
                  " * ch.3 'Axial Members' COMPLETE (3 of 3), ch.4 'Torsion of Circular Shafts'\n"
                  " * COMPLETE (4 of 4), ch.5 'Shear Force and Bending Moment Diagrams'\n"
                  " * COMPLETE (3 of 3), ch.6 'Bending Stresses in Beams' COMPLETE (4 of 4),\n"
                  " * ch.7 'Transformation of Stress and Strain' COMPLETE (4 of 4)\n"
                  " * AND ch.8 'Deflection of Beams' COMPLETE (4 of 4, all gates green); ch.9 planned (35 lessons remaining).")
    new_status = (" * STATUS: COMPLETE (ENG RUN 35, 2026-12-23) — ALL NINE chapters COMPLETE:\n"
                  " * ch.1 'Stress: the Concept' COMPLETE (3 of 3), ch.2 'Strain and the Elastic\n"
                  " * Constants' COMPLETE (4 of 4), ch.3 'Axial Members' COMPLETE (3 of 3),\n"
                  " * ch.4 'Torsion of Circular Shafts' COMPLETE (4 of 4), ch.5 'Shear Force and\n"
                  " * Bending Moment Diagrams' COMPLETE (3 of 3), ch.6 'Bending Stresses in Beams'\n"
                  " * COMPLETE (4 of 4), ch.7 'Transformation of Stress and Strain' COMPLETE (4 of 4),\n"
                  " * ch.8 'Deflection of Beams' COMPLETE (4 of 4) AND ch.9 'Columns, Buckling and\n"
                  " * Energy Methods' COMPLETE (4 of 4, all gates green) — 33 lessons, 0 remaining.")
    if old_status in b:
        b = b.replace(old_status, new_status, 1)
        print("JOB 3: STATUS comment refreshed to the 9/9 census (33 lessons, 0 remaining)")
    else:
        print("JOB 3: STATUS comment pattern not found — the swap stands without the STATUS refresh (idempotent re-run)")
    # THE BOOK-STATUS FLIP: the second engineering book closes.
    if "status: 'in-progress'," in b:
        b = b.replace("status: 'in-progress',", "status: 'complete',", 1)
        print("JOB 3: BOOK STATUS FLIPPED 'in-progress' -> 'complete' (the SECOND engineering book closes)")
    else:
        assert "status: 'complete'," in b, "book.ts: book status flip missing"
        print("JOB 3: book status already 'complete' (idempotent re-run)")
    WRITE(BOOK, b)
    print("JOB 3: swapped chapter9 into book.ts (planned object replaced by the import; "
          "chapter status complete, plannedLessons folded to [], lessons seated 9.1->9.2->9.3->9.4; "
          "BOOK CLOSED complete, 9 of 9)")


if __name__ == "__main__":
    job1_build_ch09()
    job2_word_census()
    job3_swap_book()
    for p in (CH09, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_sm9: done (files touched per amendment 7)")
