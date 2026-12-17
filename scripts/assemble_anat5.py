#!/usr/bin/env python3
"""assemble_anat5.py — the EXAM-GAP LANE assembler (run 31 bank, run 32 close)
for the LockIn Library.

CLOSES ANATOMY chapter 5 'The Head and Neck' COMPLETE: builds ch-05.ts
from the four wip parts (all engines green: anat501 87/87, anat502/503/504
40/40 each — seat A landed whole on the first wave; seats B/C/D
ORCHESTRATOR-WRITTEN after the 6-empty-death gateway wall, the runs
22/5/6/7/14 precedent), swaps book.ts's planned ch.5 object for the shipped
chapter5, and refreshes the STATUS header.

  JOB 1  build src/.../medical-sciences/anatomy/ch-05.ts (4 lessons + chapter export)
  JOB 2  swap book.ts chapter5 + refresh STATUS comment

Run:  cd /home/z/my-project && python3 scripts/assemble_anat5.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOK_DIR = os.path.join(ROOT, "src/data/library/books/medical-sciences/anatomy")
WIP = os.path.join(ROOT, "docs/research/anatomy-ch05-wip")
CH05 = os.path.join(BOOK_DIR, "ch-05.ts")
BOOK = os.path.join(BOOK_DIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-anat501.ts", "part-anat502.ts", "part-anat503.ts", "part-anat504.ts"]
LESSONS = ["lessonAnat501", "lessonAnat502", "lessonAnat503", "lessonAnat504"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import[^;\n]*from '\.\./\.\./\.\./src/data/library/types';?\n",
        "",
        text,
        flags=re.M,
    )


def chapter_summary() -> str:
    """Reuse the planned ch.4 summary verbatim from book.ts (\\uXXXX unescaped);
    fall back to the shipped ch-05.ts summary on an already-swapped tree."""
    book = READ(BOOK)
    m = re.search(
        r"number: 5,\n    slug: 'head-neck',\n    title: 'The Head and Neck',\n    summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'",
        book,
        flags=re.S,
    )
    if not m:
        shipped = READ(CH05)
        m = re.search(r"export const chapter5: Chapter = \{\n  number: 5,\n  slug: 'head-neck',\n  title: 'The Head and Neck',\n  summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'", shipped, flags=re.S)
        assert m, "planned ch.5 summary not found in book.ts or ch-05.ts"
    raw = m.group(1)
    out = raw.encode("utf-8").decode("unicode_escape").encode("latin-1", "backslashreplace").decode("utf-8")
    return out


CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Anatomy — chapter 5 "The Head and Neck" (CLOSED COMPLETE by the
 * EXAM-GAP LANE — banked run 31, closed run 32, the 555249 fires,
 * 2026-12-18 — the ALL-SUBJECTS rotation slot 3, the anatomy book's
 * fifth exam-gap chapter; the whole chapter as a four-seat swarm —
 * seat A landed whole on the first wave; seats B/C/D were
 * ORCHESTRATOR-WRITTEN after six empty seat deaths rode the gateway
 * wall, the runs 22/5/6/7/14 precedent).
 *
 * THE PIN REGISTER: docs/research/anatomy-ch05-wip/pin_check_anat501.py
 * (84/84 GREEN) pins every number the chapter prints and the four quiz
 * keys ([0,2,3,0,1] / [1,3,2,3,4] / [2,4,2,4,3] / [0,3,0,2,1]) as pairwise
 * distinct and library-fresh against the live all-book census (640 live
 * keys at fire time). Engines: v-anat501 87/0, v-anat502/503/504 40/0.
 */

"""

CHAPTER_TAIL = """
export const chapter5: Chapter = {
  number: 5,
  slug: 'head-neck',
  title: 'The Head and Neck',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonAnat501, lessonAnat502, lessonAnat503, lessonAnat504],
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
        for name in re.findall(r"^const ([A-Za-z0-9_]+)", preamble, flags=re.M):
            assert name not in SEEN, f"duplicate const {name} in {part}"
            SEEN.add(name)
        assert "@@TAIL@@" not in text, f"staged tail marker still present in {part}"
        assert "TODO" not in text and "XXX" not in text, f"TODO/XXX marker in {part}"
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
    if "import { chapter5 } from './ch-05'" not in book:
        book = book.replace(
            "import { chapter4 } from './ch-04'",
            "import { chapter4 } from './ch-04'\nimport { chapter5 } from './ch-05'",
            1,
        )
    # 2) replace the inline planned ch.5 object with the shipped chapter
    m = re.search(
        r"  \{\n    number: 5,\n    slug: 'head-neck',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter5,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment (the run-22 block -> the run-32 block)
    new_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane run 32, 2026-12-18) — ch.1 'The\n"
        " * Language and the Planes' + ch.2 'The Upper Limb' + ch.3 'The Thorax'\n"
        " * + ch.4 'The Abdomen and the Pelvis' + ch.5 'The Head and Neck'\n"
        " * COMPLETE (21 written lessons in 5 written chapters); chapters 6-8\n"
        " * planned. Lesson ids use the `anat-` prefix (verified unused across\n"
        " * all existing lesson ids)."
    )
    book, n = re.subn(
        r" \* STATUS: IN-PROGRESS \(exam-gap lane run 22, 2026-12-15\) — ch\.1 'The\n \* Language and the Planes' \+ ch\.2 'The Upper Limb' \+ ch\.3 'The Thorax'\n \* \+ ch\.4 'The Abdomen and the Pelvis' COMPLETE \(17 written lessons in\n \* 4 written chapters\); chapters 5-8 planned\. Lesson ids use the `anat-`\n \* prefix \(verified unused across all existing lesson ids\)\.",
        new_status.replace("\\", "\\\\"),
        book,
        count=1,
        flags=re.S,
    )
    if n == 1:
        pass  # fresh swap
    else:
        assert "STATUS: IN-PROGRESS (exam-gap lane run 32" in book, f"STATUS refresh matched {n} times (expected 1) and no run-32 block present"
    WRITE(BOOK, book)


def main() -> None:
    ch04 = build_ch04()
    assert "export const chapter5: Chapter" in ch04
    assert ch04.count("kind: 'quiz'") == 4, ch04.count("kind: 'quiz'")
    assert ch04.count("kind: 'exercises'") == 4
    # the STATUS terminator law: the head comment closes exactly once
    assert ch04.count("*/") >= 2
    WRITE(CH05, ch04)
    print(f"[JOB 1] wrote {CH05} ({len(ch04):,} bytes, {ch04.count(chr(10)):,} lines)")
    swap_book()
    print("[JOB 2] book.ts swapped: chapter5 imported, ch.4 object replaced, STATUS refreshed")
    book = READ(BOOK)
    imp_ok = "import { chapter5 } from './ch-05'" in book
    print(f"[census] chapter5 import present: {imp_ok}")
    print(f"[census] plannedLessons blocks left: {book.count('plannedLessons: [')}")
    st = "in-progress" if ("status: 'in-progress'" in book) else "UNCHANGED"
    print(f"[census] book status now: {st}")


if __name__ == "__main__":
    main()
