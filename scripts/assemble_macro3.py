#!/usr/bin/env python3
"""assemble_macro3.py — the EXAM-GAP LANE RUN 34 assembler for the LockIn Library.

CLOSES MACROECONOMICS chapter 3 'The Keynesian Cross' COMPLETE: builds
ch-03.ts from the five wip parts (all engines green: macro301 60/60,
macro302 62/62, macro303 58/58, macro304 52/52, macro305 52/52 — all
orchestrator-solo authored per the amendment-5 ladder after the swarm
returned empty), swaps book.ts's planned ch.3 object for the shipped
chapter3, and refreshes the STATUS header.

  JOB 1  build src/.../economics-commerce/macroeconomics/ch-03.ts
  JOB 2  swap book.ts chapter3 + refresh STATUS comment

Run:  cd /home/z/my-project && python3 scripts/assemble_macro3.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOK_DIR = os.path.join(ROOT, "src/data/library/books/economics-commerce/macroeconomics")
WIP = os.path.join(ROOT, "docs/research/macro-ch03-wip")
CH03 = os.path.join(BOOK_DIR, "ch-03.ts")
BOOK = os.path.join(BOOK_DIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-macro301.ts", "part-macro302.ts", "part-macro303.ts", "part-macro304.ts", "part-macro305.ts"]
LESSONS = ["lessonMacro301", "lessonMacro302", "lessonMacro303", "lessonMacro304", "lessonMacro305"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types';?\n",
        "",
        text,
        flags=re.M,
    )


def chapter_summary() -> str:
    """Reuse the planned ch.3 summary verbatim from book.ts (\\uXXXX unescaped);
    fall back to the shipped ch-03.ts summary on an already-swapped tree."""
    book = READ(BOOK)
    m = re.search(
        r"number: 3,\n    slug: 'keynesian-cross',\n    title: 'The Keynesian Cross',\n    summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'",
        book,
        flags=re.S,
    )
    if not m:
        shipped = READ(CH03)
        m = re.search(r"export const chapter3: Chapter = \{\n  number: 3,\n  slug: 'keynesian-cross',\n  title: 'The Keynesian Cross',\n  summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'", shipped, flags=re.S)
        assert m, "planned ch.3 summary not found in book.ts or ch-03.ts"
    raw = m.group(1)
    out = raw.encode("utf-8").decode("unicode_escape").encode("latin-1", "backslashreplace").decode("utf-8")
    return out


CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Macroeconomics — chapter 3 "The Keynesian Cross" (CLOSED COMPLETE by
 * the EXAM-GAP LANE RUN 34, 2026-12-19 — the ALL-SUBJECTS rotation slot
 * 4: economics-commerce, the macro book's third exam-gap chapter; the
 * whole chapter as a five-lesson swarm, authored ORCHESTRATOR-SOLO per
 * the amendment-5 ladder after the swarm launches returned empty).
 *
 * The five lessons: 3.1 'The MPC Ledger' (macro301 — 60/60, 6,020+
 * words, 4 body + 6 solution figures; the consumption schedule
 * 120/270/420/480/570/720/870, APC glide 1.35→0.87, break-even 480,
 * key [0,0,0,1,4]); 3.2 'The Multiplier Geometry' (macro302 — 62/62,
 * 6,076 words, 4 + 6 figures; the rounds 60→14.24, the series sum 240,
 * k-ladder 2/2.5/4/5/10, E 1080→E′ 1320, the +60 wedge, key [3,3,3,4,2]);
 * 3.3 'The Thrift Paradox' (macro303 — 58/58, 6,043 words, 4 + 6
 * figures; the collapse −120 = 4×(−30), S pinned at 150, APS
 * 0.1389→0.15625, the classical boundary named, key [4,4,4,0,1]);
 * 3.4 'S and I Balance' (macro304 — 52/52, 6,112 words, 4 + 6 figures;
 * the two-gap census 20-short/30-over, ex-post identity vs ex-ante
 * condition, the I=190 shift → 1240, key [1,2,1,2,4]); 3.5 'The
 * Determination of Income and Employment' (macro305 — 52/52, 6,149
 * words, 5 + 6 figures; Y* 1080 below Yf 1200, the gap identity
 * 120 = 4×30, closure +30, the inflationary mirror 90/360, the
 * fixed-price boundary honest, key [2,3,2,0,2]).
 *
 * THE PIN REGISTER: docs/research/macro-ch03-wip/pin_check_macro301.py
 * (52/52 GREEN before any prose) pins every number the chapter prints
 * and the five quiz keys as pairwise distinct and library-fresh against
 * the live all-book census. Engine law held: verify-first, all five
 * engines green before assembly. The assembler keeps each seat's
 * prefixed helpers (macro3A..macro3E); the shipped lesson objects are
 * byte-pass-through from the parts.
 */

"""

CHAPTER_TAIL = """
export const chapter3: Chapter = {
  number: 3,
  slug: 'keynesian-cross',
  title: 'The Keynesian Cross',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonMacro301, lessonMacro302, lessonMacro303, lessonMacro304, lessonMacro305],
}
"""


def build_ch03() -> str:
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
    if "import { chapter3 } from './ch-03'" not in book:
        book = book.replace(
            "import { chapter2 } from './ch-02'",
            "import { chapter2 } from './ch-02'\nimport { chapter3 } from './ch-03'",
            1,
        )
    # 2) replace the inline planned ch.3 object with the shipped chapter
    m = re.search(
        r"  \{\n    number: 3,\n    slug: 'keynesian-cross',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter3,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment (the run-13 block -> the run-34 block)
    new_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane RUN 34, 2026-12-19) — ch.1 'National Income\n"
        " * Accounting' + ch.2 'Money and the Economy: The Macro View' + ch.3 'The Keynesian\n"
        " * Cross' COMPLETE (14 written lessons in 3 written chapters); chapters 4-10 planned.\n"
        " * Lesson ids use the `macro-` prefix (verified unused across all existing lesson ids)."
    )
    book, n = re.subn(
        r" \* STATUS: IN-PROGRESS \(exam-gap lane RUN 13, 2026-12-12\) — ch\.1 'National Income\n \* Accounting' \+ ch\.2 'Money and the Economy: The Macro View' COMPLETE \(9 written\n \* lessons in 2 written chapters\); chapters 3-10 planned\. Lesson ids use the\n \* `macro-` prefix \(verified unused across all existing lesson ids\)\.",
        new_status.replace("\\", "\\\\"),
        book,
        count=1,
        flags=re.S,
    )
    if n == 1:
        pass  # fresh swap
    else:
        assert "STATUS: IN-PROGRESS (exam-gap lane RUN 34" in book, f"STATUS refresh matched {n} times (expected 1) and no run-34 block present"
    WRITE(BOOK, book)


def main() -> None:
    ch03 = build_ch03()
    assert "export const chapter3: Chapter" in ch03
    assert ch03.count("kind: 'quiz'") == 5, ch03.count("kind: 'quiz'")
    assert ch03.count("kind: 'exercises'") == 5
    # the STATUS terminator law: the head comment closes exactly once
    assert ch03.count("*/") >= 2
    WRITE(CH03, ch03)
    print(f"[JOB 1] wrote {CH03} ({len(ch03):,} bytes, {ch03.count(chr(10)):,} lines)")
    swap_book()
    print("[JOB 2] book.ts swapped: chapter3 imported, ch.3 object replaced, STATUS refreshed")
    book = READ(BOOK)
    imp_ok = "import { chapter3 } from './ch-03'" in book
    print(f"[census] chapter3 import present: {imp_ok}")
    print(f"[census] plannedLessons blocks left: {book.count('plannedLessons: [')}")


if __name__ == "__main__":
    main()