#!/usr/bin/env python3
"""assemble_md4.py — the ENG RUN 57 whole-chapter assembler for machine-design
ch.4 'Joints: Bolted, Riveted and Welded'. All four seats were ORCHESTRATOR
DIRECT-WRITTEN on the banked specs (spec-md401..404.md) after the swarm wave
died empty (the degraded-gateway law, eleventh cycle — the direct-write
fallback behind every seat, per the RUN 50-56 precedent). Word floors
6671/6157/6090/6036 counted (floor 6000). Builds ch-04.ts from the wip parts
byte-pass-through (the WIP import strip + the chapter4 export with status
'complete', lessons [4.1..4.4], plannedLessons FOLDED to []), then seats
chapter4 in book.ts (import + chapters array + STATUS).

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_md4.py
"""

import os
import re

ROOT = "/home/z/my-project/lock-in"
MD = os.path.join(ROOT, "src/data/library/books/engineering/machine-design")
WIP = os.path.join(ROOT, "docs/research/md-ch04-wip")
CH4 = os.path.join(MD, "ch-04.ts")
BOOK = os.path.join(MD, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-md401.ts", "part-md402.ts", "part-md403.ts", "part-md404.ts"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Machine Design — chapter 4 "Joints: Bolted, Riveted and Welded" —
 * CLOSED COMPLETE (4 of 4), ENG RUN 57 (2026-12-31, the 07:35 IST fire).
 *
 * AUTHORED IN ENG RUN 57: seats 4.1 'The Bolt as a Preloaded Spring'
 * (md401), 4.2 'Riveted Joints and Their Efficiency' (md402), 4.3 'Fillet
 * and Butt Welds Priced' (md403) and 4.4 'Eccentric Loads on Weld Groups'
 * (md404) — ALL FOUR ORCHESTRATOR DIRECT-WRITTEN on the banked specs
 * (spec-md401..404.md) after the swarm wave died empty (the degraded-gateway
 * law, eleventh cycle; the direct-write fallback behind every seat, the RUN
 * 50-56 precedent) — and BORN ELI5 (amendment 17, 2026-12-28): the
 * docs/project/ELI5_PEDAGOGY.md voice carries every seat (tiny sentences,
 * home-first analogies, name-and-gloss, warm coach), with the formal
 * definition anchors and the Cengage solution staircase kept, and EVERY pin
 * intact. The verify-first ground was banked pre-prose (the pin engine
 * scripts/pin_check_md4.py — 81/81 GREEN, 6 hand-constant slips + 1 key-name
 * slip caught BEFORE any prose) and the bank-first commit pushed (ff044edb)
 * before any prose (the bank-first law). Reference ground
 * (reference-scan-first): SOURCE_LOG keys eng-md-ch4-shigley-ch89 (Shigley's
 * Mechanical Engineering Design — REAL BOOK, ch.8 'Screws, Fasteners, and
 * the Design of Nonpermanent Joints' 8.1-8.15 + ch.9 'Welding, Bonding, and
 * the Design of Permanent Joints' 9.1-9.10 — the EXACT live section register
 * via the Library of Congress ECIP TOC, fetched live 2026-12-31),
 * eng-md-ch4-khurmi-rivets (the Indian pole via the MRCET notes TOC + S.
 * Chand record), eng-md-ch4-boltjoint-web (Bolt Science + UP ME401 +
 * RoyMech), eng-md-ch4-weld-web (the throat band), gate-2026-me-syllabus.
 * THE REGISTERS (ours): M17 the bolt as a preloaded spring (d 12, A_t 84.3
 * declared; S_p 600, S_y 640 EXACT; k_b 421500 EXACT, k_m 1686000 EXACT;
 * C 0.2 EXACT; F_i 37935 EXACT at sigma_i 450; the 0.2*S_p floor 10116
 * EXACT; P 16000 -> F_b 41135 EXACT / F_c 25135 EXACT; sigma_b 487.959668;
 * n_y 1.311584; P_sep 47418.75 EXACT; floor walk 34773.75 EXACT; the
 * amplitude law 37.959668 vs 189.798339, ratio C EXACT; T 91.044 N.m);
 * M18 the riveted census (solid 67200 EXACT; tear 48000 EXACT = 5/7;
 * single shear 5760*pi = 18095.573685, eta 0.269279 — the lap GOVERNING;
 * bearing 28800 EXACT = 3/7; the butt double shear 11520*pi = 36191.147369,
 * eta 0.538559 EXACTLY 2x — the GOVERNING MODE FLIPS to bearing; margin
 * 1.5*d = 24 EXACT); M19 the welds priced by the throat (h 8 -> 0.707*h =
 * 5.656 EXACT, true 5.656854; single fillet 54297.6 EXACT; lap pair
 * 108595.2 EXACT; true-throat pair 108611.601590, gap < 0.02 percent;
 * transverse pair 135744 EXACT; butt 12*100*120 = 144000 EXACT — the parent
 * line; length walk at P 96000: 176.803395 total / 88.401697 per side);
 * M20 the eccentric weld group (L 120, b 100, h 6, throat 4.242 EXACT;
 * A 1018.08 EXACT; P 24000 at e 150: tau' 23.573786; J 888000 EXACT;
 * r_max sqrt(6100) = 78.102497; M 3,600,000 EXACT; tau'' 74.642089;
 * tau_max sqrt(perpendicular) = 78.276209; n 1.226426 SAFE-but-thin;
 * size walk h 10: tau'' 44.785254 / tau' 14.144272 / tau_max 46.965725 /
 * n 2.044044; load walk P_max 29434.230747).
 * Keys seated FREE vs the FRESH LIVE census (1,208 lessons / 856 distinct
 * keys, dumped 2026-12-31T02:15:09.268Z): md401 [0,3,3,2,1], md402
 * [4,1,4,2,3], md403 [1,0,3,0,2], md404 [4,2,1,0,1] — pairwise >= 3
 * (4/4/4/5/4/4), disjoint from the live bank, the md ch.1-3 banks and every
 * carried seated key.
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is OUR OWN
 * from OUR registers; no book figure or example appears here.
 */

export const chapter4: Chapter = {
  number: 4,
  slug: 'joints-bolted-riveted-welded',
  title: 'Joints: Bolted, Riveted and Welded',
  summary:
    'Threaded fasteners and the bolt as a preloaded spring — the joint diagram under external load; bolt strength grades and preloading discipline; riveted joints (butt and lap, efficiency); welded joints — butt and fillet welds priced by the throat, treated under combined loading; eccentric loaded welds and the honest inspection census.',
  status: 'complete',
  lessons: [LESSON_SLOTS],
  plannedLessons: [],
}"""


def seat_book(book: str) -> str:
    """All book.ts surgery: import, the planned ch.4 object replaced, the
    STATUS line updated."""
    book_new = book
    if "import { chapter4 } from './ch-04'" not in book_new:
        book_new = book_new.replace(
            "import { chapter3 } from './ch-03'",
            "import { chapter3 } from './ch-03'\nimport { chapter4 } from './ch-04'",
            1,
        )
    anchor = "  {\n    number: 4,\n    slug: 'joints-bolted-riveted-welded',"
    assert anchor in book_new, "planned ch.4 anchor missing"
    obj_start = book_new.index("  {\n    number: 4,", book_new.index("const chapters: Chapter[] = ["))
    obj_end = book_new.index("\n  },", obj_start) + len("\n  },")
    remainder = book_new[obj_start:obj_end]
    assert "slug: 'joints-bolted-riveted-welded'" in remainder
    assert "plannedLessons" in remainder
    book_new = book_new[:obj_start] + "  chapter4," + book_new[obj_end:]
    book_new = book_new.replace(
        " * STATUS: IN PROGRESS (ENG RUN 56, 2026-12-31) — ch.1 'The Design Discipline'\n * COMPLETE (3 of 3 — closed ENG RUN 54), ch.2 'Static Loading and the\n * Failure Theories' COMPLETE (3 of 3 — closed ENG RUN 55) and ch.3 'Fatigue\n * and the S-N Diagram' COMPLETE (3 of 3 — closed ENG RUN 56, all three seats\n * orchestrator direct-write on the banked specs, all BORN ELI5);\n * chs 4-9 planned — 9 chapters /",
        " * STATUS: IN PROGRESS (ENG RUN 57, 2026-12-31) — ch.1 'The Design Discipline'\n * COMPLETE (3 of 3 — closed ENG RUN 54), ch.2 'Static Loading and the\n * Failure Theories' COMPLETE (3 of 3 — closed ENG RUN 55), ch.3 'Fatigue\n * and the S-N Diagram' COMPLETE (3 of 3 — closed ENG RUN 56) and ch.4\n * 'Joints: Bolted, Riveted and Welded' COMPLETE (4 of 4 — closed ENG RUN 57,\n * all four seats orchestrator direct-write on the banked specs, all BORN\n * ELI5);\n * chs 5-9 planned — 9 chapters /",
        1,
    )
    assert "closed ENG RUN 57" in book_new, "STATUS not seated"
    return book_new


def main():
    book = READ(BOOK)
    ALREADY = "closed ENG RUN 57" in book and "const chapters: Chapter[] = [\n  chapter1,\n  chapter2,\n  chapter3,\n  chapter4," in book
    if not ALREADY:
        assert "slug: 'joints-bolted-riveted-welded'" in book, "book.ts lost the planned ch.4"
        assert "chapter4," not in book, "ch.4 already seated?"

    parts_src = []
    for p in PARTS:
        src = READ(os.path.join(WIP, p))
        src = re.sub(r"import type \{ Block, Lesson \}[^\n]*\n", "", src, count=1)
        src = re.sub(r"export default lessonMd\d+\n?", "", src)
        parts_src.append(src)

    body = "\n".join(parts_src)
    slots = "lessonMd401, lessonMd402, lessonMd403, lessonMd404"
    head, tail = CHAPTER_HEAD.split("export const chapter4: Chapter = {", 1)
    tail = tail.replace("lessons: [LESSON_SLOTS],", f"lessons: [{slots}],")
    ch = head + body + "\n\nexport const chapter4: Chapter = {" + tail
    WRITE(CH4, ch)

    if ALREADY:
        print("book.ts already seated at RUN 57 — keeping")
    else:
        WRITE(BOOK, seat_book(book))
        print("book.ts swapped: ch.4 -> CLOSED COMPLETE 4 of 4 (ENG RUN 57)")
    print("ch-04.ts written:", os.path.getsize(CH4), "bytes")


if __name__ == "__main__":
    main()
