#!/usr/bin/env python3
"""assemble_pol2.py — the EXAM-GAP LANE RUN 15 assembler for the LockIn Library.

CLOSES POLITICAL SCIENCE (humanities shelf) chapter 2 'The Concepts of Political
Theory' COMPLETE: builds ch-02.ts from the four wip parts (all engines green:
pol2A 35/35, pol2B 37/37, pol2C 44/44, pol2D 49/49; pin_check_pol2.py 79/79 GREEN
pre-prose; the four quiz keys library-fresh near-permutations 22401/03024/13104/
40223 — pairwise distinct and disjoint from every banked tuple in the live
census), swaps book.ts's planned ch.2 object for the shipped chapter2 (the
registry-debris title 'I 4. Political Organization and Social Control' leaves
with it, the HSS run-13 precedent), and refreshes the book STATUS header.

  JOB 1  build src/.../political-science/ch-02.ts  (four lessons + chapter export)
  JOB 2  swap book.ts chapter2 + refresh STATUS header

Run:  cd /home/z/my-project && python3 scripts/assemble_pol2.py
"""

import os
import re

ROOT = "/home/z/my-project"
POL = os.path.join(ROOT, "src/data/library/books/humanities/political-science")
WIP = os.path.join(ROOT, "docs/research/pol-ch02-wip")
CH02 = os.path.join(POL, "ch-02.ts")
BOOK = os.path.join(POL, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-pol2A.ts", "part-pol2B.ts", "part-pol2C.ts", "part-pol2D.ts"]
LESSONS = ["lessonPol2A", "lessonPol2B", "lessonPol2C", "lessonPol2D"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


SUMMARY = (
    "The theory core as contested concepts (the NCERT arc), taught in four "
    "lessons: freedom\u2019s two readings (Berlin\u2019s 31 October 1958 lecture — the "
    "negative open-doors concept on the 10-gate campus census 6+2+2 with 8/10 "
    "usable, the positive who-decides concept with its three-stop self ladder, "
    "MacCallum\u2019s 1967 triad, Pettit\u2019s 1997 non-domination on the kind master, "
    "Gandhi\u2019s swaraj from Hind Swaraj 13\u201322 November 1909 to the Dandi walk "
    "12 March\u20136 April 1930 with 78 marchers over 387 km); equality and social "
    "justice (Aristotle\u2019s like-cases rule broken on the two-ladder census, "
    "Rawls\u2019s 1971 veil with the maximin/average divergence W1 (10,10,10) against "
    "W2 (30,10,2), Nozick\u2019s 1974 entitlement chain priced on the \u20b980,00,000 "
    "stadium pool, the difference principle as a three-plan test, Ambedkar\u2019s 1936 "
    "annihilation and the Poona Pact\u2019s 71\u2192148 seats, Sen\u2019s capability gap); "
    "rights and citizenship (Hohfeld\u2019s 1913 eight jural relations, Vasak\u2019s "
    "November 1977 three generations, the UDHR\u2019s 48\u20130\u20138 of 56 voting, the "
    "two Covenants\u2019 1976 entry-into-force, the Indian census — Part III\u2019s 24 "
    "articles, Article 19\u2019s six freedoms with eight grounds, Article 32\u2019s five "
    "writs, Part II\u2019s seven articles with five acquisition modes, Marshall\u2019s "
    "three centuries); and secularism and nationalism (the 16-word establishment "
    "clause against the 1905/2004 la\u00efcit\u00e9 laws and Bhargava\u2019s principled "
    "distance with Articles 25\u201328, the theorists from Herder\u2019s Volksgeist "
    "through Renan\u2019s 1882 daily plebiscite to Gellner\u2019s and Anderson\u2019s 1983 "
    "registers, the anti-colonial civic nation from the INC\u2019s 72 delegates of "
    "28 December 1885 to Tagore\u2019s 1917 critique) \u2014 every concept taught as a "
    "live argument with our own censuses as the witnesses."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Political Science — chapter 2 "The Concepts of Political Theory"
 * (OPENED + CLOSED COMPLETE by the EXAM-GAP LANE RUN 15 fire, 2026-12-13,
 * the ALL-SUBJECTS rotation slot 6's second visit — ch.1 closed COMPLETE
 * in run 6-resume; the hss-lane collision check NEGATIVE at STATE time:
 * the sibling holds world-history ch.9 planning, political-science is
 * third in their registry and untouched).
 *
 * The four seats: 2.1 'Freedom: Negative and Positive' (pol2A — 35/35,
 * 7,483 words, the 10-gate campus census 6+2+2 with 8/10 usable, the
 * three-stop self ladder, MacCallum's 1967 triad on the curfew case,
 * Pettit's 1997 kind master, Hind Swaraj's 10 writing days + the Dandi
 * census 78 marchers / 387 km / 24 marching nights, key [2,2,4,0,1]);
 * 2.2 'Equality and Social Justice' (pol2B — 37/37, 7,403 words, the
 * two-ladder flaw, Rawls's veil divergence maximin-W1 vs average-W2,
 * the stadium entitlement pool 80,00,000, the Poona Pact ledger
 * 71->148 = +77, the three-plan difference-principle test, Sen's
 * capability gap, key [0,3,0,2,4]); 2.3 'Rights and Citizenship'
 * (pol2C — 44/44, 7,499 words, Hohfeld's 4x2 jural square, Vasak's
 * November 1977 generations, the UDHR's 48-0-8 of 56, the Covenants'
 * 1976 entry dates, Part III's 24 articles with Article 19's six
 * freedoms/eight grounds and Article 32's five writs, Part II's seven
 * articles/five modes, Marshall's three centuries, key [1,3,1,0,4]);
 * 2.4 'Secularism and Nationalism' (pol2D — 49/49, 7,891 words, the
 * 16-word establishment clause against the 1905/2004 laicite laws,
 * Bhargava's principled distance with Articles 25-28, the 42nd
 * Amendment's Preamble insertion, the theorists register Herder ->
 * Renan 1882 -> Gellner/Anderson 1983 -> Smith, the morning-paper
 * census 10/8/1, the INC's 72 delegates of 28 December 1885, Tagore's
 * 1917 critique, key [4,0,2,2,3]).
 *
 * THE PIN REGISTER: docs/research/pol-ch02-wip/pin_check_pol2.py
 * (79/79 GREEN, run BEFORE any prose — the four keys brute-checked
 * library-fresh against the live 801-block dump: 488 distinct tuples,
 * zero collisions, one repeated digit each per the near-permutation
 * convention). Engine law held: all four engines green before assembly
 * (A 35/35; B 37/37; C 44/44; D 49/49). The assembler keeps each seat's
 * prefixed helpers (pol2A..pol2D) and its own palette consts (c2A..c2D);
 * the shipped lesson objects are byte-pass-through from the parts. The
 * official ground: Berlin's Clarendon Press 1958 pamphlet, the Gandhi
 * Hind Swaraj / Dandi record, the Rawls/Nozick 1971-1974 pairing, the
 * Poona Pact text (constitutionofindia.net), the UDHR/Covenant records
 * (un.org + OHCHR), the Constitution's own Articles (constitutionofindia.net),
 * the 1905/2004 French laws, Renan's 1882 Sorbonne lecture (Fordham
 * sourcebook), the INC founding record (SOURCE_LOG run-15 block).
 */

"""

CHAPTER_TAIL = """
export const chapter2: Chapter = {
  number: 2,
  slug: 'the-concepts-of-theory',
  title: 'The Concepts of Political Theory',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonPol2A, lessonPol2B, lessonPol2C, lessonPol2D],
}
""" % SUMMARY


def build_ch02() -> str:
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
    if "import { chapter2 } from './ch-02'" not in book:
        book = book.replace(
            "import { chapter1 } from './ch-01'",
            "import { chapter1 } from './ch-01'\nimport { chapter2 } from './ch-02'",
            1,
        )
    # 2) replace the inline planned ch.2 object with the shipped chapter
    m = re.search(r"  \{\n    number: 2,\n    slug: 'the-concepts-of-theory',.*?\n  \},\n", book, flags=re.S)
    if m:
        book = book[: m.start()] + "  chapter2,\n" + book[m.end():]
    # 3) refresh the STATUS header comment
    book = book.replace(
        (" * STATUS: IN-PROGRESS (exam-gap lane RUN 6 + resume, 2026-12-09) — ch.1 'What Is\n"
         " * Politics?' COMPLETE (5/5 lessons, the ALL-SUBJECTS rotation slot 6, the\n"
         " * humanities shelf's first written chapters). Chapters 2-10 planned. Lesson ids\n"
         " * use the `pol-` prefix (verified unused across all existing lesson ids)."),
        (" * STATUS: IN-PROGRESS (exam-gap lane RUN 15, 2026-12-13) — ch.1 'What Is Politics?'\n"
         " * COMPLETE 5/5 (run 6-resume) + ch.2 'The Concepts of Political Theory' COMPLETE\n"
         " * 4/4 (RUN 15, the ALL-SUBJECTS rotation slot 6's second visit; the registry-debris\n"
         " * title in the old ch.2 plan left with the shipped chapter, the HSS run-13\n"
         " * precedent). Chapters 3-10 planned. Lesson ids use the `pol-` prefix (verified\n"
         " * unused across all existing lesson ids)."),
    )
    WRITE(BOOK, book)


def main() -> None:
    ch = build_ch02()
    WRITE(CH02, ch)
    print(f"ch-02.ts written: {len(ch)} chars, {len(PARTS)} lessons")
    swap_book()
    print("book.ts swapped: ch.2 -> complete, STATUS refreshed")


if __name__ == "__main__":
    main()
