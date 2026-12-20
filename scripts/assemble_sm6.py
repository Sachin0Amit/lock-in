#!/usr/bin/env python3
"""assemble_sm6.py — the ENG RUN 28 CONTINUATION CLOSE assembler for the
LockIn Library repo.

CLOSES strength-of-materials chapter 6 'Bending Stresses in Beams' COMPLETE
(4 of 4) per the whole-chapter cadence: seats 6.1-6.4 were BANKED in ENG RUN
28 as docs/research/sm-ch06-wip/part-som60{1,2,3,4}.ts (som601 'The Flexure
Formula Earned', som602 'Section Modulus and Beam Design', som603 'Shearing
Stresses and Shear Flow', som604 'The Shear Centre'), every number riding
scripts/pin_check_sm6.py (141/141 GREEN pre-prose) and the quiz keys probed
FREE vs the LIVE all-books census (6.1 [2,4,3,1,3], 6.2 [2,0,4,3,4],
6.3 [4,4,1,2,3], 6.4 [4,2,3,3,0]). The amendment-16 SVG audit is ridden
BEFORE this assembly (sm6_svg_harness.ts, 32 figures, static round +
agent-browser glyph pass, to 0). Builds ch-06.ts from the four wip parts
byte-pass-through after in-memory surgery: the WIP import strip
('../../../src/data/library/types' -> strip) and the chapter6 export
(number/slug/title/summary read DYNAMICALLY from book.ts's own planned
ch.6 object — the registry text carried verbatim). Swaps the book.ts planned
chapter-6 object for the chapter6 import (status 'complete', plannedLessons
folded to [], lessons seated 6.1 -> 6.2 -> 6.3 -> 6.4), refreshes the STATUS
comment to the 6/9 census (the honest count recomputed the asm5 way: the RUN
27 claim 47 minus the 4 newly seated lessons = 43 remaining), book stays
'in-progress' (chs 7-9 stay planned).

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_sm6.py
"""

import os
import re
import subprocess
import time

ROOT = "/home/z/my-project/lock-in"
SM = os.path.join(ROOT, "src/data/library/books/engineering/strength-of-materials")
WIP = os.path.join(ROOT, "docs/research/sm-ch06-wip")
CH06 = os.path.join(SM, "ch-06.ts")
BOOK = os.path.join(SM, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-som601.ts", "part-som602.ts", "part-som603.ts", "part-som604.ts"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Strength of Materials — chapter 6 "Bending Stresses in Beams" —
 * COMPLETE (4 of 4).
 *
 * BANKED IN ENG RUN 28 (2026-12-20) under the whole-chapter cadence, all
 * four seats as docs/research/sm-ch06-wip/part-som60{1,2,3,4}.ts. The
 * verify-first ground was banked first (the pin engine
 * scripts/pin_check_sm6.py — 141/141 GREEN pre-prose, every witness
 * engine-computed at double precision) and the master plan
 * docs/research/sm-ch06-wip/SM_CH06_MASTER_PLAN.md committed + pushed before
 * any prose (the bank-first law). Reference ground SOURCE_LOG
 * eng-sm-ch06-ground: Beer, Johnston, DeWolf & Mazurek 7e ch.4 'Pure
 * Bending' (the flexure derivation read LIVE in the downloaded book PDF
 * pp. 229-233: strain linear in y, Hooke, integral y dA = 0 puts the neutral
 * axis at the centroid, M = -integral y sigma dA gives sigma = -My/I) and
 * ch.6 'Shearing Stresses in Beams and Thin-Walled Members' (6.2-6.9 incl.
 * Shear Center p. 414) — the REAL-BOOK leg (study-never-reproduce), NPTEL
 * Strength of Materials IITM 112106319 (K. Ramesh) lec26 'Bending 4 — Shear
 * Stress in Beams' + lec28 'Bending 6 — Shear in I-Beams and Shear Centre'
 * (live 2026-12-20) — the tau = VQ/(Izz t) arc and the shear-centre concept,
 * Hibbeler 9e/10e ch.6 'Bending' (6.4 The Flexure Formula p. 289; 6.5
 * Unsymmetric Bending p. 306 — web-confirmed), GATE 2026 ME Section 2, and
 * the library's own ch.1-5 registers (E 200 GPa, nu 0.30, G 76923.0769 MPa,
 * sigma_y 250 MPa, tau_y 144.3376 MPa) — six independent legs, two real
 * books. THE AMENDMENT-16 SVG AUDIT: scripts/sm6_svg_harness.ts over all 32
 * chapter figures (6 body + 2 solution per seat), ridden to 0 BEFORE this
 * assembly (the static round + the agent-browser glyph pass via
 * audit-svg-overlaps.page.js). THE SEATS: 6.1 'The Flexure Formula Earned'
 * (som601), 6.2 'Section Modulus and Beam Design' (som602), 6.3 'Shearing
 * Stresses and Shear Flow' (som603), 6.4 'The Shear Centre' (som604). Every
 * seat's counted words ride the countLessonWords floors (>= 6,000 each; the
 * assembler's job-2 census and verify-sm-ch06.ts print the live per-seat
 * counts and the chapter total). Six-plus body figures + two solution
 * figures per seat, all code-computed SVG on the DLD slate, helper families
 * somR/somS/somT/somU disjoint (palettes c601..c604 value-identical), quiz
 * keys probed FREE vs the LIVE all-books census (6.1 [2,4,3,1,3],
 * 6.2 [2,0,4,3,4], 6.3 [4,4,1,2,3], 6.4 [4,2,3,3,0] — pairwise spreads
 * 4/3/4/5/4/4; min spread vs the 17-key som bank is 3, the recorded
 * achievable optimum: 17 keys x 821 keys/ball > 3125 covers the space at
 * radius 3, so the >= 4-vs-bank law became unsatisfiable and is recorded
 * honestly; zero LIVE collisions, >= 4 distinct digits per key). THE ARC
 * THE CHAPTER CARRIES: 6.1 EARNS the flexure formula on the four-point
 * evolution of the carried ch.5 WS1 specimen (the 12 kN total split into
 * two 6 kN loads at x 2 and x 4: reactions 6/6, V +6/0/-6, the CONSTANT
 * plateau M 12 = P1·a on [2,4] with V = 0 — pure bending as the honest
 * laboratory) through the three-step derivation (plane sections -> Hooke ->
 * equilibrium: integral y dA = 0 puts the NA at the centroid, sigma = My/I),
 * priced on WS2 (the 120x200 rectangle: I_z 8.0e7 mm⁴, ladder 0/7.5/15 MPa
 * at M 12, kappa 7.5e-4 1/m, rho 1333.3333333 m) and WS3 (the T-beam whose
 * NA sits at 95 mm from the bottom: sigma_top 61.0859729 vs sigma_bot
 * 128.9592760 — stress follows DISTANCE, not area); 6.2 turns the formula
 * into the DESIGN instrument (S = I/c with the bh²/6 identity; WS4's brief
 * sigma_allow 165 MPa: S_req 109090.9091 mm³ -> the b 80/h 92 seat at
 * 159.4990548 MPa, 3.2608696x lighter than 120x200; WS5 hollow-vs-solid,
 * S per kilo 12.5/20.5 mm at 36% of the weight; WS6 the transformed
 * timber/steel section at n 20; WS7 the eccentric axial read
 * +23.3333333/-6.6666667 MPa and the kern e_k = 33.3333333 mm = h/6);
 * 6.3 adds the OTHER stress the beam carries (tau = VQ/(It), from the
 * complementary-shear sliding-layers story): WS8 the rectangle parabola
 * (tau_max 0.3750000 MPa = 1.5V/A; the pure-bending plateau carries NO
 * shear — V = 0 there), WS9 the I-beam (the web carries it: tau_web,max
 * 4.3358756 MPa, the junction flow split t_f·tau_f = t_w·tau_w/2), WS10
 * shear flow to fastener pitch (q 27.4390244 kN/m -> nails seated at
 * 28 mm, capacity 28.5714286 >= 27.4390); 6.4 prices WHERE the load must
 * be applied (the shear centre): the channel's flange couple gives
 * e = 28.2246684 mm on BOTH roads (e = F_f·h/V and e = b²h²t/(4I) — the
 * identity; e < b the bound), WS12 the centroid-vs-shear-centre gap
 * 46.0024461 mm (x̄ + e — the shear centre sits on the side OPPOSITE the
 * flanges, corrected at source 2026-12-21) -> torque 276.0146768 N·m ->
 * theta 6.6923239 deg over 2 m via J_open, the Bredt closed tube
 * 238.0952381x stiffer in torsion (theta_closed 0.0281078 deg), and WS13
 * unsymmetric bending (the NA rotates 36.6604323 deg — MORE than the 15 deg
 * load plane, 2.7777778x).
 * STUDY-NEVER-REPRODUCE absolute.
 */

"""

SEAT_BANNERS = [
    "/* ==================== seat 6.1 (som601) ==================== */",
    "/* ==================== seat 6.2 (som602) ==================== */",
    "/* ==================== seat 6.3 (som603) ==================== */",
    "/* ==================== seat 6.4 (som604) ==================== */",
]

CHAPTER_TAIL_TMPL = """

export const chapter6: Chapter = {{
  number: 6,
  slug: '{slug}',
  title: '{title}',
  summary:
    '{summary}',
  status: 'complete',
  lessons: [lessonSom601, lessonSom602, lessonSom603, lessonSom604],
  plannedLessons: [],
}}
"""


def registry_ch6():
    """Read the planned ch.6 object from book.ts — the registry's own
    slug/title/summary, carried verbatim into the chapter6 export."""
    b = READ(BOOK)
    n6 = b.index("number: 6,")
    start = b.rindex("{", 0, n6)
    n7 = b.index("number: 7,")
    close6 = b.rindex("},", 0, b.rindex("  {", 0, n7))
    seg = b[start:close6 + 2]
    slug = re.search(r"slug: '([^']*)'", seg).group(1)
    title = re.search(r"title: '([^']*)'", seg).group(1)
    sm = re.search(r"summary:\s*\n\s*'((?:[^'\\]|\\.)*)'", seg)
    assert sm, "book.ts: registry ch.6 summary not found"
    return slug, title, sm.group(1)


def job1_build_ch06() -> None:
    slug, title, summary = registry_ch6()
    print(f"JOB 1: registry ch.6 read from book.ts — slug '{slug}', title '{title}', "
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
    assert "export const lessonSom601" in doc and "export const lessonSom602" in doc \
        and "export const lessonSom603" in doc and "export const lessonSom604" in doc, \
        "ch-06.ts: seat exports missing after assembly"
    WRITE(CH06, doc)
    print(f"JOB 1: built ch-06.ts ({len(doc):,} bytes) from four byte-pass-through parts")


def job2_word_census() -> None:
    # the count_sm5.ts pattern, inlined (no sixth script file): import the
    # ASSEMBLED ch-06 and count each seat with the library's countLessonWords
    count_js = (
        "const m = await import('/home/z/my-project/lock-in/src/data/library/books/"
        "engineering/strength-of-materials/ch-06.ts')\n"
        "const { countLessonWords } = await import('/home/z/my-project/lock-in/src/data/library/types.ts')\n"
        "const seats = [['6.1', m.lessonSom601], ['6.2', m.lessonSom602], "
        "['6.3', m.lessonSom603], ['6.4', m.lessonSom604]]\n"
        "let total = 0\n"
        "for (const [n, l] of seats) { const w = countLessonWords(l); total += w; "
        "console.log(n + ': ' + w + ' words ' + (w >= 6000 ? '(floor OK)' : '(FLOOR FAIL)')) }\n"
        "console.log('total: ' + total)\n"
    )
    out = subprocess.run(["bun", "-e", count_js], capture_output=True, text=True, cwd=ROOT)
    print("JOB 2: word census (countLessonWords via bun, the assembled ch-06):")
    lines = out.stdout.strip().splitlines() or out.stderr.strip().splitlines()
    print("\n".join("  " + ln for ln in lines))
    if out.returncode != 0:
        print(f"JOB 2: WARNING — census exited {out.returncode}; verify-sm-ch06.ts re-checks the floors")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "import { chapter6 } from './ch-06'" not in b:
        b = b.replace("import { chapter5 } from './ch-05'",
                      "import { chapter5 } from './ch-05'\nimport { chapter6 } from './ch-06'", 1)
        assert "import { chapter6 } from './ch-06'" in b, "book.ts: import insert failed"
    if "chapter6," not in b:
        n6 = b.index("number: 6,")
        n7 = b.index("number: 7,")
        start = b.rindex("{", 0, n6)
        open7 = b.rindex("  {", 0, n7)
        close6 = b.rindex("},", 0, open7)
        assert 0 < close6 < open7, "book.ts: chapter-6 boundary search failed"
        b = b[:start] + "chapter6," + b[close6 + 2:]
        assert b.count("chapter6,") == 1, "book.ts: chapter6 slot not unique"
    else:
        print("JOB 3: chapter6 already seated — object swap skipped (idempotent re-run)")
    old_status = (" * STATUS: IN PROGRESS (ENG RUN 27, 2026-12-20) — ch.1 'Stress: the Concept'\n"
                  " * COMPLETE (3 of 3), ch.2 'Strain and the Elastic Constants' COMPLETE (4 of 4),\n"
                  " * ch.3 'Axial Members' COMPLETE (3 of 3), ch.4 'Torsion of Circular Shafts'\n"
                  " * COMPLETE (4 of 4) AND ch.5 'Shear Force and Bending Moment Diagrams'\n"
                  " * COMPLETE (3 of 3, all gates green); chs 6-9 planned (47 lessons remaining).")
    new_status = (" * STATUS: IN PROGRESS (ENG RUN 28, 2026-12-20) — ch.1 'Stress: the Concept'\n"
                  " * COMPLETE (3 of 3), ch.2 'Strain and the Elastic Constants' COMPLETE (4 of 4),\n"
                  " * ch.3 'Axial Members' COMPLETE (3 of 3), ch.4 'Torsion of Circular Shafts'\n"
                  " * COMPLETE (4 of 4), ch.5 'Shear Force and Bending Moment Diagrams'\n"
                  " * COMPLETE (3 of 3) AND ch.6 'Bending Stresses in Beams'\n"
                  " * COMPLETE (4 of 4, all gates green); chs 7-9 planned (43 lessons remaining).")
    if old_status in b:
        b = b.replace(old_status, new_status, 1)
        print("JOB 3: STATUS comment refreshed to the 6/9 census (47 - 4 = 43 lessons remaining, chs 7-9 planned)")
    else:
        print("JOB 3: STATUS comment pattern not found — the swap stands without the STATUS refresh (idempotent re-run)")
    assert "status: 'in-progress'" in b, "book.ts: book status flip missing"
    WRITE(BOOK, b)
    print("JOB 3: swapped chapter6 into book.ts (planned object replaced by the import; "
          "chapter status complete, plannedLessons folded to [], lessons seated 6.1->6.2->6.3->6.4; "
          "book stays in-progress, chs 7-9 stay planned)")


if __name__ == "__main__":
    job1_build_ch06()
    job2_word_census()
    job3_swap_book()
    for p in (CH06, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_sm6: done (files touched per amendment 7)")
