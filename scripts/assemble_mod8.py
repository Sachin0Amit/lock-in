#!/usr/bin/env python3
"""assemble_mod8.py — the EXAM-GAP LANE RUN 68 assembler for the LockIn Library.

CLOSES MODERN PHYSICS (Physics shelf, book #9) chapter 8
'The Modern Synthesis' COMPLETE — THE BOOK CLOSE: builds ch-08.ts from the
four wip parts (pin_check_mod8.py 152/152 GREEN pre-prose; engines v-mod8A
47/0, v-mod8B 27/0, v-mod8C 94/0, v-mod8D 81/0 — ALL FOUR SEATS LANDED
WHOLE FIRST-TRY, a lane first), swaps book.ts's planned ch.8 object for
the shipped lessons, and refreshes the book STATUS header + description to
the COMPLETE 8-of-8 book close.

  JOB 1  build src/.../physics/modern-physics/ch-08.ts (four lessons + chapter export)
  JOB 2  swap book.ts planned ch.8 -> complete + THE BOOK-CLOSE refresh (STATUS, description, status field)
  JOB 3  TOUCH every written file after assembly (the mtime law)

Run:  cd /home/z/my-project && python3 scripts/assemble_mod8.py
"""
import os
import re

ROOT = "/home/z/my-project"
MOD = os.path.join(ROOT, "src/data/library/books/physics/modern-physics")
WIP = os.path.join(ROOT, "docs/research/mod-ch08-wip")
CH08 = os.path.join(MOD, "ch-08.ts")
BOOK = os.path.join(MOD, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-mod8A.ts", "part-mod8B.ts", "part-mod8C.ts", "part-mod8D.ts"]
LESSONS = ["lessonMod8A", "lessonMod8B", "lessonMod8C", "lessonMod8D"]

# --------------------------------------------------------------------
# JOB 1 — build ch-08.ts
# --------------------------------------------------------------------
bodies = []
for part in PARTS:
    src = READ(os.path.join(WIP, part))
    src = re.sub(r"^import type \{[^}]*\} from ['\"]\.\./\.\./\.\./src/data/library/types['\"]\n", "", src, count=1, flags=re.M)
    src = re.sub(r"^import type \{[^}]*\} from ['\"]\.\./\.\./types['\"]\n", "", src, count=1, flags=re.M)
    bodies.append(src.strip())

lessons_glued = "\n\n/* ==================================================================\n".join(bodies)

HEADER = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Modern Physics - chapter 8 "The Modern Synthesis"
 * (whole-chapter 4-of-4: EXAM-GAP LANE RUN 68, 2027-01-03 - the ALL-SUBJECTS
 * rotation slot 9's physics visit CONTINUED under the v9.11 whole-book
 * cadence; THE BOOK CLOSE — the moment this chapter closed, the book
 * completed 8 of 8 and the rotation advanced to slot 10 chemistry). ALL
 * FOUR SEATS LANDED WHOLE FIRST-TRY (a lane first — no empty deaths, no
 * orchestrator direct-write): seat A (8.1), B (8.2), C (8.3), D (8.4).
 * Every number pinned by pin_check_mod8.py (152/152 GREEN pre-prose) from
 * CODATA-2018 + the already-shipped chs 1-7 registers re-read: the photon
 * price ladder (500 nm 2.479684 eV, 400 nm 3.099605, 700 nm 1.771203,
 * 656.47 nm 1.888650, 121.57 nm 10.198585; p(500 nm) 1.32521403e-27;
 * lambda_min(50 kV) 24.796840 pm); the matter-wave ledger (electron
 * lambda(Å) = 12.264260/sqrt(V) — 1 V 12.264260, 10 V 3.878299, 54 V
 * 1.668954, 100 V 1.226426, 150 V 1.001373, 1000 V 0.387830, 1 A at
 * 150.412 V; proton 0.286211 A at 1 V, 2.862114 pm at 100 V; DG d 1.65 A,
 * Bragg 2d 1.82 A, 44 V 1.848907 no-first-order, 48 V 1.770193; thermal
 * proton 1.780081 A, neutron 1.778856 A); the complementarity registers
 * (Englert V^2 + D^2 <= 1 — D 0 -> V 1, D 0.6 -> V 0.8 EXACT, D 0.8 ->
 * V 0.6, D 0.28 -> V 0.96 EXACT; hbar/2 = 5.2728591e-35; the confinement
 * walk Dp 5.272859088230783e-25 at Dx = 0.1 nm -> Dv 5.79e5 m/s vs the
 * Bohr speed alpha.c = 2.1877e6); the door registers (box E1 0.376030 eV,
 * E2 1.504121, E3 3.384271, the 1->2 photon 1099.06 nm; alpha 7.2973525693e-3,
 * 1/alpha 137.035999084; mu_B 5.788382e-5 eV/T; the 21-cm line 21.106114 cm,
 * E 5.874326e-6 eV; the liquid-drop Fe-56 walk surface 4.391167 + Coulomb
 * 2.184381 + asymmetry 0.117347 -> B/A 8.807105 vs MEASURED 8.7904 — the
 * 0.0167 gap named; magic numbers 2 8 20 28 50 82 126; R = 1.2·A^(1/3):
 * 27 -> 3.6 fm; Si 1.12 / Ge 0.72 eV, n_i(Si) 1.0e10, kT 0.025852 eV =
 * V_T 25.852 mV); the arc-spine re-anchors (Wien: Sun 5778 K 501.518 nm,
 * 300 K 9.66 um, 966 K 3.00 um; E1 13.605693 eV; Lyman-a 121.57; Balmer
 * 656.47 vacuum / 656.28 air named, 486.27, 434.17, 410.29; Ra-226 1600 y
 * 1.37278e-11 s^-1; C-14 5730 y 3.83330e-12 s^-1; Ni-62 8.7946 MeV/n;
 * 1 g U-235 82.1 TJ/kg).
 * Lessons: 8.1 'The Duality Ledger' (mod-the-duality-ledger, key
 * [2,1,3,3,4]); 8.2 'Complementarity Read' (mod-complementarity-read, key
 * [3,1,0,4,3]); 8.3 'The Deep Map' (mod-the-deep-map, key [3,0,2,0,1]);
 * 8.4 'The Doors Named' (mod-the-doors-named, key [0,4,1,2,1]). 38 keys
 * book-wide, pairwise distinct, all FREE vs the LIVE 930-distinct census.
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise is OUR OWN;
 * the CODATA constants and the already-shipped registers are cited facts
 * (provenance: codata-2018, jee-main-2026-syllabus, neet-2026-syllabus,
 * mod-ch08-ground).
 */
"""

footer = """
export const chapter8: Chapter = {
  number: 8,
  slug: 'the-modern-synthesis',
  title: 'The Modern Synthesis',
  summary:
    'The survey\\u2019s consolidation chapter: the wave-particle duality ledger read as the double experiment register \\u2014 photoelectric beside interference; the complementarity reading; and the map of the deep books \\u2014 quantum mechanics, atomic, nuclear, solid-state \\u2014 with their registers named as doors ahead.',
  status: 'complete',
  lessons: [lessonMod8A, lessonMod8B, lessonMod8C, lessonMod8D],
}
"""

ch08_src = HEADER + lessons_glued + "\n" + footer
WRITE(CH08, ch08_src)
print(f"JOB 1: {CH08} written ({len(ch08_src)} chars)")

# --------------------------------------------------------------------
# JOB 2 — swap book.ts (planned ch.8 -> complete) + THE BOOK CLOSE
# --------------------------------------------------------------------
book = READ(BOOK)

if "from './ch-08'" not in book:
    book = book.replace(
        "import { lessonMod7A, lessonMod7B, lessonMod7C, lessonMod7D, lessonMod7E, lessonMod7F, lessonMod7G } from './ch-07'",
        "import { lessonMod7A, lessonMod7B, lessonMod7C, lessonMod7D, lessonMod7E, lessonMod7F, lessonMod7G } from './ch-07'\nimport { lessonMod8A, lessonMod8B, lessonMod8C, lessonMod8D } from './ch-08'",
    )

planned_pat = re.compile(
    r"\{\n    number: 8,\n    slug: 'the-modern-synthesis',.*?\n  \},\n",
    re.S,
)
m = planned_pat.search(book)
shipped_pat = re.compile(
    r"\{\n    number: 8,\n    slug: 'the-modern-synthesis',\n    title: 'The Modern Synthesis',\n    summary:\n      '[^']*',\n    status: 'complete',\n    lessons: \[lessonMod8A, lessonMod8B, lessonMod8C, lessonMod8D\],\n  \},\n",
    re.S,
)
if m:
    chapter8_obj = """{
    number: 8,
    slug: 'the-modern-synthesis',
    title: 'The Modern Synthesis',
    summary:
      'The survey\\u2019s consolidation chapter: the wave-particle duality ledger read as the double experiment register \\u2014 photoelectric beside interference; the complementarity reading; and the map of the deep books \\u2014 quantum mechanics, atomic, nuclear, solid-state \\u2014 with their registers named as doors ahead.',
    status: 'complete',
    lessons: [lessonMod8A, lessonMod8B, lessonMod8C, lessonMod8D],
  },
"""
    book = book[: m.start()] + chapter8_obj + book[m.end():]
elif shipped_pat.search(book):
    print("JOB 2: ch.8 already swapped (idempotent re-run)")
else:
    raise SystemExit("JOB 2 FAILED: the planned ch.8 object not found in book.ts")

# THE BOOK-CLOSE STATUS refresh
old_status_start = book.find(" * STATUS: IN-PROGRESS")
if old_status_start == -1:
    # idempotent re-run guard
    if " * STATUS: COMPLETE" in book:
        print("JOB 2: STATUS header already refreshed (idempotent re-run)")
    else:
        raise SystemExit("JOB 2 FAILED: the STATUS header block not found in book.ts")
else:
    old_status_end = book.find(" */", old_status_start)
    new_status = """ * STATUS: COMPLETE (exam-gap lane RUN 68, 2027-01-03 — THE BOOK CLOSE) —
 * all eight chapters COMPLETE: ch.1 'The Quantum Crisis' (4/4, RUN 8),
 * ch.2 'Photons and the Photoelectric Effect' (4/4, RUN 27), ch.3 'Atomic
 * Models and Hydrogen's Spectra' (4/4, RUN 39), ch.4 'X-Rays and the
 * Compton Craft' (6/6, RUN 52), ch.5 'Matter Waves and Uncertainty'
 * (4/4, RUN 65), ch.6 'The Nucleus at First Pass' (5/5, RUN 66), ch.7
 * 'Semiconductor Devices' (7/7, RUN 67) and ch.8 'The Modern Synthesis'
 * (4/4, RUN 68 — the synthesis ledger: the double-experiment duality
 * census, the complementarity grammar with the Englert bound priced, the
 * deep map of the four doors with their taste registers, and the
 * doors' exam registers with the whole-book arc re-read; 30,447 chapter
 * words; ALL FOUR SEATS LANDED WHOLE FIRST-TRY). The book closes 38
 * lessons / 38 quiz keys, all pairwise distinct and LIVE-fresh. The
 * rotation advances to slot 10 chemistry. Lesson ids use the `mod-`
 * prefix (verified unused across all existing lesson ids)."""
    book = book[:old_status_start] + new_status + book[old_status_end:]

# the book-close description refresh + status field
old_desc = """  description: 'The survey book of the modern register: the classical crisis from blackbody radiation, the photon and photoelectric craft, atomic models and hydrogen\\u2019s spectra, X-rays, matter waves and the uncertainty discipline, the nucleus at first pass, and the semiconductor device register. Cross-references quantum-mechanics (the duality register), atomic-physics and nuclear-physics — this book hands off to each honestly.',"""
new_desc = """  description: 'The complete survey of the modern register: the classical crisis from blackbody radiation, the photon and photoelectric craft, atomic models and hydrogen\\u2019s spectra, X-rays, matter waves and the uncertainty discipline, the nucleus at first pass, the semiconductor device register, and the closing synthesis — the duality ledger, the complementarity grammar, and the map that names the four deep doors (quantum mechanics, atomic, nuclear, solid-state) with their registers. Every chapter closes with its pinned number census; this book hands off to each deep door honestly.',"""
if old_desc in book:
    book = book.replace(old_desc, new_desc)
else:
    if new_desc in book:
        print("JOB 2: description already refreshed (idempotent re-run)")
    else:
        raise SystemExit("JOB 2 FAILED: the book description block not found")

book = book.replace("  status: 'in-progress',\n  accent: ['#fb7185', '#881337'],", "  status: 'complete',\n  accent: ['#fb7185', '#881337'],", 1)

WRITE(BOOK, book)
print(f"JOB 2: {BOOK} swapped (planned ch.8 -> shipped lessons; STATUS -> COMPLETE; description refreshed; status -> complete)")

# --------------------------------------------------------------------
# JOB 3 — TOUCH every written file
# --------------------------------------------------------------------
for i in range(1, 9):
    os.utime(os.path.join(MOD, f"ch-0{i}.ts"))
os.utime(BOOK)
print("JOB 3: files TOUCHED")
print("ASSEMBLY COMPLETE — THE BOOK CLOSE")
