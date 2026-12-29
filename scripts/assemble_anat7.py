#!/usr/bin/env python3
"""assemble_anat7.py — the EXAM-GAP LANE RUN 58 assembler for the LockIn Library.

ADVANCES ANATOMY (medical-sciences shelf) chapter 7 'The Embryology for the
Clinic' COMPLETE: builds ch-07.ts from the four wip parts (census green:
A 7,552w / B 6,003w / C 6,030w / D 6,045w = 25,630 chapter words;
pin_check_anat7.py 103/103 GREEN pre-prose, re-verified post-staging; keys
seated FREE vs the LIVE 1175-lesson 827-distinct census + the 25-key
anatomy bank via docs/research/anatomy-ch07-wip/probe_anat7_keys.py), swaps
book.ts's planned ch.7 object for the shipped chapter7, and refreshes the
book STATUS header. (The assemble_cell5.py pattern, RUN 57. Wave 1 landed
seat A only; wave 2 landed seat A again; B/C/D ORCHESTRATOR DIRECT-WRITTEN
on the banked specs after empty deaths — the run-42/56/57 standing ladder.
A MID-FIRE SANDBOX RECYCLE reverted the tree once; the ground was re-derived
from the orchestrator's context and re-committed per-file. Helpers
a71..a74 with disjoint prefixes.)

  JOB 1  build src/.../medical-sciences/anatomy/ch-07.ts
  JOB 2  swap book.ts planned ch.7 -> shipped ch.7 + refresh the STATUS header
  JOB 3  TOUCH every written file after assembly (the mtime law)

Run:  cd /home/z/my-project && python3 scripts/assemble_anat7.py
"""

import os
import re

ROOT = "/home/z/my-project"
ST = os.path.join(ROOT, "src/data/library/books/medical-sciences/anatomy")
WIP = os.path.join(ROOT, "docs/research/anatomy-ch07-wip")
CH07 = os.path.join(ST, "ch-07.ts")
BOOK = os.path.join(ST, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-anat701.ts", "part-anat702.ts", "part-anat703.ts", "part-anat704.ts"]

# --------------------------------------------------------------------
# JOB 1 — build ch-07.ts
# --------------------------------------------------------------------
bodies = []
for part in PARTS:
    src = READ(os.path.join(WIP, part))
    src = re.sub(r"^import type \{[^}]*\} from '[^']*'\n", "", src, count=1, flags=re.M)
    bodies.append(src.strip())

lessons_glued = "\n\n".join(bodies)

HEADER = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Anatomy — chapter 7 "The Embryology for the Clinic"
 * (whole-chapter 4-of-4: EXAM-GAP LANE RUN 58, 2026-12-29 — the ALL-SUBJECTS
 * rotation slot 3's medical-sciences visit, the consecutive-fires law held
 * (RUN 57 authored biology); the STATE-time collision checks were NEGATIVE —
 * no dedicated medical sibling exists and every sibling pointer read clean.
 * Seat A staged whole by the swarm (the wave landed it twice); seats B/C/D
 * ORCHESTRATOR-WRITTEN on the banked specs after the empty-death ladder
 * (the run-42/56/57 precedent). A mid-fire sandbox recycle reverted the
 * tree once; the ground was re-derived from the orchestrator's context and
 * re-committed. Helpers a71..a74 with disjoint prefixes.)
 *
 * THE PIN REGISTER: docs/research/anatomy-ch07-wip/pin_check_anat7.py
 * (103/103 GREEN, run BEFORE any prose and re-verified post-staging).
 * Pinned census this chapter: the gamete registers (diploid 46 = 23 pairs,
 * gametes haploid 23; sperm ~200-300 million per ejaculate; oocytes ~2M at
 * birth -> ~400,000 at puberty = 20% -> ~400 ovulated = 0.1% of the
 * pubertal pool); the week-one ladder (ampulla; morula ~day 3 at 12-16
 * cells; blastocyst ~day 5; implantation begins ~day 6-7, completed
 * ~day 11-12, a ~5-day window); the week of twos (2 trophoblast + 2
 * embryonic layers + 2 cavities = 6); the streak ~day 15 and the three
 * germ layers; the neurulation windows (neural plate ~day 18; fusion
 * begins ~day 22; rostral neuropore ~day 25; caudal ~day 27-28, a ~2.5-day
 * spread); somites ~day 20 at ~3/day, ~42-44 pairs (4+8+12+5+5+8 = 42,
 * +2 = 44); NTDs ~1 per 1000 (population-dependent); the folate honesty
 * (MRC 1991: 4 mg/day -> 72% recurrence; the public register 400 ug/day ->
 * ~70% first occurrence; 72 > 70 priced straight); the heart registers
 * (cords day 18-19; fusion ~day 22; first beats day 22-23; five segments;
 * looping days 23-28; cushions ~week 5; muscular septum week 4; membranous
 * complete end of week 7; CHD ~1% = 10/1000; VSD ~25-30% of CHD with the
 * membranous subtype leading; the spiral septum weeks 5-7 with neural
 * crest; TGA the non-spiral failure; TOF the unequal division — four
 * features, the most common cyanotic defect; the ductus from the left 6th
 * arch — functional closure 10-15 h, anatomical weeks 1-3 = 168-504 h, the
 * ligamentum arteriosum; the three fetal shunts); the arch-and-pouch
 * census (6 arches numbered, the 5th absent -> 5 contribute; 5 pouches
 * numbered, the 5th vestigial -> 4 work; the nerve pairs 1->V, 2->VII,
 * 3->IX, 4->X superior laryngeal, 6->X recurrent; Meckel's four drops;
 * Reichert's four drops; arch 3 the hyoid's lower part; arch 4 the thyroid
 * cartilage, arch 6 the cricoid + arytenoids; pouches 1-4 with the descent
 * irony — inferior parathyroids from pouch 3 by the thymus's drag;
 * DiGeorge = 3rd + 4th pouch failure, 22q11.2, the triad; first-arch
 * syndrome; groove 1 the survivor, membrane 1 the eardrum); the twin
 * registers (dizygotic ~2/3, monozygotic ~1/3; the four-rung split ladder
 * days 1-3 / 3-8 / 8-13 / 13+ -> DC-DA ~25-30% / MC-DA ~65-70% the most
 * common / MC-MA ~1-2% / conjoined ~1 per 50,000-100,000; the all-twins
 * share 0.30 x 0.70 = 0.21); the critical-period register (weeks 3-8 =
 * days 15-56; week 3 = days 15-21; 8 x 7 = 56; all-or-none before; growth
 * + function after, the CNS the longest tail; thalidomide days 20-36
 * INSIDE the band, withdrawn 1961, ~10,000 affected; alcohol the leading
 * PREVENTABLE cause with no demonstrated safe floor; isotretinoin the
 * retinoid class; warfarin weeks 6-9; valproate NTD risk ~1-2%; rubella
 * the early-weeks triad; genotype + dose + timing).
 * Quiz keys — 7.1 [1,3,0,0,2]; 7.2 [0,4,2,0,1]; 7.3 [4,3,0,1,3];
 * 7.4 [2,3,4,1,4] — pairwise distinct across the WHOLE book (ch.1-6's
 * twenty-five included, 29 total) and FREE against the LIVE shipped bank
 * (the run-58 probe, census dumped 1175 lessons, 827 distinct keys).
 * Official ground: Moore's The Developing Human and Langman's registers
 * as named in SOURCE_LOG (cited as ground, reproduced nowhere); the MRC
 * Vitamin Study 1991 (Lancet) and the CDC folic-acid register; the
 * thalidomide-trust register. STUDY-NEVER-REPRODUCE: every roster, figure,
 * Illustration, quiz item and exercise below is OUR OWN.
 */
"""

FOOTER = """

/* ==================================================================
 * the chapter export — anatomy ch.7, COMPLETE
 * ================================================================== */

export const chapter7: Chapter = {
  number: 7,
  slug: 'embryology-clinical',
  title: 'The Embryology for the Clinic',
  summary:
    'The congenital register (the arc cross-referenced to developmental-biology — the clinic owns the malformation\u2019s consequences): the gametogenesis-and-fertilisation preview; the first three weeks\u2019 arc (the gastrulation-and-neurulation craft with the neural-tube defect\u2019s folate honesty priced straight); the organogenesis highlights (the heart\u2019s septation with the congenital-heart registers — the septal-and-ductal defects priced for the paediatric clinic; the pharyngeal arches-and-pouches with the branchial consequence; the urogenital-and-palatal crafts); the twinning register (the monozygotic\u2019s dizygotic honesty with the chorion-and-amnion consequence); and the teratology register (the critical-period honesty with the classic agents — the thalidomide receipt priced straight).',
  status: 'complete',
  lessons: [lessonAnat701, lessonAnat702, lessonAnat703, lessonAnat704],
}
"""

ch07_src = HEADER + lessons_glued + "\n" + FOOTER
WRITE(CH07, ch07_src)
print(f"JOB 1: {CH07} written ({len(ch07_src)} chars)")

# --------------------------------------------------------------------
# JOB 2 — swap book.ts
# --------------------------------------------------------------------
book = READ(BOOK)

if "import { chapter7 } from './ch-07'" not in book:
    assert "import { chapter6 } from './ch-06'" in book
    book = book.replace(
        "import { chapter6 } from './ch-06'",
        "import { chapter6 } from './ch-06'\nimport { chapter7 } from './ch-07'",
    )

planned_pat = re.compile(
    r"\{\n    number: 7,\n    slug: 'embryology-clinical',.*?\n  \},\n",
    re.S,
)
m = planned_pat.search(book)
if not m and "import { chapter7 } from './ch-07'" in book and "lessons: chapter7.lessons," in book:
    print("JOB 2: planned ch.7 already swapped — skip (idempotent re-run)")
    m = None
elif not m:
    raise SystemExit("JOB 2 FAILED: the planned ch.7 object not found in book.ts")
chapter7_obj = """{
    number: 7,
    slug: 'embryology-clinical',
    title: 'The Embryology for the Clinic',
    summary:
      'The congenital register (the arc cross-referenced to developmental-biology — the clinic owns the malformation\\u2019s consequences): the gametogenesis-and-fertilisation preview; the first three weeks\\u2019 arc (the gastrulation-and-neurulation craft with the neural-tube defect\\u2019s folate honesty priced straight); the organogenesis highlights (the heart\\u2019s septation with the congenital-heart registers — the septal-and-ductal defects priced for the paediatric clinic; the pharyngeal arches-and-pouches with the branchial consequence; the urogenital-and-palatal crafts); the twinning register (the monozygotic\\u2019s dizygotic honesty with the chorion-and-amnion consequence); and the teratology register (the critical-period honesty with the classic agents — the thalidomide receipt priced straight).',
    status: 'complete',
    lessons: chapter7.lessons,
  },
"""
if m is not None:
    book = book[: m.start()] + chapter7_obj + book[m.end():]

# refresh the STATUS header comment
old_status = re.search(r"\* STATUS: IN-PROGRESS \(exam-gap lane run 44[^*]*?\*/", book, re.S)
if old_status:
    new_status = """* STATUS: IN-PROGRESS (exam-gap lane RUN 58, 2026-12-29) — ch.1 'The
 * Language and the Planes' + ch.2 'The Upper Limb' + ch.3 'The Thorax'
 * + ch.4 'The Abdomen and the Pelvis' + ch.5 'The Head and Neck'
 * + ch.6 'The Neuroanatomy Core' COMPLETE (25 written lessons in 6
 * chapters) and ch.7 'The Embryology for the Clinic' COMPLETE (4/4
 * lessons, the ALL-SUBJECTS rotation slot 3's medical-sciences visit; the
 * STATE-time sibling collision checks NEGATIVE — no dedicated medical lane
 * exists). Chapter 8 planned. Lesson ids use the
 * `anat-` prefix (verified unused across all existing lesson ids).
 */
"""
    book = book[: old_status.start()] + new_status + book[old_status.end():]
else:
    print("WARN: STATUS header not matched verbatim — left as-is")

WRITE(BOOK, book)
print(f"JOB 2: {BOOK} swapped (planned ch.7 -> shipped chapter7, STATUS refreshed)")

# --------------------------------------------------------------------
# JOB 3 — TOUCH every written file
# --------------------------------------------------------------------
for p in (CH07, BOOK, os.path.join(ST, "ch-01.ts"), os.path.join(ST, "ch-02.ts"), os.path.join(ST, "ch-03.ts"), os.path.join(ST, "ch-04.ts"), os.path.join(ST, "ch-05.ts"), os.path.join(ST, "ch-06.ts")):
    os.utime(p)
print("JOB 3: files TOUCHED")
print("ASSEMBLY COMPLETE")
