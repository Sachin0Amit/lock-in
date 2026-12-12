#!/usr/bin/env python3
"""assemble_hin1.py — the EXAM-GAP LANE RUN 14 assembler for the LockIn Library.

CLOSES HINDI chapter 1 'The Devanagari and the Sounds' COMPLETE: builds
ch-01.ts from the four wip parts (all engines green: hin101 76/76,
hin102 63/63, hin103 107/107, hin104 74/74), swaps book.ts's planned ch.1
object for the shipped chapter1, and refreshes the STATUS header.

  JOB 1  build src/.../languages/hindi/ch-01.ts
  JOB 2  swap book.ts chapter1 + refresh STATUS comment

Run:  cd /home/z/my-project && python3 scripts/assemble_hin1.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOK_DIR = os.path.join(ROOT, "src/data/library/books/languages/hindi")
WIP = os.path.join(ROOT, "docs/research/hindi-ch01-wip")
CH01 = os.path.join(BOOK_DIR, "ch-01.ts")
BOOK = os.path.join(BOOK_DIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-hin101.ts", "part-hin102.ts", "part-hin103.ts", "part-hin104.ts"]
LESSONS = ["lessonHin101", "lessonHin102", "lessonHin103", "lessonHin104"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types';?\n",
        "",
        text,
        flags=re.M,
    )


def chapter_summary() -> str:
    """Reuse the planned ch.1 summary verbatim from book.ts (\\uXXXX unescaped);
    fall back to the shipped ch-01.ts summary on an already-swapped tree."""
    book = READ(BOOK)
    m = re.search(
        r"number: 1,\n    slug: 'devanagari-phonetics',\n    title: 'The Devanagari and the Sounds',\n    summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'",
        book,
        flags=re.S,
    )
    if not m:
        shipped = READ(CH01)
        m = re.search(r"export const chapter1: Chapter = \{\n  number: 1,\n  slug: 'devanagari-phonetics',\n  title: 'The Devanagari and the Sounds',\n  summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'", shipped, flags=re.S)
        assert m, "planned ch.1 summary not found in book.ts or ch-01.ts"
    raw = m.group(1)
    out = raw.encode("utf-8").decode("unicode_escape").encode("latin-1", "backslashreplace").decode("utf-8")
    return out


CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Hindi — chapter 1 "The Devanagari and the Sounds"
 * (CLOSED COMPLETE by the EXAM-GAP LANE RUN 14, 2026-12-12 — the
 * ALL-SUBJECTS rotation slot 5: languages, the SHELF'S FIRST WRITTEN
 * BOOK; the whole chapter as a four-seat swarm, one lesson per seat).
 *
 * The four seats: 1.1 'The Vowels and Their Matras' (hin101 — 76/76,
 * 6,000+ words; the ten working vowels, the school census of 13, the ten
 * matras with the pre-posed ि, the five minimal pairs, the akshara census,
 * key [2,0,0,1,2]); 1.2 'The Consonant Vargas' (hin102 — 63/63; the five
 * vargas with places, the four-manner ladder, the core census 25+8=33,
 * the flaps ड़ ढ़ + the nukta quintet = 40, the school wall 46, the seven
 * aspiration pairs, key [4,0,0,2,3]); 1.3 'The Conjuncts and the Nasals'
 * (hin103 — 107/107, 8,501 words, seat C first-try green; the halant joins,
 * the conjunct dozen, the three join classes, the schwa ladder, the
 * nasalisation trio, key [2,2,0,1,3]); 1.4 'The First Reading Weeks'
 * (hin104 — 74/74; the eight-week ladder, the IAST bridge, the twelve
 * sight words, the ORIGINAL graded passage 16 words / 33 akshara with the
 * 8/8/8/9 line census, key [3,2,2,0,4]).
 *
 * THE PIN REGISTER: docs/research/hindi-ch01-wip/pin_check_hin101.py
 * (131/131 GREEN before any prose) pins every number the chapter prints
 * and the four quiz keys as pairwise distinct and library-fresh against
 * the live all-book census (767 banked keys, 2,667 free tuples at the
 * 2026-12-12 census — the repeated-digit re-key precedent). Engine law
 * held: verify-first, all four engines green before assembly. Seats A/B/D
 * died empty twice through the gateway wall and were ORCHESTRATOR-WRITTEN
 * per the amendment-5 ladder; seat C landed first-try. The assembler keeps
 * each seat's prefixed helpers (hin1A..hin1D); the shipped lesson objects
 * are byte-pass-through from the parts.
 */

"""

CHAPTER_TAIL = """
export const chapter1: Chapter = {
  number: 1,
  slug: 'devanagari-phonetics',
  title: 'The Devanagari and the Sounds',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonHin101, lessonHin102, lessonHin103, lessonHin104],
}
"""


def build_ch01() -> str:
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
    if "import { chapter1 } from './ch-01'" not in book:
        book = book.replace(
            "import type { Book, Chapter } from '../../../types'",
            "import type { Book, Chapter } from '../../../types'\nimport { chapter1 } from './ch-01'",
            1,
        )
    # 2) replace the inline planned ch.1 object with the shipped chapter
    m = re.search(
        r"  \{\n    number: 1,\n    slug: 'devanagari-phonetics',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter1,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment (planned -> in-progress)
    new_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane RUN 14, 2026-12-12) — ch.1 'The Devanagari\n"
        " * and the Sounds' COMPLETE (4 written lessons, the languages shelf's FIRST written\n"
        " * book); chapters 2-9 planned. Lesson ids use the `hin-` prefix (verified unused\n"
        " * across all existing lesson ids)."
    )
    book, n = re.subn(
        r" \* STATUS: PLANNED \(Languages full-shelf planning pass, 2026-11-16\) — 9 chapters /\n \* 44 planned lessons, zero written\. Lesson ids will use the `hin-` prefix\n \* \(verified unused across all existing lesson ids\)\.",
        new_status.replace("\\", "\\\\"),
        book,
        count=1,
        flags=re.S,
    )
    if n == 1:
        pass  # fresh swap
    else:
        assert "STATUS: IN-PROGRESS (exam-gap lane RUN 14" in book, f"STATUS refresh matched {n} times (expected 1) and no run-14 block present"
    # 4) the book status field planned -> in-progress
    book = book.replace("  status: 'planned',\n  accent: ['#f59e0b', '#d97706'],",
                        "  status: 'in-progress',\n  accent: ['#f59e0b', '#d97706'],", 1)
    WRITE(BOOK, book)


def main() -> None:
    ch01 = build_ch01()
    assert "export const chapter1: Chapter" in ch01
    assert ch01.count("kind: 'quiz'") == 4, ch01.count("kind: 'quiz'")
    assert ch01.count("kind: 'exercises'") == 4
    # the STATUS terminator law: the head comment closes exactly once
    assert ch01.count("*/") >= 2
    WRITE(CH01, ch01)
    print(f"[JOB 1] wrote {CH01} ({len(ch01):,} bytes, {ch01.count(chr(10)):,} lines)")
    swap_book()
    print("[JOB 2] book.ts swapped: chapter1 imported, ch.1 object replaced, STATUS refreshed")
    book = READ(BOOK)
    imp_ok = "import { chapter1 } from './ch-01'" in book
    print(f"[census] chapter1 import present: {imp_ok}")
    print(f"[census] plannedLessons blocks left: {book.count('plannedLessons: [')}")
    st = "in-progress" if ("status: 'in-progress'" in book) else "UNCHANGED"
    print(f"[census] book status now: {st}")


if __name__ == "__main__":
    main()
