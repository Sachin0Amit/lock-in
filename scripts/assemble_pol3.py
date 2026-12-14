#!/usr/bin/env python3
"""assemble_pol3.py — the EXAM-GAP LANE RUN 20 assembler for the LockIn Library.

CLOSES POLITICAL SCIENCE (humanities shelf) chapter 3 'Ideologies and the
Political Economy' COMPLETE: builds ch-03.ts from the four wip parts (all
engines green: pol3A 68/68, pol3B 131/131, pol3C 77/77, pol3D 103/103;
pin_check_pol3.py 131/131 GREEN pre-prose; the four quiz keys library-fresh
32402/40214/23412/14020 — pairwise distinct and disjoint from every banked
tuple in the live census), swaps book.ts's planned ch.3 object for the
shipped chapter3 (the two registry-debris titles 'Chapter XII. Philosophical
Liberalism' and 'Chapter XXVII. Karl Marx' leave with the plannedLessons, the
HSS run-13 precedent), and refreshes the book STATUS header.

  JOB 1  build src/.../political-science/ch-03.ts  (four lessons + chapter export)
  JOB 2  swap book.ts chapter3 + refresh STATUS header

Run:  cd /home/z/my-project && python3 scripts/assemble_pol3.py
"""

import os
import re

ROOT = "/home/z/my-project"
POL = os.path.join(ROOT, "src/data/library/books/humanities/political-science")
WIP = os.path.join(ROOT, "docs/research/pol-ch03-wip")
CH03 = os.path.join(POL, "ch-03.ts")
BOOK = os.path.join(POL, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-pol3A.ts", "part-pol3B.ts", "part-pol3C.ts", "part-pol3D.ts"]
LESSONS = ["lessonPol3A", "lessonPol3B", "lessonPol3C", "lessonPol3D"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


SUMMARY = (
    "The ideologies\u2019 register taught as four live arguments: liberalism and "
    "conservatism (the family tree from Hobbes\u2019s 1651 Leviathan through "
    "Locke\u2019s 1689 consent turn and Smith\u2019s 1776 engine to Rawls\u2019s 1971 "
    "veil and Nozick\u2019s 1974 entitlement chain, Burke\u2019s four dispositions and "
    "the New Right fusion); socialism and its variants (the utopian trio, "
    "Marx\u2019s surplus-value machine at 8\u22124=4 hours and the 50% share, the "
    "1848 Manifesto\u2019s 178th year, Bernstein\u2019s 1899 evolution against the "
    "rupture, the Erfurt-1891-to-Bad-Godesberg-1959 68-year landing, Clause "
    "IV\u2019s 1918\u21921995 revision, the Leninist register with the 13-day October "
    "slip); feminism, ecologism and the newer currents (the 72-year suffrage "
    "brace 1848\u21921920, the three waves\u2019 census, Carson 1962 to the Paris "
    "328-day ladder with the 17/169 SDG census, shallow vs deep on Naess\u2019s "
    "1973 split, Chipko 1973 and the Reni 26 March 1974 embrace); and the "
    "political economy (Ricardo\u2019s 1817 comparative-advantage grid priced on "
    "opportunity costs, the welfare settlement\u2019s six-rung ladder 1936\u21921952 "
    "with Beveridge\u2019s five giants and Bretton Woods\u2019s 44 nations, the "
    "3-to-12-dollar quadruple that broke the Phillips trade-off, the "
    "Washington Consensus\u2019s 10 instruments, and the globalisation debate at "
    "the poverty census 35.6%\u219210.0% \u2014 1.16 billion people out \u2014 with the "
    "3.00-dollar rebase honesty)."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Political Science — chapter 3 "Ideologies and the Political Economy"
 * (OPENED + CLOSED COMPLETE by the EXAM-GAP LANE RUN 20 fire, 2026-12-14,
 * the ALL-SUBJECTS rotation slot 6's third visit — ch.1 closed COMPLETE in
 * run 6-resume, ch.2 in RUN 15; the hss-lane collision check NEGATIVE at
 * STATE time: the sibling holds world-history, political-science is
 * third in their registry and untouched; the two registry-debris titles in
 * the old ch.3 plan leave with the shipped chapter, the HSS run-13
 * precedent).
 *
 * The four seats: 3.1 'Liberalism and Conservatism' (pol3A — 68/68,
 * the liberal family tree 1651->1974, Rawls's two principles behind the
 * veil, Nozick's three-link entitlement chain, Burke's four dispositions,
 * the New Right fusion, key [3,2,4,0,2]); 3.2 'Socialism and Its Variants'
 * (pol3B — 131/131, 7,889 words, the utopian trio, surplus value derived
 * at 8−4=4 hours and the 4/8=0.5 share, the 13-day October slip, the
 * 68-year Erfurt->Godesberg landing, Clause IV's 77-year revision, the
 * five-variant compass, key [4,0,2,1,4]); 3.3 'Feminism, Ecologism, the
 * Newer Currents' (pol3C — 77/77, the 72-year suffrage brace 1848->1920,
 * the three waves' census 3, the climate regime ladder with the 8-year
 * Kyoto lag and the 328-day Paris lag, the 17/169 SDG census, shallow vs
 * deep on Naess's 1973 split, Chipko 1973 / Reni 26 March 1974, key
 * [2,3,4,1,2]); 3.4 'The Political Economy: Capitalism, the Welfare State
 * and Globalisation' (pol3D — 103/103, Ricardo's 1817 opportunity-cost
 * grid, the welfare ladder 1936->1952 with Beveridge's five giants and
 * Bretton Woods's 44 nations, the 3-to-12-dollar quadruple, the Washington
 * Consensus's 10 instruments, the poverty census 35.6%->10.0% with the
 * 1.16-billion fall and the 3.00-dollar rebase honesty, key [1,4,0,2,0]).
 *
 * THE PIN REGISTER: docs/research/pol-ch03-wip/pin_check_pol3.py
 * (131/131 GREEN, run BEFORE any prose — the four keys probed FREE against
 * the live library census by scripts/pol3_key_probe.ts before the pin).
 * Engine law held: all four engines green before assembly (A 68/68; B
 * 131/131; C 77/77; D 103/103). The assembler keeps each seat's prefixed
 * helpers (pol3A..pol3D) and its own palette consts (c3A..c3D); the shipped
 * lesson objects are byte-pass-through from the parts. The official ground:
 * the GATT/WTO and Bretton Woods records, the Beveridge Report text, the
 * World Bank poverty census and its 2026 $3.00 rebase note, the UNFCCC
 * status pages for Kyoto and Paris, the WTO membership page (166), the
 * suffrage chronology (NZ 1893, the 19th Amendment), the ClimateWatch/
 * UNFCCC SDG adoption records, and the LPG-1991 devaluation record
 * (SOURCE_LOG run-20 block).
 */

"""

CHAPTER_TAIL = """
export const chapter3: Chapter = {
  number: 3,
  slug: 'ideologies-and-the-economy',
  title: 'Ideologies and the Political Economy',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonPol3A, lessonPol3B, lessonPol3C, lessonPol3D],
}
""" % SUMMARY


def build_ch03() -> str:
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
    if "import { chapter3 } from './ch-03'" not in book:
        book = book.replace(
            "import { chapter2 } from './ch-02'",
            "import { chapter2 } from './ch-02'\nimport { chapter3 } from './ch-03'",
            1,
        )
    # 2) replace the inline planned ch.3 object with the shipped chapter
    m = re.search(r"  \{\n    number: 3,\n    slug: 'ideologies-and-the-economy',.*?\n  \},\n", book, flags=re.S)
    if m:
        book = book[: m.start()] + "  chapter3,\n" + book[m.end():]
    # 3) refresh the STATUS header comment
    book = book.replace(
        (" * STATUS: IN-PROGRESS (exam-gap lane RUN 15, 2026-12-13) — ch.1 'What Is Politics?'\n"
         " * COMPLETE 5/5 (run 6-resume) + ch.2 'The Concepts of Political Theory' COMPLETE\n"
         " * 4/4 (RUN 15, the ALL-SUBJECTS rotation slot 6's second visit; the registry-debris\n"
         " * title in the old ch.2 plan left with the shipped chapter, the HSS run-13\n"
         " * precedent). Chapters 3-10 planned. Lesson ids use the `pol-` prefix (verified\n"
         " * unused across all existing lesson ids)."),
        (" * STATUS: IN-PROGRESS (exam-gap lane RUN 20, 2026-12-14) — ch.1 'What Is Politics?'\n"
         " * COMPLETE 5/5 (run 6-resume) + ch.2 'The Concepts of Political Theory' COMPLETE\n"
         " * 4/4 (RUN 15) + ch.3 'Ideologies and the Political Economy' COMPLETE 4/4 (RUN 20,\n"
         " * the ALL-SUBJECTS rotation slot 6's third visit; the two registry-debris titles in\n"
         " * the old ch.3 plan left with the shipped chapter, the HSS run-13 precedent).\n"
         " * Chapters 4-10 planned. Lesson ids use the `pol-` prefix (verified unused across\n"
         " * all existing lesson ids)."),
    )
    WRITE(BOOK, book)


def main() -> None:
    ch = build_ch03()
    WRITE(CH03, ch)
    print(f"ch-03.ts written: {len(ch)} chars, {len(PARTS)} lessons")
    swap_book()
    print("book.ts swapped: ch.3 -> complete, debris titles stripped, STATUS refreshed")


if __name__ == "__main__":
    main()
