#!/usr/bin/env python3
"""assemble_hin6.py — the EXAM-GAP LANE RUN 61 assembler for the LockIn Library.

CLOSES HINDI chapter 6 'The Reading and Writing' COMPLETE: builds ch-06.ts from
the four wip parts (all engines green: hin601 95/95, hin602 99/99, hin603
107/107, hin604 118/118 — seat A staged whole at RUN 60; seat B died empty
twice on the degraded gateway and was ORCHESTRATOR-DIRECT-WRITTEN per the
run-57/58/59/60 ladder; seats C/D staged whole first-try at RUN 61), swaps
book.ts's planned ch.6 object for the shipped chapter6, and refreshes the
STATUS header.

  JOB 1  build src/.../languages/hindi/ch-06.ts
  JOB 2  swap book.ts chapter6 + refresh STATUS comment

Run:  cd /home/z/my-project && python3 scripts/assemble_hin6.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOK_DIR = os.path.join(ROOT, "src/data/library/books/languages/hindi")
WIP = os.path.join(ROOT, "docs/research/hindi-ch06-wip")
CH06 = os.path.join(BOOK_DIR, "ch-06.ts")
BOOK = os.path.join(BOOK_DIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-hin601.ts", "part-hin602.ts", "part-hin603.ts", "part-hin604.ts"]
LESSONS = ["lessonHin601", "lessonHin602", "lessonHin603", "lessonHin604"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types';?\n",
        "",
        text,
        flags=re.M,
    )


def chapter_summary() -> str:
    """Reuse the planned ch.6 summary verbatim from book.ts (\\uXXXX unescaped);
    fall back to the shipped ch-06.ts summary on an already-swapped tree."""
    book = READ(BOOK)
    m = re.search(
        r"number: 6,\n    slug: 'reading-writing',\n    title: 'The Reading and Writing',\n    summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'",
        book,
        flags=re.S,
    )
    if not m:
        shipped = READ(CH06)
        m = re.search(r"export const chapter6: Chapter = \{\n  number: 6,\n  slug: 'reading-writing',\n  title: 'The Reading and Writing',\n  summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'", shipped, flags=re.S)
        assert m, "planned ch.6 summary not found in book.ts or ch-06.ts"
    raw = m.group(1)
    out = raw.encode("utf-8").decode("unicode_escape").encode("latin-1", "backslashreplace").decode("utf-8")
    return out


CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Hindi — chapter 6 "The Reading and Writing" (CLOSED COMPLETE by the
 * EXAM-GAP LANE RUN 61, 2026-12-31 — the ALL-SUBJECTS rotation slot 5:
 * languages, the hindi book's sixth exam-gap chapter, on the RUN-60 bank;
 * seat A staged whole at RUN 60 (95/95), seat B died empty twice on the
 * degraded gateway and was ORCHESTRATOR-DIRECT-WRITTEN per the
 * run-57/58/59/60 ladder (99/99), seats C and D staged whole first-try at
 * RUN 61 (107/107, 118/118)).
 *
 * The four lessons: 6.1 'The Reading Ladder' (hin601 — 95/95, 7,300 words,
 * the four-rung drill ladder with the Premchand starter census and the six
 * headline moves, key [4,4,1,0,2]); 6.2 'The Letter and the Nibandh'
 * (hin602 — 99/99, 6,167 words, the personal frame's six parts, the official
 * frame's eight with the विषय line, the 1-3-1 fifths split 60+180+60 = 300,
 * the five-row contrast, key [0,4,0,3,2]); 6.3 'The Story and the Precis'
 * (hin603 — 107/107, 6,519 words, the five beats, the five précis
 * disciplines, the VERBATIM 120->40 worked pair, key [2,4,2,4,1]);
 * 6.4 'The Dictionary and the Fluency Drill' (hin604 — 118/118, 6,801
 * words, the five entry fields, CSTT 1961 + OLA 1963, the 240/2 = 120 and
 * 240/1.5 = 160 wpm arithmetic, the four-band rubric, the 3-reading
 * protocol, key [1,2,3,3,0]).
 *
 * THE PIN REGISTER: docs/research/hindi-ch06-wip/pin_check_hindi6.py
 * (54/54 ALL GREEN before any prose, RUN 60) pins every number the chapter
 * prints and the four quiz keys as pairwise distinct against the 21 banked
 * hin keys and the live census. Engine law held: verify-first, all four
 * engines green before assembly. The assembler keeps each seat's prefixed
 * helpers (hin6A..hin6D); the shipped lesson objects are byte-pass-through
 * from the parts.
 */

"""

CHAPTER_TAIL = """
export const chapter6: Chapter = {
  number: 6,
  slug: 'reading-writing',
  title: 'The Reading and Writing',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonHin601, lessonHin602, lessonHin603, lessonHin604],
}
"""


def build_ch06() -> str:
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
    if "import { chapter6 } from './ch-06'" not in book:
        book = book.replace(
            "import { chapter5 } from './ch-05'",
            "import { chapter5 } from './ch-05'\nimport { chapter6 } from './ch-06'",
            1,
        )
    # 2) replace the inline planned ch.6 object with the shipped chapter
    m = re.search(
        r"  \{\n    number: 6,\n    slug: 'reading-writing',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter6,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment (the run-35 block -> the run-61 block)
    new_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane RUN 61, 2026-12-31) — ch.1 'The Devanagari and\n"
        " * the Sounds' + ch.2 'The Nominal System' + ch.3 'The Verbal System' + ch.4 'The\n"
        " * Sentence’s Craft' + ch.5 'The Vocabulary’s Registers' + ch.6 'The Reading and\n"
        " * Writing' COMPLETE (21 written lessons in 6 written chapters); chapters 7-9 planned.\n"
        " * Lesson ids use the `hin-` prefix (verified unused across all existing lesson ids)."
    )
    book, n = re.subn(
        r" \* STATUS: IN-PROGRESS \(exam-gap lane RUN 35, 2026-12-19\) — ch\.1 'The Devanagari and\n \* the Sounds' COMPLETE \(4 written lessons, run 14\), ch\.2 'The Nominal System'\n \* COMPLETE \(5 written lessons, run 18\) and ch\.3 'The Verbal System' COMPLETE\n \* \(4 written lessons, run 23\) and ch\.4 'The Sentence\\u2019s Craft' COMPLETE\n \* \(4 written lessons, run 35\) and ch\.5 'The Vocabulary\\u2019s\n \* Registers' COMPLETE \(4 written lessons, exam-gap RUN 47\); chapters 6-9 planned\.\n \* Lesson ids use the `hin-` prefix \(verified unused across all existing lesson ids\)\.",
        new_status.replace("\\", "\\\\"),
        book,
        count=1,
        flags=re.S,
    )
    if n == 1:
        pass  # fresh swap
    else:
        assert "STATUS: IN-PROGRESS (exam-gap lane RUN 61" in book, f"STATUS refresh matched {n} times (expected 1) and no run-61 block present"
    WRITE(BOOK, book)


def main() -> None:
    ch06 = build_ch06()
    assert "export const chapter6: Chapter" in ch06
    assert ch06.count("kind: 'quiz'") == 4, ch06.count("kind: 'quiz'")
    assert ch06.count("kind: 'exercises'") == 4
    # the STATUS terminator law: the head comment closes exactly once
    assert ch06.count("*/") >= 2
    WRITE(CH06, ch06)
    print(f"[JOB 1] wrote {CH06} ({len(ch06):,} bytes, {ch06.count(chr(10)):,} lines)")
    swap_book()
    print("[JOB 2] book.ts swapped: chapter6 imported, ch.6 object replaced, STATUS refreshed")
    book = READ(BOOK)
    imp_ok = "import { chapter6 } from './ch-06'" in book
    print(f"[census] chapter6 import present: {imp_ok}")
    print(f"[census] plannedLessons blocks left: {book.count('plannedLessons: [')}")


if __name__ == "__main__":
    main()
