#!/usr/bin/env python3
"""assemble_pol4.py — the EXAM-GAP LANE RUN 24 assembler for the LockIn Library.

CLOSES POLITICAL SCIENCE (humanities shelf) chapter 4 'Democracy and
Representation' COMPLETE: builds ch-04.ts from the four wip parts (all
engines green: pol4A 65/65, pol4B 81/81, pol4C 82/82, pol4D 79/79;
pin_check_pol4.py 112/112 GREEN pre-prose; the four quiz keys library-fresh
30420 / 03414 / 34013 / 20144 — pairwise distinct, distinct from the 12
shipped pol keys, and probed FREE against the live 592-distinct census),
swaps book.ts's planned ch.4 object for the shipped chapter4 (the two
registry-debris titles 'Civil Liberties, Civil Rights and American Political
Culture' and 'The RPA and the Elections' leave with the plannedLessons as
named leak lines — the HSS run-13 and pol run-20 precedents), and refreshes
the book STATUS header.

  JOB 1  build src/.../political-science/ch-04.ts  (four lessons + chapter export)
  JOB 2  swap book.ts chapter4 + refresh STATUS header

Run:  cd /home/z/my-project && python3 scripts/assemble_pol4.py
"""

import os
import re

ROOT = "/home/z/my-project"
POL = os.path.join(ROOT, "src/data/library/books/humanities/political-science")
WIP = os.path.join(ROOT, "docs/research/pol-ch04-wip")
CH04 = os.path.join(POL, "ch-04.ts")
BOOK = os.path.join(POL, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-pol4A.ts", "part-pol4B.ts", "part-pol4C.ts", "part-pol4D.ts"]
LESSONS = ["lessonPol4A", "lessonPol4B", "lessonPol4C", "lessonPol4D"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


SUMMARY = (
    "The representation register taught as four live audits: democracy\u2019s models "
    "and legitimacy (Rousseau\u2019s 1762 assembly, Mill\u2019s 1861 representative turn, "
    "Schumpeter\u2019s 1942 minimalist floor, Pateman\u2019s 1970 participation and "
    "Habermas\u2019s 1992 deliberation; Weber\u2019s three wells of obedience, "
    "Scharpf\u2019s input/output ledger, Dahl\u2019s polyarchy map with its eight "
    "requirements; the 2024 data rows — EIU 5.17, Freedom House\u2019s 19th decline "
    "year, V-Dem\u2019s 72% — and the Citizens\u2019 Assembly\u2019s 99+1 pipeline); "
    "the regimes census (Huntington\u2019s three waves 1828–1926, 1943–1962, 1974→ "
    "with the Carnation start and the reverse waves, Linz\u2019s four authoritarian "
    "traits against Friedrich-Brzezinski\u2019s six-syndrome total, Levitsky-Way\u2019s "
    "competitive authoritarianism, Linz-Stepan\u2019s five arenas, Almond-Verba\u2019s "
    "1963 civic culture, India\u2019s 1975–77 Emergency as the slippage case); "
    "voting, parties and party systems (Burke\u2019s 1774 trustee, the delegate, the "
    "mandate and the party proxy; the 1944/1957/1960 behaviour trio; Duverger\u2019s "
    "two gears, Sartori\u2019s seven-shelf census, the Congress system\u2019s 1952 "
    "anchor — 17.3 crore electors, 489 seats, 364 at 45% — through 1967\u2019s 283 "
    "of 520, 1977\u2019s Janata verdict, the 1989–2014 coalition era to 2014\u2019s "
    "282 and 2024\u2019s 97.97 crore electors at 65.79%); and the groups register "
    "(Madison\u2019s 1787 factions, Bentley 1908 and Truman 1951, Dahl\u2019s 1961 "
    "New Haven, Schmitter\u2019s five-adjective corporatism, Olson\u2019s 1965 free "
    "rider with the worked 10,000-member ledger, Lowi\u2019s 1969 capture critique, "
    "the insider–outsider spectrum, the NSM trio, India\u2019s chambers 1895/1927, "
    "the 1926 unions frame, the 2011→26 November 2012 movement-to-party career, "
    "and the farm-laws borders 26 November 2020 – 19 November 2021)."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Political Science — chapter 4 "Democracy and Representation"
 * (OPENED + CLOSED COMPLETE by the EXAM-GAP LANE RUN 24 fire, 2026-12-16,
 * the ALL-SUBJECTS rotation slot 6's fourth visit — ch.1 closed COMPLETE in
 * run 6-resume, ch.2 in RUN 15, ch.3 in RUN 20; the hss-lane collision check
 * NEGATIVE at STATE time: the sibling holds world-history ch.8; the two
 * registry-debris titles in the old ch.4 plan leave with the shipped chapter
 * as named leak lines — civil-liberties ground to ch.6, the American
 * foundations glance to ch.5, the RPA's salient features to ch.7 — the HSS
 * run-13 and pol run-20 precedents).
 *
 * THE PIN REGISTER: docs/research/pol-ch04-wip/pin_check_pol4.py
 * (112/112 GREEN, run BEFORE any prose — the four keys probed FREE against
 * the live library census by the orchestrator's key probes before the pin).
 * Engine law held: all four engines green before assembly (A 65/65; B
 * 81/81; C 82/82; D 79/79). The assembler keeps each seat's prefixed
 * helpers (pol4A..pol4D) and its own palette consts (c4A..c4D); the shipped
 * lesson objects are byte-pass-through from the parts. The official ground:
 * the EIU Democracy Index 2024 campaign page, the Freedom House FITW 2025
 * and 2026 releases, the V-Dem Democracy Reports 2025 and 2026, the ECI/PIB
 * 2024 Lok Sabha granular release, the IDEA and India.gov.in 2024 result
 * pages, and the UPSC CDS notice for the registry rider (SOURCE_LOG
 * run-24 block).
 */

"""

CHAPTER_TAIL = """
export const chapter4: Chapter = {
  number: 4,
  slug: 'democracy-and-representation',
  title: 'Democracy and Representation',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonPol4A, lessonPol4B, lessonPol4C, lessonPol4D],
}
""" % SUMMARY


def build_ch04() -> str:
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
    if "import { chapter4 } from './ch-04'" not in book:
        book = book.replace(
            "import { chapter3 } from './ch-03'",
            "import { chapter3 } from './ch-03'\nimport { chapter4 } from './ch-04'",
            1,
        )
    # 2) replace the inline planned ch.4 object with the shipped chapter
    m = re.search(r"  \{\n    number: 4,\n    slug: 'democracy-and-representation',.*?\n  \},\n", book, flags=re.S)
    if m:
        book = book[: m.start()] + "  chapter4,\n" + book[m.end():]
    else:
        assert "  chapter4,\n" in book, "neither planned ch.4 nor chapter4 import found in book.ts"
        print("book.ts already swapped (idempotent re-run)")
    # 3) refresh the STATUS header comment
    book = book.replace(
        (" * STATUS: IN-PROGRESS (exam-gap lane RUN 20, 2026-12-14) — ch.1 'What Is Politics?'\n"
         " * COMPLETE 5/5 (run 6-resume) + ch.2 'The Concepts of Political Theory' COMPLETE\n"
         " * 4/4 (RUN 15) + ch.3 'Ideologies and the Political Economy' COMPLETE 4/4 (RUN 20,\n"
         " * the ALL-SUBJECTS rotation slot 6's third visit; the two registry-debris titles in\n"
         " * the old ch.3 plan left with the shipped chapter, the HSS run-13 precedent).\n"
         " * Chapters 4-10 planned. Lesson ids use the `pol-` prefix (verified unused across\n"
         " * all existing lesson ids)."),
        (" * STATUS: IN-PROGRESS (exam-gap lane RUN 24, 2026-12-16) — ch.1 'What Is Politics?'\n"
         " * COMPLETE 5/5 (run 6-resume) + ch.2 'The Concepts of Political Theory' COMPLETE\n"
         " * 4/4 (RUN 15) + ch.3 'Ideologies and the Political Economy' COMPLETE 4/4 (RUN 20)\n"
         " * + ch.4 'Democracy and Representation' COMPLETE 4/4 (RUN 24, the ALL-SUBJECTS\n"
         " * rotation slot 6's fourth visit; the two registry-debris titles in the old ch.4\n"
         " * plan left with the shipped chapter as named leak lines, the HSS run-13 and\n"
         " * pol run-20 precedents). Chapters 5-10 planned. Lesson ids use the `pol-`\n"
         " * prefix (verified unused across all existing lesson ids)."),
    )
    WRITE(BOOK, book)


def main() -> None:
    ch = build_ch04()
    WRITE(CH04, ch)
    print(f"ch-04.ts written: {len(ch)} chars, {len(PARTS)} lessons")
    swap_book()
    print("book.ts swapped: ch.4 -> complete, debris titles stripped as leak lines, STATUS refreshed")


if __name__ == "__main__":
    main()
