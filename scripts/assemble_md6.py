#!/usr/bin/env python3
"""assemble_md6.py — the ENG RUN 60 whole-chapter assembler for machine-design
ch.6 'Bearings'. All three seats were ORCHESTRATOR DIRECT-WRITTEN on the
banked specs (spec-md601..603.md) after the swarm wave died empty (the
degraded-gateway law, thirteenth cycle — the direct-write fallback behind
every seat, per the RUN 50-59 precedent). Builds ch-06.ts from the wip parts
byte-pass-through (the WIP import strip + the chapter6 export with status
'complete', lessons [6.1..6.3], plannedLessons FOLDED to []), then seats
chapter6 in book.ts (import + chapters array + STATUS).

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_md6.py
"""

import os
import re

ROOT = "/home/z/my-project/lock-in"
MD = os.path.join(ROOT, "src/data/library/books/engineering/machine-design")
WIP = os.path.join(ROOT, "docs/research/md-ch06-wip")
CH6 = os.path.join(MD, "ch-06.ts")
BOOK = os.path.join(MD, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-md601.ts", "part-md602.ts", "part-md603.ts"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Machine Design — chapter 6 "Bearings" —
 * CLOSED COMPLETE (3 of 3), ENG RUN 60 (2027-01-02, the 07:35 IST fire).
 *
 * AUTHORED IN ENG RUN 60: seats 6.1 'Journal Bearings: Petroff and Beyond'
 * (md601), 6.2 'Rolling Bearings: the L10 Arithmetic' (md602) and 6.3
 * 'Selection, Mounting, Preload' (md603) — ALL THREE ORCHESTRATOR
 * DIRECT-WRITTEN on the banked specs (spec-md601..603.md) after the swarm
 * wave died empty (the degraded-gateway law, thirteenth cycle; the
 * direct-write fallback behind every seat, the RUN 50-59 precedent) — and
 * BORN ELI5 (amendment 17, 2026-12-28): the docs/project/ELI5_PEDAGOGY.md
 * voice carries every seat (tiny sentences, home-first analogies,
 * name-and-gloss, warm coach), with the formal definition anchors and the
 * Cengage solution staircase kept, and EVERY pin intact. The verify-first
 * ground was banked pre-prose (the pin engine scripts/pin_check_md6.py —
 * 77/77 GREEN) and the bank-first commit pushed (be53cd8c) before any prose
 * (the bank-first law). Reference ground (reference-scan-first): SOURCE_LOG
 * keys eng-md-ch6-shigley-bearings (Shigley's Mechanical Engineering Design —
 * REAL BOOK — ch.11 'Rolling-Contact Bearings' 11.1-11.12 + ch.12
 * 'Lubrication and Journal Bearings' 12.1-12.15, BOTH live-confirmed via the
 * LoC ECIP TOC 2027-01-02), eng-md-ch6-khurmi-bearings (Khurmi & Gupta — REAL
 * BOOK — ch.26 'Sliding Contact Bearings' pp. 962-995 + ch.27 'Rolling
 * Contact Bearings' pp. 996-1020, live-confirmed via Google Books TOC),
 * eng-md-ch6-mrcet-bearings (the MRCET MD-II UNIT-I BEARINGS line),
 * eng-md-ch6-gate-lines, eng-md-ch6-tom-whirling-xref.
 * THE REGISTERS (ours): M24 the journal bearing (d 50 / L 75 / c 0.05,
 * n 1440, W 3000 N, mu 0.028 Pa.s; P 0.8 MPa EXACT, BCN 8.4e-7 EXACT,
 * S 0.21 EXACT, Petroff f 0.008290467696915061, T_f 0.6217850772686296
 * two-forms EXACT, Q_gen 93.762981 W, oil 1.644965 g/s = 5.921872 kg/h);
 * M25 the rolling L10 arithmetic (shelf 6208/6209/6210/6211 declared C
 * 29,100/31,900/35,100/43,000; spine L10 = 2.7^3 = 19.683 EXACT million,
 * L_h 455.625 EXACT, days 56.953125 EXACT; a1 ladder L96 10.431990 / L99
 * 4.133430 EXACT; combined P_eq 8680 EXACT, L10 66.124465, L_h 1530.658921;
 * roller 27.408118 / ratio 1.392477; cube mean P_m 8796.029545 -> 63.542063
 * -> 1470.881089; static P0 8000 EXACT, s0 2.9125 EXACT); M26 selection,
 * mounting, preload (L 691.2 EXACT million, C_req 76,745.744180 =
 * 1.784785x the 6211 — SHELF OVERRUN; roller route 61,716.436787; 96
 * percent C_req 94,833.623563 growth 1.235686; thermal growth 0.288 mm
 * EXACT declared walk; duplex F_p 400 -> F_loaded 650 / F_unloaded 150
 * EXACT, lift-off 2*F_p = 800 EXACT, collapse at 900 = -50; Hertz k ratio
 * 1.175667; k6 +0.002/+0.018 and H7 0/+0.035 declared; DN 36,000 EXACT).
 * Keys seated FREE vs the FRESH LIVE census (1,277 lessons / 922 distinct
 * keys, dumped 2027-01-02T02:10:31.426Z): md601 [0,3,2,3,1], md602
 * [2,0,4,0,3], md603 [3,2,0,2,4] — pairwise 5/5/5, disjoint from the live
 * bank, the md ch.1-5 banks and every carried seated key.
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is OUR OWN
 * from OUR registers; no book figure or example appears here.
 */

export const chapter6: Chapter = {
  number: 6,
  slug: 'bearings',
  title: 'Bearings',
  summary:
    'The two worlds: sliding-contact (journal) bearings \\u2014 Petroff\\u2019s equation, the bearing characteristic number, Sommerfeld\\u2019s glimpse, bearing materials and lubrication regimes; and rolling-contact bearings \\u2014 the life-load arithmetic (L10), equivalent dynamic load with radial/thrust factors, static capacity, and mounting/preload practice.',
  status: 'complete',
  lessons: [LESSON_SLOTS],
  plannedLessons: [],
}"""


def seat_book(book: str) -> str:
    """All book.ts surgery: import, the planned ch.6 object replaced, the
    STATUS line updated."""
    book_new = book
    if "import { chapter6 } from './ch-06'" not in book_new:
        book_new = book_new.replace(
            "import { chapter5 } from './ch-05'",
            "import { chapter5 } from './ch-05'\nimport { chapter6 } from './ch-06'",
            1,
        )
    anchor = "  {\n    number: 6,\n    slug: 'bearings',"
    assert anchor in book_new, "planned ch.6 anchor missing"
    obj_start = book_new.index("  {\n    number: 6,", book_new.index("const chapters: Chapter[] = ["))
    obj_end = book_new.index("\n  },", obj_start) + len("\n  },")
    remainder = book_new[obj_start:obj_end]
    assert "slug: 'bearings'" in remainder
    assert "plannedLessons" in remainder
    book_new = book_new[:obj_start] + "  chapter6," + book_new[obj_end:]
    book_new = book_new.replace(
        " * STATUS: IN PROGRESS (ENG RUN 59, 2027-01-01) — ch.1 'The Design Discipline'\n * COMPLETE (3 of 3 — closed ENG RUN 54), ch.2 'Static Loading and the\n * Failure Theories' COMPLETE (3 of 3 — closed ENG RUN 55), ch.3 'Fatigue\n * and the S-N Diagram' COMPLETE (3 of 3 — closed ENG RUN 56), ch.4 'Joints:\n * Bolted, Riveted and Welded' COMPLETE (4 of 4 — closed ENG RUN 57, repaired\n * at RUN 58) and ch.5 'Shafts, Keys and Couplings' COMPLETE (3 of 3 —\n * closed ENG RUN 59, all three seats orchestrator direct-write on the banked\n * specs, all BORN ELI5);\n * chs 6-9 planned — 9 chapters /",
        " * STATUS: IN PROGRESS (ENG RUN 60, 2027-01-02) — ch.1 'The Design Discipline'\n * COMPLETE (3 of 3 — closed ENG RUN 54), ch.2 'Static Loading and the\n * Failure Theories' COMPLETE (3 of 3 — closed ENG RUN 55), ch.3 'Fatigue\n * and the S-N Diagram' COMPLETE (3 of 3 — closed ENG RUN 56), ch.4 'Joints:\n * Bolted, Riveted and Welded' COMPLETE (4 of 4 — closed ENG RUN 57, repaired\n * at RUN 58), ch.5 'Shafts, Keys and Couplings' COMPLETE (3 of 3 — closed\n * ENG RUN 59) and ch.6 'Bearings' COMPLETE (3 of 3 — closed ENG RUN 60,\n * all three seats orchestrator direct-write on the banked specs, all\n * BORN ELI5);\n * chs 7-9 planned — 9 chapters /",
        1,
    )
    assert "closed ENG RUN 60" in book_new, "STATUS not seated"
    return book_new


def main():
    book = READ(BOOK)
    ALREADY = "closed ENG RUN 60" in book and "const chapters: Chapter[] = [\n  chapter1,\n  chapter2,\n  chapter3,\n  chapter4,\n  chapter5,\n  chapter6," in book
    if not ALREADY:
        assert "slug: 'bearings'" in book, "book.ts lost the planned ch.6"
        assert "chapter6," not in book, "ch.6 already seated?"

    parts_src = []
    for p in PARTS:
        src = READ(os.path.join(WIP, p))
        src = re.sub(r"import type \{ Block, Lesson \}[^\n]*\n", "", src, count=1)
        src = re.sub(r"export default lessonMd\d+\n?", "", src)
        parts_src.append(src)

    body = "\n".join(parts_src)
    slots = "lessonMd601, lessonMd602, lessonMd603"
    head, tail = CHAPTER_HEAD.split("export const chapter6: Chapter = {", 1)
    tail = tail.replace("lessons: [LESSON_SLOTS],", f"lessons: [{slots}],")
    ch = head + body + "\n\nexport const chapter6: Chapter = {" + tail
    WRITE(CH6, ch)

    if ALREADY:
        print("book.ts already seated at RUN 60 — keeping")
    else:
        WRITE(BOOK, seat_book(book))
        print("book.ts swapped: ch.6 -> CLOSED COMPLETE 3 of 3 (ENG RUN 60)")
    print("ch-06.ts written:", os.path.getsize(CH6), "bytes")


if __name__ == "__main__":
    main()
