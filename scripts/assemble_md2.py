#!/usr/bin/env python3
"""assemble_md2.py — the ENG RUN 55 whole-chapter assembler for machine-design
ch.2 'Static Loading and the Failure Theories'. All three seats were
ORCHESTRATOR DIRECT-WRITTEN on the banked specs (spec-md201..203.md) after the
swarm wave died empty three-for-three (the degraded-gateway law — the
direct-write fallback behind every seat). Every number rides
scripts/pin_check_md2.py 74/74 GREEN and the word floors are 6090/6089/6026
counted words (floor 6000). Builds ch-02.ts from the wip parts
byte-pass-through (the WIP import strip + the chapter2 export with status
'complete', lessons [2.1..2.3], plannedLessons FOLDED to []), then seats
chapter2 in book.ts (import + chapters array + STATUS).

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_md2.py
"""

import os
import re

ROOT = "/home/z/my-project/lock-in"
MD = os.path.join(ROOT, "src/data/library/books/engineering/machine-design")
WIP = os.path.join(ROOT, "docs/research/md-ch02-wip")
CH2 = os.path.join(MD, "ch-02.ts")
BOOK = os.path.join(MD, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-md201.ts", "part-md202.ts", "part-md203.ts"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Machine Design — chapter 2 "Static Loading and the Failure Theories" —
 * CLOSED COMPLETE (3 of 3), ENG RUN 55 (2026-12-30, the 13:35 IST fire).
 *
 * AUTHORED IN ENG RUN 55: seats 2.1 'Ductile versus Brittle Failure' (md201),
 * 2.2 'Tresca and von Mises Priced' (md202) and 2.3 'Stress Concentration in
 * Design' (md203) — ALL THREE ORCHESTRATOR DIRECT-WRITTEN on the banked specs
 * (spec-md201..203.md) after the swarm wave died empty three-for-three (the
 * degraded-gateway law; the direct-write fallback behind every seat, the RUN
 * 50-55 precedent) — and BORN ELI5 (amendment 17, 2026-12-28): the
 * docs/project/ELI5_PEDAGOGY.md voice carries every seat (tiny sentences,
 * home-first analogies, name-and-gloss, warm coach), with the formal
 * definition anchors ("X is said to be…" + "In five-year-old words: …"
 * glosses) and the Cengage solution staircase kept, and EVERY pin intact.
 * The verify-first ground was banked pre-prose (the pin engine
 * scripts/pin_check_md2.py — 74/74 GREEN, 3 hand-constant slips caught BEFORE
 * any prose) and the bank-first commit pushed (8c906cb7) before any prose (the
 * bank-first law). Reference ground (reference-scan-first): SOURCE_LOG keys
 * eng-md-ch2-shigley-ch6 (Shigley's Mechanical Engineering Design — REAL
 * BOOK, ch.6 'Failures Resulting from Static Loading' 6.1-6.14 via the
 * Library of Congress ECIP TOC), eng-md-ch2-theories-web (the yield-locus
 * spread: Tresca/Mises max disagreement 2/sqrt(3) − 1 = 15.470054% at pure
 * shear, the hexagon inscribed in the ellipse, Huber-Henky-von Mises naming,
 * Tresca 1864 / von Mises 1913 / Bridgman's hydrostatic verdict),
 * eng-md-ch2-notch-web (q = (Kf−1)/(Kt−1), gray CI q ≈ 0.2, ductile steel
 * high q, Kf = Kt when in doubt), fetched live 2026-12-30.
 * THE REGISTERS (ours): M10 the material-census witnesses (ductile steel
 * S_yt = 250 MPa at 22% elongation; gray cast iron S_ut = 200 MPa at 0.6%;
 * the elongation ratio 36.666667; the 5% ductility boundary; the pricing law
 * ductile -> yield / brittle -> ultimate); M11 the four stress states under
 * Rankine/Tresca/von Mises: A uniaxial (100, 0, 0) -> 100/50/100 EXACT with
 * n = 2.5/5 EXACT/2.5 (the uniaxial identity sigma' = sigma); B pure shear
 * tau = 100 -> 100/100/173.205081 = tau·sqrt(3) with n = 2.5/2.5/1.443375;
 * C combined (sigma_x = 80, tau_xy = 30) -> Mohr center 40, radius 50 EXACT
 * (the 3-4-5 triangle), sigma_1 = 90 EXACT, sigma_2 = −10 EXACT, readings
 * 90/50 EXACT/95.393920 = sqrt(9100) (cross-checked by the plane-stress form
 * sqrt(6400 + 2700)), n = 2.777778/5 EXACT/2.620712; D equal biaxial
 * (100, 100, 0) -> 100/50 EXACT/100 (the hydrostatic share invisible);
 * H hydrostatic (200, 200, 200) -> Tresca 0 EXACT / Mises 0 EXACT /
 * Rankine 200 EXACT (Bridgman's experiments side with Tresca/Mises);
 * M11f the yield-locus spread: pure-shear yield 125 EXACT vs 144.337567
 * (250/sqrt(3)), ratio sqrt(3)/2 = 0.866025 EXACT, max disagreement
 * 15.470054%, the hexagon inscribed in the ellipse agreeing at the six
 * uniaxial corners; M12 the Kt census: Kirsch 1898 Kt = 3 EXACT, the
 * finite-width fit 2.506464 (d/D 0.2) / 2.155875 (d/D 0.5), the elliptical
 * law 5/3/2 EXACT for a/b = 2/1/0.5, the notch-sensitivity walk Kf = 2.8/1.4
 * EXACT at Kt = 3 and 4.6/1.8 EXACT at Kt = 5 (q = 0.9/0.2), the safe-side
 * rule Kf = Kt, the ch.1 tie re-priced 75/225 EXACT -> 10/9 = 1.111111 with
 * the all-three-theories-agree-at-the-uniaxial-edge beat, and THE design law
 * (ductile-static may often price gross; brittle-static prices Kt/Kf in full;
 * fatigue feels every notch — ch.3's hook).
 * Keys seated FREE vs the fresh LIVE census (1,193 lessons / 841 distinct
 * keys, dumped 2026-12-30T08:09:01.802Z): md201 [0,3,1,1,2], md202
 * [3,1,0,1,4], md203 [0,4,2,1,1] — pairwise ≥ 3 (4/3/4), disjoint from the
 * live bank, the md ch.1 bank and every carried seated key.
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is OUR OWN
 * from OUR registers; no book figure or example appears here.
 */

export const chapter2: Chapter = {
  number: 2,
  slug: 'static-loading-and-failure-theories',
  title: 'Static Loading and the Failure Theories',
  summary:
    'Stress states under combined loading; ductile versus brittle failure read from the material census; the maximum-principal-stress, maximum-shear (Tresca) and distortion-energy (von Mises) theories priced on worked stress states; stress concentration factors in design; and the honest choice between theories by material class.',
  status: 'complete',
  lessons: [LESSON_SLOTS],
  plannedLessons: [],
}
"""


def seat_book(book: str) -> str:
    """All book.ts surgery: import, the planned ch.2 object replaced, the
    STATUS line updated."""
    book_new = book
    if "import { chapter2 } from './ch-02'" not in book_new:
        book_new = book_new.replace(
            "import { chapter1 } from './ch-01'",
            "import { chapter1 } from './ch-01'\nimport { chapter2 } from './ch-02'",
            1,
        )
    anchor = "  {\n    number: 2,\n    slug: 'static-loading-and-failure-theories',"
    assert anchor in book_new, "planned ch.2 anchor missing"
    obj_start = book_new.index("  {\n    number: 2,", book_new.index("const chapters: Chapter[] = ["))
    obj_end = book_new.index("\n  },", obj_start) + len("\n  },")
    remainder = book_new[obj_start:obj_end]
    assert "slug: 'static-loading-and-failure-theories'" in remainder
    assert "plannedLessons" in remainder
    book_new = book_new[:obj_start] + "  chapter2," + book_new[obj_end:]
    book_new = book_new.replace(
        " * STATUS: IN PROGRESS (ENG RUN 54, 2026-12-30) — ch.1 'The Design Discipline'\n * COMPLETE (3 of 3 — closed ENG RUN 54, md101 + md102 swarm-staged whole, md103\n * orchestrator direct-write, all three seats BORN ELI5); chs 2-9 planned —\n * 9 chapters /",
        " * STATUS: IN PROGRESS (ENG RUN 55, 2026-12-30) — ch.1 'The Design Discipline'\n * COMPLETE (3 of 3 — closed ENG RUN 54) and ch.2 'Static Loading and the\n * Failure Theories' COMPLETE (3 of 3 — closed ENG RUN 55, all three seats\n * orchestrator direct-write on the banked specs, all BORN ELI5);\n * chs 3-9 planned — 9 chapters /",
        1,
    )
    assert "closed ENG RUN 55, all three seats" in book_new, "STATUS not seated"
    return book_new


def main():
    book = READ(BOOK)
    ALREADY = "closed ENG RUN 55, all three seats" in book and "const chapters: Chapter[] = [\n  chapter1,\n  chapter2," in book
    if not ALREADY:
        assert "slug: 'static-loading-and-failure-theories'" in book, "book.ts lost the planned ch.2"
        assert "chapter2," not in book, "ch.2 already seated?"

    parts_src = []
    for p in PARTS:
        src = READ(os.path.join(WIP, p))
        src = re.sub(r"import type \{ Block, Lesson \}[^\n]*\n", "", src, count=1)
        src = re.sub(r"export default lessonMd\d+\n?", "", src)
        parts_src.append(src)

    body = "\n".join(parts_src)
    slots = "lessonMd201, lessonMd202, lessonMd203"
    head, tail = CHAPTER_HEAD.split("export const chapter2: Chapter = {", 1)
    tail = tail.replace("lessons: [LESSON_SLOTS],", f"lessons: [{slots}],")
    ch = head + body + "\n\nexport const chapter2: Chapter = {" + tail
    WRITE(CH2, ch)

    if ALREADY:
        print("book.ts already seated at RUN 55 — keeping")
    else:
        WRITE(BOOK, seat_book(book))
        print("book.ts swapped: ch.2 -> CLOSED COMPLETE 3 of 3 (ENG RUN 55)")
    print("ch-02.ts written:", os.path.getsize(CH2), "bytes")


if __name__ == "__main__":
    main()
