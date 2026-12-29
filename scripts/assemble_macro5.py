#!/usr/bin/env python3
"""assemble_macro5.py — the EXAM-GAP LANE RUN 59 assembler for the LockIn Library.

CLOSES MACROECONOMICS chapter 5 'Aggregate Demand and Supply' COMPLETE: builds
ch-05.ts from the four wip parts (all engines green: macro5A 87/87, macro5B
97/97, macro5C 111/111, macro5D 79/79 — seats A/C first-wave died empty, the
relaunch wave staged all four whole per the empty-death ladder), swaps book.ts's
planned ch.5 object for the shipped chapter5, and refreshes the STATUS header.

  JOB 1  build src/.../economics-commerce/macroeconomics/ch-05.ts
  JOB 2  swap book.ts chapter5 + refresh STATUS comment

Run:  cd /home/z/my-project && python3 scripts/assemble_macro5.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOK_DIR = os.path.join(ROOT, "src/data/library/books/economics-commerce/macroeconomics")
WIP = os.path.join(ROOT, "docs/research/macro-ch05-wip")
CH05 = os.path.join(BOOK_DIR, "ch-05.ts")
BOOK = os.path.join(BOOK_DIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-macro5A.ts", "part-macro5B.ts", "part-macro5C.ts", "part-macro5D.ts"]
LESSONS = ["lessonMacro5A", "lessonMacro5B", "lessonMacro5C", "lessonMacro5D"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types';?\n",
        "",
        text,
        flags=re.M,
    )


def chapter_summary() -> str:
    """Reuse the planned ch.5 summary verbatim from book.ts (\\uXXXX unescaped);
    fall back to the shipped ch-05.ts summary on an already-swapped tree."""
    book = READ(BOOK)
    m = re.search(
        r"number: 5,\n    slug: 'aggregate-demand-and-supply',\n    title: 'Aggregate Demand and Supply',\n    summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'",
        book,
        flags=re.S,
    )
    if not m:
        shipped = READ(CH05)
        m = re.search(r"export const chapter5: Chapter = \{\n  number: 5,\n  slug: 'aggregate-demand-and-supply',\n  title: 'Aggregate Demand and Supply',\n  summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'", shipped, flags=re.S)
        assert m, "planned ch.5 summary not found in book.ts or ch-05.ts"
    raw = m.group(1)
    out = raw.encode("utf-8").decode("unicode_escape").encode("latin-1", "backslashreplace").decode("utf-8")
    return out


CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Macroeconomics — chapter 5 "Aggregate Demand and Supply" (CLOSED COMPLETE by
 * the EXAM-GAP LANE RUN 59, 2026-12-30 — the ALL-SUBJECTS rotation slot
 * 4: economics-commerce, the macro book's fifth exam-gap chapter, on the
 * RUN 59 staging bank; all four seats staged whole across the two-wave
 * swarm under the empty-death ladder — wave 1 lost seats A and C empty,
 * the relaunch wave staged A/C whole while B/D rode wave 1).
 *
 * The four lessons on the shared world W (world V of ch.4 — C = 200 +
 * 0.75(Y−T), T = 200, I = 550 − 25r, G = 300, IS 3600 − 100r — plus ONE new
 * number, the nominal money M = 1000, so P = 1 reproduces the ch.4 cross
 * (8, 2800)): 5.1 'AD Assembled' (macro5A — 87/87, 7,511 words, the AD
 * hyperbola Y = 1800 + 1000/P chained from IS-LM, the Keynes-effect ladder
 * 250 = 4 × 62.5, the shift registers fiscal +200 / monetary +250, 4 body +
 * 3 solution figures, the 15-exercise census 2/3/3/3/2/2, key [2,4,1,3,0]);
 * 5.2 'The AS Register' (macro5B — 97/97, 6,453 words, the three-regime
 * overlay with the SRAS P = 1 + (Y−2800)/1600, the classical vertical at
 * Y_FE = 3050 crossing AD at (3050, 0.8), the 250 gap, the neutrality
 * arithmetic P_FE = M/1250, key [3,1,4,2,0]); 5.3 'The Phillips Arithmetic'
 * (macro5C — 111/111, 8,064 words, SRPC₀ π = 16 − 2u with the NAIRU 5, the
 * expectations and shock shifts, the adaptive ladder, the LRPC vertical,
 * key [4,2,0,3,1]); 5.4 'The Sacrifice Ratio' (macro5D — 79/79, 6,309 words,
 * SR = 1/β = 0.5, cold turkey vs gradualism, the credibility dividend, the
 * Volcker register honestly labelled, key [1,0,3,4,2]).
 *
 * THE PIN REGISTER: docs/research/macro-ch05-wip/pin_check_macro5.py
 * (ALL GREEN before any prose, RUN 59) pins every number the chapter
 * prints and the four quiz keys as pairwise distinct against the 22
 * shipped macro keys and the donor census. Engine law held: verify-first,
 * all four engines green before assembly. The assembler keeps each seat's
 * prefixed helpers (macro5A..macro5D); the shipped lesson objects are
 * byte-pass-through from the parts.
 */

"""

CHAPTER_TAIL = """
export const chapter5: Chapter = {
  number: 5,
  slug: 'aggregate-demand-and-supply',
  title: 'Aggregate Demand and Supply',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonMacro5A, lessonMacro5B, lessonMacro5C, lessonMacro5D],
}
"""


def build_ch05() -> str:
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
    if "import { chapter5 } from './ch-05'" not in book:
        book = book.replace(
            "import { chapter4 } from './ch-04'",
            "import { chapter4 } from './ch-04'\nimport { chapter5 } from './ch-05'",
            1,
        )
    # 2) replace the inline planned ch.5 object with the shipped chapter
    m = re.search(
        r"  \{\n    number: 5,\n    slug: 'aggregate-demand-and-supply',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter5,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment (the run-46 block -> the run-59 block)
    new_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane RUN 59, 2026-12-30) — ch.1 'National Income\n"
        " * Accounting' + ch.2 'Money and the Economy: The Macro View' + ch.3 'The Keynesian\n"
        " * Cross' + ch.4 'The IS-LM Machinery' + ch.5 'Aggregate Demand and Supply' COMPLETE\n"
        " * (22 written lessons in 5 written chapters); chapters 6-10 planned.\n"
        " * Lesson ids use the `macro-` prefix (verified unused across all existing lesson ids)."
    )
    book, n = re.subn(
        r" \* STATUS: IN-PROGRESS \(exam-gap lane RUN 46, 2026-12-24\) — ch\.1 'National Income\n \* Accounting' \+ ch\.2 'Money and the Economy: The Macro View' \+ ch\.3 'The Keynesian\n \* Cross' \+ ch\.4 'The IS-LM Machinery' COMPLETE \(18 written lessons in 4 written\n \* chapters\); chapters 5-10 planned\.\n \* Lesson ids use the `macro-` prefix \(verified unused across all existing lesson ids\)\.",
        new_status.replace("\\", "\\\\"),
        book,
        count=1,
        flags=re.S,
    )
    if n == 1:
        pass  # fresh swap
    else:
        assert "STATUS: IN-PROGRESS (exam-gap lane RUN 59" in book, f"STATUS refresh matched {n} times (expected 1) and no run-59 block present"
    WRITE(BOOK, book)


def main() -> None:
    ch05 = build_ch05()
    assert "export const chapter5: Chapter" in ch05
    assert ch05.count("kind: 'quiz'") == 4, ch05.count("kind: 'quiz'")
    assert ch05.count("kind: 'exercises'") == 4
    # the STATUS terminator law: the head comment closes exactly once
    assert ch05.count("*/") >= 2
    WRITE(CH05, ch05)
    print(f"[JOB 1] wrote {CH05} ({len(ch05):,} bytes, {ch05.count(chr(10)):,} lines)")
    swap_book()
    print("[JOB 2] book.ts swapped: chapter5 imported, ch.5 object replaced, STATUS refreshed")
    book = READ(BOOK)
    imp_ok = "import { chapter5 } from './ch-05'" in book
    print(f"[census] chapter5 import present: {imp_ok}")
    print(f"[census] plannedLessons blocks left: {book.count('plannedLessons: [')}")


if __name__ == "__main__":
    main()
