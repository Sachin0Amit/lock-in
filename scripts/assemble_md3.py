#!/usr/bin/env python3
"""assemble_md3.py — the ENG RUN 56 whole-chapter assembler for machine-design
ch.3 'Fatigue and the S-N Diagram'. All three seats were ORCHESTRATOR
DIRECT-WRITTEN on the banked specs (spec-md301..303.md) after the swarm wave
died empty twice (the degraded-gateway law, tenth cycle — the direct-write
fallback behind every seat). Every number rides scripts/pin_check_md3.py
97/97 GREEN and the word floors are 6007/6009/6002 counted words (floor 6000).
Builds ch-03.ts from the wip parts byte-pass-through (the WIP import strip +
the chapter3 export with status 'complete', lessons [3.1..3.3], plannedLessons
FOLDED to []), then seats chapter3 in book.ts (import + chapters array +
STATUS).

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_md3.py
"""

import os
import re

ROOT = "/home/z/my-project/lock-in"
MD = os.path.join(ROOT, "src/data/library/books/engineering/machine-design")
WIP = os.path.join(ROOT, "docs/research/md-ch03-wip")
CH3 = os.path.join(MD, "ch-03.ts")
BOOK = os.path.join(MD, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-md301.ts", "part-md302.ts", "part-md303.ts"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Machine Design — chapter 3 "Fatigue and the S-N Diagram" —
 * CLOSED COMPLETE (3 of 3), ENG RUN 56 (2026-12-31, the 01:35 IST fire).
 *
 * AUTHORED IN ENG RUN 56: seats 3.1 'The Endurance Limit and Its Modifiers'
 * (md301), 3.2 'Goodman, Soderberg, Gerber' (md302) and 3.3 'Cumulative
 * Damage by Miner's Rule' (md303) — ALL THREE ORCHESTRATOR DIRECT-WRITTEN on
 * the banked specs (spec-md301..303.md) after the swarm wave died empty twice
 * (the degraded-gateway law, tenth cycle; the direct-write fallback behind
 * every seat, the RUN 50-56 precedent) — and BORN ELI5 (amendment 17,
 * 2026-12-28): the docs/project/ELI5_PEDAGOGY.md voice carries every seat
 * (tiny sentences, home-first analogies, name-and-gloss, warm coach), with
 * the formal definition anchors ("X is said to be…" + "In five-year-old
 * words: …" glosses) and the Cengage solution staircase kept, and EVERY pin
 * intact. The verify-first ground was banked pre-prose (the pin engine
 * scripts/pin_check_md3.py — 97/97 GREEN, 5 hand-constant slips caught BEFORE
 * any prose, incl. the orchestrator's own Miner spectrum magnitude slip) and
 * the bank-first commit pushed (91849f9d) before any prose (the bank-first
 * law). Reference ground (reference-scan-first): SOURCE_LOG keys
 * eng-md-ch3-shigley-ch7 (Shigley's Mechanical Engineering Design — REAL
 * BOOK, ch.7 'Fatigue Failure Resulting from Variable Loading' — the EXACT
 * live 7.1-7.17 section register via the Library of Congress ECIP TOC,
 * fetched live 2026-12-31), eng-md-ch3-marin-web (the six Marin factors +
 * machined 4.51/-0.265 + size 1.24/d^-0.107 + reliability 0.897/0.814
 * corroborated), eng-md-ch3-lines-web (the Haigh arena, Goodman/Soderberg/
 * Gerber geometry), eng-md-ch3-miner-web (Wohler 1860-1870, Basquin 1910,
 * Palmgren 1924, Miner 1945, sum n/N = 1), gate-2026-me-syllabus.
 * THE REGISTERS (ours): M13 the witness steel + the S-N diagram (S_ut 600 /
 * S_y 380 declared; Se' = 0.5·S_ut = 300 EXACT; the 1e3 anchor 540 EXACT;
 * the knee at 1e6; the Basquin slope -0.150714; N = 1e4 at amplitude 381.662
 * EXACT, 1e5 at 269.752 EXACT; amplitude 300 -> N = 49402.72); M14 the Marin
 * census (ka machined 0.827878 / hot-rolled 0.495626 / forged 0.138592 /
 * polished 1.0 EXACT; kb 0.855797 at d 32 mm (band 2.79-51, kb 0.992638 at
 * 8 / 0.921681 at 16 / 0.814164 at 51); kc bending 1 EXACT / axial 0.85 /
 * torsion 0.59 declared; kd 1 EXACT; ke 0.897 at 90% / 0.814 at 99%;
 * Se = 190.656140; funnel 0.635520; the hot-rolled torsion chain
 * 148.687800 -> 127.246573 -> 75.075478 -> 67.342704; polished shelf
 * 230.294973; 99% shelf 173.014602; bar B shelf 114.140175; torsion shelf
 * 112.487123); M15 the fluctuating vocabulary (cycle W: sigma_m 150 EXACT,
 * sigma_a 200 EXACT, R -0.142857, A 1.333333; the zoo R -1/0/+1 and A = 1
 * EXACT zero-to-max) + the three lines priced on W (Goodman 0.769818,
 * Soderberg 0.692643, Gerber 0.904533 — ALL THREE UNSAFE, ordering law
 * n_S < n_G < n_Ger) + the load-line walk (sigma_m* 115.472644, sigma_a*
 * 153.963526, identity n = sigma_m-star / sigma_m) + the honest de-rate x0.6
 * (sigma_m 90 EXACT, sigma_a 120 EXACT; 1.154405/1.283029/1.507556 SAFE;
 * scaling law n/t; the Soderberg-Goodman gap 0.086842; yield line
 * 210 < 380); M16a the notch bill (Kt 3 carried, q 0.9, Kf = 2.8 EXACT;
 * local (252, 336) EXACT; n_local = n_free/Kf EXACT = 0.458225; the local
 * peak 588 > S_y 380 on the first pull); M16b Miner's rule (block lives
 * 1e3/1e4/1e5 EXACT at 540/381.662/269.752; the safe spectrum 0.3 + 0.3 +
 * 0.2 = 0.8 EXACT with reserve 0.2 EXACT; the over-schedule 0.3 + 0.4 +
 * 0.6 = 1.3 EXACT with first passage at 1; the free lunch 180 < Se,
 * 500,000 cycles, 0 EXACT damage; the reserve walk 0.65 EXACT / 0.35 EXACT;
 * history Wohler 1860-1870 / Basquin 1910 / Palmgren 1924 / Miner 1945).
 * Keys seated FREE vs the FRESH LIVE census (1,196 lessons / 844 distinct
 * keys, dumped 2026-12-30T20:13:44.728Z): md301 [4,0,4,3,2], md302
 * [2,4,3,4,1], md303 [4,4,2,0,3] — pairwise >= 3 (5/4/4), disjoint from the
 * live bank, the md ch.1 + ch.2 banks and every carried seated key.
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is OUR OWN
 * from OUR registers; no book figure or example appears here.
 */

export const chapter3: Chapter = {
  number: 3,
  slug: 'fatigue-and-the-s-n-diagram',
  title: 'Fatigue and the S-N Diagram',
  summary:
    'Fatigue as a named mechanism (crack initiation and growth); the S-N diagram and the endurance limit; the modifying factors — surface, size, load, temperature; fluctuating stress vocabulary (mean and amplitude); the Goodman line, Soderberg and Gerber designs; stress concentration under fatigue; and cumulative damage by Miner\u2019s rule priced.',
  status: 'complete',
  lessons: [LESSON_SLOTS],
  plannedLessons: [],
}"""


def seat_book(book: str) -> str:
    """All book.ts surgery: import, the planned ch.3 object replaced, the
    STATUS line updated."""
    book_new = book
    if "import { chapter3 } from './ch-03'" not in book_new:
        book_new = book_new.replace(
            "import { chapter2 } from './ch-02'",
            "import { chapter2 } from './ch-02'\nimport { chapter3 } from './ch-03'",
            1,
        )
    anchor = "  {\n    number: 3,\n    slug: 'fatigue-and-the-s-n-diagram',"
    assert anchor in book_new, "planned ch.3 anchor missing"
    obj_start = book_new.index("  {\n    number: 3,", book_new.index("const chapters: Chapter[] = ["))
    obj_end = book_new.index("\n  },", obj_start) + len("\n  },")
    remainder = book_new[obj_start:obj_end]
    assert "slug: 'fatigue-and-the-s-n-diagram'" in remainder
    assert "plannedLessons" in remainder
    book_new = book_new[:obj_start] + "  chapter3," + book_new[obj_end:]
    book_new = book_new.replace(
        " * STATUS: IN PROGRESS (ENG RUN 55, 2026-12-30) — ch.1 'The Design Discipline'\n * COMPLETE (3 of 3 — closed ENG RUN 54) and ch.2 'Static Loading and the\n * Failure Theories' COMPLETE (3 of 3 — closed ENG RUN 55, all three seats\n * orchestrator direct-write on the banked specs, all BORN ELI5);\n * chs 3-9 planned — 9 chapters /",
        " * STATUS: IN PROGRESS (ENG RUN 56, 2026-12-31) — ch.1 'The Design Discipline'\n * COMPLETE (3 of 3 — closed ENG RUN 54), ch.2 'Static Loading and the\n * Failure Theories' COMPLETE (3 of 3 — closed ENG RUN 55) and ch.3 'Fatigue\n * and the S-N Diagram' COMPLETE (3 of 3 — closed ENG RUN 56, all three seats\n * orchestrator direct-write on the banked specs, all BORN ELI5);\n * chs 4-9 planned — 9 chapters /",
        1,
    )
    assert "closed ENG RUN 56, all three seats" in book_new, "STATUS not seated"
    return book_new


def main():
    book = READ(BOOK)
    ALREADY = "closed ENG RUN 56, all three seats" in book and "const chapters: Chapter[] = [\n  chapter1,\n  chapter2,\n  chapter3," in book
    if not ALREADY:
        assert "slug: 'fatigue-and-the-s-n-diagram'" in book, "book.ts lost the planned ch.3"
        assert "chapter3," not in book, "ch.3 already seated?"

    parts_src = []
    for p in PARTS:
        src = READ(os.path.join(WIP, p))
        src = re.sub(r"import type \{ Block, Lesson \}[^\n]*\n", "", src, count=1)
        src = re.sub(r"export default lessonMd\d+\n?", "", src)
        parts_src.append(src)

    body = "\n".join(parts_src)
    slots = "lessonMd301, lessonMd302, lessonMd303"
    head, tail = CHAPTER_HEAD.split("export const chapter3: Chapter = {", 1)
    tail = tail.replace("lessons: [LESSON_SLOTS],", f"lessons: [{slots}],")
    ch = head + body + "\n\nexport const chapter3: Chapter = {" + tail
    WRITE(CH3, ch)

    if ALREADY:
        print("book.ts already seated at RUN 56 — keeping")
    else:
        WRITE(BOOK, seat_book(book))
        print("book.ts swapped: ch.3 -> CLOSED COMPLETE 3 of 3 (ENG RUN 56)")
    print("ch-03.ts written:", os.path.getsize(CH3), "bytes")


if __name__ == "__main__":
    main()
