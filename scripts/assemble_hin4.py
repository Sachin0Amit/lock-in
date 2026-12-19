#!/usr/bin/env python3
"""assemble_hin4.py — the EXAM-GAP LANE RUN 35 assembler for the LockIn Library.

CLOSES HINDI chapter 4 'The Sentence's Craft' COMPLETE: builds
ch-04.ts from the four wip parts (all engines green per the pin register
law), swaps book.ts's planned ch.4 object for the shipped chapter4, and
refreshes the STATUS header.

  JOB 1  build src/.../languages/hindi/ch-04.ts
  JOB 2  swap book.ts chapter4 + refresh STATUS comment

Run:  cd /home/z/my-project && python3 scripts/assemble_hin4.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOK_DIR = os.path.join(ROOT, "src/data/library/books/languages/hindi")
WIP = os.path.join(ROOT, "docs/research/hindi-ch04-wip")
CH04 = os.path.join(BOOK_DIR, "ch-04.ts")
BOOK = os.path.join(BOOK_DIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-hin401.ts", "part-hin402.ts", "part-hin403.ts", "part-hin404.ts"]
LESSONS = ["lessonHin401", "lessonHin402", "lessonHin403", "lessonHin404"]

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
        r"number: 4,\n    slug: 'sentence-craft',\n    title: 'The Sentence\\u2019s Craft',\n    summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'",
        book,
        flags=re.S,
    )
    if not m:
        shipped = READ(CH04)
        m = re.search(r"export const chapter4: Chapter = \{\n  number: 4,\n  slug: 'sentence-craft',\n  title: 'The Sentence\\u2019s Craft',\n  summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'", shipped, flags=re.S)
        assert m, "planned ch.4 summary not found in book.ts or ch-04.ts"
    raw = m.group(1)
    out = raw.encode("utf-8").decode("unicode_escape").encode("latin-1", "backslashreplace").decode("utf-8")
    return out


CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Hindi — chapter 4 "The Sentence's Craft" (CLOSED COMPLETE by
 * the EXAM-GAP LANE RUN 35, 2026-12-19 — the ALL-SUBJECTS rotation slot
 * 5: languages, the hindi book's fourth exam-gap chapter; the
 * whole chapter as a four-lesson swarm per RUN_PROTOCOL STEP 4).
 *
 * The four lessons: 4.1 'The SOV Core's Discipline' (hin-sov-core-discipline —
 * the 6-permutation order ladder with 1 canonical + 5 marked orders, the
 * 2-piece verb cluster, the 2 honest exceptions (the wh fronting, the focus
 * fronting + hi), the topic-comment frame, 12 drilled frames, key [2,4,0,0,3]);
 * 4.2 'The Negation and the Interrogation' (hin-negation-interrogation —
 * the 3-negator census nahiiN/na/mat, the 3 politeness rungs of mat, the
 * 2 yes-no routes, the 8-member wh family in-situ, the hai-naa tag, 22
 * frames, key [1,3,3,0,4]); 4.3 'The Relative-Correlative Engine'
 * (hin-relative-correlative-engine — the 6 pairs, 12 drilled frames (2 per
 * pair), the 2 live orders, the Sanskrit yatra...tatra inheritance, 20
 * items, key [4,1,0,2,2]); 4.4 'The Complex Sentence's Craft'
 * (hin-complex-sentence-craft — the kii complement, the embedded in-situ
 * question, the 3 infinitive routes, the 4 coordinators, the 3-rung ladder,
 * 14 frames, key [0,3,1,1,4]).
 *
 * THE PIN REGISTER: docs/research/hindi-ch04-wip/pin_check_hin401.py
 * (70/70 GREEN before any prose) pins every number the chapter prints
 * and the four quiz keys as pairwise distinct and library-fresh against
 * the live all-book census (the hin ch.1-3 keys excluded). Engine law
 * held: verify-first, all four engines green before assembly. The
 * assembler keeps each seat's prefixed helpers (hin4A..hin4D); the
 * shipped lesson objects are byte-pass-through from the parts.
 */

"""

CHAPTER_TAIL = """
export const chapter4: Chapter = {
  number: 4,
  slug: 'sentence-craft',
  title: 'The Sentence\\u2019s Craft',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonHin401, lessonHin402, lessonHin403, lessonHin404],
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
        r"  \{\n    number: 4,\n    slug: 'sentence-craft',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter4,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment (idempotent: skip on an already-swapped tree)
    if "STATUS: IN-PROGRESS (exam-gap lane RUN 35" not in book:
        book, n1 = re.subn(
            r"\* STATUS: IN-PROGRESS \(exam-gap lane, 2026-12-15\)",
            "* STATUS: IN-PROGRESS (exam-gap lane RUN 35, 2026-12-19)",
            book,
            count=1,
        )
        book, n2 = re.subn(
            r" \* \(4 written lessons, run 23\); chapters 4-9 planned\.",
            lambda m: " * (4 written lessons, run 23) and ch.4 'The Sentence\\u2019s Craft' COMPLETE\n * (4 written lessons, run 35); chapters 5-9 planned.",
            book,
            count=1,
        )
        assert n1 == 1 and n2 == 1, f"STATUS refresh matched run {n1}/{n2} (expected 1/1)"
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
