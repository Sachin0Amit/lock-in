#!/usr/bin/env python3
"""assemble_thermo3.py — the EXAM-GAP LANE RUN 21 assembler for the LockIn Library.

CLOSES THERMODYNAMICS (engineering shelf) chapter 3 'Properties of Pure
Substances' COMPLETE: builds ch-03.ts from the two wip parts (both engines green:
therm3A 57/57, therm3B 62/62; pin_check_thermo3.py 93/93 GREEN pre-prose — the
IF97-computed register via the official `iapws` implementation, cross-checked
against the classical Cengel A-1/A-4/A-5 rows, the 4th-digit spread priced in the
chapter head), swaps book.ts's planned ch.3 object for the shipped chapter3, and
refreshes the book STATUS header. (The assemble_thermo2.py pattern, RUN 16.)

  JOB 1  build src/.../engineering/thermodynamics/ch-03.ts  (two lessons + chapter export)
  JOB 2  swap book.ts chapter3 + refresh STATUS header

Run:  cd /home/z/my-project && python3 scripts/assemble_thermo3.py
"""

import os
import re

ROOT = "/home/z/my-project"
THERMO = os.path.join(ROOT, "src/data/library/books/engineering/thermodynamics")
WIP = os.path.join(ROOT, "docs/research/thermodynamics-ch03-wip")
CH03 = os.path.join(THERMO, "ch-03.ts")
BOOK = os.path.join(THERMO, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-therm3A.ts", "part-therm3B.ts"]
LESSONS = ["lessonTherm3A", "lessonTherm3B"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


SUMMARY = (
    "Phase change taught as a map, priced one joule at a time: the saturation dome "
    "read honestly (the five regions and their reading rules, the 0.1 MPa walk that "
    "boils at 99.63 \u00b0C \u2014 not the reflex 100 \u2014 with v_f 0.001043 leaping "
    "1,624-fold to v_g 1.672 on the by-T row, the one-to-one saturation ladder from the "
    "triple point 0.01 \u00b0C / 0.6117 kPa up the exponential wall \u2014 \u00d78.21 "
    "from 50 to 100 \u00b0C while temperature merely \u00d71.155 \u2014 to the cooker "
    "120.23 \u00b0C, the boiler rungs and the dome’s end at the critical point 373.95 "
    "\u00b0C / 22.064 MPa / v_c 0.003155; the dome narrows 43,212\u00d7 to 1,602\u00d7 to "
    "110\u00d7 on the way); and quality with the steam tables (the lever rule earning "
    "v = v_f + x\u00b7v_fg from a mass balance, the 200-L kettle read honestly at x "
    "= 0.119, the 0.2 m\u00b3/kg state at 150 \u00b0C priced to x 0.5082 and h 1706.38 "
    "kJ/kg with u + P\u00b7v closing EXACT, the four-table craft with the absolute-vs-gauge "
    "trap, the interpolation honesty 74.41 vs 70.183 kPa \u2014 a 6.02% chord miss on the "
    "upward-curving saturation line, the boil’s bill split sensible 312.5 / latent "
    "2257.5 kJ with the latent part paying 92.5% into u and 7.5% out as boundary work, "
    "h_fg dying 2441.7 \u2192 1939.7 \u2192 0 at the critical point, the ideal-gas lie "
    "census +0.52% / +1.56% / \u00d71372 for steam and the compressibility repair "
    "v = Z\u00b7R\u00b7T/P with Z 0.995 \u2192 0.985 \u2192 0.943 \u2192 0.00073 and "
    "Z_c = 0.229)."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Thermodynamics — chapter 3 "Properties of Pure Substances"
 * (OPENED + CLOSED COMPLETE by the EXAM-GAP LANE RUN 21 fire, 2026-12-15,
 * the ALL-SUBJECTS rotation slot 7's third visit — ch.1 closed COMPLETE 3/3
 * in run 7, ch.2 closed COMPLETE 2/2 in RUN 16; the eng-lane collision check
 * NEGATIVE at STATE time: the sibling holds engineering-mechanics ch.7,
 * thermodynamics untouched by any other lane).
 *
 * The two seats: 3.1 'The Saturation Dome Read Honestly' (therm3A — 57/57,
 * 7,817 words, the five-region reading card, the 0.1 MPa three-leg journey
 * Q1 312.52 + Q2 2257.5 + Q3 200.4 kJ with W2 169.30 / W3 47.8, the one-to-one
 * saturation ladder triple 0.6117 kPa -> cooker 120.23 -> 10 MPa 311.06, the
 * dome's 43,212 -> 1,602 -> 110 narrowing to the critical 373.95 C / 22.064
 * MPa / vc 0.003155, the kettle x 0.119, the 92.5/7.5 latent split, key
 * [3,0,4,1,4]); 3.2 'Quality and the Steam Tables' (therm3B — 62/62, 8,888
 * words, the lever rule earned from a mass balance, the 200 kPa / v 0.125
 * tank at x 0.140 -> h 813.2 = u 788.2 + P v 25.0 EXACT, the four-table craft
 * with the absolute-vs-gauge trap, the interpolation chord 74.41 vs true
 * 70.183 kPa (+6.02%), the boil's bill 312.51 sensible + 2257.51 latent =
 * 2570.02 at 7.22x, h_fg 2441.7 -> 1939.7 -> 0, the ideal-gas lie ladder
 * +0.52% / +1.56% / x1372, Z 0.995/0.985/0.943/0.00073 with Zc 0.229 and the
 * v = Z R T / P repair, key [2,4,0,1,2]).
 *
 * THE PIN REGISTER: docs/research/thermodynamics-ch03-wip/pin_check_thermo3.py
 * (93/93 GREEN, run BEFORE any prose) + the seats' own engines (therm3A 57/57,
 * therm3B 62/62). The ground: IAPWS-IF97, the Revised Release on the
 * Industrial Formulation 1997 (R7-97(2012), iapws.org) COMPUTED with the
 * official `iapws` Python implementation — saturation rows, superheated rows,
 * compressed rows, Z values and the lie census are calculations, not
 * transcriptions — CROSS-CHECKED against the classical printed rows (Cengel &
 * Boles A-1/A-4/A-5 values: T_sat 99.63/120.23/151.86/179.91/212.42/311.06,
 * vc 0.003155), the two grounds agreeing to the 4th digit everywhere, the
 * spread named openly in the lessons. SOURCE_LOG run-21 block. The keys were
 * brute-checked library-fresh against the live census (550 distinct tuples,
 * zero collisions, one repeated digit each per the near-permutation
 * convention, spread 5). Engine law held: both engines green before assembly.
 * The assembler keeps each seat's prefixed helpers (therm3A/therm3B) and its
 * own palette consts (c3A/c3B — the DLD slate census, byte-honest); the
 * shipped lesson objects are byte-pass-through from the parts.
 * STUDY-NEVER-REPRODUCE: every roster, figure, Illustration, quiz item and
 * exercise below is OUR OWN.
 */

"""

CHAPTER_TAIL = """
export const chapter3: Chapter = {
  number: 3,
  slug: 'pure-substances',
  title: 'Properties of Pure Substances',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonTherm3A, lessonTherm3B],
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
    m = re.search(r"  \{\n    number: 3,\n    slug: 'pure-substances',.*?\n  \},\n", book, flags=re.S)
    if m:
        book = book[: m.start()] + "  chapter3,\n" + book[m.end():]
    # 3) refresh the STATUS header comment
    book = book.replace(
        (" * STATUS: IN-PROGRESS (exam-gap lane RUN 16, 2026-12-13) — ch.1 'The Energy\n"
         " * Worldview' COMPLETE 3/3 (run 7) + ch.2 'The First Law for Closed Systems'\n"
         " * COMPLETE 2/2 (RUN 16, the ALL-SUBJECTS rotation slot 7's second visit; the\n"
         " * eng-lane collision check NEGATIVE at STATE time). Chapters 3-11 planned.\n"
         " * Lesson ids use the `therm-` prefix (verified unused across all existing\n"
         " * lesson ids)."),
        (" * STATUS: IN-PROGRESS (exam-gap lane RUN 21, 2026-12-15) — ch.1 'The Energy\n"
         " * Worldview' COMPLETE 3/3 (run 7) + ch.2 'The First Law for Closed Systems'\n"
         " * COMPLETE 2/2 (RUN 16) + ch.3 'Properties of Pure Substances' COMPLETE 2/2\n"
         " * (RUN 21, the ALL-SUBJECTS rotation slot 7's third visit; the eng-lane\n"
         " * collision check NEGATIVE at STATE time). Chapters 4-11 planned. Lesson\n"
         " * ids use the `therm-` prefix (verified unused across all existing lesson\n"
         " * ids)."),
    )
    WRITE(BOOK, book)


def main() -> None:
    ch = build_ch03()
    WRITE(CH03, ch)
    print(f"ch-03.ts written: {len(ch)} chars, {len(PARTS)} lessons")
    swap_book()
    print("book.ts swapped: ch.3 -> complete, STATUS refreshed")


if __name__ == "__main__":
    main()
