#!/usr/bin/env python3
"""assemble_stat5.py — the EXAM-GAP LANE RUN 42 assembler for the LockIn Library.

ADVANCES STATISTICS (Mathematics shelf) chapter 5 'Probability Meets Data:
Sampling Distributions' COMPLETE: builds ch-05.ts from the four wip parts
(census green: A 7,256w / B 6,098w / C 6,082w / D 8,482w = 27,918 chapter
words; pin_check_stat5.py 171/171 GREEN pre-prose — re-pinned at RUN 42
STATE: seat C's key [2,4,1,0,2] had been shipped by the cs lane's
algorithms ch.3, replaced with [4,0,4,3,4]; check_stat5_all.ts census ALL
PASS), swaps book.ts's planned ch.5 object for the shipped chapter5, and
refreshes the book STATUS header. (The assemble_stat4.py pattern, RUN 29.)

  JOB 1  build src/.../mathematics/statistics/ch-05.ts
         (four lessons + the chapter export)
  JOB 2  swap book.ts planned ch.5 -> shipped ch.5 + refresh the STATUS header
  JOB 3  TOUCH every written file after assembly (the mtime law)

Run:  cd /home/z/my-project && python3 scripts/assemble_stat5.py
"""

import os
import re

ROOT = "/home/z/my-project"
ST = os.path.join(ROOT, "src/data/library/books/mathematics/statistics")
WIP = os.path.join(ROOT, "docs/research/stat-ch05-wip")
CH05 = os.path.join(ST, "ch-05.ts")
BOOK = os.path.join(ST, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-stat501.ts", "part-stat502.ts", "part-stat503.ts", "part-stat504.ts"]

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
 * Statistics — chapter 5 "Probability Meets Data: Sampling Distributions"
 * (whole-chapter 4-of-4: EXAM-GAP LANE RUN 42, 2026-12-22 — the ALL-SUBJECTS
 * rotation slot 1's mathematics visit completed from the run-41 staged
 * ground; the STATE-time collision checks were NEGATIVE — the maths lane
 * is on geometry cg-* ch.3 and every sibling pointer read clean). Seats:
 * A staged whole at run 41 (the wave died, the solo relaunch staged);
 * B/C/D ORCHESTRATOR-WRITES at run 42 per the standing empty-death ladder
 * (the wave + two solo relaunches died empty; the eng-RUN-31/cs-RUN-69
 * precedent). Helpers statA..statD with disjoint prefixes.
 *
 * THE PIN REGISTER: docs/research/stat-ch05-wip/pin_check_stat5.py
 * (171/171 GREEN, run BEFORE any prose; the t table and chi-square/F
 * criticals COMPUTED by numeric integration, cross-checked against scipy
 * to 3 dp). Pinned census this chapter: the die census (mu 3.5, sigma²
 * 35/12 = 2.9167, sigma 1.7078), the SD over root n ladder (1.7078,
 * 1.2078, 0.8539, 0.5693, 0.2846, 0.2135, 0.1708 at n = 1..100 rungs),
 * the enumerated {1,2,3} registers with/without replacement (Var 1/3 vs
 * 1/6), the N = 6 crew fpc register, Chebyshev 0.2848 vs normal 0.0610;
 * the skewed teaching population {1,2,2,3,7} (mu 3, var 4.4, sigma
 * 2.0976), SD(x-bar) 0.29966 at n = 49, z 1.6686 -> 0.0476; the die-36
 * honesty register (6^36 = 10314424798490535546171949056, EXACT
 * P(sum >= 144) = 0.04379, naive 0.0395 at z 1.7566, cc 0.0438 at
 * z 1.7078); the service register (0.25; 0.9452; 0.0228), the bolts
 * register (0.16; 0.1056; 0.9392); the proportion engine (SD(p-hat)
 * 0.030984, np 100, n(1-p) 150, 0.0533); the binomial trio (exact
 * 0.1013, naive 0.0786, cc 0.1015); the batch register (mean 10.1111,
 * s² 0.07361, s 0.2713, t 1.2286, df 8, crit 2.306, NOT significant)
 * and the brewing register (mean 13.1, s² 0.1 exactly, s 0.3162,
 * t 6.957, df 3, crit 3.182, significant); the tail prices at 2.0
 * (0.1476 Cauchy / 0.0697 df 3 / 0.0367 df 10 / 0.0228 normal); the
 * two-tail t table df 1..10 (12.706 .. 2.228), df 100 -> 1.984, z
 * 1.960; the chi-square construction laws and table df 1..10 (3.841 ..
 * 18.307), the dice teaser (n 110, E 18.3333, statistic 2.0364, crit
 * 11.070); the F family (F(1,5) = t(5)² = 6.608; cells F(5,10) 3.326,
 * F(10,5) 4.735, F(5,7) 3.972), the variance-ratio register (14/4.2 =
 * 3.3333 vs 3.972, NOT significant) and E[F] = d2/(d2-2) (1.25 at
 * d2 10). Quiz keys — A [1,3,0,4,1]; B [0,2,4,1,0]; C [4,0,4,3,4]
 * (RE-PINNED at RUN 42 STATE: [2,4,1,0,2] was shipped by the cs lane's
 * algorithms ch.3; the replacement probed FREE vs the LIVE 733-tuple
 * bank); D [1,1,3,0,4] — pairwise distinct across the WHOLE book
 * (ch.1-4's fourteen included) and free against the LIVE shipped bank.
 * Official ground: OpenStax Introductory Statistics (CC BY, the
 * sampling-distribution and CLT chapters — cited as ground, reproduced
 * nowhere), the Gosset 1908 Biometrika register (cited history, told in
 * OUR OWN words), the digital SAT / JEE Main / A-Level / IB / CUET-UG /
 * NEET-PG / USMLE exam drivers per the EXAM_REGISTRY research.
 * STUDY-NEVER-REPRODUCE: every roster, figure, Illustration, quiz item
 * and exercise below is OUR OWN.
 */
"""

FOOTER = """

/* ==================================================================
 * the chapter export — statistics ch.5, COMPLETE
 * ================================================================== */

export const chapter5: Chapter = {
  number: 5,
  slug: 'probability-meets-data',
  title: 'Probability Meets Data: Sampling Distributions',
  summary:
    'The bridge from Probability Theory: random sampling done honestly, the sample mean as a random variable, the standard error, the sampling distribution of the mean for large samples (the central limit theorem APPLIED \u2014 its proof remaining Probability Theory\u2019s promise), the finite-population correction, Student\u2019s t introduced for small samples with its story verified (Gosset, 1908), and the chi-square and F distributions introduced as the tables the testing chapters will spend. Quiz keys pairwise distinct across the whole book and library-fresh. STUDY-NEVER-REPRODUCE: everything below is OUR OWN arithmetic on the pinned registers.',
  status: 'complete',
  lessons: [lessonStatA, lessonStatB, lessonStatC, lessonStatD],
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
    r"\{\n    number: 5,\n    slug: 'probability-meets-data',.*?\n  \},\n",
    re.S,
)
m = planned_pat.search(book)
if not m:
    raise SystemExit("JOB 2 FAILED: the planned ch.5 object not found in book.ts")
chapter5_obj = """{
    number: 5,
    slug: 'probability-meets-data',
    title: 'Probability Meets Data: Sampling Distributions',
    summary:
      'The bridge from Probability Theory: random sampling done honestly, the sample mean as a random variable, the standard error, the sampling distribution of the mean for large samples (the central limit theorem applied \u2014 its proof remaining Probability Theory\u2019s promise), the finite-population correction, Student\u2019s t introduced for small samples with its story verified (Gosset, 1908), and the chi-square and F distributions introduced as the tables the testing chapters will spend.',
    status: 'complete',
    lessons: chapter5.lessons,
  },
"""
book = book[: m.start()] + chapter5_obj + book[m.end():]

# refresh the STATUS header comment
old_status = re.search(r"\* STATUS: IN-PROGRESS \(exam-gap lane RUN 29, 2026-12-17\)[^*]*?\*/", book, re.S)
if old_status:
    new_status = """* STATUS: IN-PROGRESS (exam-gap lane RUN 42, 2026-12-22) \u2014 ch.1 'Data and
 * Its Shapes' + ch.2 'Central Tendency' + ch.3 'Dispersion' + ch.4
 * 'Bivariate Data: Correlation and Regression' COMPLETE (14 written
 * lessons) and ch.5 'Probability Meets Data: Sampling Distributions'
 * COMPLETE (4/4 lessons, the ALL-SUBJECTS rotation slot 1's mathematics
 * visit closed from the run-41 staged ground; the STATE-time sibling
 * collision checks NEGATIVE \u2014 the maths lane holds geometry cg-* ch.3).
 * Chapters 6-8 planned (13 planned lessons). Lesson ids use the `stat-`
 * prefix (verified unused across all existing lesson ids).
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
