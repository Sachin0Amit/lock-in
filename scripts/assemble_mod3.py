#!/usr/bin/env python3
"""assemble_mod3.py — the EXAM-GAP LANE RUN 39 assembler for the LockIn Library.

CLOSES MODERN PHYSICS (Physics shelf, book #9) chapter 3
'Atomic Models and Hydrogen's Spectra' COMPLETE: builds ch-03.ts from the four
wip parts (census green: mod3A 7,398w, mod3B 6,016w, mod3C 6,017w, mod3D
6,904w = 26,335 chapter words; pin_check_mod3.py 148/148 GREEN pre-prose;
check_mod3A/B/C/D.ts census ALL CLEAN), swaps book.ts's planned ch.3 object
for the shipped lessons, and refreshes the book STATUS header.
(The assemble_mod2.py pattern, RUN 27.)

  JOB 1  build src/.../physics/modern-physics/ch-03.ts
         (four lessons + the chapter export + the lesson re-exports)
  JOB 2  swap book.ts planned ch.3 -> complete + refresh the STATUS header
  JOB 3  TOUCH every written file after assembly (the mtime law)

Run:  cd /home/z/my-project && python3 scripts/assemble_mod3.py
"""

import os
import re

ROOT = "/home/z/my-project"
MOD = os.path.join(ROOT, "src/data/library/books/physics/modern-physics")
WIP = os.path.join(ROOT, "docs/research/mod-ch03-wip")
CH03 = os.path.join(MOD, "ch-03.ts")
BOOK = os.path.join(MOD, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-mod3A.ts", "part-mod3B.ts", "part-mod3C.ts", "part-mod3D.ts"]
LESSONS = ["lessonMod3A", "lessonMod3B", "lessonMod3C", "lessonMod3D"]

# --------------------------------------------------------------------
# JOB 1 — build ch-03.ts
# --------------------------------------------------------------------
bodies = []
for part in PARTS:
    src = READ(os.path.join(WIP, part))
    # strip the type-only import line (ch-03.ts imports it in the header)
    src = re.sub(r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n", "", src, count=1, flags=re.M)
    bodies.append(src.strip())

lessons_glued = "\n\n/* ==================================================================\n".join(
    b for b in bodies
)

HEADER = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Modern Physics - chapter 3 "Atomic Models and Hydrogen's Spectra"
 * (whole-chapter 4-of-4: EXAM-GAP LANE RUN 39, 2026-12-21 - the ALL-SUBJECTS
 * rotation slot 9's physics visit, continuation of RUN 27's ch.2). The
 * four-seat swarm: seat A landed staged-whole on its agent (gateway wall,
 * the run-27/28 death class); seats B and C died empty twice each and were
 * ORCHESTRATOR-WRITTEN per the amendment-5 ladder; seat D staged its prose
 * whole and was ORCHESTRATOR-COMPLETED (quiz + exercises spliced on its
 * staged remains). Every number pinned by pin_check_mod3.py 148/148
 * pre-prose: the CODATA-2018 register, a0 = 5.2918e-11 m = 0.529 A,
 * E1 = -13.6057 eV, v1 = alpha.c = 2.1877e6 m/s, T1 = 1.51983e-16 s,
 * f_rev1 = 2|E1|/h = 6.5797e15 Hz, R_inf = 1.0973731568539e7 m^-1 and the
 * reduced-mass register R_H = 1.0967758e7 m^-1; the Rutherford scattering
 * register (d = Z1.Z2.1.439965 MeV.fm/K: 41.37 fm at 5.5 MeV, 29.55 fm at
 * 7.7 MeV, the NCERT 30 fm print cross-check); the classical collapse time
 * 1.56e-11 s (the closed-form Larmor spiral); the energy ladder
 * -13.6057/n^2 eV with the Z^2 scaling (He+ 54.4228, Li2+ 122.4512 eV);
 * the full series census from R_H (Lyman 121.57/91.18, Balmer 656.47
 * vacuum vs 656.28 air, 486.27, 434.17, 410.29, Paschen 1875.63/820.59,
 * Brackett 4052.28/1458.82, Pfund 7459.88/2279.41 nm) with the limit law
 * lambda_limit = n_f^2 x 91.176 nm; the correspondence rationals
 * 190/162, 19900/19602, 1999000/1996002 converging to 1; the de Broglie
 * identity lambda_dB(n) = 2.pi.a0.n (0.33249 nm at n = 1); the
 * Franck-Hertz register (4.9 eV, 254 nm, the 4.9/9.8/14.7 V dips).
 * Lessons: 3.1 'Bohr's Rescue' (mod-bohrs-rescue, 7,398w, key [4,1,2,0,4]);
 * 3.2 'Energy-Level Arithmetic' (mod-energy-level-arithmetic, 6,016w,
 * key [2,0,4,3,0]); 3.3 'The Series Census' (mod-the-series-census,
 * 6,017w, key [4,3,1,3,2]); 3.4 'The Model's Limits'
 * (mod-the-models-limits, 6,904w, key [4,0,2,4,3]) - 26,335 words.
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise is OUR OWN; the NCERT leph204 / OpenStax UP3 6.4 ground is
 * absorbed, not copied (provenance: ncert-class12-atoms, openstax-up3-bohr,
 * codata-2018, bohr-1913, rutherford-1911, franck-hertz-1914,
 * de-broglie-1924, jee-main-2026-syllabus, neet-2026-syllabus).
 */
"""

footer = """
export const chapter3: Chapter = {
  number: 3,
  slug: 'atomic-models-and-spectra',
  title: 'Atomic Models and Hydrogen\\u2019s Spectra',
  summary:
    'The Rutherford failure and Bohr\\u2019s quantised rescue; the energy-level arithmetic with the series \\u2014 Lyman to Brackett; the correspondence principle named gently; the Franck-Hertz register; and the spectra\\u2019s honesty about the model\\u2019s limits.',
  status: 'complete',
  lessons: [lessonMod3A, lessonMod3B, lessonMod3C, lessonMod3D],
}

"""

ch03_src = HEADER + lessons_glued + "\n" + footer
WRITE(CH03, ch03_src)
print(f"JOB 1: {CH03} written ({len(ch03_src)} chars)")

# --------------------------------------------------------------------
# JOB 2 — swap book.ts
# --------------------------------------------------------------------
book = READ(BOOK)

# 2a. import the four lessons from ch-03
if "from './ch-03'" not in book:
    book = book.replace(
        "import { lessonMod2A, lessonMod2B, lessonMod2C, lessonMod2D } from './ch-02'",
        "import { lessonMod2A, lessonMod2B, lessonMod2C, lessonMod2D } from './ch-02'\nimport { lessonMod3A, lessonMod3B, lessonMod3C, lessonMod3D } from './ch-03'",
    )

# 2b. splice the shipped ch.3 object in place of the planned one
planned_pat = re.compile(
    r"\{\n    number: 3,\n    slug: 'atomic-models-and-spectra',.*?\n  \},\n",
    re.S,
)
m = planned_pat.search(book)
if not m:
    raise SystemExit("JOB 2 FAILED: the planned ch.3 object not found in book.ts")
chapter3_obj = """{
    number: 3,
    slug: 'atomic-models-and-spectra',
    title: 'Atomic Models and Hydrogen\\u2019s Spectra',
    summary:
      'The Rutherford failure and Bohr\\u2019s quantised rescue; the energy-level arithmetic with the series \\u2014 Lyman to Brackett; the correspondence principle named gently; the Franck-Hertz register; and the spectra\\u2019s honesty about the model\\u2019s limits.',
    status: 'complete',
    lessons: [lessonMod3A, lessonMod3B, lessonMod3C, lessonMod3D],
  },
"""
book = book[: m.start()] + chapter3_obj + book[m.end():]

# 2c. refresh the STATUS header comment
old_status = """ * STATUS: IN-PROGRESS (exam-gap lane RUN 27, 2026-12-17) — ch.1 'The Quantum
 * Crisis' COMPLETE (4/4, RUN 8) and ch.2 'Photons and the Photoelectric
 * Effect' COMPLETE (4/4 lessons, the ALL-SUBJECTS rotation slot 9's physics
 * visit). Chapters 3-8 planned. Lesson ids use the `mod-` prefix (verified
 * unused across all existing lesson ids)."""
new_status = """ * STATUS: IN-PROGRESS (exam-gap lane RUN 39, 2026-12-21) — ch.1 'The Quantum
 * Crisis' COMPLETE (4/4, RUN 8), ch.2 'Photons and the Photoelectric Effect'
 * COMPLETE (4/4, RUN 27, the slot-9 physics visit) and ch.3 'Atomic Models
 * and Hydrogen's Spectra' COMPLETE (4/4, RUN 39 — the slot-9 continuation:
 * Bohr's rescue, the energy-level arithmetic, the series census and the
 * model's limits, 26,335 chapter words on the pinned register). Chapters
 * 4-8 planned. Lesson ids use the `mod-` prefix (verified unused across
 * all existing lesson ids)."""
if old_status not in book:
    raise SystemExit("JOB 2 FAILED: the STATUS header block not found in book.ts")
book = book.replace(old_status, new_status)

WRITE(BOOK, book)
print(f"JOB 2: {BOOK} swapped (planned ch.3 -> shipped lessons, STATUS refreshed)")

# --------------------------------------------------------------------
# JOB 3 — TOUCH every written file
# --------------------------------------------------------------------
for p in (CH03, BOOK, os.path.join(MOD, "ch-01.ts"), os.path.join(MOD, "ch-02.ts")):
    os.utime(p)
print("JOB 3: files TOUCHED")
print("ASSEMBLY COMPLETE")
