#!/usr/bin/env python3
"""assemble_stat4.py — the EXAM-GAP LANE RUN 29 assembler for the LockIn Library.

ADVANCES STATISTICS (Mathematics shelf, book #19) chapter 4 'Bivariate
Data: Correlation and Regression' COMPLETE: builds ch-04.ts from the four
wip parts (census green: A 6,046w / B 6,022w / C 6,032w / D 6,002w =
24,102 chapter words; pin_check_stat4.py 185/185 GREEN pre-prose;
check_stat4_all.ts census ALL PASS), swaps book.ts's planned ch.4 object
for the shipped chapter4, and refreshes the book STATUS header.
(The assemble_qchem2.py pattern, RUN 28.)

  JOB 1  build src/.../mathematics/statistics/ch-04.ts
         (four lessons + the chapter export)
  JOB 2  swap book.ts planned ch.4 -> shipped ch.4 + refresh the STATUS header
  JOB 3  TOUCH every written file after assembly (the mtime law)

Run:  cd /home/z/my-project && python3 scripts/assemble_stat4.py
"""

import os
import re

ROOT = "/home/z/my-project"
ST = os.path.join(ROOT, "src/data/library/books/mathematics/statistics")
WIP = os.path.join(ROOT, "docs/research/stat-ch04-wip")
CH04 = os.path.join(ST, "ch-04.ts")
BOOK = os.path.join(ST, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-stat401.ts", "part-stat402.ts", "part-stat403.ts", "part-stat404.ts"]

# --------------------------------------------------------------------
# JOB 1 — build ch-04.ts
# --------------------------------------------------------------------
bodies = []
for part in PARTS:
    src = READ(os.path.join(WIP, part))
    src = re.sub(r"^import type \{[^}]*\} from '[^']*'\n", "", src, count=1, flags=re.M)
    bodies.append(src.strip())

lessons_glued = "\n\n".join(bodies)

HEADER = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Statistics — chapter 4 "Bivariate Data: Correlation and Regression"
 * (whole-chapter 4-of-4: EXAM-GAP LANE RUN 29, 2026-12-17 — the ALL-SUBJECTS
 * rotation slot 1's mathematics visit; the STATE-time maths-lane collision
 * check was NEGATIVE — the maths lane is on arithmetic-and-number-systems
 * ch.4). Authored orchestrator-solo on the standing wall precedent (the
 * four swarm seats died empty; runs 5-28); the four seats are A/B/C/D with
 * disjoint prefixed helpers (statA..statD).
 *
 * THE PIN REGISTER: docs/research/stat-ch04-wip/pin_check_stat4.py
 * (185/185 GREEN, run BEFORE any prose; it caught the drafted register's
 * 76 defects at first run — the misaligned quartet set-4 vectors, seven
 * dataset pins, one live-bank key collision). Pinned census this chapter:
 * the Anscombe quartet (cited, 1973): mean x 9.00, mean y 7.50, var x 11.00,
 * var y 4.1273/4.1276/4.1226/4.1232, r 0.8164/0.8162/0.8163/0.8165, the same
 * line y = 3.00 + 0.500x, SS_res 13.76/13.78/13.76/13.74; the HH census
 * (hours-marks, n=10): cov 42.44, sx 3.204, sy 14.095, r 0.940, r2 0.883,
 * line y-hat = 30.714 + 4.134x, y-hat(11) = 76.19, SS 1788 = 1579.3 + 208.7;
 * the REG census (n=8): Sxx 42, Syy 308, Sxy 112, r 0.985, r2 0.970, line
 * y-hat = 9.5 + 2.667x, x-on-y 0.3636 and -3.3182, SS 308 = 298.667 + 9.333,
 * y-hat(2) 14.833 / y-hat(10) 36.167, angle tan 0.0100 (0.57 deg), product
 * 32/33; the Spearman registers (judges 0.929 sum d2 6, reversal -1 of 70,
 * transpositions 0.829, examiners 0.927 sum d2 12, ties exact 0.970 /
 * textbook 0.969 / naive 0.970, cube census r 0.932 rs 1, reversal budget
 * n(n2-1)/3 = 70@n6 168@n8, four-swaps 0.905); the toward-mean mini census
 * (r 0.927, slope 0.554, y-hat(74) 71.25, gaps 7.000 -> 3.875); the JEE
 * registers (0.64x1.5625=1, 0.36/1.5=0.24, tan 0.6). Quiz keys —
 * A [1,1,4,0,3]; B [2,2,0,4,3]; C [3,3,1,0,4]; D [4,4,0,1,2] — pairwise
 * distinct across the WHOLE book (ch.1-3's ten included) and free against
 * the LIVE shipped bank (629 tuples).
 * Official ground: the digital SAT Problem Solving and Data Analysis
 * standards (College Board, re-verified), the CUET/A-Level/IB/AP statistics
 * registers, and the cited primary sources (Anscombe 1973, Spearman 1904,
 * Pearson 1896, Galton 1886). STUDY-NEVER-REPRODUCE: every roster, figure,
 * Illustration, quiz item and exercise below is OUR OWN.
 */

/* ==================================================================
 * seat A — lesson 4.1 'Scatter Diagrams and the Anscombe Discipline'
 * ================================================================== */

"""

FOOTER = """

/* ==================================================================
 * the chapter export — statistics ch.4, COMPLETE
 * ================================================================== */

export const chapter4: Chapter = {
  number: 4,
  slug: 'correlation-and-regression',
  title: 'Bivariate Data: Correlation and Regression',
  summary:
    'Two variables at last: scatter diagrams read honestly (the Anscombe discipline \u2014 same numbers, different stories, the four plots priced), Karl Pearson\u2019s correlation coefficient derived and bounded (\u22121 \u2264 r \u2264 1 proved), Spearman\u2019s rank correlation, and the two regression lines \u2014 least squares DERIVED from the calculus of Differential Calculus and re-read as Linear Algebra\u2019s projection (the cross-reference both books asked for), with the regression-to-the-mean phenomenon named honestly. Quiz keys pairwise distinct across the whole book and library-fresh. STUDY-NEVER-REPRODUCE: everything below is OUR OWN arithmetic on the pinned registers.',
  status: 'complete',
  lessons: [lessonStatA, lessonStatB, lessonStatC, lessonStatD],
}
"""

ch04_src = HEADER + lessons_glued + "\n" + FOOTER
WRITE(CH04, ch04_src)
print(f"JOB 1: {CH04} written ({len(ch04_src)} chars)")

# --------------------------------------------------------------------
# JOB 2 — swap book.ts
# --------------------------------------------------------------------
book = READ(BOOK)

if "import { chapter4 } from './ch-04'" not in book:
    assert "import { chapter3 } from './ch-03'" in book
    book = book.replace(
        "import { chapter3 } from './ch-03'",
        "import { chapter3 } from './ch-03'\nimport { chapter4 } from './ch-04'",
    )

planned_pat = re.compile(
    r"\{\n    number: 4,\n    slug: 'correlation-and-regression',.*?\n  \},\n",
    re.S,
)
m = planned_pat.search(book)
if not m:
    raise SystemExit("JOB 2 FAILED: the planned ch.4 object not found in book.ts")
chapter4_obj = """{
    number: 4,
    slug: 'correlation-and-regression',
    title: 'Bivariate Data: Correlation and Regression',
    summary:
      'Two variables at last: scatter diagrams read honestly (the Anscombe discipline), Karl Pearson\u2019s correlation coefficient derived and bounded, Spearman\u2019s rank correlation, and the two regression lines \u2014 least squares derived from the calculus and re-read as the projection, with regression to the mean named honestly.',
    status: 'complete',
    lessons: chapter4.lessons,
  },
"""
book = book[: m.start()] + chapter4_obj + book[m.end():]

# refresh the STATUS header comment
old_status = re.search(r"\* STATUS: IN-PROGRESS \(exam-gap lane runs 1-2 \+ 10[^*]*?\*/", book, re.S)
if old_status:
    new_status = """* STATUS: IN-PROGRESS (exam-gap lane RUN 29, 2026-12-17) \u2014 ch.1 'Data and
 * Its Shapes' + ch.2 'Central Tendency' + ch.3 'Dispersion' COMPLETE (10
 * written lessons) and ch.4 'Bivariate Data: Correlation and Regression'
 * COMPLETE (4/4 lessons, the ALL-SUBJECTS rotation slot 1's mathematics
 * visit; the maths-lane collision check NEGATIVE at STATE time \u2014 the
 * maths lane is on arithmetic-and-number-systems ch.4). Chapters 5-8
 * planned (13 planned lessons). Lesson ids use the `stat-` prefix (verified
 * unused across all existing lesson ids).
 */
"""
    book = book[: old_status.start()] + new_status + book[old_status.end():]
else:
    print("WARN: STATUS header not matched verbatim \u2014 left as-is")

WRITE(BOOK, book)
print(f"JOB 2: {BOOK} swapped (planned ch.4 -> shipped chapter4, STATUS refreshed)")

# --------------------------------------------------------------------
# JOB 3 — TOUCH every written file
# --------------------------------------------------------------------
for p in (CH04, BOOK, os.path.join(ST, "ch-01.ts"), os.path.join(ST, "ch-02.ts"), os.path.join(ST, "ch-03.ts")):
    os.utime(p)
print("JOB 3: files TOUCHED")
print("ASSEMBLY COMPLETE")
