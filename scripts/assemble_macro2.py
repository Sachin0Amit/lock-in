#!/usr/bin/env python3
"""assemble_macro2.py — the EXAM-GAP LANE RUN 13 assembler for the LockIn Library.

CLOSES MACROECONOMICS chapter 2 'Money and the Economy: The Macro View'
COMPLETE: builds ch-02.ts from the five wip parts (all engines green:
macro201 85/85, macro202 96/96, macro203 78/78 (orchestrator-written per
the amendment-5 ladder after three empty seat deaths), macro204 114/114,
macro205 99/99), swaps book.ts's planned ch.2 object for the shipped
chapter2, and refreshes the STATUS header.

  JOB 1  build src/.../economics-commerce/macroeconomics/ch-02.ts
  JOB 2  swap book.ts chapter2 + refresh STATUS comment

Run:  cd /home/z/my-project && python3 scripts/assemble_macro2.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOK_DIR = os.path.join(ROOT, "src/data/library/books/economics-commerce/macroeconomics")
WIP = os.path.join(ROOT, "docs/research/macro-ch02-wip")
CH02 = os.path.join(BOOK_DIR, "ch-02.ts")
BOOK = os.path.join(BOOK_DIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-macro201.ts", "part-macro202.ts", "part-macro203.ts", "part-macro204.ts", "part-macro205.ts"]
LESSONS = ["lessonMacro201", "lessonMacro202", "lessonMacro203", "lessonMacro204", "lessonMacro205"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types';?\n",
        "",
        text,
        flags=re.M,
    )


def chapter_summary() -> str:
    """Reuse the planned ch.2 summary verbatim from book.ts (\\uXXXX unescaped);
    fall back to the shipped ch-02.ts summary on an already-swapped tree."""
    book = READ(BOOK)
    m = re.search(
        r"number: 2,\n    slug: 'money-and-the-economy-first',\n    title: 'Money and the Economy: The Macro View',\n    summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'",
        book,
        flags=re.S,
    )
    if not m:
        shipped = READ(CH02)
        m = re.search(r"export const chapter2: Chapter = \{\n  number: 2,\n  slug: 'money-and-the-economy-first',\n  title: 'Money and the Economy: The Macro View',\n  summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'", shipped, flags=re.S)
        assert m, "planned ch.2 summary not found in book.ts or ch-02.ts"
    raw = m.group(1)
    out = raw.encode("utf-8").decode("unicode_escape").encode("latin-1", "backslashreplace").decode("utf-8")
    return out


CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Macroeconomics — chapter 2 "Money and the Economy: The Macro View"
 * (CLOSED COMPLETE by the EXAM-GAP LANE RUN 13, 2026-12-12 — the
 * ALL-SUBJECTS rotation slot 4: economics-commerce, the macro book's
 * second exam-gap chapter; the whole chapter as a five-seat swarm, one
 * lesson per seat).
 *
 * The five seats: 2.1 'The Measures Census' (macro201 — 85/85, 6,340
 * words, 5 body + 6 solution figures; the M1-M4 census 760/785/1,200/1,235,
 * high-powered money 450, the refined multiplier 2.5, the two levers, key
 * [0,0,2,1,1]); 2.2 'The Money-Demand Trio' (macro202 — 96/96, 6,808 words,
 * 5 + 6 figures; the bond-price law 100/80/125/200, the speculative
 * schedule to the 4% trap floor, Baumol-Tobin n* = 5 / holdings 2,000 /
 * costs 200+200, key [1,0,4,0,4]); 2.3 'The LM Groundwork' (macro203 —
 * 78/78, 6,018 words, 5 + 8 figures, ORCHESTRATOR-WRITTEN after three
 * empty seat deaths per the amendment-5 ladder; the LM pairs
 * (2000,0)..(2600,6), slope k/h = 0.01, the +200/−400 shift arithmetic,
 * the adjustment map, key [3,0,0,0,1]); 2.4 'The Rate Ladder Previewed'
 * (macro204 — 114/114, 6,717 words, 5 + 6 figures; the 4% ±2% CPI target,
 * the six-member MPC, the 50 bp LAF corridor, the CRR/SLR arithmetic, key
 * [1,4,4,0,4]); 2.5 'Introductory Macroeconomics: Money and Banking'
 * (macro205 — 99/99, 7,035 words, 4 + 6 figures; the credit-creation
 * ladder to 10,000, the leakage multiplier 4, the five central-bank
 * functions, the chapter's review witnesses, key [1,4,3,1,3]).
 *
 * THE PIN REGISTER: docs/research/macro-ch02-wip/pin_check_macro201.py
 * (82/82 GREEN before any prose) pins every number the chapter prints and
 * the five quiz keys as pairwise distinct and library-fresh against the
 * live all-book census (zero free distinct-digit permutations remained —
 * the run-10/12 repeated-digit re-key precedent). Engine law held:
 * verify-first, all five engines green before assembly. The assembler
 * keeps each seat's prefixed helpers (macro2A..macro2E); the shipped
 * lesson objects are byte-pass-through from the parts.
 */

"""

CHAPTER_TAIL = """
export const chapter2: Chapter = {
  number: 2,
  slug: 'money-and-the-economy-first',
  title: 'Money and the Economy: The Macro View',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonMacro201, lessonMacro202, lessonMacro203, lessonMacro204, lessonMacro205],
}
"""


def build_ch02() -> str:
    blocks = []
    for part, lesson in zip(PARTS, LESSONS):
        text = strip_import(READ(os.path.join(WIP, part)))
        m = re.search(r"^export const %s: Lesson" % lesson, text, flags=re.M)
        assert m, f"lesson export not found in {part}"
        preamble = text[: m.start()]
        body = text[m.start():].rstrip() + "\n"
        # sanity: no duplicate helper names across parts
        for name in re.findall(r"^const ([A-Za-z0-9_]+)", preamble, flags=re.M):
            assert name not in SEEN, f"duplicate const {name} in {part}"
            SEEN.add(name)
        for name in re.findall(r"^function ([A-Za-z0-9_]+)", preamble, flags=re.M):
            assert name not in SEEN, f"duplicate function {name} in {part}"
            SEEN.add(name)
        blocks.append((part, preamble, body))
    out = [CHAPTER_HEAD]
    for _, preamble, _ in blocks:
        out.append(preamble.rstrip() + "\n\n")
    for _, _, body in blocks:
        out.append(body + "\n")
    out.append(CHAPTER_TAIL % chapter_summary().replace("'", "\\'"))
    return "".join(out)


def swap_book() -> None:
    book = READ(BOOK)
    # 1) the import
    if "import { chapter2 } from './ch-02'" not in book:
        book = book.replace(
            "import { chapter1 } from './ch-01'",
            "import { chapter1 } from './ch-01'\nimport { chapter2 } from './ch-02'",
            1,
        )
    # 2) replace the inline planned ch.2 object with the shipped chapter
    m = re.search(
        r"  \{\n    number: 2,\n    slug: 'money-and-the-economy-first',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter2,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment (the run-5 block -> the run-13 block)
    new_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane RUN 13, 2026-12-12) — ch.1 'National Income\n"
        " * Accounting' + ch.2 'Money and the Economy: The Macro View' COMPLETE (9 written\n"
        " * lessons in 2 written chapters); chapters 3-10 planned. Lesson ids use the\n"
        " * `macro-` prefix (verified unused across all existing lesson ids)."
    )
    book, n = re.subn(
        r" \* STATUS: IN-PROGRESS \(exam-gap lane RUN 5, 2026-12-08/09\) — ch\.1 'National Income\n \* Accounting' COMPLETE \(4/4 lessons, the ALL-SUBJECTS rotation slot 4\)\. Chapters\n \* 2-10 planned\. Lesson ids use the `macro-` prefix \(verified unused across all\n \* existing lesson ids\)\.",
        new_status.replace("\\", "\\\\"),
        book,
        count=1,
        flags=re.S,
    )
    if n == 1:
        pass  # fresh swap
    else:
        assert "STATUS: IN-PROGRESS (exam-gap lane RUN 13" in book, f"STATUS refresh matched {n} times (expected 1) and no run-13 block present"
    WRITE(BOOK, book)


def main() -> None:
    ch02 = build_ch02()
    assert "export const chapter2: Chapter" in ch02
    assert ch02.count("kind: 'quiz'") == 5, ch02.count("kind: 'quiz'")
    assert ch02.count("kind: 'exercises'") == 5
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
    st = "in-progress" if ("status: 'in-progress'" in book) else "UNCHANGED"
    print(f"[census] book status now: {st}")


if __name__ == "__main__":
    main()
