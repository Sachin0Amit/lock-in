#!/usr/bin/env python3
"""assemble_mod4.py — the EXAM-GAP LANE RUN 52 assembler for the LockIn Library.

CLOSES MODERN PHYSICS (Physics shelf, book #9) chapter 4
'X-Rays and the Compton Craft' COMPLETE: builds ch-04.ts from the six
wip parts (census green: mod4A 8,042w, mod4B 7,575w, mod4C 8,742w,
mod4D 7,118w, mod4E 7,908w, mod4F 8,350w = 47,735 chapter words;
pin_check_mod4.py 157/157 GREEN pre-prose; check_mod4A..F.ts census ALL
CLEAN), swaps book.ts's planned ch.4 object for the shipped lessons, and
refreshes the book STATUS header.
(The assemble_mod3.py pattern, RUN 39 — with the corrupted splice line fixed.)

  JOB 1  build src/.../physics/modern-physics/ch-04.ts
         (six lessons + the chapter export)
  JOB 2  swap book.ts planned ch.4 -> complete + refresh the STATUS header
  JOB 3  TOUCH every written file after assembly (the mtime law)

Run:  cd /home/z/my-project && python3 scripts/assemble_mod4.py
"""

import os
import re

ROOT = "/home/z/my-project"
MOD = os.path.join(ROOT, "src/data/library/books/physics/modern-physics")
WIP = os.path.join(ROOT, "docs/research/mod-ch04-wip")
CH04 = os.path.join(MOD, "ch-04.ts")
BOOK = os.path.join(MOD, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-mod4A.ts", "part-mod4B.ts", "part-mod4C.ts", "part-mod4D.ts", "part-mod4E.ts", "part-mod4F.ts"]
LESSONS = ["lessonMod4A", "lessonMod4B", "lessonMod4C", "lessonMod4D", "lessonMod4E", "lessonMod4F"]

# --------------------------------------------------------------------
# JOB 1 — build ch-04.ts
# --------------------------------------------------------------------
bodies = []
for part in PARTS:
    src = READ(os.path.join(WIP, part))
    # strip the type-only import line (ch-04.ts imports it in the header)
    src = re.sub(r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n", "", src, count=1, flags=re.M)
    bodies.append(src.strip())

lessons_glued = "\n\n/* ==================================================================\n".join(
    b for b in bodies
)

HEADER = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Modern Physics - chapter 4 "X-Rays and the Compton Craft"
 * (whole-chapter 6-of-6: EXAM-GAP LANE RUN 52, 2026-12-26 - the ALL-SUBJECTS
 * rotation slot 9's physics visit; the lane's own book advances from ch.3,
 * RUN 39). The wave law rode honestly: seats A/B/F landed whole on wave 1,
 * seats C/D/E died EMPTY twice each and were relaunched smaller (the
 * amendment-5 ladder) - wave 2 landed all three whole. Every number pinned
 * by pin_check_mod4.py (157/157 GREEN pre-prose, grown add-only by the
 * seats' S1B/S6F sections): the CODATA-2018 register (hc = 1239.841984
 * eV.nm, lambda_C = 2.42631023867 pm, m_e c^2 = 510.998950 keV,
 * R_inf.c = 3.289841960e15 Hz, Ry = 13.605693 eV); the Duane-Hunt register
 * (lambda_min: 25 kV 49.59 pm, 30 kV 41.33, 40 kV 31.00, 50 kV 24.80,
 * 60 kV 20.66, 87 kV 14.25, 100 kV 12.40, 150 kV 8.27; f_max(50 kV) =
 * 1.208995e19 Hz; h recovered from 24.80 pm at 50.0 kV, dev 1.274e-4); the
 * bremsstrahlung split ledger (20/15/10 keV -> 61.99/82.66/123.98 pm,
 * 24+16 of 40 keV -> 51.66/77.49 pm); the characteristic-line model
 * (E_K-alpha = (3/4).13.6057.(Z-1)^2 eV: Cu 8.0001 vs 8.0478 keV measured,
 * Mo 17.1534 vs 17.4454, lambda model Cu 0.154977 vs 0.15406 nm, Mo
 * 0.072279 vs 0.07107, Ag 0.057421 vs 0.05608, Fe 0.194404 vs 0.193604,
 * W 0.0228 vs 0.0209 - the honest +0.6/+1.7/+2.4/+9 percent deviations
 * named; Moseley slope a = 4.96727e7 Hz^1/2, back-solved sigma Cu 0.917 /
 * Mo 0.653, W K-beta 67.244 keV ratio 1.1336, W L-alpha model 0.147921 vs
 * 0.14764 nm, K-edge thresholds Mo 17.5 kV / W 69.5 kV); the Compton
 * kinematics register (delta-lambda at 0/30/60/90/120/180 deg = 0/0.325/
 * 1.213/2.426/3.639/4.853 pm; 71 pm photon 17.4626 keV at 90 deg -> 73.4263
 * pm, E' 16.8856, T_e 0.5770 keV; 662 keV at 90 deg -> 288.39 + 373.61,
 * at 180 deg -> 184.35 + 477.65, eps 1.2955; 500 nm fraction 9.7e-6;
 * p(71 pm) = 9.33e-24 kg.m/s); the Coolidge-tube register (efficiency
 * f = 1e-9.Z.V: W/100 kV 0.74 pct, 87 kV x 100 mA -> 8700 W -> 56.011 +
 * 8643.99 W, 60 kV x 5 mA -> 300 W -> 1.33 + 298.67 W; rotating anode
 * 3000 rpm -> 23.562 m/s, 9000 rpm -> 70.686 m/s; photon rate 2.8087e14 /s;
 * Bragg NaCl d = 0.282 nm, Cu K-alpha theta1 15.852 deg, theta2 33.120 deg);
 * the Moseley ordering register (gap predictions Tc Z=43 0.068879 nm,
 * Hf Z=72 0.024103, Re Z=75 0.022188; Ar 18 / K 19, Co 27 / Ni 28
 * corrections; Hf 1923 Bohr's lab; Gallipoli 1915, age 27; XRF
 * fingerprints Cu 8.05 / Mo 17.48 / Ag 22.16 / W 59.32 keV).
 * Lessons: 4.1 'Production Register' (mod-production-register, 8,042w,
 * key [0,4,4,1,2]); 4.2 'The Continuous Limit' (mod-the-continuous-limit,
 * 7,575w, key [4,0,3,2,0]); 4.3 'Characteristic Lines'
 * (mod-characteristic-lines, 8,742w, key [3,0,3,1,4]); 4.4 'Compton
 * Kinematics' (mod-compton-kinematics, 7,118w, key [4,3,0,1,4]); 4.5
 * 'Production of X-Rays (Coolidge's Tube)' (mod-coolidge-tube, 7,908w,
 * key [0,3,0,4,2]); 4.6 'X Rays and the Ordering of the Elements'
 * (mod-ordering-elements, 8,350w, key [1,0,2,2,4]) - 47,735 words.
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise is OUR OWN; the OpenStax UP3 6.3 / hyperphysics / Duane-Hunt
 * ground is absorbed, not copied (provenance: codata-2018, compton-1923,
 * duane-hunt-law, hyperphysics-moseley, moseley-1913, coolidge-1913,
 * openstax-up3-compton, jee-main-2026-syllabus, neet-2026-syllabus).
 */
"""

footer = """
export const chapter4: Chapter = {
  number: 4,
  slug: 'x-rays-and-compton',
  title: 'X-Rays and the Compton Craft',
  summary:
    'X-ray production by electron deceleration; the continuous spectrum\\u2019s Duane-Hunt limit derived from the photon energy ledger; characteristic lines named from the shell register; and the Compton effect\\u2019s kinematics worked as the photon\\u2019s particle-side proof.',
  status: 'complete',
  lessons: [lessonMod4A, lessonMod4B, lessonMod4C, lessonMod4D, lessonMod4E, lessonMod4F],
}

"""

ch04_src = HEADER + lessons_glued + "\n" + footer
WRITE(CH04, ch04_src)
print(f"JOB 1: {CH04} written ({len(ch04_src)} chars)")

# --------------------------------------------------------------------
# JOB 2 — swap book.ts
# --------------------------------------------------------------------
book = READ(BOOK)

# 2a. import the six lessons from ch-04
if "from './ch-04'" not in book:
    book = book.replace(
        "import { lessonMod3A, lessonMod3B, lessonMod3C, lessonMod3D } from './ch-03'",
        "import { lessonMod3A, lessonMod3B, lessonMod3C, lessonMod3D } from './ch-03'\nimport { lessonMod4A, lessonMod4B, lessonMod4C, lessonMod4D, lessonMod4E, lessonMod4F } from './ch-04'",
    )

# 2b. splice the shipped ch.4 object in place of the planned one
planned_pat = re.compile(
    r"\{\n    number: 4,\n    slug: 'x-rays-and-compton',.*?\n  \},\n",
    re.S,
)
m = planned_pat.search(book)
if not m:
    raise SystemExit("JOB 2 FAILED: the planned ch.4 object not found in book.ts")
chapter4_obj = """{
    number: 4,
    slug: 'x-rays-and-compton',
    title: 'X-Rays and the Compton Craft',
    summary:
      'X-ray production by electron deceleration; the continuous spectrum\\u2019s Duane-Hunt limit derived from the photon energy ledger; characteristic lines named from the shell register; and the Compton effect\\u2019s kinematics worked as the photon\\u2019s particle-side proof.',
    status: 'complete',
    lessons: [lessonMod4A, lessonMod4B, lessonMod4C, lessonMod4D, lessonMod4E, lessonMod4F],
  },
"""
book = book[: m.start()] + chapter4_obj + book[m.end():]

# 2c. refresh the STATUS header comment
old_status = """ * STATUS: IN-PROGRESS (exam-gap lane RUN 39, 2026-12-21) — ch.1 'The Quantum
 * Crisis' COMPLETE (4/4, RUN 8), ch.2 'Photons and the Photoelectric Effect'
 * COMPLETE (4/4, RUN 27, the slot-9 physics visit) and ch.3 'Atomic Models
 * and Hydrogen's Spectra' COMPLETE (4/4, RUN 39 — the slot-9 continuation:
 * Bohr's rescue, the energy-level arithmetic, the series census and the
 * model's limits, 26,335 chapter words on the pinned register). Chapters
 * 4-8 planned. Lesson ids use the `mod-` prefix (verified unused across
 * all existing lesson ids)."""
new_status = """ * STATUS: IN-PROGRESS (exam-gap lane RUN 52, 2026-12-26) — ch.1 'The Quantum
 * Crisis' COMPLETE (4/4, RUN 8), ch.2 'Photons and the Photoelectric Effect'
 * COMPLETE (4/4, RUN 27), ch.3 'Atomic Models and Hydrogen's Spectra'
 * COMPLETE (4/4, RUN 39) and ch.4 'X-Rays and the Compton Craft' COMPLETE
 * (6/6, RUN 52 — the slot-9 physics visit: the production register, the
 * Duane-Hunt limit, the characteristic-line craft, the Compton kinematics,
 * the Coolidge tube and the Moseley ordering, 47,735 chapter words on the
 * pinned register). Chapters 5-8 planned. Lesson ids use the `mod-` prefix
 * (verified unused across all existing lesson ids)."""
if old_status not in book:
    raise SystemExit("JOB 2 FAILED: the STATUS header block not found in book.ts")
book = book.replace(old_status, new_status)

WRITE(BOOK, book)
print(f"JOB 2: {BOOK} swapped (planned ch.4 -> shipped lessons, STATUS refreshed)")

# --------------------------------------------------------------------
# JOB 3 — TOUCH every written file
# --------------------------------------------------------------------
for p in (CH04, BOOK, os.path.join(MOD, "ch-01.ts"), os.path.join(MOD, "ch-02.ts"), os.path.join(MOD, "ch-03.ts")):
    os.utime(p)
print("JOB 3: files TOUCHED")
print("ASSEMBLY COMPLETE")
