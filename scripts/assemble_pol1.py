#!/usr/bin/env python3
"""assemble_pol1.py — the EXAM-GAP LANE RUN 6-resume assembler for the LockIn Library.

CLOSES POLITICAL SCIENCE (humanities shelf) chapter 1 'What Is Politics?'
COMPLETE: builds ch-01.ts from the five wip parts (all engines green:
pol1A 31/31, pol1B 26/26, pol1C 26/26, pol1D 26/26, pol1E 26/26;
pin_check_pol1.py 36/36 GREEN pre-prose), swaps book.ts's planned ch.1
object for the shipped chapter1, and flips the book STATUS.

  JOB 1  build src/.../political-science/ch-01.ts  (five lessons + chapter export)
  JOB 2  swap book.ts chapter1 + flip STATUS planned -> in-progress

Run:  cd /home/z/my-project && python3 scripts/assemble_pol1.py
"""

import os
import re

ROOT = "/home/z/my-project"
POL = os.path.join(ROOT, "src/data/library/books/humanities/political-science")
WIP = os.path.join(ROOT, "docs/research/pol-ch01-wip")
CH01 = os.path.join(POL, "ch-01.ts")
BOOK = os.path.join(POL, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-pol1A.ts", "part-pol1B.ts", "part-pol1C.ts", "part-pol1D.ts", "part-pol1E.ts"]
LESSONS = ["lessonPol1A", "lessonPol1B", "lessonPol1C", "lessonPol1D", "lessonPol1E"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


SUMMARY = (
    "The discipline\u2019s first question answered in five lessons: power\u2019s three faces (Dahl 1957, "
    "Bachrach-Baratz 1962, Lukes 1974, the island-council ledger); authority and legitimacy (Weber\u2019s "
    "triad with the routinisation deposits, Lipset\u2019s two-key quadrant, the Tobar/Stimson/Estrada "
    "recognition doctrines, the three conversion failures); the state and sovereignty (the Montevideo "
    "quartet 1933/1934, the UN membership ladder 51-to-193 with South Sudan the 193rd on 14 July 2011, "
    "Austin 1832 against the pluralists, the Kosovo recognition ledger, the Constituent Assembly\u2019s "
    "census with the partition\u2019s seat waterfall 389-\u221290-299); the approaches\u2019 census "
    "(normative-institutional-behavioural-post-behavioural; Lasswell 1936, Easton 1965 and the 1969 "
    "Credo, Rawls 1971 and Nozick 1974); and the research craft the UGC-NET unit-2 register hosts "
    "verbatim (the five-move cycle, the 800/100/12.5%/85% survey census, the Literary Digest 1936 "
    "catastrophe, reliability against validity, Cronbach\u2019s alpha 1951)."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Political Science — chapter 1 "What Is Politics?" (OPENED + CLOSED
 * COMPLETE by the EXAM-GAP LANE RUN 6 + its resume fire, the owner's
 * internet-research gap directive, the ALL-SUBJECTS rotation slot 6:
 * humanities/political-science — the shelf's first written chapters; the
 * slot-5 english visit skipped one cycle on the lang-lane collision).
 *
 * The five seats: 1.1 'Power and Its Faces' (pol1A — 31/31, Dahl 1957's
 * behavioural definition, the island-council three-face ledger 14-7-5-1
 * with the second face's 28.6% share, Bachrach-Baratz 1962's nondecision
 * register, Lukes 1974's preference-shaping third face, key [4,1,3,2,0]);
 * 1.2 'Authority and Legitimacy' (pol1B — 26/26, Weber's triad with the
 * three routinisation deposits, Lipset's two-key quadrant and the
 * performance-legitimacy trap, the Tobar 1907 / Stimson 1932 / Estrada
 * 1930 recognition doctrines, the usurper-paper-office-exile failure
 * grid, key [2,4,0,1,3]); 1.3 'The State and Sovereignty' (pol1C — 26/26,
 * the Montevideo quartet signed 26 Dec 1933 in force 26 Dec 1934 with the
 * US signed-never-ratified footnote, the scale spans 10,000-to-1,408
 * million and 0.44 km²-to-17.1 million km², the UN ladder 51-to-193 with
 * South Sudan admitted 14 July 2011 as the 193rd, Austin 1832 against the
 * pluralists, the Kosovo 17 Feb 2008 recognition split with the five EU
 * non-recognisers, the Constituent Assembly's census 9 Dec 1946 /
 * 389-299 / 2y 11m 18d / 167 sitting days / 26 Nov 1949 / 26 Jan 1950 /
 * 395-22-8 with the partition's seat waterfall −90, key [1,0,3,4,2]);
 * 1.4 'The Approaches' Census' (pol1D — 26/26, the four moods with the
 * relevance-rigor seesaw, Lasswell 1936, Easton 1965 + the September 1969
 * APSA Credo relevance-and-action, the Rawls 1971 / Nozick 1974 revival,
 * the shelf census 40 = 22+13+5, key [3,2,0,1,4]); 1.5 'Unit 2: Research
 * Methodology and Methods' (pol1E — 26/26, the UGC-NET unit-2 fold hosted
 * verbatim: the five-move cycle, the variables census, the survey census
 * 800/100 = 12.5% fraction and 85 usable = 85% response, the Literary
 * Digest 1936 catastrophe ~10 million ballots ~2.4 million returned with
 * Roosevelt 46 of 48 states and 523 of 531 electoral votes, reliability
 * against validity with the 0.9-agreement-invalid instance, Cronbach's
 * alpha 1951, the archer's four targets, key [0,1,2,3,4]).
 *
 * THE PIN REGISTER: docs/research/pol-ch01-wip/pin_check_pol1.py
 * (36/36 GREEN, run BEFORE any prose — it caught an anatomy-key collision
 * and forced the 1.1 re-key to [4,1,3,2,0]). Engine law held: verify-first,
 * all five engines green before assembly (A 31/31; B-E 26/26 each with the
 * 6,000-word floors cleared on the resume fire: 6,010 / 6,498 / 6,049 /
 * 6,067 / 6,540). The assembler keeps each seat's prefixed helpers
 * (pol1A..pol1E) and its own palette consts (c1A..c1E); the shipped lesson
 * objects are byte-pass-through from the parts. The official ground:
 * the Montevideo treaty text (jus.uio.no mirror), constitutionofindia.net's
 * Assembly census, UN.org's membership register (South Sudan 14 July 2011),
 * apsanet.org's 1969 Easton address, the 1936 Literary Digest census
 * (Lusinchi 2012's corroboration), the Kosovo EU recognition register
 * (SOURCE_LOG run-6 + resume-fire blocks).
 */

"""

CHAPTER_TAIL = """
export const chapter1: Chapter = {
  number: 1,
  slug: 'what-is-politics',
  title: 'What Is Politics?',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonPol1A, lessonPol1B, lessonPol1C, lessonPol1D, lessonPol1E],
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
    m = re.search(r"  \{\n    number: 1,\n    slug: 'what-is-politics',.*?\n  \},\n", book, flags=re.S)
    if m:
        book = book[: m.start()] + "  chapter1,\n" + book[m.end():]
    # 3) refresh STATUS header + flip the book-level status
    book = re.sub(
        r"\* STATUS: PLANNED \(Humanities & Social Sciences full-shelf planning pass, 2026-11-16\) — 10 chapters /\n \* 53 planned lessons, zero written\. Lesson ids will use the `pol-` prefix\n \* \(verified unused across all existing lesson ids\)\.",
        (" * STATUS: IN-PROGRESS (exam-gap lane RUN 6 + resume, 2026-12-09) — ch.1 'What Is\n"
         " * Politics?' COMPLETE (5/5 lessons, the ALL-SUBJECTS rotation slot 6, the\n"
         " * humanities shelf's first written chapters). Chapters 2-10 planned. Lesson ids\n"
         " * use the `pol-` prefix (verified unused across all existing lesson ids)."),
        book,
    )
    book = book.replace("  status: 'planned',\n  accent: ['#0e7490', '#155e75'],", "  status: 'in-progress',\n  accent: ['#0e7490', '#155e75'],")
    WRITE(BOOK, book)


def main() -> None:
    ch = build_ch01()
    WRITE(CH01, ch)
    print(f"ch-01.ts written: {len(ch)} chars, {len(PARTS)} lessons")
    swap_book()
    print("book.ts swapped: ch.1 -> complete, STATUS -> IN-PROGRESS")


if __name__ == "__main__":
    main()
