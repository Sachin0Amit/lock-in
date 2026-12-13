#!/usr/bin/env python3
"""assemble_hin2.py — the EXAM-GAP LANE assembler for the LockIn Library.

CLOSES HINDI chapter 2 'The Nominal System' COMPLETE: builds ch-02.ts from
the five wip parts (all engines green: hin201 76/76, hin202 87/87, hin203
115/115, hin204 87/87, hin205 104/104), swaps book.ts's planned ch.2 object
for the shipped chapter2, and refreshes the STATUS header.

  JOB 1  build src/.../languages/hindi/ch-02.ts
  JOB 2  swap book.ts chapter2 + refresh STATUS comment

Run:  cd /home/z/my-project && python3 scripts/assemble_hin2.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOK_DIR = os.path.join(ROOT, "src/data/library/books/languages/hindi")
WIP = os.path.join(ROOT, "docs/research/hindi-ch02-wip")
CH02 = os.path.join(BOOK_DIR, "ch-02.ts")
BOOK = os.path.join(BOOK_DIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-hin201.ts", "part-hin202.ts", "part-hin203.ts", "part-hin204.ts", "part-hin205.ts"]
LESSONS = ["lessonHin201", "lessonHin202", "lessonHin203", "lessonHin204", "lessonHin205"]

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
        r"number: 2,\n    slug: 'nominal-system',\n    title: 'The Nominal System',\n    summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'",
        book,
        flags=re.S,
    )
    if not m:
        shipped = READ(CH02)
        m = re.search(r"export const chapter2: Chapter = \{\n  number: 2,\n  slug: 'nominal-system',\n  title: 'The Nominal System',\n  summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'", shipped, flags=re.S)
        assert m, "planned ch.2 summary not found in book.ts or ch-02.ts"
    raw = m.group(1)
    out = raw.encode("utf-8").decode("unicode_escape").encode("latin-1", "backslashreplace").decode("utf-8")
    return out


CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Hindi — chapter 2 "The Nominal System"
 * (CLOSED COMPLETE by the EXAM-GAP LANE, 2026-12-14 — the ALL-SUBJECTS
 * rotation: slot 4 economics skipped at STATE time on the microeconomics
 * book's own COMPLETENESS (the 2026-12-07 shelf pass closed all 11
 * chapters — nothing unwritten to close), so slot 5 languages took the
 * fire per the pointer's re-derivation note; the hindi book's SECOND
 * chapter, the five-seat swarm with two empty-death relaunches per the
 * amendment-5 ladder).
 *
 * The five seats: 2.1 'The Gender's Logic and Its Exceptions' (hin201 —
 * 76/76, 7,248 words; the 14 matched pairs 9 kinship + 5 professional,
 * the 17-word exception census 3+2+5+7, the 4-step prediction ladder,
 * the agreement triplet, key [4,1,2,4,3]); 2.2 'The Postpositional
 * Vibhakti Census' (hin202 — 87/87, 7,943 words; 7 forms / 8 jobs, the
 * computed oblique table, the genitive cascade ka/ke/kī with the
 * every-link chain, the ne gate 3 windows, the double-agreement surprise,
 * key [1,4,2,1,3]); 2.3 'The Pronouns' Register' (hin203 — 115/115, 8,888
 * words; the 9×4 = 36-cell grid, the three politeness tiers, the 7
 * interrogatives with exactly 2 inflecting, the reflexive apnā, key
 * [2,0,3,2,4]); 2.4 'The Adjective's Agreement' (hin204 — 87/87, 6,464
 * words; the 4-cell grid with 3 distinct suffixes, the 5 invariants, the
 * se/sabse comparison ladder 175/168/182, key [3,1,4,0,3]); 2.5 'Cardinal
 * Numbers' (hin205 — 104/104, 9,806 words; the 11+10+9 word census, the
 * un- minus-one family of 7 with the 2 breakers, the Indian comma machine
 * 12,34,567, the lakh 10⁵ / crore 10⁷ tower, key [4,2,0,1,4]).
 *
 * THE PIN REGISTER: docs/research/hindi-ch02-wip/pin_check_hin201.py
 * (94/94 GREEN before any prose) pins every number the chapter prints and
 * the five quiz keys as pairwise distinct and library-fresh against the
 * live all-book census (530 banked keys at the 2026-12-14 census — the
 * near-permutation class, one repeated digit each). Engine law held:
 * verify-first, all five engines green before assembly. Seats C and E
 * died empty at the gateway wall and were RELAUNCHED per the amendment-5
 * ladder; A/B/D landed first-try. The assembler keeps each seat's
 * prefixed helpers (hin2A..hin2E); the shipped lesson objects are
 * byte-pass-through from the parts.
 */

"""

CHAPTER_TAIL = """
export const chapter2: Chapter = {
  number: 2,
  slug: 'nominal-system',
  title: 'The Nominal System',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonHin201, lessonHin202, lessonHin203, lessonHin204, lessonHin205],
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
            "import type { Book, Chapter } from '../../../types'",
            "import type { Book, Chapter } from '../../../types'\nimport { chapter2 } from './ch-02'",
            1,
        )
    # 2) replace the inline planned ch.2 object with the shipped chapter
    m = re.search(
        r"  \{\n    number: 2,\n    slug: 'nominal-system',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter2,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment (run-14 line -> the run-after-17 line)
    old_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane RUN 14, 2026-12-12) — ch.1 'The Devanagari\n"
        " * and the Sounds' COMPLETE (4 written lessons, the languages shelf's FIRST written\n"
        " * book); chapters 2-9 planned. Lesson ids use the `hin-` prefix (verified unused\n"
        " * across all existing lesson ids)."
    )
    new_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane, 2026-12-14) — ch.1 'The Devanagari and\n"
        " * the Sounds' COMPLETE (4 written lessons, run 14) and ch.2 'The Nominal\n"
        " * System' COMPLETE (5 written lessons, the run after 17); chapters 3-9 planned.\n"
        " * Lesson ids use the `hin-` prefix (verified unused across all existing lesson ids)."
    )
    if old_status in book:
        book = book.replace(old_status, new_status, 1)
    else:
        assert "STATUS: IN-PROGRESS (exam-gap lane, 2026-12-14)" in book, "STATUS refresh failed"
    # 4) the book status field stays in-progress (run 14 set it)
    assert "status: 'in-progress'" in book, "book status expected in-progress"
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
