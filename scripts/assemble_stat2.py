#!/usr/bin/env python3
"""assemble_stat2.py — the EXAM-GAP LANE RUN 2 assembler for the LockIn Library.

CLOSES STATISTICS (book #19 of the mathematics shelf) chapter 2 'Central
Tendency' COMPLETE: builds ch-02.ts from the three wip parts (all engines
green: stat201 104/104, stat202 103/103 via the amendment-5 retry seat +
orchestrator engine, stat203 98/98 via the orchestrator's census fix),
swaps book.ts's planned ch.2 object for the shipped chapter2, and refreshes
the STATUS header.

  JOB 1  build src/.../statistics/ch-02.ts   (three lessons + chapter export)
  JOB 2  swap book.ts chapter2 + refresh STATUS comment

Run:  cd /home/z/my-project && python3 scripts/assemble_stat2.py
"""

import os
import re

ROOT = "/home/z/my-project"
STAT = os.path.join(ROOT, "src/data/library/books/mathematics/statistics")
WIP = os.path.join(ROOT, "docs/research/stat-ch02-wip")
CH02 = os.path.join(STAT, "ch-02.ts")
BOOK = os.path.join(STAT, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-stat201.ts", "part-stat202.ts", "part-stat203.ts"]
LESSONS = ["lessonStat201", "lessonStat202", "lessonStat203"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


C21_RE = re.compile(r"const c21 = \{[^}]*\}\n", re.S)
F21_RE = re.compile(r"^const f21 = .*$\n", re.M)

SUMMARY = (
    "The centre priced three ways: the mean (ungrouped and grouped, with the assumed-mean craft), "
    "the median (its class-interval interpolation for grouped data), the mode (grouped and the relation "
    "the module banks \u2014 the empirical mean\u2013median\u2013mode tie), the weighted mean, and the "
    "combined-means algebra. Every measure\u2019s failure mode shown on data built to break it \u2014 "
    "the honest census the house style demands."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Statistics — chapter 2 "Central Tendency" (OPENED + CLOSED COMPLETE by
 * the EXAM-GAP LANE RUN 2, 2026-11-29/30 — the owner's internet-research
 * gap directive, rotation slot 1: mathematics/statistics; the whole
 * chapter as a three-seat swarm, one lesson per seat).
 *
 * The three seats: 2.1 'The Mean, Ungrouped and Grouped' (stat201 —
 * 104/104, 6,931 words, 4 body + 3 solution figures, the see-saw balance,
 * the three-methods ladder 1230 / 25+230/40 / 25+(23/40)*10 all landing
 * at 30.75); 2.2 'Median and Mode' (stat202 — 103/103 via the
 * amendment-5 smaller retry seat after the first seat's wall death, with
 * the orchestrator-built engine; 7,198 words, 4 + 4 figures; THE ENGINE
 * CAUGHT THE SPEC: the drop-the-12 median is UNMOVED at 5, not 4.5 —
 * the part was fixed to the engine's truth); 2.3 'The Empirical Relation
 * and Combined Means' (stat203 — 98/98 after the orchestrator's census
 * fix, 4 + 3+ figures; the trio 37 < 38 < 42, the honest witnesses 40 vs
 * 42 and 45/11 vs 5, the combined 66.8 against the naive 68).
 *
 * THE PIN REGISTER: docs/research/stat-ch02-wip/pin_check_stat201.py
 * (79/79 GREEN) — D1 the study-hours frame (mean 6, deviations sum 0),
 * D2 the 40-student marks table (three methods agree on 30.75), D3 the
 * credit weights (84.3 vs 85), D4/D5 the median frames (5 unmoved under
 * the outlier; 5.5), D6/D7 the shared grouped table (cf [5,12,22,33,40],
 * median 38, mode 42, mean 37), E1-E3 the empirical witnesses, the skew
 * law and the combined-mean algebra (66.8, the naive-68 trap, the
 * equal-size law). Engine law held: verify-first, all three engines
 * green before assembly. The assembler keeps the c21/f21 palette + each
 * seat's prefixed helpers (stat2A/stat2B/stat2C); the shipped lesson
 * objects are byte-pass-through from the parts.
 */

"""

CHAPTER_TAIL = """
export const chapter2: Chapter = {
  number: 2,
  slug: 'central-tendency',
  title: 'Central Tendency',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonStat201, lessonStat202, lessonStat203],
}
""" % SUMMARY


def build_ch02() -> str:
    blocks = []
    for idx, (part, lesson) in enumerate(zip(PARTS, LESSONS)):
        text = strip_import(READ(os.path.join(WIP, part)))
        m = re.search(r"^export const %s: Lesson" % lesson, text, flags=re.M)
        assert m, f"lesson export not found in {part}"
        preamble = text[: m.start()]
        body = text[m.start():].rstrip() + "\n"
        if idx > 0:
            # drop the duplicate palette/font blocks (byte-identical per the spec pins)
            preamble = C21_RE.sub("", preamble)
            preamble = F21_RE.sub("", preamble)
        # sanity: no duplicate helper names
        for name in re.findall(r"^const ([A-Za-z0-9_]+)", preamble, flags=re.M):
            assert name not in SEEN, f"duplicate const {name} in {part}"
            SEEN.add(name)
        blocks.append((part, preamble, body))
    out = [CHAPTER_HEAD]
    for _, preamble, _ in blocks:
        out.append(preamble.rstrip() + "\n\n")
    for _, _, body in blocks:
        out.append(body + "\n")
    out.append(CHAPTER_TAIL)
    return "".join(out)


def swap_book() -> None:
    book = READ(BOOK)
    # 1) the import (after the existing ch-01 import) — idempotent on re-assembly
    if "import { chapter2 } from './ch-02'" not in book:
        assert "import { chapter1 } from './ch-01'" in book, "book.ts lacks the ch-01 import"
        book = book.replace(
            "import { chapter1 } from './ch-01'",
            "import { chapter1 } from './ch-01'\nimport { chapter2 } from './ch-02'",
            1,
        )
    # 2) replace the inline planned ch.2 object with the shipped chapter
    m = re.search(
        r"  \{\n    number: 2,\n    slug: 'central-tendency',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter2,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment (the run-1 block -> the runs-1-2 block)
    new_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane runs 1-2, 2026-11-29/30) — ch.1 'Data and\n"
        " * Its Shapes' + ch.2 'Central Tendency' COMPLETE (6 written lessons); chapters\n"
        " * 3-8 planned (25 planned lessons). Lesson ids use the `stat-`\n"
        " * prefix (verified unused across all existing lesson ids)."
    )
    book, n = re.subn(
        r" \* STATUS: IN-PROGRESS.*?existing lesson ids\)\.",
        new_status.replace("\\", "\\\\"),
        book,
        count=1,
        flags=re.S,
    )
    assert n == 1, f"STATUS refresh matched {n} times (expected 1)"
    WRITE(BOOK, book)


def main() -> None:
    ch02 = build_ch02()
    assert "export const chapter2: Chapter" in ch02
    assert ch02.count("kind: 'quiz'") == 3, ch02.count("kind: 'quiz'")
    assert ch02.count("kind: 'exercises'") == 3
    # the STATUS terminator law: the head comment closes exactly once
    assert ch02.count("*/") >= 2
    WRITE(CH02, ch02)
    print(f"[JOB 1] wrote {CH02} ({len(ch02):,} bytes, {ch02.count(chr(10)):,} lines)")
    swap_book()
    print("[JOB 2] book.ts swapped: chapter2 imported, ch.2 object replaced, STATUS refreshed")
    book = READ(BOOK)
    imp_ok = "import { chapter2 } from './ch-02'" in book
    print(f"[census] chapter2 import present: {imp_ok}")
    print(f"[census] plannedLessons blocks left: {book.count('plannedLessons: [')}")


if __name__ == "__main__":
    main()
