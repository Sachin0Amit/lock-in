#!/usr/bin/env python3
"""assemble_mod5.py — the EXAM-GAP LANE RUN 65 assembler for the LockIn Library.

CLOSES MODERN PHYSICS (Physics shelf, book #9) chapter 5
'Matter Waves and Uncertainty' COMPLETE: builds ch-05.ts from the four
wip parts (census: mod5A 7,743w, mod5B 6,313w, mod5C 8,516w, mod5D 6,407w;
pin_check_mod5.py 131/131 GREEN pre-prose; v-mod5A 77/0, v-mod5B 68/0,
v-mod5C 80/0, v-mod5D 40/0; check_mod5A..D.ts ALL CLEAN — seats A and C
landed whole on wave 1/2, seats B and D died empty twice and the
orchestrator completed them on their staged engines per the run-56..64
empty-twice ladder), swaps book.ts's planned ch.5 object for the shipped
lessons, refreshes the book STATUS header, and fixes the ch.5
plannedLessons stray control character (\\u0008 in 'Butterfly Hunting with
Heisenberg' — the label retires with the assembly).

  JOB 1  build src/.../physics/modern-physics/ch-05.ts (four lessons + chapter export)
  JOB 2  swap book.ts planned ch.5 -> complete + refresh the STATUS header
  JOB 3  TOUCH every written file after assembly (the mtime law)

Run:  cd /home/z/my-project && python3 scripts/assemble_mod5.py
"""
import os
import re

ROOT = "/home/z/my-project"
MOD = os.path.join(ROOT, "src/data/library/books/physics/modern-physics")
WIP = os.path.join(ROOT, "docs/research/mod-ch05-wip")
CH05 = os.path.join(MOD, "ch-05.ts")
BOOK = os.path.join(MOD, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-mod5A.ts", "part-mod5B.ts", "part-mod5C.ts", "part-mod5D.ts"]
LESSONS = ["lessonMod5A", "lessonMod5B", "lessonMod5C", "lessonMod5D"]

# --------------------------------------------------------------------
# JOB 1 — build ch-05.ts
# --------------------------------------------------------------------
bodies = []
for part in PARTS:
    src = READ(os.path.join(WIP, part))
    src = re.sub(r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n", "", src, count=1, flags=re.M)
    bodies.append(src.strip())

lessons_glued = "\n\n/* ==================================================================\n".join(bodies)

HEADER = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Modern Physics - chapter 5 "Matter Waves and Uncertainty"
 * (whole-chapter 4-of-4: EXAM-GAP LANE RUN 65, 2027-01-02 - the ALL-SUBJECTS
 * rotation slot 9's physics visit under the v9.11 whole-book cadence; the
 * lane's own book advances from ch.4, RUN 52). Seats A (5.1) and C (5.3)
 * landed whole; seats B (5.2) and D (5.4) died empty twice and the
 * orchestrator completed them on their staged engines (v-mod5B 68/0,
 * v-mod5D 40/0 GREEN) per the run-56..64 empty-twice ladder. Every number
 * pinned by pin_check_mod5.py (131/131 GREEN pre-prose): the CODATA-2018
 * register (hbar = 1.0545718176e-34 J.s, hbar/2 = h/4pi = 5.2728591e-35,
 * hc = 1239.841984 eV.nm, m_e c^2 = 510998.950 eV, a0 = 5.29177210903e-11 m,
 * Ry = 13.605693 eV); the de Broglie register (lambda(1 V) = 12.264260
 * Angstrom - the textbook 12.27 rounding named; 10 V 3.878299, 54 V
 * 1.668954, 100 V 1.226426, 150 V 1.001373, 1000 V 0.387830; lambda = 1 A
 * at 150.412 V; proton 0.286211 A at 1 V via sqrt(mp/me) = 42.850352;
 * thermal 300 K: neutron 1.778856, electron 76.2765, He 0.892977
 * Angstrom; dust 6.62607015e-25 m; the Bohr wave count lambda_1 =
 * 3.324918 A = 2 pi a0 identity 1e-8; u = c^2/v = 4.108236e10 m/s,
 * u/c = 137.03599 = 1/alpha; kick ratios 0.2453 percent at 500 nm and
 * 122.656x at 10 pm); the Davisson-Germer register (predicted 1.668954 vs
 * Bragg 2 x 0.91 x sin 65 = 1.649480 Angstrom, honest 1.16 percent; the
 * 44 V empty curve; onset 45.408 V; no second order sin = 1.833887 > 1;
 * the 47.050 vs 50 model-geometry gap NAMED; EM relativistic 3.70144 pm
 * at 100 kV via pc = 334.957 keV; Nobel 1937; Stern He-LiF 1930); the
 * uncertainty register (electron in an atom 0.952496 eV; nucleon in a
 * nucleus 51.875 keV; electron in a nucleus 95.250 MeV - the
 * impossibility; the hydrogen estimate 13.605693 eV = Ry EXACTLY, rel dev
 * 9.0436e-9; linewidth df = 7.957747e6 Hz at tau = 1e-8 s; slit
 * a.delta-p_x = h exactly); the thought-experiment register (the
 * gamma-ray microscope product h/2 = 3.3130351e-34 J.s EXACTLY at every
 * (lambda, alpha): 10 pm/60 deg -> d = 5.773503e-12 m, delta-p_x =
 * 5.738336e-23; the trade invariance at 1 pm; the alpha dial 30/90 deg;
 * Jönsson 1961, Tonomura 1989, Solvay 1927, Heisenberg age 25).
 * Lessons: 5.1 'de Broglie's Matter Waves' (mod-de-broglie-matter-waves,
 * 7,743w, key [2,4,1,3,3]); 5.2 'Davisson-Germer: The Electron Diffracts'
 * (mod-davisson-germer, 6,313w, key [2,1,2,4,0]); 5.3 'The Uncertainty
 * Pair' (mod-uncertainty-pair, 8,516w, key [4,4,0,2,3]); 5.4 'Thought
 * Experiments Priced' (mod-thought-experiments, 6,407w, key [1,3,2,0,0]).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise is OUR OWN; the OpenStax UP3 matter-waves ground is absorbed,
 * not copied (provenance: codata-2018, de-broglie-1926-nobel,
 * davisson-germer-1927, heisenberg-1927, openstax-up3-matter-waves,
 * jee-main-2026-syllabus, neet-2026-syllabus, mod-ch05-ground).
 */
"""

footer = """
export const chapter5: Chapter = {
  number: 5,
  slug: 'matter-waves-and-uncertainty',
  title: 'Matter Waves and Uncertainty',
  summary:
    'de Broglie\\u2019s hypothesis and the wavelength arithmetic; Davisson-Germer as the electron-diffraction vindication; the Heisenberg pair of uncertainty relations read honestly \\u2014 not as measurement noise but as nature\\u2019s grammar; and the thought-experiments priced.',
  status: 'complete',
  lessons: [lessonMod5A, lessonMod5B, lessonMod5C, lessonMod5D],
}

"""

ch05_src = HEADER + lessons_glued + "\n" + footer
WRITE(CH05, ch05_src)
print(f"JOB 1: {CH05} written ({len(ch05_src)} chars)")

# --------------------------------------------------------------------
# JOB 2 — swap book.ts
# --------------------------------------------------------------------
book = READ(BOOK)

if "from './ch-05'" not in book:
    book = book.replace(
        "import { lessonMod4A, lessonMod4B, lessonMod4C, lessonMod4D, lessonMod4E, lessonMod4F } from './ch-04'",
        "import { lessonMod4A, lessonMod4B, lessonMod4C, lessonMod4D, lessonMod4E, lessonMod4F } from './ch-04'\nimport { lessonMod5A, lessonMod5B, lessonMod5C, lessonMod5D } from './ch-05'",
    )

planned_pat = re.compile(
    r"\{\n    number: 5,\n    slug: 'matter-waves-and-uncertainty',.*?\n  \},\n",
    re.S,
)
m = planned_pat.search(book)
if not m:
    raise SystemExit("JOB 2 FAILED: the planned ch.5 object not found in book.ts")
chapter5_obj = """{
    number: 5,
    slug: 'matter-waves-and-uncertainty',
    title: 'Matter Waves and Uncertainty',
    summary:
      'de Broglie\\u2019s hypothesis and the wavelength arithmetic; Davisson-Germer as the electron-diffraction vindication; the Heisenberg pair of uncertainty relations read honestly \\u2014 not as measurement noise but as nature\\u2019s grammar; and the thought-experiments priced.',
    status: 'complete',
    lessons: [lessonMod5A, lessonMod5B, lessonMod5C, lessonMod5D],
  },
"""
book = book[: m.start()] + chapter5_obj + book[m.end():]

# refresh the STATUS header
old_status = """ * STATUS: IN-PROGRESS (exam-gap lane RUN 52, 2026-12-26) — ch.1 'The Quantum
 * Crisis' COMPLETE (4/4, RUN 8), ch.2 'Photons and the Photoelectric Effect'
 * COMPLETE (4/4, RUN 27), ch.3 'Atomic Models and Hydrogen's Spectra'
 * COMPLETE (4/4, RUN 39) and ch.4 'X-Rays and the Compton Craft' COMPLETE
 * (6/6, RUN 52 — the slot-9 physics visit: the production register, the
 * Duane-Hunt limit, the characteristic-line craft, the Compton kinematics,
 * the Coolidge tube and the Moseley ordering, 47,735 chapter words on the
 * pinned register). Chapters 5-8 planned. Lesson ids use the `mod-` prefix
 * (verified unused across all existing lesson ids)."""
new_status = """ * STATUS: IN-PROGRESS (exam-gap lane RUN 65, 2027-01-02) — ch.1 'The Quantum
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
if old_status not in book and new_status not in book:
    raise SystemExit("JOB 2 FAILED: the STATUS header block not found in book.ts")
if old_status in book:
    book = book.replace(old_status, new_status)
else:
    print("JOB 2: STATUS header already refreshed (idempotent re-run)")

WRITE(BOOK, book)
print(f"JOB 2: {BOOK} swapped (planned ch.5 -> shipped lessons, STATUS refreshed)")

# --------------------------------------------------------------------
# JOB 3 — TOUCH every written file
# --------------------------------------------------------------------
for p in (CH05, BOOK, os.path.join(MOD, "ch-01.ts"), os.path.join(MOD, "ch-02.ts"), os.path.join(MOD, "ch-03.ts"), os.path.join(MOD, "ch-04.ts")):
    os.utime(p)
print("JOB 3: files TOUCHED")
print("ASSEMBLY COMPLETE")
