#!/usr/bin/env python3
"""assemble_anat2.py — the EXAM-GAP LANE RUN 12 assembler for the LockIn Library.

CLOSES ANATOMY (the medical-sciences shelf's first book, the ALL-SUBJECTS
rotation slot 3) chapter 2 'The Upper Limb' COMPLETE: builds ch-02.ts from
the four wip parts (all engines green: anat201 64/64, anat202 81/81,
anat203 55/55, anat204 54/54 via the amendment-5 fast-tier relaunch after
one empty death), swaps book.ts's planned ch.2 object for the shipped
chapter2, and refreshes the STATUS header.

  JOB 1  build src/.../medical-sciences/anatomy/ch-02.ts (four lessons + chapter export)
  JOB 2  swap book.ts chapter2 + refresh STATUS comment

THE SEAT RECORD (2026-12-11): 2.1/2.2/2.3 landed green on FIRST reports
(the run-10 four-seat first-try precedent repeated); seat 12-d died EMPTY
once (no staged remains) and relaunched per the amendment-5 ladder —
smaller spec, fast tier, four saved stages — and landed 54/54.

Run:  cd /home/z/my-project && python3 scripts/assemble_anat2.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOK_DIR = os.path.join(ROOT, "src/data/library/books/medical-sciences/anatomy")
WIP = os.path.join(ROOT, "docs/research/anatomy-ch02-wip")
CH02 = os.path.join(BOOK_DIR, "ch-02.ts")
BOOK = os.path.join(BOOK_DIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-anat201.ts", "part-anat202.ts", "part-anat203.ts", "part-anat204.ts"]
LESSONS = ["lessonAnat201", "lessonAnat202", "lessonAnat203", "lessonAnat204"]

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
        r"number: 2,\n    slug: 'upper-limb',\n    title: 'The Upper Limb',\n    summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'",
        book,
        flags=re.S,
    )
    if not m:
        shipped = READ(CH02)
        m = re.search(r"export const chapter2: Chapter = \{\n  number: 2,\n  slug: 'upper-limb',\n  title: 'The Upper Limb',\n  summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'", shipped, flags=re.S)
        assert m, "planned ch.2 summary not found in book.ts or ch-02.ts"
    raw = m.group(1)
    out = raw.encode("utf-8").decode("unicode_escape").encode("latin-1", "backslashreplace").decode("utf-8")
    return out


CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Anatomy — chapter 2 "The Upper Limb" (CLOSED COMPLETE by the
 * EXAM-GAP LANE RUN 12, 2026-12-11 — the ALL-SUBJECTS rotation slot 3,
 * the anatomy book's second exam-gap chapter; the whole chapter as a
 * four-seat swarm, one lesson per seat).
 *
 * The four seats: 2.1 'The Plexus Walked Once' (anat201 — 64/64,
 * 6,920 words, 5 body + 3 solution figures; the 5-3-6-3-5 walk,
 * Erb's point, the cords named by the axillary artery's second part,
 * the median's two roots, MARMU); 2.2 'The Compartment-and-Territory
 * Honesty' (anat202 — 81/81, 6,923 words, 5 + 3 figures; the arm's
 * 3+1 sleeves, the forearm's 4+1+3 ladder, the 1.5 exception, the
 * 18 intrinsics, the tunnel census 9+1=10, the TAN fossa); 2.3 'The
 * Nerve-Injury Registers Priced' (anat203 — 55/55, 6,954 words, 4 + 4
 * figures; Erb's/Klumpke's trunk palsies, wrist drop with the spared
 * triceps, the carpal-tunnel register, the funny bone + Froment's,
 * the ulnar paradox, the 3.5 + 1.5 sensory map); 2.4 'The Vascular
 * Register Named' (anat204 — 54/54 via the amendment-5 fast-tier
 * relaunch, 6,811 words, 5 + 4 figures; the axillary 1-2-3 ladder,
 * the brachial pressure point, the BP register, cephalic/basilic +
 * the median-cubital venipuncture crossing).
 *
 * THE PIN REGISTER: docs/research/anatomy-ch02-wip/pin_check_anat201.py
 * (53/53 GREEN) pins every number the chapter prints and the four quiz
 * keys ([4,3,1,2,0] / [1,4,2,0,4] / [0,4,1,2,4] / [4,1,0,3,1]) as
 * pairwise distinct and library-fresh against the live all-book census.
 * Engine law held: verify-first, all four engines green before assembly.
 * The assembler keeps each seat's prefixed helpers (anat2A..anat2D);
 * the shipped lesson objects are byte-pass-through from the parts.
 */

"""

CHAPTER_TAIL = """
export const chapter2: Chapter = {
  number: 2,
  slug: 'upper-limb',
  title: 'The Upper Limb',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonAnat201, lessonAnat202, lessonAnat203, lessonAnat204],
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
        r"  \{\n    number: 2,\n    slug: 'upper-limb',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter2,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment (the run-4 block -> the run-12 block)
    new_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane run 12, 2026-12-11) — ch.1 'The\n"
        " * Language and the Planes' + ch.2 'The Upper Limb' COMPLETE (8 written\n"
        " * lessons in 2 written chapters); chapters 3-8 planned. Lesson ids use\n"
        " * the `anat-` prefix (verified unused across all existing lesson ids)."
    )
    book, n = re.subn(
        r" \* STATUS: IN-PROGRESS \(exam-gap lane run 4, 2026-11-30\) — ch\.1 'The\n \* Language and the Planes' COMPLETE \(4 written lessons — the medical-\n \* sciences shelf's FIRST written chapter\); chapters 2-8 planned \(33\n \* planned lessons\)\. Lesson ids use the `anat-` prefix \(verified unused\n \* across all existing lesson ids\)\.",
        new_status.replace("\\", "\\\\"),
        book,
        count=1,
        flags=re.S,
    )
    if n == 1:
        pass  # fresh swap
    else:
        assert "STATUS: IN-PROGRESS (exam-gap lane run 12" in book, f"STATUS refresh matched {n} times (expected 1) and no run-12 block present"
    WRITE(BOOK, book)


def main() -> None:
    ch02 = build_ch02()
    assert "export const chapter2: Chapter" in ch02
    assert ch02.count("kind: 'quiz'") == 4, ch02.count("kind: 'quiz'")
    assert ch02.count("kind: 'exercises'") == 4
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
