#!/usr/bin/env python3
"""assemble_qchem3.py — the EXAM-GAP LANE RUN 40 assembler for the LockIn Library.

ADVANCES QUANTUM CHEMISTRY (Chemistry shelf, book #8) chapter 3 'The
Schrodinger Craft and the Model Systems' COMPLETE: builds ch-03.ts from the
six wip parts (census green: J 6,167w / K 6,068w / L 7,088w / M 8,633w /
N 6,203w / O 7,215w = 41,374 chapter words; pin_check_qchem3.py 266/266 GREEN
pre-prose; six seat engines J..O all green), swaps book.ts's planned ch.3
object for the shipped chapter3, and refreshes the book STATUS header.
(The assemble_qchem2.py pattern, RUN 28.)

  JOB 1  build src/.../chemistry/quantum-chemistry/ch-03.ts
         (six lessons + the chapter export)
  JOB 2  swap book.ts planned ch.3 -> shipped ch.3 + refresh the STATUS header
  JOB 3  TOUCH every written file after assembly (the mtime law)

Run:  cd /home/z/my-project && python3 scripts/assemble_qchem3.py
"""

import os
import re

ROOT = "/home/z/my-project"
QC = os.path.join(ROOT, "src/data/library/books/chemistry/quantum-chemistry")
WIP = os.path.join(ROOT, "docs/research/qchem-ch03-wip")
CH03 = os.path.join(QC, "ch-03.ts")
BOOK = os.path.join(QC, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = [
    "part-qchem301.ts",
    "part-qchem302.ts",
    "part-qchem303.ts",
    "part-qchem304.ts",
    "part-qchem305.ts",
    "part-qchem306.ts",
]

# --------------------------------------------------------------------
# JOB 1 — build ch-03.ts
# --------------------------------------------------------------------
bodies = []
for part in PARTS:
    src = READ(os.path.join(WIP, part))
    # strip any type-only import line (the assembled header owns the import)
    src = re.sub(r"^import type \{[^}]*\} from '[^']*'\n", "", src, count=1, flags=re.M)
    bodies.append(src.strip())

lessons_glued = "\n\n".join(bodies)

HEADER = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Quantum Chemistry — chapter 3 "The Schrodinger Craft and the Model
 * Systems" (whole-chapter 6-of-6: EXAM-GAP LANE RUN 40, 2026-12-21 — the
 * ALL-SUBJECTS rotation slot 10's chemistry visit; the STATE-time
 * chemistry-lane collision check was NEGATIVE — the chemistry lane rides
 * physical-chemistry ch.9 per its RUN 26 pointer). Six seats J/K/L/M/N/O
 * with disjoint prefixed helpers (qchemJ..qchemO, cJ..cO); seat L's
 * exercises + K's riders and O's third window completed by the
 * orchestrator on the staged remains (the run-39 precedent).
 *
 * THE PIN REGISTER: docs/research/qchem-ch03-wip/pin_check_qchem3.py
 * (266/266 GREEN, run BEFORE any prose). Pinned census this chapter:
 * the box ladder E1 = 0.376030 eV at L = 1 nm with the 1D/2D/3D
 * degeneracy censuses (2D sums 2..50; 3D sums 3..38 incl. the accidental
 * 27->4 and 38->9) and the finite-well penetration 0.195 nm; the
 * conjugation census (the (N+1) dye law, butadiene L_eff 5.736 A,
 * hexatriene 7.284, octatetraene 8.736, beta-carotene 17.74 vs geometric
 * 29.34 with the naive-box honesty 1234 nm, the cyanine predictions
 * 332/587/845/1102 nm); the HCl register (mu 0.979593 u, hbar-omega
 * 0.370831 eV, ZPE 17.89 kJ/mol, k = 517 N/m, amplitude 10.72 pm, the
 * Morse honesty D_e model 5.250 vs measured 4.618 eV, B~ 10.5934 cm-1 ->
 * r0 1.2746 A round trip, the 472.0/236.0 um comb, theta_rot 15.24 K vs
 * theta_vib 4303.7 K with J_max 3 and the v>=1 population 5.893e-07, the
 * DCl isotope register 5.4490/2145.12); the tunnelling craft (kappa
 * 1.0244e10 m^-1 at 4 eV, STM 7.78x per A, T = 2.8390e-04 for the 1 nm
 * barrier, the Gamow census G = 155.75/134.48/115.99 with the naive-ratio
 * honesty 1.689e17 vs 3.073e14, the NH3 double well 0.7933 cm-1 = 23.79
 * GHz at a 24.15 kJ/mol barrier, the 1197x clock ratio); the ring census
 * (E_ring 1.9448 eV, benzene 212.5 nm between the observed 203.5/254
 * bands, the cyclobutadiene open-shell honesty, [10] -> 323.0 nm and
 * [14] -> 452.3 nm); the hydrate register (sI 12.03 A / 46 H2O / 2+6
 * cages at 3.95/4.33 A, the spherical-box floors 0.6650/0.5534 cm-1 =
 * 0.00350 kT QUASICLASSICAL with the classical vdW lock at the 2.4 A
 * aperture, the hydration census 5.75 -> 6.04, the Seo 2003 shifts
 * -4.3/-6.7 ppm at a 1:3 area census, the USGS 170 v/v and MH21 2.6 MPa
 * registers). Constants: NIST CODATA-2018 (the 2019-SI exact set).
 * Quiz keys — J [4,3,1,2,2]; K [0,2,3,4,4]; L [1,1,4,4,0]; M [4,0,2,3,4];
 * N [2,3,0,2,4]; O [3,1,1,1,0] — pairwise distinct across the WHOLE book
 * (ch.1's five + ch.2's four included) and free against the LIVE shipped
 * bank (the repeat-digit census laws; the >=4-distinct-digit class is
 * exhausted at 720 tuples).
 * Official ground: the GATE CY 2026 quantum register (re-verified
 * verbatim at RUN 40 STATE: 'particle in 1D, 2D and 3D-box; applications.
 * Harmonic oscillator: harmonic and anharmonic potentials; hermite
 * polynomials. Rotational motion: Angular momentum operators, Rigid
 * rotor'), the CSIR-NET chemical-sciences syllabus (banked at the run-9
 * planning; the 2026-12-21 re-verify attempt logged), the NIST CODATA-2018
 * set, the Herzberg/CCCBDB HCl register, the Seo 2003 13C-MAS-NMR register,
 * the USGS Kvenvolden 1980 register, the MH21 Japan phase-equilibrium
 * register, and the LibreTexts Rioux ammonia register.
 * STUDY-NEVER-REPRODUCE: every roster, figure, Illustration, quiz item
 * and exercise below is OUR OWN.
 */

/* ==================================================================
 * seat J — lesson 3.1 'The Box Solved'
 * ================================================================== */

"""

FOOTER = """

/* ==================================================================
 * the chapter export — quantum-chemistry ch.3, COMPLETE
 * ================================================================== */

export const chapter3: Chapter = {
  number: 3,
  slug: 'schrodinger-and-models',
  title: 'The Schrodinger Craft and the Model Systems',
  summary:
    'The time-independent equation solved for the model census in six lessons: the box solved — the TISE craft with the 1D/2D/3D degeneracy censuses and the finite-well leak (E\\u2081 = 0.376030 eV at L = 1 nm, the cube\\u2019s accidental degeneracies, the 0.195 nm evanescent tail); the conjugation application — the (N+1) dye law with the polyene census and the bond-alternation honesty (butadiene 5.736 \\u00c5, beta-carotene\\u2019s naive-box failure 1234 nm vs the observed 451); the oscillator-and-rotor — the HCl register with the Morse honesty (ZPE 17.89 kJ/mol, k = 517 N/m, D_e model 5.250 vs measured 4.618 eV, the 1.2746 \\u00c5 round trip, the hot-rotor/frozen-spring contrast at 15.24 K against 4303.7 K, the DCl isotope split); the tunnelling craft — the barrier, the STM law of 7.78\\u00d7 per \\u00e5ngstr\\u00f6m, the Gamow census with the naive-ratio honesty, and the ammonia clock at 23.79 GHz; delocalization and conjugation — the particle on a ring with benzene\\u2019s closed-shell census at 212.5 nm and the annulene ladder 323/452 nm; and the guided tour of the 13C NMR spectra of hydrate formation — the spherical-cage register priced quasiclassical at 0.00350 kT, the Seo 2003 shift census -4.3/-6.7 ppm, and the 170 v/v energy honesty. Quiz keys pairwise distinct across the whole book and library-fresh. STUDY-NEVER-REPRODUCE: everything below is OUR OWN arithmetic on the pinned registers.',
  status: 'complete',
  lessons: [lessonQchemJ, lessonQchemK, lessonQchemL, lessonQchemM, lessonQchemN, lessonQchemO],
}
"""

ch03_src = HEADER + lessons_glued + "\n" + FOOTER
WRITE(CH03, ch03_src)
print(f"JOB 1: {CH03} written ({len(ch03_src)} chars)")

# --------------------------------------------------------------------
# JOB 2 — swap book.ts
# --------------------------------------------------------------------
book = READ(BOOK)

# 2a. import chapter3
if "import { chapter3 } from './ch-03'" not in book:
    assert "import { chapter2 } from './ch-02'" in book
    book = book.replace(
        "import { chapter2 } from './ch-02'",
        "import { chapter2 } from './ch-02'\nimport { chapter3 } from './ch-03'",
    )

# 2b. splice the shipped ch.3 object in place of the planned object
planned_pat = re.compile(
    r"\{\n    number: 3,\n    slug: 'schrodinger-and-models',.*?\n  \},\n",
    re.S,
)
m = planned_pat.search(book)
if not m:
    raise SystemExit("JOB 2 FAILED: the planned ch.3 object not found in book.ts")
chapter3_obj = """{
    number: 3,
    slug: 'schrodinger-and-models',
    title: 'The Schrodinger Craft and the Model Systems',
    summary:
      'The time-independent equation solved for the model census: the particle-in-a-box with the conjugation application — the dye spectra\\u2019s honesty; the harmonic oscillator\\u2019s level arithmetic; the rigid rotor\\u2019s rotational register; and the tunnelling craft with the alpha-honesty told.',
    status: 'complete',
    lessons: chapter3.lessons,
  },
"""
book = book[: m.start()] + chapter3_obj + book[m.end():]

# 2d. refresh the STATUS header comment
old_status = "STATUS: IN-PROGRESS (exam-gap lane RUN 28, 2026-12-17) \u2014 ch.1 'The Chemical\n * Origins of Quantum' COMPLETE (5/5, RUN 9) and ch.2 'Postulates and\n * Operators' COMPLETE (4/4 lessons, the ALL-SUBJECTS rotation slot 10's\n * chemistry visit; the chemistry-lane collision check NEGATIVE at STATE\n * time \u2014 the chemistry lane is on physical-chemistry ch.6). Chapters 3-8\n * planned. Lesson ids use the `qchem-` prefix (verified unused across all\n * existing lesson ids)."
new_status = "STATUS: IN-PROGRESS (exam-gap lane RUN 40, 2026-12-21) \u2014 ch.1 'The Chemical\n * Origins of Quantum' COMPLETE (5/5, RUN 9), ch.2 'Postulates and\n * Operators' COMPLETE (4/4, RUN 28) and ch.3 'The Schrodinger Craft and\n * the Model Systems' COMPLETE (6/6 lessons, the ALL-SUBJECTS rotation\n * slot 10's chemistry visit; the chemistry-lane collision check NEGATIVE\n * at STATE time \u2014 the chemistry lane rides physical-chemistry ch.9 per\n * its RUN 26 pointer). Chapters 4-8 planned. Lesson ids use the `qchem-`\n * prefix (verified unused across all existing lesson ids)."
if old_status in book:
    book = book.replace(old_status, new_status)
else:
    print("WARN: STATUS header text not matched verbatim \u2014 left as-is")

WRITE(BOOK, book)
print(f"JOB 2: {BOOK} swapped (planned ch.3 -> shipped chapter3, STATUS refreshed)")

# --------------------------------------------------------------------
# JOB 3 — TOUCH every written file
# --------------------------------------------------------------------
for p in (CH03, BOOK, os.path.join(QC, "ch-01.ts"), os.path.join(QC, "ch-02.ts")):
    os.utime(p)
print("JOB 3: files TOUCHED")
print("ASSEMBLY COMPLETE")
