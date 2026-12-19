#!/usr/bin/env python3
"""assemble_pol5.py — the EXAM-GAP LANE RUN 36 assembler for the LockIn Library.

CLOSES POLITICAL SCIENCE (humanities shelf) chapter 5 'Constitutions and
Institutions' COMPLETE: builds ch-05.ts from the three wip parts (all
engines green: pol5A 66/66, pol5B 82/82, pol5C 102/102; pin_check_pol501.py
100/100 GREEN pre-prose; the three quiz keys library-fresh [4,2,1,0,0] /
[1,3,2,1,0] / [2,4,3,3,0] — pairwise distinct, distinct from the 17 shipped
pol keys, and probed FREE against the live 688-distinct census), swaps
book.ts's planned ch.5 object for the shipped chapter5, and refreshes the
book STATUS header.

  JOB 1  build src/.../political-science/ch-05.ts  (three lessons + chapter export)
  JOB 2  swap book.ts chapter5 + refresh STATUS header

Run:  cd /home/z/my-project && python3 scripts/assemble_pol5.py
"""

import os
import re

ROOT = "/home/z/my-project"
POL = os.path.join(ROOT, "src/data/library/books/humanities/political-science")
WIP = os.path.join(ROOT, "docs/research/pol-ch05-wip")
CH05 = os.path.join(POL, "ch-05.ts")
BOOK = os.path.join(POL, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-pol5A.ts", "part-pol5B.ts", "part-pol5C.ts"]
LESSONS = ["lessonPol5A", "lessonPol5B", "lessonPol5C"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


SUMMARY = (
    "The institutional core taught as three live registers: constitutions as "
    "higher law (the codified against the uncodified \u2014 the Westminster chain "
    "1215-1689 against the US 1787 text and the Grundgesetz\u2019s eternity clause; "
    "Dicey\u2019s 1885 rule of law and its three principles; the making census of "
    "9 December 1946 to 26 November 1949 to 26 January 1950); executives \u2014 "
    "Bagehot\u2019s 1867 fused cabinet against the separated presidency, the "
    "Articles 52/74/75 register with the 91st Amendment\u2019s 15 per cent cap, the "
    "impeachment census (four impeachments, zero removals) and France\u2019s three "
    "cohabitations; and the American foundations glance \u2014 Montesquieu\u2019s 1748 "
    "thesis, the Articles-of-Confederation failure, the 115-day convention\u2019s "
    "55 delegates and 39 signatures, the 9-of-13 ratification, the Federalist "
    "essays\u2019 architecture and the five checks with Marbury\u2019s judicial review."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Political Science — chapter 5 "Constitutions and Institutions"
 * (OPENED + CLOSED COMPLETE by the EXAM-GAP LANE RUN 36 fire, 2026-12-20,
 * the ALL-SUBJECTS rotation slot 6's fifth visit — ch.1 closed COMPLETE in
 * run 6-resume, ch.2 in RUN 15, ch.3 in RUN 20, ch.4 in RUN 24; the hss-lane
 * collision check NEGATIVE at STATE time: the sibling holds world-history
 * ch.7 VLM debt, the figures lane holds elementary-algebra 1.2; the seat
 * relaunch precedent held — seats A and C died empty twice on new agents and
 * landed whole on the proven seat's resumed context).
 *
 * THE PIN REGISTER: docs/research/pol-ch05-wip/pin_check_pol501.py
 * (100/100 GREEN, run BEFORE any prose — the three keys probed FREE against
 * the live library census by the orchestrator's key probes before the pin).
 * Engine law held: all three engines green before assembly (A 66/66; B
 * 82/82; C 102/102). The assembler keeps each seat's prefixed helpers
 * (pol5A..pol5C) and its own palette consts (c5A..c5C); the shipped lesson
 * objects are byte-pass-through from the parts. The official ground: the
 * AP US Government and Politics CED (apcentral.collegeboard.org, the
 * Fall-2026 effective edition), the Constitution Center's founding FAQs,
 * the UK Constitution Society's constitution explainer, the Dicey and
 * Bagehot source texts (Liberty Fund / the 1885 first edition), the
 * Indian Kanoon NJAC verdict of 16 October 2015 and the SC's sanctioned
 * strength census (SOURCE_LOG run-36 block).
 */

"""

CHAPTER_TAIL = """
export const chapter5: Chapter = {
  number: 5,
  slug: 'constitutions-and-institutions',
  title: 'Constitutions and Institutions',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonPol5A, lessonPol5B, lessonPol5C],
}
""" % SUMMARY


def build_ch05() -> str:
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
    if "import { chapter5 } from './ch-05'" not in book:
        book = book.replace(
            "import { chapter4 } from './ch-04'",
            "import { chapter4 } from './ch-04'\nimport { chapter5 } from './ch-05'",
            1,
        )
    # 2) replace the inline planned ch.5 object with the shipped chapter
    m = re.search(r"  \{\n    number: 5,\n    slug: 'constitutions-and-institutions',.*?\n  \},\n", book, flags=re.S)
    if m:
        book = book[: m.start()] + "  chapter5,\n" + book[m.end():]
    else:
        assert "  chapter5,\n" in book, "neither planned ch.5 nor chapter5 import found in book.ts"
        print("book.ts already swapped (idempotent re-run)")
    # 3) refresh the STATUS header comment
    book = book.replace(
        (" * STATUS: IN-PROGRESS (exam-gap lane RUN 24, 2026-12-16) — ch.1 'What Is Politics?'\n"
         " * COMPLETE 5/5 (run 6-resume) + ch.2 'The Concepts of Political Theory' COMPLETE\n"
         " * 4/4 (RUN 15) + ch.3 'Ideologies and the Political Economy' COMPLETE 4/4 (RUN 20)\n"
         " * + ch.4 'Democracy and Representation' COMPLETE 4/4 (RUN 24, the ALL-SUBJECTS\n"
         " * rotation slot 6's fourth visit; the two registry-debris titles in the old ch.4\n"
         " * plan left with the shipped chapter as named leak lines, the HSS run-13 and\n"
         " * pol run-20 precedents). Chapters 5-10 planned. Lesson ids use the `pol-`\n"
         " * prefix (verified unused across all existing lesson ids)."),
        (" * STATUS: IN-PROGRESS (exam-gap lane RUN 36, 2026-12-20) — ch.1 'What Is Politics?'\n"
         " * COMPLETE 5/5 (run 6-resume) + ch.2 'The Concepts of Political Theory' COMPLETE\n"
         " * 4/4 (RUN 15) + ch.3 'Ideologies and the Political Economy' COMPLETE 4/4 (RUN 20)\n"
         " * + ch.4 'Democracy and Representation' COMPLETE 4/4 (RUN 24) + ch.5\n"
         " * 'Constitutions and Institutions' COMPLETE 3/3 (RUN 36, the ALL-SUBJECTS\n"
         " * rotation slot 6's fifth visit). Chapters 6-10 planned. Lesson ids use the\n"
         " * `pol-` prefix (verified unused across all existing lesson ids)."),
    )
    WRITE(BOOK, book)


def main() -> None:
    ch = build_ch05()
    WRITE(CH05, ch)
    print(f"ch-05.ts written: {len(ch)} chars, {len(PARTS)} lessons")
    swap_book()
    print("book.ts swapped: ch.5 -> complete, STATUS refreshed")


if __name__ == "__main__":
    main()
