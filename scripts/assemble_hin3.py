#!/usr/bin/env python3
"""assemble_hin3.py — the EXAM-GAP LANE assembler for the LockIn Library.

CLOSES HINDI chapter 3 'The Verbal System' COMPLETE: builds ch-03.ts from
the four wip parts (all engines green: hin301 56/56, hin302 50/50, hin303
44/44, hin304 39/39), swaps book.ts's planned ch.3 object for the shipped
chapter3, and refreshes the STATUS header.

  JOB 1  build src/.../languages/hindi/ch-03.ts
  JOB 2  swap book.ts chapter3 + refresh STATUS comment

Run:  cd /home/z/my-project && python3 scripts/assemble_hin3.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOK_DIR = os.path.join(ROOT, "src/data/library/books/languages/hindi")
WIP = os.path.join(ROOT, "docs/research/hindi-ch03-wip")
CH03 = os.path.join(BOOK_DIR, "ch-03.ts")
BOOK = os.path.join(BOOK_DIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-hin301.ts", "part-hin302.ts", "part-hin303.ts", "part-hin304.ts"]
LESSONS = ["lessonHin301", "lessonHin302", "lessonHin303", "lessonHin304"]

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
        r"number: 3,\n    slug: 'verbal-system',\n    title: 'The Verbal System',\n    summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'",
        book,
        flags=re.S,
    )
    if not m:
        shipped = READ(CH03)
        m = re.search(r"export const chapter3: Chapter = \{\n  number: 3,\n  slug: 'verbal-system',\n  title: 'The Verbal System',\n  summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'", shipped, flags=re.S)
        assert m, "planned ch.3 summary not found in book.ts or ch-03.ts"
    raw = m.group(1)
    out = raw.encode("utf-8").decode("unicode_escape").encode("latin-1", "backslashreplace").decode("utf-8")
    return out


CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Hindi — chapter 3 "The Verbal System"
 * (CLOSED COMPLETE by the EXAM-GAP LANE, 2026-12-15 — the ALL-SUBJECTS
 * rotation: slot 5 languages' third visit advances the hindi book; the
 * FOUR-SEAT swarm rode the gateway wall and went ORCHESTRATOR-WRITES
 * per the runs 5/6/7/14/22 precedent).
 *
 * The four seats: 3.1 'The Tense-Aspect-Mood Census' (hin-tam-census —
 * 56/56, 6,035 words; the 8-root infinitive mint, the 6-person grid on
 * 4 aux endings, the negative slot law, the continuous echo, the perfect
 * bridge, the 8-form future ladder with the ga promise, the subjunctive,
 * 6 engines = 28 drilled rows, key [0,3,1,2,3]); 3.2 'The Transitive-ne
 * Rule' (hin-transitive-ne-rule — 50/50, 6,061 words; the 3 ne-windows,
 * the 4-cell agreement redirect, the intransitive exemption, the 8+6+1
 * verb-class census with the pakanaa/pakaanaa labile pair, the ko-default,
 * the 8 ne-pronoun forms, key [3,2,0,4,2]); 3.3 'The Participles and the
 * Compounds' (hin-participles-compounds — 44/44, 6,050 words; the 3-species
 * family, the 4+4 adjectival grids, the agentive mint, the 6-vector
 * compound census, the benefactive split diyaa-out/liyaa-in, 19 cells,
 * key [1,0,4,3,4]); 3.4 'The Conjunctive Participle's Craft'
 * (hin-conjunctive-participle — 39/39, 6,100 words; the 8-chain -kar mint,
 * the sequencing law, the means sense, the ne-spanning law, the -ke
 * colloquial twin, 16 drilled frames, key [4,3,2,0,3]).
 *
 * THE PIN REGISTER: docs/research/hindi-ch03-wip/pin_check_hin301.py
 * (72/72 GREEN before any prose) pins every number the chapter prints and
 * the four quiz keys as pairwise distinct and library-fresh against the
 * live all-book census (562 banked keys at the 2026-12-15 census — the
 * near-permutation class, one repeated digit each). Engine law held:
 * verify-first, all four engines green before assembly. The assembler
 * keeps each seat's prefixed helpers (hin3A..hin3D); the shipped lesson
 * objects are byte-pass-through from the parts.
 */

"""

CHAPTER_TAIL = """
export const chapter3: Chapter = {
  number: 3,
  slug: 'verbal-system',
  title: 'The Verbal System',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonHin301, lessonHin302, lessonHin303, lessonHin304],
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
            "import { chapter3 } from './ch-03'\nimport { chapter2 } from './ch-02'",
            1,
        )
    # 2) replace the inline planned ch.3 object with the shipped chapter
    m = re.search(
        r"  \{\n    number: 3,\n    slug: 'verbal-system',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter3,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment
    old_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane, 2026-12-14) — ch.1 'The Devanagari and\n"
        " * the Sounds' COMPLETE (4 written lessons, run 14) and ch.2 'The Nominal\n"
        " * System' COMPLETE (5 written lessons, the run after 17); chapters 3-9 planned."
    )
    new_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane, 2026-12-15) — ch.1 'The Devanagari and\n"
        " * the Sounds' COMPLETE (4 written lessons, run 14), ch.2 'The Nominal System'\n"
        " * COMPLETE (5 written lessons, run 18) and ch.3 'The Verbal System' COMPLETE\n"
        " * (4 written lessons, run 23); chapters 4-9 planned."
    )
    if old_status in book:
        book = book.replace(old_status, new_status, 1)
    else:
        assert "STATUS: IN-PROGRESS (exam-gap lane, 2026-12-15)" in book, "STATUS refresh failed"
    assert "status: 'in-progress'" in book, "book status expected in-progress"
    WRITE(BOOK, book)


def main() -> None:
    ch03 = build_ch03()
    assert "export const chapter3: Chapter" in ch03
    assert ch03.count("kind: 'quiz'") == 4, ch03.count("kind: 'quiz'")
    assert ch03.count("kind: 'exercises'") == 4
    assert ch03.count("*/") >= 2
    WRITE(CH03, ch03)
    print(f"[JOB 1] wrote {CH03} ({len(ch03):,} bytes, {ch03.count(chr(10)):,} lines)")
    swap_book()
    print("[JOB 2] book.ts swapped: chapter3 imported, ch.3 object replaced, STATUS refreshed")
    book = READ(BOOK)
    imp_ok = "import { chapter3 } from './ch-03'" in book
    print(f"[census] chapter3 import present: {imp_ok}")
    print(f"[census] plannedLessons blocks left: {book.count('plannedLessons: [')}")
    st = "in-progress" if ("status: 'in-progress'" in book) else "UNCHANGED"
    print(f"[census] book status now: {st}")
    # the TOUCH law: files touched after assembly
    for p in (CH03, BOOK):
        os.utime(p)
    print("[TOUCH] ch-03.ts + book.ts touched")


if __name__ == "__main__":
    main()
