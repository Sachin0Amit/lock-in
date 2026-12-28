#!/usr/bin/env python3
"""assemble_stat6.py — the EXAM-GAP LANE RUN 56 assembler for the LockIn Library.

ADVANCES STATISTICS (Mathematics shelf) chapter 6 'Estimation and Confidence'
COMPLETE: builds ch-06.ts from the four wip parts (census green: A 8,169w /
B 6,974w / C 6,149w / D 6,972w = 28,264 chapter words; pin_check_stat6.py
131/131 GREEN pre-prose — re-verified live at RUN 56 STATE; keys seated FREE
vs the LIVE 810-distinct census + the 18-key statistics bank), swaps book.ts's
planned ch.6 object for the shipped chapter6, and refreshes the book STATUS
header. (The assemble_stat5.py pattern, RUN 42; seat C was ORCHESTRATOR-WRITTEN
this run — the wave and both solo relaunches died empty, no staged remains; the
run-42 standing empty-death ladder, the eng-RUN-31/cs-RUN-69 precedent. Seats
A/B/D staged by swarm agents on the banked specs; seat B's staged file carried
a comment-terminator slip (t*/z* inside a block comment) fixed at source
before assembly.)

  JOB 1  build src/.../mathematics/statistics/ch-06.ts
         (four lessons + the chapter export)
  JOB 2  swap book.ts planned ch.6 -> shipped ch.6 + refresh the STATUS header
  JOB 3  TOUCH every written file after assembly (the mtime law)

Run:  cd /home/z/my-project && python3 scripts/assemble_stat6.py
"""

import os
import re

ROOT = "/home/z/my-project"
ST = os.path.join(ROOT, "src/data/library/books/mathematics/statistics")
WIP = os.path.join(ROOT, "docs/research/stat-ch06-wip")
CH06 = os.path.join(ST, "ch-06.ts")
BOOK = os.path.join(ST, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-stat601.ts", "part-stat602.ts", "part-stat603.ts", "part-stat604.ts"]

# --------------------------------------------------------------------
# JOB 1 — build ch-06.ts
# --------------------------------------------------------------------
bodies = []
for part in PARTS:
    src = READ(os.path.join(WIP, part))
    src = re.sub(r"^import type \{[^}]*\} from '[^']*'\n", "", src, count=1, flags=re.M)
    bodies.append(src.strip())

lessons_glued = "\n\n".join(bodies)

HEADER = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Statistics — chapter 6 "Estimation and Confidence"
 * (whole-chapter 4-of-4: EXAM-GAP LANE RUN 56, 2026-12-28 — the ALL-SUBJECTS
 * rotation slot 1's mathematics visit completed from the run-55 staged
 * ground; the STATE-time collision checks were NEGATIVE — the figures lane
 * is on elementary-algebra and every sibling pointer read clean; no dedicated
 * statistics sibling exists. Seats A/B/D staged by swarm agents on the banked
 * specs; seat C ORCHESTRATOR-WRITTEN on its spec after the wave and two solo
 * relaunches died empty — the run-42 standing empty-death ladder. Helpers
 * statA..statD with disjoint prefixes.)
 *
 * THE PIN REGISTER: docs/research/stat-ch06-wip/pin_check_stat6.py
 * (131/131 GREEN, run BEFORE any prose; closed forms df 1-2 + symmetric
 * Simpson df>=3, scipy cross-checked 12/12; the engine caught 4 real pin
 * slips + the Simpson infinite-tail bug before any prose). Pinned census
 * this chapter: the die census carried (mu 3.5, sigma² 35/12 = 2.9167,
 * sigma 1.7078); the {2,4,6} sample register (xbar 4.0, sum sq dev 8, s²
 * 4 with n-1 vs 2.6667 with n); the algebra identity 8.75 − 0.75 = 8;
 * the exact 36-ordered-pair enumeration (E[xbar] 3.5 EXACT, E[s²] 2.9167
 * with n-1 vs 1.4583 with n); the bias ladder (n-1)/n = 0.5, 0.75, 0.8889,
 * 0.9722, 0.99; the 216-triple median-vs-mean efficiency census (Var mean
 * 0.9722 vs Var median 1.8796, relative efficiency 0.5172, E[median] 3.5);
 * the Chebyshev consistency ladder 0.4667/0.1167/0.0292 vs the normal
 * approximation 0.0034 at n=100 (z 2.9277); the z* census (90% 1.6449,
 * 95% 1.9600 erf-exact 1.959964, 99% 2.5758); the sugar-bag register
 * (sigma 5 g, n 25, xbar 502 g: SE 1.0; intervals 90% [500.355, 503.645],
 * 95% [500.04, 503.96], 99% [499.424, 504.576]; widths 3.2898/3.92/5.1516);
 * the width ladder 3.92/1.96/0.98 at n 25/100/400; the capture identity
 * 2*Phi(1.959964) − 1 = 0.95 exactly; the t* table df 1..10 (12.706 ..
 * 2.228), df 30 2.042, df 100 1.984; the fattening ratios 1.4166/1.1542/
 * 1.0420/1.0122 at df 4/9/30/100; the brewing register (fills {501.2,
 * 498.7, 500.3, 499.8}: xbar 500.0, s² 1.0867, s 1.0424, SE 0.5212, 95%
 * CI [498.3413, 501.6587], 90% CI [498.7734, 501.2266]); the seedling
 * register (240/400: p-hat 0.6, SE 0.0245, margin 0.0480, CI [0.5520,
 * 0.6480]); the rare-event register (1/40: p-hat 0.025, Wald SE 0.0247,
 * margin 0.0484, Wald CI [−0.0234, 0.0734] with the negative lower end
 * NAMED); the Wilson register (center 0.0666, half-width 0.0622, CI
 * [0.0044, 0.1288]); the plus-four register (p-tilde 3/44 = 0.0682, SE
 * 0.0380, CI [−0.0063, 0.1427]); the sample-size ladder (worst case
 * p = 0.5, ROUND UP: 385/1068/1537/9604 at m 0.05/0.03/0.025/0.01; the
 * quadruple law 385 → 1537; prior-p raw 1024.4267 → 1025, 43 studies
 * saved); the mean design version (raw 96.04 → 97 at m 1; raw 384.16 →
 * 385 at m 0.5); the polling standard (±3 points = n 1068); the binomial
 * capture census (P(exactly 95 of 100) = 0.1800; P(≥97) = 0.2578; P(≤92)
 * = 0.1280; P(93..96) = 0.6142); the individuals-vs-mean contrast (CI
 * width 3.92 vs band width 19.6 — ratio exactly 5); the price register
 * (99%/95% width 1.3142, 99/90 1.5659); the three hypothetical die
 * intervals at n = 64 (SE 0.2135, margin 0.4184: [2.8616, 3.6984] and
 * [3.4816, 4.3184] capture, [2.6316, 3.4684] misses).
 * Quiz keys — A [1,2,3,1,4]; B [1,3,3,4,2]; C [3,0,0,4,1]; D [1,4,4,3,0]
 * — pairwise distinct across the WHOLE book (ch.1-5's eighteen included)
 * and FREE against the LIVE shipped bank (the run-55 probe, census dumped
 * 1152 lessons, 810 distinct keys).
 * Official ground: OpenStax Introductory Statistics 2e ch.8 (the
 * confidence-interval chapter — CC BY, cited as ground, reproduced
 * nowhere) and the IIT JAM MS 2026 syllabus Section 9 'Estimation' (the
 * official JAM 2026 MS syllabus PDF, transcribed verbatim in SOURCE_LOG).
 * STUDY-NEVER-REPRODUCE: every roster, figure, Illustration, quiz item
 * and exercise below is OUR OWN.
 */
"""

FOOTER = """

/* ==================================================================
 * the chapter export — statistics ch.6, COMPLETE
 * ================================================================== */

export const chapter6: Chapter = {
  number: 6,
  slug: 'estimation-and-confidence',
  title: 'Estimation and Confidence',
  summary:
    'Speaking about the unknown: point estimates and their properties (unbiasedness, efficiency \u2014 the sample variance\u2019s n\u22121 explained by derivation, not folklore), confidence intervals for means (known and unknown \u03c3, the t cases), for proportions (with the Wald interval\u2019s honest weakness named and the Wilson and plus-four repairs seated), sample-size determination (the margin\u2013confidence\u2013size tradeoff priced exactly, the round-up law), and the reading discipline: what a confidence interval does and does not promise. Quiz keys pairwise distinct across the whole book and library-fresh. STUDY-NEVER-REPRODUCE: everything below is OUR OWN arithmetic on the pinned registers.',
  status: 'complete',
  lessons: [lessonStatA, lessonStatB, lessonStatC, lessonStatD],
}
"""

ch06_src = HEADER + lessons_glued + "\n" + FOOTER
WRITE(CH06, ch06_src)
print(f"JOB 1: {CH06} written ({len(ch06_src)} chars)")

# --------------------------------------------------------------------
# JOB 2 — swap book.ts
# --------------------------------------------------------------------
book = READ(BOOK)

if "import { chapter6 } from './ch-06'" not in book:
    assert "import { chapter5 } from './ch-05'" in book
    book = book.replace(
        "import { chapter5 } from './ch-05'",
        "import { chapter5 } from './ch-05'\nimport { chapter6 } from './ch-06'",
    )

planned_pat = re.compile(
    r"\{\n    number: 6,\n    slug: 'estimation-and-confidence',.*?\n  \},\n",
    re.S,
)
m = planned_pat.search(book)
if not m and "import { chapter6 } from './ch-06'" in book and "lessons: chapter6.lessons," in book:
    print("JOB 2: planned ch.6 already swapped \u2014 skip (idempotent re-run)")
    m = None
elif not m:
    raise SystemExit("JOB 2 FAILED: the planned ch.6 object not found in book.ts")
chapter6_obj = """{
    number: 6,
    slug: 'estimation-and-confidence',
    title: 'Estimation and Confidence',
    summary:
      'Speaking about the unknown: point estimates and their properties (unbiasedness, efficiency \u2014 the sample variance\u2019s n\u22121 explained by derivation, not folklore), confidence intervals for means (known and unknown \u03c3, the t cases), for proportions (with the Wald interval\u2019s honest weakness named and the Wilson and plus-four repairs seated), sample-size determination (the margin\u2013confidence\u2013size tradeoff priced exactly, the round-up law), and the reading discipline: what a confidence interval does and does not promise.',
    status: 'complete',
    lessons: chapter6.lessons,
  },
"""
if m is not None:
    book = book[: m.start()] + chapter6_obj + book[m.end():]

# refresh the STATUS header comment
old_status = re.search(r"\* STATUS: IN-PROGRESS \(exam-gap lane RUN 42, 2026-12-22\)[^*]*?\*/", book, re.S)
if old_status:
    new_status = """* STATUS: IN-PROGRESS (exam-gap lane RUN 56, 2026-12-28) \u2014 ch.1 'Data and
 * Its Shapes' + ch.2 'Central Tendency' + ch.3 'Dispersion' + ch.4
 * 'Bivariate Data: Correlation and Regression' COMPLETE (14 written
 * lessons) and ch.5 'Probability Meets Data: Sampling Distributions'
 * COMPLETE (4/4 lessons, RUN 42) and ch.6 'Estimation and Confidence'
 * COMPLETE (4/4 lessons, the ALL-SUBJECTS rotation slot 1's mathematics
 * visit closed from the run-55 staged ground; the STATE-time sibling
 * collision checks NEGATIVE \u2014 the figures lane is on elementary-algebra
 * and no dedicated statistics sibling exists). Chapters 7-8 planned
 * (9 planned lessons). Lesson ids use the `stat-` prefix (verified
 * unused across all existing lesson ids).
 */
"""
    book = book[: old_status.start()] + new_status + book[old_status.end():]
else:
    print("WARN: STATUS header not matched verbatim \u2014 left as-is")

WRITE(BOOK, book)
print(f"JOB 2: {BOOK} swapped (planned ch.6 -> shipped chapter6, STATUS refreshed)")

# --------------------------------------------------------------------
# JOB 3 — TOUCH every written file
# --------------------------------------------------------------------
for p in (CH06, BOOK, os.path.join(ST, "ch-01.ts"), os.path.join(ST, "ch-02.ts"), os.path.join(ST, "ch-03.ts"), os.path.join(ST, "ch-04.ts"), os.path.join(ST, "ch-05.ts")):
    os.utime(p)
print("JOB 3: files TOUCHED")
print("ASSEMBLY COMPLETE")
