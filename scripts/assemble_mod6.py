#!/usr/bin/env python3
"""assemble_mod6.py — the EXAM-GAP LANE RUN 66 assembler for the LockIn Library.

CLOSES MODERN PHYSICS (Physics shelf, book #9) chapter 6
'The Nucleus at First Pass' COMPLETE: builds ch-06.ts from the five
wip parts (pin_check_mod6.py 188/188 GREEN pre-prose; engines v-mod6A
93/0, v-mod6B 61/0, v-mod6C 64/0, v-mod6D 81/0, v-mod6E 66/0 — seats
B/C/D/E landed whole on wave 1, seat A died empty once and landed whole
on the smaller-spec retry per the run-56..65 empty-twice ladder), swaps
book.ts's planned ch.6 object for the shipped lessons, and refreshes the
book STATUS header.

  JOB 1  build src/.../physics/modern-physics/ch-06.ts (five lessons + chapter export)
  JOB 2  swap book.ts planned ch.6 -> complete + refresh the STATUS header
  JOB 3  TOUCH every written file after assembly (the mtime law)

Run:  cd /home/z/my-project && python3 scripts/assemble_mod6.py
"""
import os
import re

ROOT = "/home/z/my-project"
MOD = os.path.join(ROOT, "src/data/library/books/physics/modern-physics")
WIP = os.path.join(ROOT, "docs/research/mod-ch06-wip")
CH06 = os.path.join(MOD, "ch-06.ts")
BOOK = os.path.join(MOD, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-mod6A.ts", "part-mod6B.ts", "part-mod6C.ts", "part-mod6D.ts", "part-mod6E.ts"]
LESSONS = ["lessonMod6A", "lessonMod6B", "lessonMod6C", "lessonMod6D", "lessonMod6E"]

# --------------------------------------------------------------------
# JOB 1 — build ch-06.ts
# --------------------------------------------------------------------
bodies = []
for part in PARTS:
    src = READ(os.path.join(WIP, part))
    src = re.sub(r"^import type \{[^}]*\} from ['\"]\.\./\.\./\.\./src/data/library/types['\"]\n", "", src, count=1, flags=re.M)
    bodies.append(src.strip())

lessons_glued = "\n\n/* ==================================================================\n".join(bodies)

HEADER = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Modern Physics - chapter 6 "The Nucleus at First Pass"
 * (whole-chapter 5-of-5: EXAM-GAP LANE RUN 66, 2027-01-02 - the ALL-SUBJECTS
 * rotation slot 9's physics visit continued under the v9.11 whole-book
 * cadence; the lane's own book advances from ch.5, RUN 65). Seats B (6.2),
 * C (6.3), D (6.4) and E (6.5) landed whole on wave 1; seat A (6.1) died
 * empty once and landed whole on the smaller-spec retry per the run-56..65
 * empty-twice ladder. Every number pinned by pin_check_mod6.py (188/188
 * GREEN pre-prose) from CODATA-2018 + the AME2020 atomic-mass register
 * (1 u = 931.49410242 MeV; mH-1 atom 1.007825031898 u; neutron
 * 1.00866491595 u; the Fe-56 ledger 26 mH + 30 mn = 56.463399 u vs
 * 55.93493633 u, delta = 0.528462 u): the binding ledger (deuteron
 * 2.224566 MeV, 1.112283 per nucleon; He-4 28.2956 MeV, 7.0739 per
 * nucleon; C-12 92.1617, N-14 104.6598, O-16 127.6193; Fe-56 492.2537,
 * 8.7904 per nucleon; Fe-58 8.7923; Ni-62 545.2612, 8.7946 per nucleon -
 * the TRUE peak, +0.0042 over Fe-56; U-238 1801.69 MeV, 7.5701 per
 * nucleon; Ra-226 7.6625); the radioactivity register (Ra-226 lambda
 * 1.37278e-11 per s at 1600 y, 1 g -> 3.65658e10 Bq vs Ci 3.7e10, the
 * -1.1749 percent gap named; C-14 lambda 3.83330e-12 per s at 5730 y,
 * pure C-14 1.64939e11 Bq/g, living-carbon engine 0.23078 Bq/g vs the
 * 0.226 standard, the -2.077 percent gap named, ages 5730/11460/5752.9/
 * 22920 y; I-131 lambda 9.99668e-7 at 8.0252 d, 24 d -> 0.12582, 48 d ->
 * 0.01583; Co-60 4.16673e-9 at 5.2714 y; U-238 4.91589e-18 at 4.468e9 y;
 * U-235 3.11996e-17 at 7.04e8 y, ratio 6.3432; the ladder
 * 0.5/0.25/0.125/0.0625; e^-1 = 0.36787944); the fission ledger (the
 * Ba-141/Kr-92 channel delta 0.18603287 u -> PROMPT 173.2927 MeV, the
 * ~170 MeV WNA register, the ~26.7 MeV cascade carry, the canonical
 * ~200 MeV total = 3.204353268e-11 J, 0.734293 per nucleon; 1 g ->
 * 2.562123e21 fissions -> 8.21066e10 J = 82.1 TJ/kg = 22807.4 kWh =
 * 2736.89 kg of coal at 30 MJ/kg; 2.43 prompt neutrons; the 0.66 percent
 * delayed fraction); the fusion ledger (4 H -> He-4: delta 0.0286968735 u
 * -> 26.7309 MeV, 6.6827 per nucleon; D-T 17.5886 MeV, 3.5177 per
 * nucleon; 9.1016x over fission; the Sun 4.27925e9 kg/s, 10.309 Gyr; the
 * D-T barrier 0.444126 MeV at 3.24258 fm vs solar kT 1.35387 keV, the
 * 0.003049 tunneling honesty; NIF 2022 gain 3.15/2.05 = 1.5366); the
 * size ledger (R = 1.2 A^(1/3) fm: 27 -> 3.6 exactly, 56 -> 4.59103,
 * 208 -> 7.10999, 238 -> 7.43659; density 2.29412e17 kg/m^3
 * A-independent, the teaspoon 1.14706e12 kg, 2.02304e13 x lead; the 1911
 * bound 41.3626 fm, 5.9244x the true Au radius; hbar-c = 197.3269804
 * MeV.fm, the 200-MeV electron probe 0.986635 fm).
 * Lessons: 6.1 'Nuclear Arithmetic' (mod-nuclear-arithmetic, 6,544w, key
 * [3,4,0,3,1]); 6.2 'The Mass Defect' (mod-mass-defect, 6,896w, key
 * [4,2,3,1,3]); 6.3 'Radioactivity's Law' (mod-radioactivity-law, 6,746w,
 * key [3,0,4,4,2]); 6.4 'Fission and Fusion Previewed'
 * (mod-fission-fusion-previewed, 8,091w, key [3,2,1,4,1]); 6.5 'Size of
 * Nuclei' (mod-size-of-nuclei, 7,282w, key [2,1,4,0,2]).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise is OUR OWN; the AME2020 register, the CODATA constants and the
 * WNA registers are cited facts (provenance: codata-2018,
 * ame2020-atomic-masses, wna-physics-of-nuclear-energy,
 * openstax-up3-matter-waves, jee-main-2026-syllabus, neet-2026-syllabus,
 * mod-ch06-ground).
 */
"""

footer = """
export const chapter6: Chapter = {
  number: 6,
  slug: 'nucleus-first-pass',
  title: 'The Nucleus at First Pass',
  summary:
    'The nuclear size, density and binding-energy arithmetic; the mass defect ledger; radioactivity\\u2019s law with the half-life craft and the dating register; and fission and fusion previewed with their energy honesty \\u2014 the nuclear book\\u2019s doorway.',
  status: 'complete',
  lessons: [lessonMod6A, lessonMod6B, lessonMod6C, lessonMod6D, lessonMod6E],
}

"""

ch06_src = HEADER + lessons_glued + "\n" + footer
WRITE(CH06, ch06_src)
print(f"JOB 1: {CH06} written ({len(ch06_src)} chars)")

# --------------------------------------------------------------------
# JOB 2 — swap book.ts
# --------------------------------------------------------------------
book = READ(BOOK)

if "from './ch-06'" not in book:
    book = book.replace(
        "import { lessonMod5A, lessonMod5B, lessonMod5C, lessonMod5D } from './ch-05'",
        "import { lessonMod5A, lessonMod5B, lessonMod5C, lessonMod5D } from './ch-05'\nimport { lessonMod6A, lessonMod6B, lessonMod6C, lessonMod6D, lessonMod6E } from './ch-06'",
    )

planned_pat = re.compile(
    r"\{\n    number: 6,\n    slug: 'nucleus-first-pass',.*?\n  \},\n",
    re.S,
)
m = planned_pat.search(book)
if not m:
    raise SystemExit("JOB 2 FAILED: the planned ch.6 object not found in book.ts")
chapter6_obj = """{
    number: 6,
    slug: 'nucleus-first-pass',
    title: 'The Nucleus at First Pass',
    summary:
      'The nuclear size, density and binding-energy arithmetic; the mass defect ledger; radioactivity\\u2019s law with the half-life craft and the dating register; and fission and fusion previewed with their energy honesty \\u2014 the nuclear book\\u2019s doorway.',
    status: 'complete',
    lessons: [lessonMod6A, lessonMod6B, lessonMod6C, lessonMod6D, lessonMod6E],
  },
"""
book = book[: m.start()] + chapter6_obj + book[m.end():]

# refresh the STATUS header
old_status = """ * STATUS: IN-PROGRESS (exam-gap lane RUN 65, 2027-01-02) — ch.1 'The Quantum
 * Crisis' COMPLETE (4/4, RUN 8), ch.2 'Photons and the Photoelectric Effect'
 * COMPLETE (4/4, RUN 27), ch.3 'Atomic Models and Hydrogen's Spectra'
 * COMPLETE (4/4, RUN 39), ch.4 'X-Rays and the Compton Craft' COMPLETE
 * (6/6, RUN 52) and ch.5 'Matter Waves and Uncertainty' COMPLETE (4/4,
 * RUN 65 — the slot-9 physics visit under the v9.11 whole-book cadence:
 * the de Broglie arithmetic, the Davisson-Germer vindication, the
 * uncertainty pair landing the hydrogen ground state exactly, and the
 * thought experiments priced, 28,979 chapter words on the pinned register).
 * Chapters 6-8 planned. Lesson ids use the `mod-` prefix (verified unused
 * across all existing lesson ids)."""
new_status = """ * STATUS: IN-PROGRESS (exam-gap lane RUN 66, 2027-01-02) — ch.1 'The Quantum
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
if old_status not in book and new_status not in book:
    raise SystemExit("JOB 2 FAILED: the STATUS header block not found in book.ts")
if old_status in book:
    book = book.replace(old_status, new_status)
else:
    print("JOB 2: STATUS header already refreshed (idempotent re-run)")

WRITE(BOOK, book)
print(f"JOB 2: {BOOK} swapped (planned ch.6 -> shipped lessons, STATUS refreshed)")

# --------------------------------------------------------------------
# JOB 3 — TOUCH every written file
# --------------------------------------------------------------------
for p in (CH06, BOOK, os.path.join(MOD, "ch-01.ts"), os.path.join(MOD, "ch-02.ts"), os.path.join(MOD, "ch-03.ts"), os.path.join(MOD, "ch-04.ts"), os.path.join(MOD, "ch-05.ts")):
    os.utime(p)
print("JOB 3: files TOUCHED")
print("ASSEMBLY COMPLETE")
