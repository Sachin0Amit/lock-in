#!/usr/bin/env python3
"""assemble_thermo4.py — the EXAM-GAP LANE RUN 25 assembler for the LockIn Library.

CLOSES THERMODYNAMICS (engineering shelf) chapter 4 'Control Volumes' COMPLETE:
builds ch-04.ts from the four wip parts (engines green: therm4A 39/39, therm4B
35/35, therm4C 33/33, therm4D 36/36; pin_check_thermo4.py 92/92 GREEN pre-prose),
swaps book.ts's planned ch.4 object for the shipped chapter4, and refreshes the
book STATUS header. (The assemble_thermo3.py pattern, RUN 21.)

  JOB 1  build src/.../engineering/thermodynamics/ch-04.ts  (four lessons + chapter export)
  JOB 2  swap book.ts chapter4 + refresh STATUS header

Run:  cd /home/z/my-project && python3 scripts/assemble_thermo4.py
"""

import os
import re

ROOT = "/home/z/my-project"
THERMO = os.path.join(ROOT, "src/data/library/books/engineering/thermodynamics")
WIP = os.path.join(ROOT, "docs/research/thermodynamics-ch04-wip")
CH04 = os.path.join(THERMO, "ch-04.ts")
BOOK = os.path.join(THERMO, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-therm4A.ts", "part-therm4B.ts", "part-therm4C.ts", "part-therm4D.ts"]
LESSONS = ["lessonTherm4A", "lessonTherm4B", "lessonTherm4C", "lessonTherm4D"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


SUMMARY = (
    "The steady-flow engineering devices priced one by one: the control-volume "
    "boundary and its four doors with the steady-flow energy balance "
    "Q\u0307 \u2212 W\u0307 = m\u00b7(\u0394h + \u0394ke + \u0394pe) and the seven-device "
    "census as a strike-through procedure (the 4 kg/s steam turbine priced end "
    "to end \u2014 h\u2081 3051.6 \u2192 h\u2082 2494.34, w 557.26 kJ/kg, W\u0307 2229 kW, "
    "exit 6.23 m\u00b3/s; the 250 m/s diffuser banking 31.25 kJ/kg into a 31.09 K "
    "climb; the two-stream exchanger closing 104.5 = 104.5 to the watt); "
    "throttles and mixing chambers (h\u2081 = h\u2082 exact; the R-134a 800 \u2192 200 "
    "kPa flash at x 0.2769 and \u221210.08 \u00b0C, the water flash-or-not verdict "
    "against hf, the ideal-gas isothermal honesty and the Joule-Thomson effect, "
    "the shared-cp weighted average, the open feedwater heater\u2019s 0.5366 kg/s "
    "steam demand); unsteady fills and blowdowns (the integrated ledger "
    "m\u2082u\u2082 = m\u2081u\u2081 + m\u1d62\u2099h_line; u\u2082 = h_line; T\u2082 = \u03b3\u00b7T_line "
    "= 420 K from a 300 K line, the steam fill\u2019s 456.6 \u00b0C superheated verdict, "
    "the 8.6293 kg charging solve at 403.8 K, the blowdown power law "
    "T\u2082/T\u2081 = (m\u2082/m\u2081)^(\u03b3\u22121) to 246.1 K \u2014 the porter’s fee banked "
    "and taxed); and compressors with intercooling (the three-path band 179.04 "
    "isothermal < 244.65 isentropic < 305.81 actual at \u03b7 0.80; the geometric-mean "
    "optimum \u03c0 = sqrt(P\u2081P\u2082) = 282.84 kPa, two-stage 208.58 with the 104.29 "
    "intercooler duty, the saving 36.07 = 14.74%; the pump contrast 0.9 kJ/kg \u2014 "
    "v decides the bill)."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Thermodynamics — chapter 4 "Control Volumes"
 * (OPENED + CLOSED COMPLETE by the EXAM-GAP LANE RUN 25 fire, 2026-12-16,
 * the ALL-SUBJECTS rotation slot 7's fourth visit — ch.1 closed COMPLETE 3/3
 * in run 7, ch.2 closed COMPLETE 2/2 in RUN 16, ch.3 closed COMPLETE 2/2 in
 * RUN 21; the eng-lane collision check NEGATIVE at STATE time: the sibling
 * holds engineering-mechanics, thermodynamics untouched by any other lane).
 *
 * The four seats: 4.1 'The Steady-Flow Device Census' (therm4A — 39/39, the
 * CV map, the seven-device census, the turbine Wdot 2229 kW at w 557.26, the
 * 51.1 degC diffuser, the 104.5 two-stream ledger, key [3,2,0,4,0]);
 * 4.2 'Throttles and Mixing Chambers' (therm4B — 35/35, the R-134a 800->200
 * kPa flash x 0.2769 at -10.08 degC, the water flash-or-not verdict, the JT
 * effect, the 55 degC mixing, the FWH steam demand 0.5366 kg/s, key
 * [4,0,3,1,0]); 4.3 'Unsteady Flows: Filling and Emptying' (therm4C — 33/33,
 * u2 = h_line, T2 = gamma T_line = 420 K, the steam fill 456.6 degC, the
 * charging solve 8.6293 kg at 403.8 K, the blowdown law to 246.1 K, key
 * [2,4,1,3,1]); 4.4 'Compressors and Intercooling' (therm4D — 36/36, the
 * three-path band 179.04/244.65/305.81, the sqrt optimum 282.84 kPa, the
 * two-stage 208.58 with the 104.29 duty, the pump contrast 0.9, key
 * [3,1,4,2,4]).
 *
 * THE PIN REGISTER: docs/research/thermodynamics-ch04-wip/pin_check_thermo4.py
 * (92/92 GREEN, run BEFORE any prose) + the seats' own engines (therm4A 39,
 * therm4B 35, therm4C 33, therm4D 36). The ground: IAPWS-IF97 via the
 * official `iapws` implementation (run-21 computing ground) + CoolProp's
 * REFPROP-grade R-134a rows (new this run), CROSS-CHECKED against the
 * classical printed rows (Cengel A-4/A-5; h(1 MPa, 300 degC) 3051.6 classical
 * vs 3051.7 IF97, the spread named), the ch.1-3 shared saturation bank
 * re-carried VERBATIM. The four keys were brute-checked library-fresh against
 * the live census (915 lessons shipped; the first 4.1 candidate [1,3,2,0,3]
 * was caught SHIPPED by two other books and replaced by [3,2,0,4,0] — the
 * run-23 key-census-trap law riding again), one-repeat class, pairwise
 * distinct. Engine law held: all four engines green before assembly.
 * The assembler keeps each seat's prefixed helpers (therm4A/4B/4C/4D) and
 * its own palette consts (c4A..c4D — the DLD slate census, byte-honest); the
 * shipped lesson objects are byte-pass-through from the parts.
 * STUDY-NEVER-REPRODUCE: every roster, figure, Illustration, quiz item and
 * exercise below is OUR OWN.
 */

"""

CHAPTER_TAIL = """
export const chapter4: Chapter = {
  number: 4,
  slug: 'control-volumes',
  title: 'Control Volumes',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonTherm4A, lessonTherm4B, lessonTherm4C, lessonTherm4D],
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
    m = re.search(r"  \{\n    number: 4,\n    slug: 'control-volumes',.*?\n  \},\n", book, flags=re.S)
    if m:
        book = book[: m.start()] + "  chapter4,\n" + book[m.end():]
    # 3) refresh the STATUS header comment
    book = book.replace(
        (" * STATUS: IN-PROGRESS (exam-gap lane RUN 21, 2026-12-15) — ch.1 'The Energy\n"
         " * Worldview' COMPLETE 3/3 (run 7) + ch.2 'The First Law for Closed Systems'\n"
         " * COMPLETE 2/2 (RUN 16) + ch.3 'Properties of Pure Substances' COMPLETE 2/2\n"
         " * (RUN 21, the ALL-SUBJECTS rotation slot 7's third visit; the eng-lane\n"
         " * collision check NEGATIVE at STATE time). Chapters 4-11 planned. Lesson\n"
         " * ids use the `therm-` prefix (verified unused across all existing lesson\n"
         " * ids)."),
        (" * STATUS: IN-PROGRESS (exam-gap lane RUN 25, 2026-12-16) — ch.1 'The Energy\n"
         " * Worldview' COMPLETE 3/3 (run 7) + ch.2 'The First Law for Closed Systems'\n"
         " * COMPLETE 2/2 (RUN 16) + ch.3 'Properties of Pure Substances' COMPLETE 2/2\n"
         " * (RUN 21) + ch.4 'Control Volumes' COMPLETE 4/4 (RUN 25, the ALL-SUBJECTS\n"
         " * rotation slot 7's fourth visit; the eng-lane collision check NEGATIVE at\n"
         " * STATE time). Chapters 5-11 planned. Lesson ids use the `therm-` prefix\n"
         " * (verified unused across all existing lesson ids)."),
    )
    WRITE(BOOK, book)


def main() -> None:
    ch = build_ch04()
    WRITE(CH04, ch)
    print(f"ch-04.ts written: {len(ch)} chars, {len(PARTS)} lessons")
    swap_book()
    print("book.ts swapped: ch.4 -> complete, STATUS refreshed")


if __name__ == "__main__":
    main()
