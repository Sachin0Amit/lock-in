#!/usr/bin/env python3
"""assemble_cell5.py — the EXAM-GAP LANE RUN 57 assembler for the LockIn Library.

ADVANCES CELL BIOLOGY (Biology shelf) chapter 5 'The Energy Organelles'
COMPLETE: builds ch-05.ts from the four wip parts (census green: A 6,829w /
B 6,029w / C 6,010w / D 6,026w = 24,894 chapter words; pin_check_cell5.py
109/109 GREEN pre-prose, re-verified at RUN 57 STATE and post-staging; keys
seated FREE vs the LIVE 1161-lesson 819-distinct census + the 17-key
cell-biology bank via scripts/probe_cell5_keys.py), swaps book.ts's planned
ch.5 object for the shipped chapter5, and refreshes the book STATUS header.
(The assemble_stat6.py pattern, RUN 56; the wave + first solo relaunch died
EMPTY twice for seats B/C/D — the run-42 standing empty-death ladder — so
the ORCHESTRATOR DIRECT-WROTE B/C/D on the banked specs spec-cell502..504;
seat A was staged by the swarm agent. All helper prefixes cell5A..cell5D
disjoint.)

  JOB 1  build src/.../biology/cell-biology/ch-05.ts
         (four lessons + the chapter export)
  JOB 2  swap book.ts planned ch.5 -> shipped ch.5 + refresh the STATUS header
  JOB 3  TOUCH every written file after assembly (the mtime law)

Run:  cd /home/z/my-project && python3 scripts/assemble_cell5.py
"""

import os
import re

ROOT = "/home/z/my-project"
ST = os.path.join(ROOT, "src/data/library/books/biology/cell-biology")
WIP = os.path.join(ROOT, "docs/research/cell-ch05-wip")
CH05 = os.path.join(ST, "ch-05.ts")
BOOK = os.path.join(ST, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-cell501.ts", "part-cell502.ts", "part-cell503.ts", "part-cell504.ts"]

# --------------------------------------------------------------------
# JOB 1 — build ch-05.ts
# --------------------------------------------------------------------
bodies = []
for part in PARTS:
    src = READ(os.path.join(WIP, part))
    src = re.sub(r"^import type \{[^}]*\} from '[^']*'\n", "", src, count=1, flags=re.M)
    bodies.append(src.strip())

lessons_glued = "\n\n".join(bodies)

HEADER = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Cell Biology — chapter 5 "The Energy Organelles"
 * (whole-chapter 4-of-4: EXAM-GAP LANE RUN 57, 2026-12-29 — the ALL-SUBJECTS
 * rotation slot 2's biology visit, the consecutive-fires law held (RUN 56
 * authored mathematics); the STATE-time collision checks were NEGATIVE — no
 * dedicated biology sibling exists and every sibling pointer read clean.
 * Seat A staged by the swarm agent on spec-cell501.md; seats B/C/D
 * ORCHESTRATOR-WRITTEN on the banked specs after the wave and the first solo
 * relaunch died EMPTY twice — the run-42 standing empty-death ladder, the
 * run-56 precedent. Helpers cell5A..cell5D with disjoint prefixes.)
 *
 * THE PIN REGISTER: docs/research/cell-ch05-wip/pin_check_cell5.py
 * (109/109 GREEN, run BEFORE any prose and re-verified post-staging).
 * Pinned census this chapter: the respiration ledger (glycolysis 2 net ATP
 * + 2 NADH cytosol; link 2 NADH; TCA 6 NADH + 2 FADH2 + 2 GTP; totals
 * 10 NADH + 2 FADH2; P/O 2.5/1.5 -> 28 oxidative + 4 substrate = 32, the
 * GP-shuttle 30 register, the old 34+4 = 38 register and its 36 variant);
 * the pmf register (59.2 mV per pH unit at 25 C = 2.303RT/F; 150 + 59 =
 * 209.2 ~= the ~200 mV register); the size registers (mito 0.5-1.0 um
 * diameter x 1-4 um, liver 1000-2000; chloroplast 4-6 um, mesophyll
 * 20-40 per cell); the thylakoid ladder (10-20 per granum x 10-100 grana
 * = 100-2000); the ribosome S registers (70S = 50S + 30S and 80S = 60S +
 * 40S with S NOT additive — 50+30 = 80, 60+40 = 100; chloroplast 70S; the
 * animal mitoribosome ~55S refinement); the Calvin ledger (9 ATP + 6
 * NADPH per G3P = 6 + 3 + 6; 18 + 12 per glucose; 6 CO2); the photolysis
 * stoichiometry (2 H2O -> O2 + 4 H+ + 4 e-; 8 photons per O2; 2 NADPH per
 * O2; P680/P700); the dates register (Mereschkowsky 1905; Margulis 1967
 * 'On the origin of mitosing cells', J. Theor. Biol.); the ancestry
 * register (mito <- alpha-proteobacteria, plastid <- cyanobacteria); the
 * gene-transfer census (13 of ~1100 = 1.18% kept, 98.82% nuclear); the
 * fission ladder 1-2-4-8; secondary endosymbiosis 2 + 2 = 4 membranes;
 * the twin-drug register (chloramphenicol -> 70S-type organelle+bacterial,
 * cycloheximide -> 80S cytoplasmic); the plastome register (120-160 kb
 * circular, ~120 genes; 120000/16569 = 7.24 and 160000/16569 = 9.66); the
 * pigment masses (chlorophyll a C55H72MgN4O5 ~= 893.5, b C55H70MgN4O6 ~=
 * 907.5, both with the central Mg; lycopene = beta-carotene = C40H56 ~=
 * 536.9; a:b ~ 3:1); the carbon conservation (RuBP 5C + CO2 1C -> 2 x
 * 3-PGA 6C); the mtDNA register (16,569 bp circular; 37 = 13 + 22 + 2 with
 * the rosters 7 + 1 + 3 + 2 = 13; rRNAs 12S + 16S; no introns; the D-loop
 * ~1100 bp = 6.64%; copies 2-10 per organelle, liver 2,000-20,000, oocyte
 * ~100,000); the bottleneck census (p = 0.4: Var 0.012 / SD 0.1095 at
 * n = 20 vs 0.048 / 0.2191 at n = 5, the x4 law); the threshold register
 * (60-90%); the disease register (LHON m.11778G>A 1988 ND4; MELAS
 * m.3243A>G 1990 tRNA-Leu; MERRF m.8344A>G tRNA-Lys); the pedigree
 * arithmetic (mother of 3 -> 3 children -> 6 grandchildren: 9 descendants
 * inherit, paternal 0); the Eve register (Cann-Stoneking-Wilson 1987,
 * Nature; ~150,000-200,000 years; one woman among many).
 * Quiz keys — A [4,1,1,0,2]; B [2,2,1,4,3]; C [2,1,4,3,4]; D [4,2,0,3,4]
 * — pairwise distinct across the WHOLE book (ch.1-4's seventeen included,
 * 21 total) and FREE against the LIVE shipped bank (the run-57 probe,
 * census dumped 1161 lessons, 819 distinct keys).
 * Official ground: OpenStax Biology 2e ch.7 (Cellular Respiration) and
 * ch.8 (Photosynthesis) — CC BY, cited as ground, reproduced nowhere —
 * and NCERT class 11 ch.8 (the NEET register); the 1905/1967/1987
 * literature pins in SOURCE_LOG. STUDY-NEVER-REPRODUCE: every roster,
 * figure, Illustration, quiz item and exercise below is OUR OWN.
 */
"""

FOOTER = """

/* ==================================================================
 * the chapter export — cell biology ch.5, COMPLETE
 * ================================================================== */

export const chapter5: Chapter = {
  number: 5,
  slug: 'energy-organelles',
  title: 'The Energy Organelles',
  summary:
    'The power plants and their origin: mitochondria as the respiration site (double membrane, cristae, matrix, its own circular DNA); chloroplasts as the photosynthesis site (thylakoids, grana, stroma) with the plastid family beyond; the endosymbiosis theory\u2019s evidence — double membranes, own DNA, own ribosomes, binary fission, and the divide-and-conquer logic of an ancient engulfment; and the inheritance honesty: mitochondrial DNA passed mother-to-child, the register the genetics book prices at its chapter on extranuclear inheritance. Quiz keys pairwise distinct across the whole book and library-fresh. STUDY-NEVER-REPRODUCE: everything below is OUR OWN arithmetic on the pinned registers.',
  status: 'complete',
  lessons: [lessonCell5A, lessonCell5B, lessonCell5C, lessonCell5D],
}
"""

ch05_src = HEADER + lessons_glued + "\n" + FOOTER
WRITE(CH05, ch05_src)
print(f"JOB 1: {CH05} written ({len(ch05_src)} chars)")

# --------------------------------------------------------------------
# JOB 2 — swap book.ts
# --------------------------------------------------------------------
book = READ(BOOK)

if "import { chapter5 } from './ch-05'" not in book:
    assert "import { chapter4 } from './ch-04'" in book
    book = book.replace(
        "import { chapter4 } from './ch-04'",
        "import { chapter4 } from './ch-04'\nimport { chapter5 } from './ch-05'",
    )

planned_pat = re.compile(
    r"\{\n    number: 5,\n    slug: 'energy-organelles',.*?\n  \},\n",
    re.S,
)
m = planned_pat.search(book)
if not m and "import { chapter5 } from './ch-05'" in book and "lessons: chapter5.lessons," in book:
    print("JOB 2: planned ch.5 already swapped \u2014 skip (idempotent re-run)")
    m = None
elif not m:
    raise SystemExit("JOB 2 FAILED: the planned ch.5 object not found in book.ts")
chapter5_obj = """{
    number: 5,
    slug: 'energy-organelles',
    title: 'The Energy Organelles',
    summary:
      'The power plants and their origin: mitochondria as the respiration site (double membrane, cristae, matrix, its own circular DNA); chloroplasts as the photosynthesis site (thylakoids, grana, stroma) with the plastid family beyond; the endosymbiosis theory\\u2019s evidence \\u2014 double membranes, own DNA, own ribosomes, binary fission, and the divide-and-conquer logic of an ancient engulfment; and the inheritance honesty: mitochondrial DNA passed mother-to-child, the register the genetics book prices at its chapter on extranuclear inheritance.',
    status: 'complete',
    lessons: chapter5.lessons,
  },
"""
if m is not None:
    book = book[: m.start()] + chapter5_obj + book[m.end():]

# refresh the STATUS header comment
old_status = re.search(r"\* STATUS: IN-PROGRESS \(exam-gap lane run 43[^*]*?\*/", book, re.S)
if old_status:
    new_status = """* STATUS: IN-PROGRESS (exam-gap lane RUN 57, 2026-12-29) \u2014 ch.1 'The
 * Doctrines and the Tools' + ch.2 'The Fluid Mosaic' + ch.3 'The
 * Endomembrane System' COMPLETE and ch.4 'The Endomembrane System' COMPLETE
 * (17 written lessons, RUN 43's five-seat swarm) and ch.5 'The Energy
 * Organelles' COMPLETE (4/4 lessons, the ALL-SUBJECTS rotation slot 2's
 * biology visit; the STATE-time sibling collision checks NEGATIVE \u2014 no
 * dedicated biology lane exists). Chapters 6+ planned. Lesson ids use the
 * `cell-` prefix (verified unused across all existing lesson ids).
 */
"""
    book = book[: old_status.start()] + new_status + book[old_status.end():]
else:
    print("WARN: STATUS header not matched verbatim \u2014 left as-is")

WRITE(BOOK, book)
print(f"JOB 2: {BOOK} swapped (planned ch.5 -> shipped chapter5, STATUS refreshed)")

# --------------------------------------------------------------------
# JOB 3 — TOUCH every written file
# --------------------------------------------------------------------
for p in (CH05, BOOK, os.path.join(ST, "ch-01.ts"), os.path.join(ST, "ch-02.ts"), os.path.join(ST, "ch-03.ts"), os.path.join(ST, "ch-04.ts")):
    os.utime(p)
print("JOB 3: files TOUCHED")
print("ASSEMBLY COMPLETE")
