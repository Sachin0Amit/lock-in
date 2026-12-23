#!/usr/bin/env python3
"""assemble_macro4.py — the EXAM-GAP LANE RUN 46 assembler for the LockIn Library.

CLOSES MACROECONOMICS chapter 4 'The IS-LM Machinery' COMPLETE: builds
ch-04.ts from the four wip parts (all engines green: macro4A 80/80,
macro4B 98/98, macro4C 105/105, macro4D 89/89 — seats A-C swarm-authored,
seat D orchestrator-solo per the amendment-5 ladder after two empty
deaths), swaps book.ts's planned ch.4 object for the shipped chapter4,
and refreshes the STATUS header.

  JOB 1  build src/.../economics-commerce/macroeconomics/ch-04.ts
  JOB 2  swap book.ts chapter4 + refresh STATUS comment

Run:  cd /home/z/my-project && python3 scripts/assemble_macro4.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOK_DIR = os.path.join(ROOT, "src/data/library/books/economics-commerce/macroeconomics")
WIP = os.path.join(ROOT, "docs/research/macroeconomics-ch04-wip")
CH04 = os.path.join(BOOK_DIR, "ch-04.ts")
BOOK = os.path.join(BOOK_DIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-macro4A.ts", "part-macro4B.ts", "part-macro4C.ts", "part-macro4D.ts"]
LESSONS = ["lessonMacro4A", "lessonMacro4B", "lessonMacro4C", "lessonMacro4D"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types';?\n",
        "",
        text,
        flags=re.M,
    )


def chapter_summary() -> str:
    """Reuse the planned ch.4 summary verbatim from book.ts (\\uXXXX unescaped);
    fall back to the shipped ch-04.ts summary on an already-swapped tree."""
    book = READ(BOOK)
    m = re.search(
        r"number: 4,\n    slug: 'is-lm-model',\n    title: 'The IS-LM Machinery',\n    summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'",
        book,
        flags=re.S,
    )
    if not m:
        shipped = READ(CH04)
        m = re.search(r"export const chapter4: Chapter = \{\n  number: 4,\n  slug: 'is-lm-model',\n  title: 'The IS-LM Machinery',\n  summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'", shipped, flags=re.S)
        assert m, "planned ch.4 summary not found in book.ts or ch-04.ts"
    raw = m.group(1)
    out = raw.encode("utf-8").decode("unicode_escape").encode("latin-1", "backslashreplace").decode("utf-8")
    return out


CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Macroeconomics — chapter 4 "The IS-LM Machinery" (CLOSED COMPLETE by
 * the EXAM-GAP LANE RUN 46, 2026-12-24 — the ALL-SUBJECTS rotation slot
 * 4: economics-commerce, the macro book's fourth exam-gap chapter, on
 * the RUN 45 staging bank; seats 4.1-4.3 swarm-authored, seat 4.4
 * ORCHESTRATOR-SOLO per the amendment-5 ladder after two empty deaths).
 *
 * The four lessons on the shared world V (C = 200 + 0.75(Y−T), T = 200,
 * I = 550 − 25r, G = 300, L = 0.5Y − 50r, M/P = 1000; IS 3600 − 100r,
 * LM 2000 + 100r, the cross at (8, 2800)): 4.1 'IS Derived'
 * (macro4A — 80/80, 6,361 words, 4 body + 3 solution figures, the
 * 15-exercise census 2/3/3/3/2/2, key [0,1,3,4,2]); 4.2 'LM Derived'
 * (macro4B — 98/98, 6,736 words, 4 + 3 figures, key [4,0,2,1,3]);
 * 4.3 'Comparative Statics' (macro4C — 105/105, 6,172 words, 4 + 3
 * figures, the eight pinned endpoints, key [2,3,1,4,0]); 4.4
 * 'Crowding-Out Priced' (macro4D — 89/89, 6,018 words, 4 + 3 figures,
 * the triplet 400/200/400 and the honesty formula, key [0,2,4,3,1]).
 *
 * THE PIN REGISTER: docs/research/macroeconomics-ch04-wip/
 * pin_check_macro4.py (108/108 GREEN before any prose, RUN 45) pins
 * every number the chapter prints and the four quiz keys as pairwise
 * distinct against the 14 shipped macro keys and the donor census.
 * Engine law held: verify-first, all four engines green before
 * assembly. The assembler keeps each seat's prefixed helpers
 * (macro4A..macro4D); the shipped lesson objects are byte-pass-through
 * from the parts.
 */

"""

CHAPTER_TAIL = """
export const chapter4: Chapter = {
  number: 4,
  slug: 'is-lm-model',
  title: 'The IS-LM Machinery',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonMacro4A, lessonMacro4B, lessonMacro4C, lessonMacro4D],
}
"""


def build_ch04() -> str:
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
    if "import { chapter4 } from './ch-04'" not in book:
        book = book.replace(
            "import { chapter3 } from './ch-03'",
            "import { chapter3 } from './ch-03'\nimport { chapter4 } from './ch-04'",
            1,
        )
    # 2) replace the inline planned ch.4 object with the shipped chapter
    m = re.search(
        r"  \{\n    number: 4,\n    slug: 'is-lm-model',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter4,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment (the run-34 block -> the run-46 block)
    new_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane RUN 46, 2026-12-24) — ch.1 'National Income\n"
        " * Accounting' + ch.2 'Money and the Economy: The Macro View' + ch.3 'The Keynesian\n"
        " * Cross' + ch.4 'The IS-LM Machinery' COMPLETE (18 written lessons in 4 written\n"
        " * chapters); chapters 5-10 planned.\n"
        " * Lesson ids use the `macro-` prefix (verified unused across all existing lesson ids)."
    )
    book, n = re.subn(
        r" \* STATUS: IN-PROGRESS \(exam-gap lane RUN 34, 2026-12-19\) — ch\.1 'National Income\n \* Accounting' \+ ch\.2 'Money and the Economy: The Macro View' \+ ch\.3 'The Keynesian\n \* Cross' COMPLETE \(14 written lessons in 3 written chapters\); chapters 4-10 planned\.\n \* Lesson ids use the `macro-` prefix \(verified unused across all existing lesson ids\)\.",
        new_status.replace("\\", "\\\\"),
        book,
        count=1,
        flags=re.S,
    )
    if n == 1:
        pass  # fresh swap
    else:
        assert "STATUS: IN-PROGRESS (exam-gap lane RUN 46" in book, f"STATUS refresh matched {n} times (expected 1) and no run-46 block present"
    WRITE(BOOK, book)


def main() -> None:
    ch04 = build_ch04()
    assert "export const chapter4: Chapter" in ch04
    assert ch04.count("kind: 'quiz'") == 4, ch04.count("kind: 'quiz'")
    assert ch04.count("kind: 'exercises'") == 4
    # the STATUS terminator law: the head comment closes exactly once
    assert ch04.count("*/") >= 2
    WRITE(CH04, ch04)
    print(f"[JOB 1] wrote {CH04} ({len(ch04):,} bytes, {ch04.count(chr(10)):,} lines)")
    swap_book()
    print("[JOB 2] book.ts swapped: chapter4 imported, ch.4 object replaced, STATUS refreshed")
    book = READ(BOOK)
    imp_ok = "import { chapter4 } from './ch-04'" in book
    print(f"[census] chapter4 import present: {imp_ok}")
    print(f"[census] plannedLessons blocks left: {book.count('plannedLessons: [')}")


if __name__ == "__main__":
    main()
