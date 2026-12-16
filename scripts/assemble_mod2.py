#!/usr/bin/env python3
"""assemble_mod2.py — the EXAM-GAP LANE RUN 27 assembler for the LockIn Library.

CLOSES MODERN PHYSICS (Physics shelf, book #9) chapter 2
'Photons and the Photoelectric Effect' COMPLETE: builds ch-02.ts from the four
wip parts (census green: mod2A 7,283w, mod2B 6,005w, mod2C 7,220w, mod2D
7,745w = 28,253 chapter words; pin_check_mod2.py 101/101 GREEN pre-prose;
check_mod2_all.ts census ALL PASS), swaps book.ts's planned ch.2 object for
the shipped chapter2, and refreshes the book STATUS header.
(The assemble_db4.py pattern, RUN 26.)

  JOB 1  build src/.../physics/modern-physics/ch-02.ts
         (four lessons + the chapter export)
  JOB 2  swap book.ts chapter2 + refresh the STATUS header
  JOB 3  TOUCH every written file after assembly (the mtime law)

Run:  cd /home/z/my-project && python3 scripts/assemble_mod2.py
"""

import os
import re

ROOT = "/home/z/my-project"
MOD = os.path.join(ROOT, "src/data/library/books/physics/modern-physics")
WIP = os.path.join(ROOT, "docs/research/mod-ch02-wip")
CH02 = os.path.join(MOD, "ch-02.ts")
BOOK = os.path.join(MOD, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-mod2A.ts", "part-mod2B.ts", "part-mod2C.ts", "part-mod2D.ts"]
LESSONS = ["lessonMod2A", "lessonMod2B", "lessonMod2C", "lessonMod2D"]

# --------------------------------------------------------------------
# JOB 1 — build ch-02.ts
# --------------------------------------------------------------------
bodies = []
for part in PARTS:
    src = READ(os.path.join(WIP, part))
    # strip the type-only import line (ch-02.ts imports it in the header)
    src = re.sub(r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n", "", src, count=1, flags=re.M)
    # strip leading comment banners' first line duplication is unnecessary — keep as-is
    bodies.append(src.strip())

lessons_glued = "\n\n/* ==================================================================\n".join(
    b for b in bodies
)

HEADER = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Modern Physics - chapter 2 "Photons and the Photoelectric Effect"
 * (whole-chapter 4-of-4: EXAM-GAP LANE RUN 27, 2026-12-17 - the ALL-SUBJECTS
 * rotation slot 9's physics visit. The four-seat swarm delivered A/C/D whole;
 * seat B died empty twice on the gateway wall and was ORCHESTRATOR-WRITTEN
 * per the amendment-5 ladder and the run-2 precedent. Every number pinned by
 * pin_check_mod2.py 101/101 pre-prose: the photon ladder hc = 1239.842 eV*nm,
 * the work-function register (Cs 1.90 / Na 2.28 / K 2.29 / Ag 4.26 / Zn 4.30 /
 * Cu 4.70 / Pt 6.35 eV, web-verified with the honest spread notes), the
 * stopping-potential registers, the photon-count and momentum censuses, the
 * time-lag arithmetic (3.23 h vs < 1 ns), lambda_C = 2.4263102389e-12 m.
 * Lessons: 2.1 'Einstein's Equation' (mod-einsteins-equation, 7,283w,
 * key [0,4,2,3,0]); 2.2 'Stopping Potential' (mod-stopping-potential,
 * 6,005w, key [1,2,4,0,4]); 2.3 'Work Functions' (mod-work-functions,
 * 7,220w, key [2,3,4,2,1]); 2.4 'Photons Have Momentum'
 * (mod-photons-have-momentum, 7,745w, key [3,4,2,2,0]) — 28,253 words.
 * The planned-pool folds ride inside: 'Photon Counts Emitted by a Source
 * per Second' (hosted 2.1), 'Dual Behaviour of Matter' + 'Compton Named'
 * (hosted 2.4). STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz
 * item and exercise is OUR OWN; the Beiser/Krane ground is absorbed, not
 * copied (provenance: codata-2018, einstein-1905, millikan-1916,
 * jee-main-2026-syllabus, ap-physics-2-ced, ipho-syllabus).
 */
"""

footer = """
export const chapter2: Chapter = {
  number: 2,
  slug: 'photons-and-photoelectric',
  title: 'Photons and the Photoelectric Effect',
  summary:
    'Einstein\\u2019s photon hypothesis and the photoelectric equation; the stopping-potential and threshold-frequency registers; work function as the metal\\u2019s fingerprint; the Compton shift named; and the dual-nature evidence the exam register demands.',
  status: 'complete',
  lessons: [lessonMod2A, lessonMod2B, lessonMod2C, lessonMod2D],
}
"""

ch02_src = HEADER + lessons_glued + "\n" + footer
WRITE(CH02, ch02_src)
print(f"JOB 1: {CH02} written ({len(ch02_src)} chars)")

# --------------------------------------------------------------------
# JOB 2 — swap book.ts
# --------------------------------------------------------------------
book = READ(BOOK)

# 2a. import chapter2
if "import { chapter2 } from './ch-02'" not in book:
    book = book.replace(
        "import { chapter1 } from './ch-01'",
        "import { chapter1 } from './ch-01'\nimport { chapter2 } from './ch-02'",
    )

# 2b. splice the chapter2 object in place of the planned ch.2 object
planned_pat = re.compile(
    r"\{\n    number: 2,\n    slug: 'photons-and-photoelectric',.*?\n  \},\n",
    re.S,
)
m = planned_pat.search(book)
if not m:
    raise SystemExit("JOB 2 FAILED: the planned ch.2 object not found in book.ts")
chapter2_obj = """{
    number: 2,
    slug: 'photons-and-photoelectric',
    title: 'Photons and the Photoelectric Effect',
    summary:
      'Einstein\\u2019s photon hypothesis and the photoelectric equation; the stopping-potential and threshold-frequency registers; work function as the metal\\u2019s fingerprint; the Compton shift named; and the dual-nature evidence the exam register demands.',
    status: 'complete',
    lessons: [lessonMod2A, lessonMod2B, lessonMod2C, lessonMod2D].map((l) => l), // placeholder replaced by the import splice below
  },
"""
book = book[: m.start()] + chapter2_obj + book[m.end():]

# 2c. the ch-02 import brings chapter2 itself; rebind: replace the placeholder
#     lessons array with a reference to the imported chapter's lessons is NOT
#     possible (chapter2 defined in ch-02). Instead inline the four lesson refs.
book = book.replace(
    "lessons: [lessonMod2A, lessonMod2B, lessonMod2C, lessonMod2D].map((l) => l), // placeholder replaced by the import splice below",
    "lessons: [], // <MOD2_LESSONS>",
)
# import the four lessons from ch-02 (they are exported there)
if "import { lessonMod2A, lessonMod2B, lessonMod2C, lessonMod2D } from './ch-02'" not in book:
    book = book.replace(
        "import { chapter2 } from './ch-02'",
        "import { chapter2, lessonMod2A, lessonMod2B, lessonMod2C, lessonMod2D } from './ch-02'",
    )
book = book.replace("lessons: [], // <MOD2_LESSONS>", "lessons: [lessonMod2A, lessonMod2B, lessonMod2C, lessonMod2D],")
book = book.replace("import { chapter2, lessonMod2A", "import { lessonMod2A")
# remove the unused chapter2 import (the book references the lessons directly;
# the chapters array carries the inline object — keep the book's own object)
book = book.replace("import { lessonMod2A, lessonMod2B, lessonMod2C, lessonMod2D } from './ch-02'\nimport { chapter2 } from './ch-02'", "import { lessonMod2A, lessonMod2B, lessonMod2C, lessonMod2D } from './ch-02'")

# 2d. refresh the STATUS header comment
book = book.replace(
    "STATUS: IN-PROGRESS (exam-gap lane RUN 8, 2026-12-10) — ch.1 'The Quantum\n * Crisis' COMPLETE (4/4 lessons, the ALL-SUBJECTS rotation slot 9; slot 8\n * skipped on the cs-lane collision). Chapters 2-8 planned. Lesson ids use\n * the `mod-` prefix (verified unused across all existing lesson ids).",
    "STATUS: IN-PROGRESS (exam-gap lane RUN 27, 2026-12-17) — ch.1 'The Quantum\n * Crisis' COMPLETE (4/4, RUN 8) and ch.2 'Photons and the Photoelectric\n * Effect' COMPLETE (4/4 lessons, the ALL-SUBJECTS rotation slot 9's physics\n * visit). Chapters 3-8 planned. Lesson ids use the `mod-` prefix (verified\n * unused across all existing lesson ids).",
)
WRITE(BOOK, book)
print(f"JOB 2: {BOOK} swapped (planned ch.2 -> shipped chapter2 lessons, STATUS refreshed)")

# --------------------------------------------------------------------
# JOB 3 — TOUCH every written file
# --------------------------------------------------------------------
for p in (CH02, BOOK, os.path.join(MOD, "ch-01.ts")):
    os.utime(p)
print("JOB 3: files TOUCHED")
print("ASSEMBLY COMPLETE")
