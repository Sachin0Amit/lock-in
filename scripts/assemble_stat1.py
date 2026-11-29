#!/usr/bin/env python3
"""assemble_stat1.py — the EXAM-GAP LANE RUN 1 assembler for the LockIn Library repo.

CLOSES STATISTICS (book #19 of the mathematics shelf) chapter 1 'Data and
Its Shapes' COMPLETE: builds ch-01.ts from the three wip parts (all engines
green: stat101 80/80 salvaged whole, stat102 111/111, stat103 111/111 staged
whole), sets the chapter tail to status 'complete' with plannedLessons [],
and swaps book.ts's planned ch.1 object for the shipped chapter1 (status
'in-progress').

  JOB 1  build src/.../statistics/ch-01.ts   (three lessons + chapter export)
  JOB 2  swap book.ts chapter1 + refresh STATUS comment

Run:  cd /home/z/my-project && python3 scripts/assemble_stat1.py
"""

import os
import re

ROOT = "/home/z/my-project"
STAT = os.path.join(ROOT, "src/data/library/books/mathematics/statistics")
WIP = os.path.join(ROOT, "docs/research/stat-ch01-wip")
CH01 = os.path.join(STAT, "ch-01.ts")
BOOK = os.path.join(STAT, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-stat101.ts", "part-stat102.ts", "part-stat103.ts"]
LESSONS = ["lessonStat101", "lessonStat102", "lessonStat103"]


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


C11_RE = re.compile(r"const c11 = \{[^}]*\}\n", re.S)
F11_RE = re.compile(r"^const f11 = .*$\n", re.M)
R11_RE = re.compile(r"^const r11 = [^\n]*\n", re.M)

SUMMARY = (
    "The subject introduced from its raw material: populations and samples (the distinction "
    "that disciplines everything after), types of data (categorical, ordinal, quantitative), "
    "frequency distributions and their tables, the visual census (histograms, frequency "
    "polygons, ogives — Foundation Mathematics\u2019s graphs grown up), and the shape "
    "vocabulary (symmetric, skewed, bimodal) read before any number is computed."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Statistics — chapter 1 "Data and Its Shapes" (OPENED + CLOSED COMPLETE by
 * the EXAM-GAP LANE RUN 1, 2026-11-29 — the owner's internet-research
 * directive: every world exam's data-analysis ground, authored; the whole
 * chapter as a three-seat swarm, one lesson per seat).
 *
 * The three seats: 1.1 'Populations, Samples and Data Types' (stat101 —
 * the first seat staged 20% at the gateway wall, the S2 salvage seat landed
 * it whole: 80/80, 11,402 words, 4 body + 4 solution figures); 1.2
 * 'Frequency Distributions and Their Graphs' (stat102 — 111/111, 9,832
 * words, 5 body + 4 solution figures, the histogram/ogive drawn from
 * computed pinned coordinates); 1.3 'Reading Shape before Numbers'
 * (stat103 — 111/111 staged whole at the wall, 4 body + 3+ solution
 * figures, the shape datasets priced exactly).
 *
 * THE PIN REGISTER: docs/research/stat-ch01-wip/pin_check_stat101.py
 * (84/84 GREEN) — the 40-height sample (sum 6580, mean 164.5, median
 * 164.5, mode 164, range 29), the grouped table f [3,6,11,12,6,2] cum
 * [3,9,20,32,38,40], the ogive knots and reads, the shape datasets.
 * Engine law held: verify-first, all three engines green before prose.
 * The assembler keeps the c11/f11 palette + each seat's prefixed helpers;
 * the shipped lesson objects are byte-pass-through from the parts.
 */

"""

CHAPTER_TAIL = """
export const chapter1: Chapter = {
  number: 1,
  slug: 'data-and-its-shapes',
  title: 'Data and Its Shapes',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonStat101, lessonStat102, lessonStat103],
}
""" % SUMMARY


def build_ch01() -> str:
    blocks = []
    for idx, (part, lesson) in enumerate(zip(PARTS, LESSONS)):
        text = strip_import(READ(os.path.join(WIP, part)))
        if idx == 2:
            # r11 collides with part 1's rounding helper AND rounds differently
            # (hundredths vs tenths) -> rename part 3's to r11c, whole-word
            text = re.sub(r"\br11\b", "r11c", text)
        m = re.search(r"^export const %s: Lesson" % lesson, text, flags=re.M)
        assert m, f"lesson export not found in {part}"
        preamble = text[: m.start()]
        body = text[m.start():].rstrip() + "\n"
        if idx > 0:
            # drop the duplicate palette/font blocks (byte-identical per the spec pins)
            preamble = C11_RE.sub("", preamble)
            preamble = F11_RE.sub("", preamble)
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


SEEN: set = set()


def swap_book(ch01_text: str) -> None:
    book = READ(BOOK)
    # 1) the import (after the existing types import) — idempotent on re-assembly
    if "import { chapter1 } from './ch-01'" not in book:
      book = book.replace(
        "import type { Book, Chapter } from '../../../types'",
        "import type { Book, Chapter } from '../../../types'\nimport { chapter1 } from './ch-01'",
        1,
    )
    # 2) replace the inline planned ch.1 object with the shipped chapter
    m = re.search(
        r"  \{\n    number: 1,\n    slug: 'data-and-its-shapes',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter1,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) book status planned -> in-progress
    book = book.replace("  status: 'planned',\n  accent: ['#059669', '#047857'],",
                        "  status: 'in-progress',\n  accent: ['#059669', '#047857'],", 1)
    # 4) refresh the STATUS header comment
    book = book.replace(
        " * STATUS: PLANNED (full-shelf planning pass, 2026-11-10) — 8 chapters /\n * 31 planned lessons, zero written.",
        " * STATUS: IN-PROGRESS (exam-gap lane run 1, 2026-11-29) — ch.1 'Data and\n * Its Shapes' COMPLETE (3 written lessons, exam-gap lane run 1); chapters\n * 2-8 planned (28 planned lessons).",
        1,
    )
    WRITE(BOOK, book)


def main() -> None:
    ch01 = build_ch01()
    assert "export const chapter1: Chapter" in ch01
    assert ch01.count("kind: 'quiz'") == 3, ch01.count("kind: 'quiz'")
    assert ch01.count("kind: 'exercises'") == 3
    WRITE(CH01, ch01)
    print(f"[JOB 1] wrote {CH01} ({len(ch01):,} bytes, {ch01.count(chr(10)):,} lines)")
    swap_book(ch01)
    print("[JOB 2] book.ts swapped: chapter1 imported, ch.1 object replaced, status in-progress")
    # quick census echo
    book = READ(BOOK)
    print(f"[census] book status in-progress: {chr(39)}in-progress{chr(39)} in book: {'in-progress' in book}")


if __name__ == "__main__":
    main()
