#!/usr/bin/env python3
"""assemble_qchem4.py — the EXAM-GAP LANE RUN 54 assembler for the LockIn Library.

RUN 54 DEBT-FIRST CLOSE: assembles ALL SIX seats into ch-04.ts with the
chapter at status 'complete' and NO plannedLessons (seats B 'The Orbital
Census' 6901w engine 1324/0 and C 'The Node Arithmetic' 8091w engine 79/0
landed this fire — B first-try, C via the run-2 relaunch (part-only agent
+ orchestrator-built engine); the prereq prunes of the RUN 53 staged ship
are GONE — the parts carry their full prerequisite chains again:
4.4 -> [qchem-orbital-census, qchem-commutator-pair];
4.5 -> [qchem-node-arithmetic];
4.6 -> [qchem-node-arithmetic, qchem-spherical-separation]) and swaps
book.ts's in-progress ch.4 object for the complete one + STATUS refresh.

  JOB 1  build src/.../chemistry/quantum-chemistry/ch-04.ts (6 lessons)
  JOB 2  swap book.ts ch.4 -> complete (no plannedLessons) + STATUS
  JOB 3  TOUCH every written file (the mtime law)

Run:  cd /home/z/my-project && python3 scripts/assemble_qchem4.py
"""

import os
import re

ROOT = "/home/z/my-project"
QC = os.path.join(ROOT, "src/data/library/books/chemistry/quantum-chemistry")
WIP = os.path.join(ROOT, "docs/research/qchem-ch04-wip")
CH04 = os.path.join(QC, "ch-04.ts")
BOOK = os.path.join(QC, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

# number order 4.1, 4.2, 4.3, 4.4, 4.5, 4.6
PARTS = [
    ("part-qchem401.ts", "lessonQchemA"),
    ("part-qchem402.ts", "lessonQchemB"),
    ("part-qchem403.ts", "lessonQchemC"),
    ("part-qchem404.ts", "lessonQchemD"),
    ("part-qchem405.ts", "lessonQchemE"),
    ("part-qchem406.ts", "lessonQchemF"),
]

bodies = []
for part, _exp in PARTS:
    src = READ(os.path.join(WIP, part))
    src = re.sub(r"^import type \{[^}]*\} from '[^']*'\n", "", src, count=1, flags=re.M)
    bodies.append(src.strip())

lessons_glued = "\n\n".join(bodies)
lesson_names = ", ".join(exp for _p, exp in PARTS)

HEADER = """import type { Chapter, Lesson } from '../../../types'

/**
 * Quantum Chemistry — chapter 4 "The Hydrogen Atom's Orbitals" — COMPLETE
 * 6-of-6 (EXAM-GAP LANE RUN 54, 2026-12-27 — the RUN 53 debt paid in full;
 * the ALL-SUBJECTS rotation slot 10's chemistry visit closes whole; the
 * STATE-time chemistry-lane collision check was NEGATIVE — the chemistry
 * lane rides physical-chemistry ch.9 per its RUN 26 pointer). Seats
 * A/D/E/F landed green in RUN 53 (engines v-qchem401 1040/0, v-qchem404
 * 80/0, v-qchem405 66/0, v-qchem406 79/0); seats B 'The Orbital Census'
 * (6,901 words, engine 1324/0) and C 'The Node Arithmetic' (8,091 words,
 * engine 79/0) landed green in RUN 54 — B first-try, C via the run-2
 * relaunch (part-only agent + orchestrator-built engine v-qchem403). The
 * RUN 53 prereq prunes are restored: 4.4 -> [qchem-orbital-census,
 * qchem-commutator-pair]; 4.5 -> [qchem-node-arithmetic]; 4.6 ->
 * [qchem-node-arithmetic, qchem-spherical-separation]. Helpers are
 * letter-disjoint per seat (cA..., qchemB..., qchemC..., qchemD...,
 * qchemE..., qchemF...).
 *
 * THE PIN REGISTER: docs/research/qchem-ch04-wip/pin_check_qchem4.py
 * (273/273 GREEN, run BEFORE any prose, from the NIST CODATA-2018 spine).
 * Pinned census this chapter: the reduced-mass craft (mu/m_e 0.999456,
 * R_H 10967758.34 m-1, E_H 13.598287 eV vs the bare 13.605693, the
 * positronium 6.802847 eV, the H-D Balmer-alpha shift 1.786 A, the muonic
 * atom 2528.5 eV at a = 0.285 pm); the orbital census (n^2 = 1/4/9/16,
 * 2n^2 = 2/8/18/32, 2l+1 = 1/3/5/7, the photon lines Lyman-alpha
 * 121.5684 nm and H-alpha 656.4696 nm, the four series limits
 * 91.176/364.705/820.6/1458.8 nm, He+ 54.422772 eV at 30.376 nm, Li2+
 * 122.4512 eV, the Boltzmann 4.037e-173 at 298.15 K, the selection
 * witnesses 1/sqrt(3) = 0.57735027 vs 0); the node arithmetic (the
 * ten-row node census, the 3s roots (9 -/+ 3 sqrt(3))/2 = 1.901924a and
 * 7.098076a, the <r> ladder 1.5..24a, the virial split
 * -27.211386/+13.605693 eV, the spherical-cap probabilities
 * 0.32332358/0.23810331/0.43857311/0.08030140, the 2p sphere integral
 * 0.371163, the rms 1.732051a/5.477226a); the spin register (|S| =
 * 0.86602540 hbar at 54.7356 deg, mu_B = 5.788382e-05 eV/T, the Larmor
 * 28.024951 GHz, the Boltzmann 0.995499 at 1 T, the normal Zeeman spacing
 * 5.788382e-05 eV, the 2p fine-structure split 45.283 ueV = 10.949 GHz
 * against the measured 10.97); the radial-function census (six explicit
 * R_nl functions Simpson-normalized to 1, nucleus amplitudes
 * 2/0.70710678/0.38490018 with ratios 0.35355339/0.19245009, the 2s twin
 * peaks 3 -/+ sqrt(5) = 0.763932/5.236068, the circular law 4/9/16, the
 * 3s triple 0.74/4.1859/13.074, the decay witnesses e^-1/e^-2, the
 * penetration contrast 6a/5a); the angular shelf (the prefactors
 * 0.28209479/0.48860251/0.34549415/0.31539157/0.54627422, the d_z2 cones
 * 54.7356/125.2644 deg, the lobe 0.63078313 and belt -0.31539157 with the
 * ratio -0.5, the Simpson orthonormality census, the l = 2 vector fan
 * 35.2644/65.9052/90 deg, the l = 3 echo 54.7356 at m = ±2 with the
 * ceiling 3/sqrt(12) = 0.866025, the methane shortfall 109.4712 - 90 =
 * 19.4712 deg priced to ch.6's hybridization door).
 * Quiz keys pairwise distinct across the whole book and library-fresh
 * (probed FREE vs the LIVE 800-key bank). STUDY-NEVER-REPRODUCE:
 * everything below is OUR OWN arithmetic on the pinned registers.
 * ================================================================== */

"""

FOOTER = f"""

/* ==================================================================
 * the chapter export — quantum-chemistry ch.4, COMPLETE 6-of-6
 * ================================================================== */

export const chapter4: Chapter = {{
  number: 4,
  slug: 'hydrogen-orbitals',
  title: 'The Hydrogen Atom\\u2019s Orbitals',
  summary:
    'The spherical separation solved for the atom, complete in six seats: the reduced-mass craft with the exotic two-body ladders (positronium 6.802847 eV, the H\\u2013D doublet at 1.786 \\u00c5, the muonic atom at 2528.5 eV); the orbital census \\u2014 the three quantum numbers, the n\\u00b2/2n\\u00b2 state counts, the reduced energy ladder 13.598287/3.399572/1.510921/0.849893 eV, the photon lines Lyman-\\u03b1 121.5684 nm and H-\\u03b1 656.4696 nm, the Z\\u00b2 hydrogen-like ladder (He\\u207a 54.422772 eV at 30.376 nm), the \\u0394l = \\u00b1 selection rule priced at 0.57735027 versus 0, and the Boltzmann honesty 4.037\\u00d710\\u207b\\u00b9\\u2077\\u00b3; the node arithmetic \\u2014 the ten-row census, the 3s roots 1.901924a/7.098076a, the \\u27e8r\\u27e9 ladder, the virial split \\u221227.211386/+13.605693 eV, and the spherical-cap witnesses 0.32332358/0.43857311/0.23810331; the spin register \\u2014 Stern-Gerlach\\u2019s two spots, the Larmor 28.024951 GHz, the Zeeman triplet and the fine-structure 45.283 \\u00b5eV doublet; the radial functions normalized and read; and the angular plots \\u2014 the s/p/d shapes with their exact prefactors, the d_z\\u00b2 cones at 54.7356\\u00b0, and the 19.4712\\u00b0 methane shortfall priced to the hybridization door. STUDY-NEVER-REPRODUCE: everything below is OUR OWN arithmetic on the pinned registers.',
  status: 'complete',
  lessons: [{lesson_names}],
}}
"""

WRITE(CH04, HEADER + lessons_glued + FOOTER)
print(f"JOB 1: {CH04} built ({len(HEADER) + len(lessons_glued) + len(FOOTER)} chars, 6 lessons, complete)")

# --------------------------------------------------------------------
# JOB 2 — book.ts swap (complete: no plannedLessons) + STATUS refresh
# --------------------------------------------------------------------
book = READ(BOOK)
if "from './ch-04'" not in book:
    book = book.replace("import { chapter3 } from './ch-03'",
                        "import { chapter3 } from './ch-03'\nimport { chapter4 } from './ch-04'")

prog_pat = re.compile(
    r"\{\n    number: 4,\n    slug: 'hydrogen-orbitals',.*?\n  \},\n",
    re.S,
)
m = prog_pat.search(book)
if not m:
    raise SystemExit("JOB 2 FAILED: the in-progress ch.4 object not found in book.ts")
chapter4_obj = """{
    number: 4,
    slug: 'hydrogen-orbitals',
    title: 'The Hydrogen Atom\u2019s Orbitals',
    summary:
      'The spherical separation solved for the atom and read whole: the orbital census (the three quantum numbers, the n\\u00b2 and 2n\\u00b2 state counts, the reduced ladder, the photon lines, the Z\\u00b2 hydrogen-like scaling, the selection rule priced); the node arithmetic (the ten-row census, the 3s roots, the \\u27e8r\\u27e9 ladder, the virial split, the spherical-cap witnesses); the spin register; the radial functions; and the angular plots.',
    status: 'complete',
    lessons: chapter4.lessons,
  },
"""
book = book[: m.start()] + chapter4_obj + book[m.end():]
print("JOB 2a: in-progress ch.4 object swapped -> complete 6-of-6 (plannedLessons removed)")

# STATUS header refresh (RUN 40 header -> the RUN 54 COMPLETE header)
old_status_pat = re.compile(r" \* STATUS: IN-PROGRESS \(exam-gap lane RUN 40, 2026-12-21\).*?prefix \(verified unused across all existing lesson ids\)\.", re.S)
new_status = (" * STATUS: ch.1 'The Chemical Origins of Quantum' COMPLETE (5/5,\n"
              " * RUN 9), ch.2 'Postulates and Operators' COMPLETE (4/4, RUN 28),\n"
              " * ch.3 'The Schrodinger Craft and the Model Systems' COMPLETE (6/6,\n"
              " * RUN 40) and ch.4 'The Hydrogen Atom\\u2019s Orbitals' COMPLETE (6/6,\n"
              " * RUN 54 — the RUN 53 staged 4-of-6 debt paid in full: seats B\n"
              " * 'The Orbital Census' 6,901 words and C 'The Node Arithmetic'\n"
              " * 8,091 words landed green, engines 1324/0 and 79/0, prereqs\n"
              " * restored). Chapters 5-8 planned. Lesson ids use the `qchem-`\n"
              " * prefix (verified unused across all existing lesson ids).")
book, n = old_status_pat.subn(lambda _m: new_status, book)
print(f"JOB 2b: STATUS header refresh {'applied' if n else 'NOT matched verbatim (left as-is; honest WARN)'}")

WRITE(BOOK, book)
print(f"JOB 2: {BOOK} written")

# --------------------------------------------------------------------
# JOB 3 — TOUCH every written file
# --------------------------------------------------------------------
for p in (CH04, BOOK, os.path.join(QC, "ch-01.ts"), os.path.join(QC, "ch-02.ts"), os.path.join(QC, "ch-03.ts")):
    os.utime(p)
print("JOB 3: files TOUCHED")
print("ASSEMBLY COMPLETE (6-of-6)")
