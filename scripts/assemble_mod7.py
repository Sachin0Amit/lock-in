#!/usr/bin/env python3
"""assemble_mod7.py — the EXAM-GAP LANE RUN 67 assembler for the LockIn Library.

CLOSES MODERN PHYSICS (Physics shelf, book #9) chapter 7
'Semiconductor Devices' COMPLETE: builds ch-07.ts from the seven
wip parts (pin_check_mod7.py 139/139 GREEN pre-prose; engines v-mod7A
46/0, v-mod7B 24/0 (orchestrator direct-write on the banked spec after
three empty seat deaths — the run-63 ladder), v-mod7C 73/0 (smaller-spec
retry after one empty death), v-mod7D 60/0, v-mod7E 73/0, v-mod7F 99/0,
v-mod7G 51/0), swaps book.ts's planned ch.7 object for the shipped
lessons, and refreshes the book STATUS header.

  JOB 1  build src/.../physics/modern-physics/ch-07.ts (seven lessons + chapter export)
  JOB 2  swap book.ts planned ch.7 -> complete + refresh the STATUS header
  JOB 3  TOUCH every written file after assembly (the mtime law)

Run:  cd /home/z/my-project && python3 scripts/assemble_mod7.py
"""
import os
import re

ROOT = "/home/z/my-project"
MOD = os.path.join(ROOT, "src/data/library/books/physics/modern-physics")
WIP = os.path.join(ROOT, "docs/research/mod-ch07-wip")
CH07 = os.path.join(MOD, "ch-07.ts")
BOOK = os.path.join(MOD, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-mod7A.ts", "part-mod7B.ts", "part-mod7C.ts", "part-mod7D.ts",
         "part-mod7E.ts", "part-mod7F.ts", "part-mod7G.ts"]
LESSONS = ["lessonMod7A", "lessonMod7B", "lessonMod7C", "lessonMod7D",
           "lessonMod7E", "lessonMod7F", "lessonMod7G"]

# --------------------------------------------------------------------
# JOB 1 — build ch-07.ts
# --------------------------------------------------------------------
bodies = []
for part in PARTS:
    src = READ(os.path.join(WIP, part))
    src = re.sub(r"^import type \{[^}]*\} from ['\"]\.\./\.\./\.\./src/data/library/types['\"]\n", "", src, count=1, flags=re.M)
    bodies.append(src.strip())

lessons_glued = "\n\n/* ==================================================================\n".join(bodies)

HEADER = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Modern Physics - chapter 7 "Semiconductor Devices"
 * (whole-chapter 7-of-7: EXAM-GAP LANE RUN 67, 2027-01-02 - the ALL-SUBJECTS
 * rotation slot 9's physics visit continued under the v9.11 whole-book
 * cadence; the lane's own book advances from ch.6, RUN 66). Seats A (7.1),
 * D (7.4), E (7.5), F (7.6) and G (7.7) landed whole first-try; seat C
 * (7.3) died empty once and landed whole on the smaller-spec retry; seat
 * B (7.2) died empty three times and was ORCHESTRATOR DIRECT-WRITTEN on
 * the banked spec (v-mod7B 24/0 GREEN) per the run-63 empty-twice ladder.
 * Every number pinned by pin_check_mod7.py (139/139 GREEN pre-prose) from
 * CODATA-2018 + the standard semiconductor register: V_T = 25.852 mV at
 * 300 K (V_T·ln10 = 59.531 mV, the '60 mV per decade' register named);
 * the band gaps Si 1.12 eV / Ge 0.72 eV; n_i(Si) the 1.0e10 published
 * register (the naive formula's 6.676e9 honesty beat; the 1.5e10 textbook
 * register named as the exam currency); the mass-action ladders (2.25e4 /
 * 4.5e3 / 2.25e5); the conductivity ladder (sigma 2.162938 -> rho
 * 0.462334 Ohm.cm at N_D = 1e16; intrinsic 227377.4; copper 275551x); the
 * junction register (V_bi = 0.693353 V for BOTH the symmetric 1e16 x 1e16
 * and the asymmetric 1e15 x 1e17 pair — the same product law; widths
 * 0.42378 um symmetric half-each, 0.9516231 um asymmetric with the
 * 0.0099010 light-side share = 0.0094222 um; the diode reads 46.8549 at
 * 0.1 V, 1.2010370e10 at 0.6 V, the 10.18487 decade, reverse −1
 * saturation; the knees Si 0.7 / Ge 0.3); the rectifier registers
 * (V_dc/V_m 0.31831 / 0.63662; ripple 1.21 / 0.48 engine 1.2112 / 0.4834;
 * efficiency 40.6 / 81.2 percent; PIV registers; the filter ledger Vr
 * 5.0 V at V_m 10, C 100 uF, I 50 mA, f 50 Hz); the logic census (the
 * truth tables AND/OR/NAND/NOR/XOR, De Morgan both doorways, the three
 * transistor regions, the digital-logic cross-reference); the alpha-beta
 * ledger (0.990099 at beta 100; 0.995025 at 200; 49/99/39 backwards; the
 * alpha < 1 honesty); the current-gain register (I_E = I_B + I_C, the
 * 4.95 mA worked ledger, the base-fraction ladder 49/99/199, the load
 * line 10 mA / 10 V with the Q at 4 mA / 6.0 V); the special-diode
 * register (Zener Rs 290 / 345 Ohm; the LED energy ladder 1.8788 /
 * 2.2545 / 2.6383 / 1.3191 eV at 660/550/470/940 nm; the solar-cell
 * 0.62 V register).
 * Lessons: 7.1 'Doping and Carriers' (mod-doping-and-carriers, key
 * [2,4,0,1,0]); 7.2 'The p-n Junction' (mod-pn-junction, key [4,2,0,0,1]);
 * 7.3 'Rectifiers and Transistors' (mod-rectifiers-and-transistors, key
 * [2,0,0,4,1]); 7.4 'Logic Gates Previewed' (mod-logic-gates-previewed,
 * key [3,1,1,2,4]); 7.5 'Three Configurations of a Transistor'
 * (mod-three-configurations-of-a-transistor, key [0,2,3,4,0]); 7.6
 * 'Current Gains in a Transistor' (mod-current-gains-in-a-transistor,
 * key [0,3,2,1,1]); 7.7 'Special Purpose Diodes'
 * (mod-special-purpose-diodes, key [4,1,3,4,2]).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise is OUR OWN; the standard semiconductor register and the
 * CODATA constants are cited facts (provenance: codata-2018,
 * openstax-up3-semiconductors, jee-main-2026-syllabus,
 * neet-2026-syllabus, dld-gate-census-ic-families, mod-ch07-ground).
 */
"""

footer = """
export const chapter7: Chapter = {
  number: 7,
  slug: 'semiconductor-devices',
  title: 'Semiconductor Devices',
  summary:
    'Intrinsic and extrinsic semiconductors by doping; the p-n junction\\u2019s barrier and bias arithmetic; the diode as rectifier; the transistor\\u2019s action and characteristic curves at school depth; and the logic-gate register previewed for the CS shelf\\u2019s digital-logic book.',
  status: 'complete',
  lessons: [lessonMod7A, lessonMod7B, lessonMod7C, lessonMod7D, lessonMod7E, lessonMod7F, lessonMod7G],
}

"""

ch07_src = HEADER + lessons_glued + "\n" + footer
WRITE(CH07, ch07_src)
print(f"JOB 1: {CH07} written ({len(ch07_src)} chars)")

# --------------------------------------------------------------------
# JOB 2 — swap book.ts
# --------------------------------------------------------------------
book = READ(BOOK)

if "from './ch-07'" not in book:
    book = book.replace(
        "import { lessonMod6A, lessonMod6B, lessonMod6C, lessonMod6D, lessonMod6E } from './ch-06'",
        "import { lessonMod6A, lessonMod6B, lessonMod6C, lessonMod6D, lessonMod6E } from './ch-06'\nimport { lessonMod7A, lessonMod7B, lessonMod7C, lessonMod7D, lessonMod7E, lessonMod7F, lessonMod7G } from './ch-07'",
    )

planned_pat = re.compile(
    r"\{\n    number: 7,\n    slug: 'semiconductor-devices',.*?\n  \},\n",
    re.S,
)
m = planned_pat.search(book)
if not m:
    raise SystemExit("JOB 2 FAILED: the planned ch.7 object not found in book.ts")
chapter7_obj = """{
    number: 7,
    slug: 'semiconductor-devices',
    title: 'Semiconductor Devices',
    summary:
      'Intrinsic and extrinsic semiconductors by doping; the p-n junction\\u2019s barrier and bias arithmetic; the diode as rectifier; the transistor\\u2019s action and characteristic curves at school depth; and the logic-gate register previewed for the CS shelf\\u2019s digital-logic book.',
    status: 'complete',
    lessons: [lessonMod7A, lessonMod7B, lessonMod7C, lessonMod7D, lessonMod7E, lessonMod7F, lessonMod7G],
  },
"""
book = book[: m.start()] + chapter7_obj + book[m.end():]

# refresh the STATUS header
old_status = """ * STATUS: IN-PROGRESS (exam-gap lane RUN 66, 2027-01-02) — ch.1 'The Quantum
 * Crisis' COMPLETE (4/4, RUN 8), ch.2 'Photons and the Photoelectric Effect'
 * COMPLETE (4/4, RUN 27), ch.3 'Atomic Models and Hydrogen's Spectra'
 * COMPLETE (4/4, RUN 39), ch.4 'X-Rays and the Compton Craft' COMPLETE
 * (6/6, RUN 52), ch.5 'Matter Waves and Uncertainty' COMPLETE (4/4,
 * RUN 65) and ch.6 'The Nucleus at First Pass' COMPLETE (5/5, RUN 66 —
 * the slot-9 physics visit continued under the v9.11 whole-book cadence:
 * the Z·A·N arithmetic, the mass-defect ledger with the Ni-62 peak named,
 * radioactivity's law with the dating and curie registers, fission and
 * fusion priced with their energy honesty, and the constant-density
 * geometry, 35,559 chapter words on the pinned register). Chapters 7-8
 * planned. Lesson ids use the `mod-` prefix (verified unused across all
 * existing lesson ids)."""
new_status = """ * STATUS: IN-PROGRESS (exam-gap lane RUN 67, 2027-01-02) — ch.1 'The Quantum
 * Crisis' COMPLETE (4/4, RUN 8), ch.2 'Photons and the Photoelectric Effect'
 * COMPLETE (4/4, RUN 27), ch.3 'Atomic Models and Hydrogen's Spectra'
 * COMPLETE (4/4, RUN 39), ch.4 'X-Rays and the Compton Craft' COMPLETE
 * (6/6, RUN 52), ch.5 'Matter Waves and Uncertainty' COMPLETE (4/4,
 * RUN 65), ch.6 'The Nucleus at First Pass' COMPLETE (5/5, RUN 66) and
 * ch.7 'Semiconductor Devices' COMPLETE (7/7, RUN 67 — the slot-9 physics
 * visit continued under the v9.11 whole-book cadence: the doping ledgers,
 * the junction barrier and width registers, the diode equation priced,
 * the rectifier craft, the logic-gate census with the digital-logic
 * cross-reference, the three configurations and the current-gain ledgers,
 * and the special-diode family, 51,000+ chapter words on the pinned
 * register). Chapter 8 planned. Lesson ids use the `mod-` prefix
 * (verified unused across all existing lesson ids)."""
if old_status not in book and new_status not in book:
    raise SystemExit("JOB 2 FAILED: the STATUS header block not found in book.ts")
if old_status in book:
    book = book.replace(old_status, new_status)
else:
    print("JOB 2: STATUS header already refreshed (idempotent re-run)")

WRITE(BOOK, book)
print(f"JOB 2: {BOOK} swapped (planned ch.7 -> shipped lessons, STATUS refreshed)")

# --------------------------------------------------------------------
# JOB 3 — TOUCH every written file
# --------------------------------------------------------------------
for i in range(1, 8):
    os.utime(os.path.join(MOD, f"ch-0{i}.ts"))
os.utime(BOOK)
print("JOB 3: files TOUCHED")
print("ASSEMBLY COMPLETE")
