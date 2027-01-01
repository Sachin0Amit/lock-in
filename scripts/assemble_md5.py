#!/usr/bin/env python3
"""assemble_md5.py — the ENG RUN 59 whole-chapter assembler for machine-design
ch.5 'Shafts, Keys and Couplings'. All three seats were ORCHESTRATOR
DIRECT-WRITTEN on the banked specs (spec-md501..503.md) after the swarm wave
died empty (the degraded-gateway law, twelfth cycle — the direct-write
fallback behind every seat, per the RUN 50-58 precedent). Builds ch-05.ts
from the wip parts byte-pass-through (the WIP import strip + the chapter5
export with status 'complete', lessons [5.1..5.3], plannedLessons FOLDED to
[]), then seats chapter5 in book.ts (import + chapters array + STATUS).

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_md5.py
"""

import os
import re

ROOT = "/home/z/my-project/lock-in"
MD = os.path.join(ROOT, "src/data/library/books/engineering/machine-design")
WIP = os.path.join(ROOT, "docs/research/md-ch05-wip")
CH5 = os.path.join(MD, "ch-05.ts")
BOOK = os.path.join(MD, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-md501.ts", "part-md502.ts", "part-md503.ts"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Machine Design — chapter 5 "Shafts, Keys and Couplings" —
 * CLOSED COMPLETE (3 of 3), ENG RUN 59 (2027-01-01, the 07:35 IST fire).
 *
 * AUTHORED IN ENG RUN 59: seats 5.1 'The Shaft Design Equation' (md501),
 * 5.2 'Keys and Splines Priced' (md502) and 5.3 'Couplings and Their Honest
 * Flexibility' (md503) — ALL THREE ORCHESTRATOR DIRECT-WRITTEN on the banked
 * specs (spec-md501..503.md) after the swarm wave died empty (the
 * degraded-gateway law, twelfth cycle; the direct-write fallback behind every
 * seat, the RUN 50-58 precedent) — and BORN ELI5 (amendment 17, 2026-12-28):
 * the docs/project/ELI5_PEDAGOGY.md voice carries every seat (tiny sentences,
 * home-first analogies, name-and-gloss, warm coach), with the formal
 * definition anchors and the Cengage solution staircase kept, and EVERY pin
 * intact. The verify-first ground was banked pre-prose (the pin engine
 * scripts/pin_check_md5.py — 92/92 GREEN, the B-slip and the ch.4 STATUS-label
 * slip caught BEFORE any prose) and the bank-first commit pushed (17ba77be)
 * before any prose (the bank-first law). Reference ground
 * (reference-scan-first): SOURCE_LOG keys eng-md-ch5-shigley-shafts
 * (Shigley's Mechanical Engineering Design — REAL BOOK — the shafts chapter
 * live in TWO editions: 8th ed ch.18 'Shafts and Axles' 18.1-18.8 + ch.16
 * 'Clutches, Brakes, Couplings, and Flywheels' 16.1-16.12 via the LoC ECIP
 * TOC; 10th ed ch.7 'Shafts and Shaft Components' 7-1..7-4 via the docsity
 * outline + the Anbar Ch7 notes, fetched live 2027-01-01),
 * eng-md-ch5-childs-shafts (Childs' Mechanical Design Engineering Handbook —
 * REAL BOOK — 7.1 shaft design / 7.2 shaft-hub connection / 7.3
 * shaft-shaft connection couplings / 7.4 critical speeds),
 * eng-md-ch5-khurmi-shafts (the Indian pole via the MRCET DME UNIT IV + MD-I
 * + GHRCEM Unit-IV lines), eng-md-ch5-gate-lines,
 * eng-md-ch5-tom-whirling-xref.
 * THE REGISTERS (ours): M21 the shaft design equation (S_y 560 EXACT, Se'
 * 350 EXACT; ka 0.794741; Kf 1.5 / Kfs 1.4 declared; A 900,000 EXACT,
 * B 484,974.226119; the kb walk 212.082568 -> 210.292574 -> 210.237898 and
 * d 36.909512 -> 36.999319 -> 37.002079 converged, ASME 35.433483 — Goodman
 * GOVERNS; ladder 40, kb 0.835605, Se 208.491001, n shipped 2.508481;
 * margins 71.619724 / 22.281692 / 38.593023 / 96.864999 / n_y 5.781242 /
 * quick 110.212747 -> 5.081082; the four loci engine-validated
 * 1.62/1.86/1.87/1.55 never shipped); M22 the keys and splines (F 2T/d =
 * 10,000 EXACT; 840/420 EXACT; tau 11.904762 / sigma_b 23.809524; n 5.04 /
 * 4.2 EXACT bearing governs; capacities 1008 / 840 N.m; L req 13.888889 /
 * 16.666667; flat 560 = EXACTLY 2/3; spline 604.8 N.m, face 1190.476 N,
 * tau_face 4.960317, n 3.024 EXACT); M23 the couplings (bolt share 833.333 N,
 * tau_bolt 7.368284, n 5.428672; flange 0.994718, n 25.132741; muff body
 * 0.142103; pin M 25,000 EXACT, sigma 62.169900, n 1.286796, d_req 14.710137;
 * bush p 1.860119, n 1.0752 — THE BUSH GOVERNS).
 * Keys seated FREE vs the FRESH LIVE census (1,229 lessons / 877 distinct
 * keys, dumped 2027-01-01T02:19:30.176Z): md501 [2,1,3,4,1], md502
 * [4,2,0,0,3], md503 [3,3,4,1,0] — pairwise 5/5/5, disjoint from the live
 * bank, the md ch.1-4 banks and every carried seated key.
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is OUR OWN
 * from OUR registers; no book figure or example appears here.
 */

export const chapter5: Chapter = {
  number: 5,
  slug: 'shafts-keys-couplings',
  title: 'Shafts, Keys and Couplings',
  summary:
    'Shafts under combined bending and torsion — the design equation from the distortion-energy theory with shock and fatigue factors; stepped shafts, keyways and stress concentrations; keys (square, flat, splines) priced in shear and bearing; rigid and flexible couplings; and shaft deflection and critical-speed cross-reference to Theory of Machines\\u2019 whirling arc.',
  status: 'complete',
  lessons: [LESSON_SLOTS],
  plannedLessons: [],
}"""


def seat_book(book: str) -> str:
    """All book.ts surgery: import, the planned ch.5 object replaced, the
    STATUS line updated."""
    book_new = book
    if "import { chapter5 } from './ch-05'" not in book_new:
        book_new = book_new.replace(
            "import { chapter4 } from './ch-04'",
            "import { chapter4 } from './ch-04'\nimport { chapter5 } from './ch-05'",
            1,
        )
    anchor = "  {\n    number: 5,\n    slug: 'shafts-keys-couplings',"
    assert anchor in book_new, "planned ch.5 anchor missing"
    obj_start = book_new.index("  {\n    number: 5,", book_new.index("const chapters: Chapter[] = ["))
    obj_end = book_new.index("\n  },", obj_start) + len("\n  },")
    remainder = book_new[obj_start:obj_end]
    assert "slug: 'shafts-keys-couplings'" in remainder
    assert "plannedLessons" in remainder
    book_new = book_new[:obj_start] + "  chapter5," + book_new[obj_end:]
    book_new = book_new.replace(
        " * STATUS: IN PROGRESS (ENG RUN 57, 2026-12-31) — ch.1 'The Design Discipline'\n * COMPLETE (3 of 3 — closed ENG RUN 54), ch.2 'Static Loading and the\n * Failure Theories' COMPLETE (3 of 3 — closed ENG RUN 55), ch.3 'Fatigue\n * and the S-N Diagram' COMPLETE (3 of 3 — closed ENG RUN 56) and ch.4\n * 'Joints: Bolted, Riveted and Welded' COMPLETE (4 of 4 — closed ENG RUN 57,\n * all four seats orchestrator direct-write on the banked specs, all BORN\n * ELI5);\n * chs 5-9 planned — 9 chapters /",
        " * STATUS: IN PROGRESS (ENG RUN 59, 2027-01-01) — ch.1 'The Design Discipline'\n * COMPLETE (3 of 3 — closed ENG RUN 54), ch.2 'Static Loading and the\n * Failure Theories' COMPLETE (3 of 3 — closed ENG RUN 55), ch.3 'Fatigue\n * and the S-N Diagram' COMPLETE (3 of 3 — closed ENG RUN 56), ch.4 'Joints:\n * Bolted, Riveted and Welded' COMPLETE (4 of 4 — closed ENG RUN 57, repaired\n * at RUN 58) and ch.5 'Shafts, Keys and Couplings' COMPLETE (3 of 3 —\n * closed ENG RUN 59, all three seats orchestrator direct-write on the banked\n * specs, all BORN ELI5);\n * chs 6-9 planned — 9 chapters /",
        1,
    )
    assert "closed ENG RUN 59" in book_new, "STATUS not seated"
    return book_new


def main():
    book = READ(BOOK)
    ALREADY = "closed ENG RUN 59" in book and "const chapters: Chapter[] = [\n  chapter1,\n  chapter2,\n  chapter3,\n  chapter4,\n  chapter5," in book
    if not ALREADY:
        assert "slug: 'shafts-keys-couplings'" in book, "book.ts lost the planned ch.5"
        assert "chapter5," not in book, "ch.5 already seated?"

    parts_src = []
    for p in PARTS:
        src = READ(os.path.join(WIP, p))
        src = re.sub(r"import type \{ Block, Lesson \}[^\n]*\n", "", src, count=1)
        src = re.sub(r"export default lessonMd\d+\n?", "", src)
        parts_src.append(src)

    body = "\n".join(parts_src)
    slots = "lessonMd501, lessonMd502, lessonMd503"
    head, tail = CHAPTER_HEAD.split("export const chapter5: Chapter = {", 1)
    tail = tail.replace("lessons: [LESSON_SLOTS],", f"lessons: [{slots}],")
    ch = head + body + "\n\nexport const chapter5: Chapter = {" + tail
    WRITE(CH5, ch)

    if ALREADY:
        print("book.ts already seated at RUN 59 — keeping")
    else:
        WRITE(BOOK, seat_book(book))
        print("book.ts swapped: ch.5 -> CLOSED COMPLETE 3 of 3 (ENG RUN 59)")
    print("ch-05.ts written:", os.path.getsize(CH5), "bytes")


if __name__ == "__main__":
    main()
