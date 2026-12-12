#!/usr/bin/env python3
"""assemble_thermo2.py — the EXAM-GAP LANE RUN 16 assembler for the LockIn Library.

CLOSES THERMODYNAMICS (engineering shelf) chapter 2 'The First Law for Closed
Systems' COMPLETE: builds ch-02.ts from the two wip parts (both engines green:
therm2A 51/51, therm2B 54/54; pin_check_thermo2.py 50/50 GREEN pre-prose; the two
quiz keys library-fresh near-permutations 00134/11023 — pairwise distinct and
disjoint from every banked tuple in the live 498-tuple census, spread 5), swaps
book.ts's planned ch.2 object for the shipped chapter2, and refreshes the book
STATUS header. (The assemble_pol2.py pattern, run 15.)

  JOB 1  build src/.../engineering/thermodynamics/ch-02.ts  (two lessons + chapter export)
  JOB 2  swap book.ts chapter2 + refresh STATUS header

Run:  cd /home/z/my-project && python3 scripts/assemble_thermo2.py
"""

import os
import re

ROOT = "/home/z/my-project"
THERMO = os.path.join(ROOT, "src/data/library/books/engineering/thermodynamics")
WIP = os.path.join(ROOT, "docs/research/thermodynamics-ch02-wip")
CH02 = os.path.join(THERMO, "ch-02.ts")
BOOK = os.path.join(THERMO, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-therm2A.ts", "part-therm2B.ts"]
LESSONS = ["lessonTherm2A", "lessonTherm2B"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


SUMMARY = (
    "The first law as the closed system’s ledger, taught in two lessons: work "
    "and heat as path functions (the \u222bP dV boundary work on the piston\u2013"
    "cylinder, the three-path proof 16.0 vs 8.79 vs 4.0 kJ between the same "
    "states, the polytropic dial with the \u221213.75 kJ / 606.29 kPa / 454.72 K "
    "compression census, the useful-work split 4.0 of 5.0 kJ with the "
    "atmosphere’s 1.0 kJ tax, the four work modes and three heat modes, "
    "Joule’s 1849 paddle wheel \u2014 98.1 J stirring 400 g of water 0.0586 K "
    "warmer, his 772.692 ft\u00b7lbf/Btu within 0.7% of the modern 778.169 \u2014 "
    "and the sign-convention ledger’s 12 verdict cells); and the closed-system "
    "energy balance (E2 \u2212 E1 = Q \u2212 W with the two conventions translated, "
    "the KE 375 kJ / PE 313.92 kJ bookkeeping, the constant-pressure trio’s "
    "EXACT consistency 201.0 = 143.6 + 57.4 kJ with \u0394U = m\u00b7cv\u00b7\u0394T "
    "confirmed, air’s Table A-2 register cp 1.005 / cv 0.718 / R 0.2870 "
    "kJ/kg\u00b7K with cp \u2212 cv = R derived from h = u + Pv, the three-process "
    "cycle’s \u221225 kJ area read with \u2206dE = 0, the stirred-tank 69.64 K "
    "rise, the brake census 174.10 K, and the adiabatic \u221278.34 K expansion "
    "\u2014 the gas pays for the work from u)."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Thermodynamics — chapter 2 "The First Law for Closed Systems"
 * (OPENED + CLOSED COMPLETE by the EXAM-GAP LANE RUN 16 fire, 2026-12-13,
 * the ALL-SUBJECTS rotation slot 7's second visit — ch.1 closed COMPLETE
 * in run 7; the eng-lane collision check NEGATIVE at STATE time: the
 * sibling holds engineering-mechanics ch.5's 5.3/5.4 wave, thermodynamics
 * untouched by any other lane).
 *
 * The two seats: 2.1 'Work and Heat as Path Functions' (therm2A — 51/51,
 * 8,984 words, the isothermal census 9 x ln 3 = 9.8875 kJ, the three-path
 * proof 16.0 / 8.7889 / 4.0 kJ between the SAME states, the polytropic
 * census P2 606.29 kPa / W -13.7525 kJ / T2 454.72 K with the mR(T2-T1)
 * identity, the useful-work split 5.0 = 4.0 + 1.0 kJ, the Joule paddle
 * replication 98.1 J -> 0.0586 K and the 772.692-vs-778.169 ft-lbf/Btu
 * register, the 6x2 sign ledger, key [0,0,1,3,4]); 2.2 'The Closed-System
 * Energy Balance' (therm2B — 54/54, 7,377 words, the balance with both
 * conventions translated, KE 375 kJ / PE 313.92 kJ, the constant-pressure
 * trio 201.0 = 143.6 + 57.4 kJ EXACT with dU = m*cv*dT confirmed, the
 * A-2 register cp 1.005 / cv 0.718 / R 0.2870 with cp - cv = R derived
 * from h = u + Pv, k = 1.400, the three-process cycle's -25 kJ area read
 * with the dU_cycle = 0 law, the stirred tank 69.64 K, the brake census
 * 174.10 K, the adiabatic -78.34 K expansion, key [1,1,0,2,3]).
 *
 * THE PIN REGISTER: docs/research/thermodynamics-ch02-wip/pin_check_thermo2.py
 * (50/50 GREEN, run BEFORE any prose — the two keys brute-checked
 * library-fresh against the live 811-lesson dump: 498 distinct tuples,
 * zero collisions, one repeated digit each per the near-permutation
 * convention, spread 5). Engine law held: both engines green before
 * assembly (A 51/51; B 54/54). The assembler keeps each seat's prefixed
 * helpers (therm2A/therm2B) and its own palette consts (c2A/c2B — the DLD
 * slate census, byte-honest); the shipped lesson objects are
 * byte-pass-through from the parts. The official ground: the GATE 2026 ME
 * syllabus Section 3 line (banked run 7, verbatim), the NCEES FE Mechanical
 * item 11 topics B/C (banked run 7), Cengel & Boles Table A-2 at 300 K
 * (three independent web copies), the Joule 1849 Royal Society record
 * (Phil. Trans. 140 (1850) 61-82) — SOURCE_LOG run-16 block.
 * STUDY-NEVER-REPRODUCE: every roster, figure, Illustration, quiz item and
 * exercise below is OUR OWN.
 */

"""

CHAPTER_TAIL = """
export const chapter2: Chapter = {
  number: 2,
  slug: 'first-law-closed-systems',
  title: 'The First Law for Closed Systems',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonTherm2A, lessonTherm2B],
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
    m = re.search(r"  \{\n    number: 2,\n    slug: 'first-law-closed-systems',.*?\n  \},\n", book, flags=re.S)
    if m:
        book = book[: m.start()] + "  chapter2,\n" + book[m.end():]
    # 3) refresh the STATUS header comment
    book = book.replace(
        (" * STATUS: IN-PROGRESS (exam-gap lane RUN 7, 2026-12-10) — ch.1 'The Energy\n"
         " * Worldview' COMPLETE (3/3 lessons, the ALL-SUBJECTS rotation slot 7, the\n"
         " * book's first written chapter). Chapters 2-11 planned. Lesson ids use the\n"
         " * `therm-` prefix (verified unused across all existing lesson ids)."),
        (" * STATUS: IN-PROGRESS (exam-gap lane RUN 16, 2026-12-13) — ch.1 'The Energy\n"
         " * Worldview' COMPLETE 3/3 (run 7) + ch.2 'The First Law for Closed Systems'\n"
         " * COMPLETE 2/2 (RUN 16, the ALL-SUBJECTS rotation slot 7's second visit; the\n"
         " * eng-lane collision check NEGATIVE at STATE time). Chapters 3-11 planned.\n"
         " * Lesson ids use the `therm-` prefix (verified unused across all existing\n"
         " * lesson ids)."),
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
