#!/usr/bin/env python3
"""assemble_macro1.py — the EXAM-GAP LANE RUN 5 assembler for the LockIn Library.

OPENS AND CLOSES MACROECONOMICS (economics-commerce shelf) chapter 1
'National Income Accounting' COMPLETE: builds ch-01.ts from the four wip
parts (all engines green: macro1A 41/41, macro1B 45/45, macro1C 38/38,
macro1D 39/39; pin_check_macro1.py 88/88 GREEN pre-prose), swaps book.ts's
planned ch.1 object for the shipped chapter1, and flips the book STATUS.

  JOB 1  build src/.../macroeconomics/ch-01.ts   (four lessons + chapter export)
  JOB 2  swap book.ts chapter1 + flip STATUS planned -> in-progress

Run:  cd /home/z/my-project && python3 scripts/assemble_macro1.py
"""

import os
import re

ROOT = "/home/z/my-project"
MACRO = os.path.join(ROOT, "src/data/library/books/economics-commerce/macroeconomics")
WIP = os.path.join(ROOT, "docs/research/macroeconomics-ch01-wip")
CH01 = os.path.join(MACRO, "ch-01.ts")
BOOK = os.path.join(MACRO, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-macro1A.ts", "part-macro1B.ts", "part-macro1C.ts", "part-macro1D.ts"]
LESSONS = ["lessonMacro1A", "lessonMacro1B", "lessonMacro1C", "lessonMacro1D"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


SUMMARY = (
    "GDP defined by the three lenses — expenditure, income, value added; the circular flow re-read at depth; "
    "nominal against real with the deflator arithmetic (the official FY25 pair 330.68/187.97 and the 2026 "
    "new series\u2019 base-2022-23 ruler); GDP\u2019s honest limits — the home ledger, the spread, the externality "
    "ledger, the composition question; and the Indian register named room by room — CSO/NSSO to the NSO, "
    "the nine base years, GVA at basic prices, the press-note protocol."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Macroeconomics — chapter 1 "National Income Accounting" (OPENED + CLOSED
 * COMPLETE by the EXAM-GAP LANE RUN 5, 2026-12-08/09 — the owner's
 * internet-research gap directive, the ALL-SUBJECTS rotation slot 4:
 * economics-commerce/macroeconomics; the whole chapter as a four-seat
 * authoring effort, one lesson per seat, orchestrator-written under the
 * degraded-gateway law after the two waves of empty seat deaths).
 *
 * The four seats: 1.1 'The Three Lenses' (macro1A — 41/41, the three-firm
 * chain 500/600/700, the 9,200 expenditure instance, the official FY25
 * seven-row identity summing to 1,87,96,955 crore, the GNI/NNI ladder,
 * key [3,0,1,4,2]); 1.2 'The Deflator Arithmetic' (macro1B — 45/45, the
 * tea census deflator 130, the official pair 175.92 on the 2011-12 base,
 * the new series' 107.10 on 2022-23, Laspeyres 110.0 vs Paasche 107.83,
 * Fisher 2.86%, key [1,2,4,0,3]); 1.3 'GDP's Honest Limits' (macro1C —
 * 38/38, the island census +40%, the twin medians 0.4/0.8, the externality
 * ledger 2,700, the four-question protocol, key [2,1,4,3,0]); 1.4 'The
 * Indian Register' (macro1D — 39/39, the institutional ladder CSO/NSSO →
 * NSO 2019, the nine base years, the two bridges with the official tax
 * vocabulary, the stack 300.22 + 30.46 = 330.68, the 27 Feb 2026 new
 * series, key [0,3,1,2,4]).
 *
 * THE PIN REGISTER: docs/research/macroeconomics-ch01-wip/pin_check_macro1.py
 * (88/88 GREEN, run BEFORE any prose — it caught two quiz-key collisions
 * with the shipped cell-biology keys and forced the re-key). Engine law
 * held: verify-first, all four engines green before assembly. The
 * assembler keeps each seat's prefixed helpers (macro1A/macro1B/macro1C/
 * macro1D) and its own palette consts (c1A..c1D); the shipped lesson
 * objects are byte-pass-through from the parts. The official ground:
 * MoSPI PE press note 30 May 2025 + new-series press note 27 Feb 2026 +
 * ies.gov.in arthapedia + NCERT leec102 + the UGC NET unit-2 register
 * (SOURCE_LOG run-5 block).
 */

"""

CHAPTER_TAIL = """
export const chapter1: Chapter = {
  number: 1,
  slug: 'national-income-accounting',
  title: 'National Income Accounting',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonMacro1A, lessonMacro1B, lessonMacro1C, lessonMacro1D],
}
""" % SUMMARY


def build_ch01() -> str:
    parts_out = []
    for part, lesson in zip(PARTS, LESSONS):
        text = strip_import(READ(os.path.join(WIP, part)))
        m = re.search(r"^export const %s: Lesson" % lesson, text, flags=re.M)
        assert m, f"lesson export not found in {part}"
        preamble = text[: m.start()]
        body = text[m.start():].rstrip() + "\n"
        # sanity: no duplicate top-level consts across seats
        for name in re.findall(r"^const ([A-Za-z0-9_]+)", preamble, flags=re.M):
            assert name not in SEEN, f"duplicate const {name} in {part}"
            SEEN.add(name)
        parts_out.append((preamble.rstrip() + "\n\n", body + "\n"))
    out = [CHAPTER_HEAD]
    for pre, _ in parts_out:
        out.append(pre)
    for _, body in parts_out:
        out.append(body)
    out.append(CHAPTER_TAIL)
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
    m = re.search(r"  \{\n    number: 1,\n    slug: 'national-income-accounting',.*?\n  \},\n", book, flags=re.S)
    if m:
        book = book[: m.start()] + "  chapter1,\n" + book[m.end():]
    # 3) refresh STATUS header + flip the book-level status
    book = re.sub(
        r"\* STATUS: PLANNED \(Economics, Commerce & Finance full-shelf planning pass, 2026-11-16\) — 10 chapters /\n \* 53 planned lessons, zero written\. Lesson ids will use the `macro-` prefix\n \* \(verified unused across all existing lesson ids\)\.",
        (" * STATUS: IN-PROGRESS (exam-gap lane RUN 5, 2026-12-08/09) — ch.1 'National Income\n"
         " * Accounting' COMPLETE (4/4 lessons, the ALL-SUBJECTS rotation slot 4). Chapters\n"
         " * 2-10 planned. Lesson ids use the `macro-` prefix (verified unused across all\n"
         " * existing lesson ids)."),
        book,
    )
    book = book.replace("  status: 'planned',\n  accent: ['#059669', '#064e3b'],", "  status: 'in-progress',\n  accent: ['#059669', '#064e3b'],")
    WRITE(BOOK, book)


def main() -> None:
    ch = build_ch01()
    WRITE(CH01, ch)
    print(f"ch-01.ts written: {len(ch)} chars, {len(PARTS)} lessons")
    swap_book()
    print("book.ts swapped: ch.1 -> complete, STATUS -> IN-PROGRESS")


if __name__ == "__main__":
    main()
