#!/usr/bin/env python3
"""assemble_qchem2.py — the EXAM-GAP LANE RUN 28 assembler for the LockIn Library.

ADVANCES QUANTUM CHEMISTRY (Chemistry shelf, book #8) chapter 2
'Postulates and Operators' COMPLETE: builds ch-02.ts from the four wip
parts (census green: F 6,008w / G 6,012w / H 6,016w / I 6,026w = 24,062
chapter words; pin_check_qchem2.py 110/110 GREEN pre-prose; check_qchem2_all.ts
census ALL PASS), swaps book.ts's planned ch.2 object for the shipped
chapter2, and refreshes the book STATUS header. (The assemble_mod2.py
pattern, RUN 27.)

  JOB 1  build src/.../chemistry/quantum-chemistry/ch-02.ts
         (four lessons + the chapter export)
  JOB 2  swap book.ts planned ch.2 -> shipped ch.2 + refresh the STATUS header
  JOB 3  TOUCH every written file after assembly (the mtime law)

Run:  cd /home/z/my-project && python3 scripts/assemble_qchem2.py
"""

import os
import re

ROOT = "/home/z/my-project"
QC = os.path.join(ROOT, "src/data/library/books/chemistry/quantum-chemistry")
WIP = os.path.join(ROOT, "docs/research/qchem-ch02-wip")
CH02 = os.path.join(QC, "ch-02.ts")
BOOK = os.path.join(QC, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-qchem201.ts", "part-qchem202.ts", "part-qchem203.ts", "part-qchem204.ts"]

# --------------------------------------------------------------------
# JOB 1 — build ch-02.ts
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
 * Quantum Chemistry — chapter 2 "Postulates and Operators"
 * (whole-chapter 4-of-4: EXAM-GAP LANE RUN 28, 2026-12-17 — the ALL-SUBJECTS
 * rotation slot 10's chemistry visit; the STATE-time chemistry-lane collision
 * check was NEGATIVE — the chemistry lane is on physical-chemistry ch.6 and
 * quantum-chemistry is 8th in their registry order). Authored
 * orchestrator-solo on the standing wall precedent (runs 5-27); the four
 * seats are F/G/H/I with disjoint prefixed helpers (qchemF..qchemI, cF..cI).
 *
 * THE PIN REGISTER: docs/research/qchem-ch02-wip/pin_check_qchem2.py
 * (110/110 GREEN, run BEFORE any prose). Pinned census this chapter:
 * the box ladder E1 = 0.376030 eV at L = 1 nm with lambda(1->2) = 1099.06 nm
 * and lambda(3->2) = 659.44 nm; the butadiene free-electron census
 * L_eff = 5.736 Angstrom from the 217 nm band; the CO oscillator register
 * (h-nu = 0.269021 eV, ZPE = 0.134510 eV, v=3 = 0.941573 eV, amplitude
 * 4.76 pm, the 0->1 line at 4609.1 nm); the CO rotor census (mu = 6.85621 u,
 * I = 1.44934e-46 kg m2, B-tilde = 1.9314 cm-1, the 0->1 line at 2.589 mm,
 * J=1->2 at 1.2944 mm); the spread card (dx = 0.180755 L, dp = pi-hbar/L,
 * product 0.56786 hbar, margin +13.57%; the 1-Angstrom squeeze floor
 * 0.952496 eV); the beat census (2.7277e14 Hz, period 3.666 fs, cross term
 * 0.7071/L at L/4, phase 0.571 rad after 1 fs); the wall force 0.120 nN;
 * CO's spring k = 1901.6 N/m; kT(300 K) = 0.025852 eV and the Boltzmann
 * v=1 population 3.02e-5. Constants: NIST CODATA-2018 (the 2019-SI exact
 * set). Quiz keys — F [2,0,1,4,2]; G [1,4,0,3,1]; H [1,3,1,0,1];
 * I [3,0,0,1,1] — pairwise distinct across the WHOLE book (ch.1's five
 * included) and free against the LIVE shipped bank.
 * Official ground: the GATE CY 2026 quantum register and the CSIR-NET
 * chemical-sciences syllabus (both re-verified), the NIST CODATA-2018 set,
 * and the CO spectroscopic constants register (cited as handbook).
 * STUDY-NEVER-REPRODUCE: every roster, figure, Illustration, quiz item
 * and exercise below is OUR OWN.
 */

/* ==================================================================
 * seat F — lesson 2.1 'The Operator Craft'
 * ================================================================== */

"""

FOOTER = """

/* ==================================================================
 * the chapter export — quantum-chemistry ch.2, COMPLETE
 * ================================================================== */

export const chapter2: Chapter = {
  number: 2,
  slug: 'postulates-and-operators',
  title: 'Postulates and Operators',
  summary:
    'The quantum grammar stated for the chemist in four lessons: the operator craft (x\\u0302, p\\u0302 = \\u2212i\\u0125 d/dx, the eigenvalue equation, the box ladder E\\u2099 = n\\u00b2 \\u00d7 0.376 eV at L = 1 nm, and the free-electron pricing of butadiene\\u2019s 217 nm band at L_eff = 5.736 \\u00c5); the five postulates read against the CO oscillator (equal 0.269021 eV rungs, the 0.134510 eV zero-point floor, the 4.76 pm ground-state amplitude, the 11.00 fs stationary clock); the uncertainty applied (the spread card \u0394x = 0.180755 L and \u0394p = \u03c0\u0125/L with product 0.56786 \u0125, the 0.952496 eV squeeze floor at 1 \u00c5, the CO rotor comb B\u0303 = 1.9314 cm\u207b\u00b9 with the 2.589 mm line, and the instrumented slit/microscope trades); and the commutator pair ([x\u0302, p\u0302] = i\u0125, the order law behind every quantum number, the Heisenberg recipe\u2019s force and velocity registers, Ehrenfest\u2019s theorem at the 0.120 nN box wall, and the superposition beat at 2.7277 \u00d7 10\u00b9\u2074 Hz). Quiz keys pairwise distinct across the whole book and library-fresh. STUDY-NEVER-REPRODUCE: everything below is OUR OWN arithmetic on the pinned registers.',
  status: 'complete',
  lessons: [lessonQchemF, lessonQchemG, lessonQchemH, lessonQchemI],
}
"""

ch02_src = HEADER + lessons_glued + "\n" + FOOTER
WRITE(CH02, ch02_src)
print(f"JOB 1: {CH02} written ({len(ch02_src)} chars)")

# --------------------------------------------------------------------
# JOB 2 — swap book.ts
# --------------------------------------------------------------------
book = READ(BOOK)

# 2a. import chapter2 (book.ts imports only chapter1 today)
if "import { chapter2 } from './ch-02'" not in book:
    assert "import { chapter1 } from './ch-01'" in book
    book = book.replace(
        "import { chapter1 } from './ch-01'",
        "import { chapter1 } from './ch-01'\nimport { chapter2 } from './ch-02'",
    )

# 2b. splice the shipped ch.2 object in place of the planned object
planned_pat = re.compile(
    r"\{\n    number: 2,\n    slug: 'postulates-and-operators',.*?\n  \},\n",
    re.S,
)
m = planned_pat.search(book)
if not m:
    raise SystemExit("JOB 2 FAILED: the planned ch.2 object not found in book.ts")
chapter2_obj = """{
    number: 2,
    slug: 'postulates-and-operators',
    title: 'Postulates and Operators',
    summary:
      'The quantum grammar stated for the chemist: the operator craft with the eigenvalue ledger; the postulates read honestly; the uncertainty register applied to the measurement craft; and the commutator arithmetic told through the position-momentum pair.',
    status: 'complete',
    lessons: chapter2.lessons,
  },
"""
book = book[: m.start()] + chapter2_obj + book[m.end():]

# 2d. refresh the STATUS header comment
old_status = "STATUS: IN-PROGRESS (exam-gap lane RUN 9, 2026-12-10) \u2014 ch.1 'The Chemical\n * Origins of Quantum' COMPLETE (5/5 lessons, the ALL-SUBJECTS rotation\n * slot 10; the chemistry-lane collision check NEGATIVE at STATE time).\n * Chapters 2-8 planned. Lesson ids use the `qchem-` prefix (verified\n * unused across all existing lesson ids)."
new_status = "STATUS: IN-PROGRESS (exam-gap lane RUN 28, 2026-12-17) \u2014 ch.1 'The Chemical\n * Origins of Quantum' COMPLETE (5/5, RUN 9) and ch.2 'Postulates and\n * Operators' COMPLETE (4/4 lessons, the ALL-SUBJECTS rotation slot 10's\n * chemistry visit; the chemistry-lane collision check NEGATIVE at STATE\n * time \u2014 the chemistry lane is on physical-chemistry ch.6). Chapters 3-8\n * planned. Lesson ids use the `qchem-` prefix (verified unused across all\n * existing lesson ids)."
if old_status in book:
    book = book.replace(old_status, new_status)
else:
    print("WARN: STATUS header text not matched verbatim \u2014 left as-is")

WRITE(BOOK, book)
print(f"JOB 2: {BOOK} swapped (planned ch.2 -> shipped chapter2, STATUS refreshed)")

# --------------------------------------------------------------------
# JOB 3 — TOUCH every written file
# --------------------------------------------------------------------
for p in (CH02, BOOK, os.path.join(QC, "ch-01.ts")):
    os.utime(p)
print("JOB 3: files TOUCHED")
print("ASSEMBLY COMPLETE")
