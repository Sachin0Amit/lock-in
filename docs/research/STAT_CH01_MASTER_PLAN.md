# STATISTICS CH.1 'DATA AND ITS SHAPES' — MASTER PLAN (EXAM-GAP LANE RUN 1)

Owner directive (2026-11-29): *"do research on the internet ... if any of
the topics from those exams are missing ... include them and author those
chapters or lessons ... think of your own way of making enrichments."*

## Why this unit

The exam-gap research pass (2026-11-29, this run) established:

1. The library's PLANNED table of contents covers every topic of the 30
   researched examinations (the 2026-11-10 guarantee pass held against
   the fresh 2025-26 syllabi re-check: JEE Main 2026 units, digital SAT
   domains, A-Level 2017 statistics topics, IB AI Topic 4, HKDSE, H2 9758,
   BITSAT, VITEEE, IGCSE 0606 — no hard topic gaps found at plan level).
2. The real gap is WRITTEN coverage: 23 of 28 mathematics books have zero
   written lessons, and the most exam-universal family among them is
   DATA / STATISTICS: the digital SAT's 'Problem Solving and Data
   Analysis' domain (about 15% of the 44 questions), JEE Main 2026 unit
   'Statistics and Probability', A-Level Maths Statistics Topics 1-2
   (sampling; data presentation and interpretation), IB Math AI Topic 4
   (its largest topic), HKDSE M1, AP Statistics Units 1-2, CUET, CAT's
   data-interpretation craft, Gaokao's statistics questions.
3. Statistics book ch.1 'Data and Its Shapes' (3 planned lessons) is the
   doorway to that family — and it touches no lane in flight (maths lane:
   Geometry ch.8; cs: CF ch.8; eng: ch.4; hss: wh ch.3; physics/chemistry:
   their ch.1s; figures: foundation-mathematics 1.2).

## The unit (one chapter, whole-chapter swarm per RUN_PROTOCOL STEP 4)

| # | lesson id | title | quiz key |
|---|-----------|-------|----------|
| 1.1 | `stat-populations-samples-data-types` | Populations, Samples and Data Types | [1,3,0,2,1] |
| 1.2 | `stat-frequency-distributions-and-their-graphs` | Frequency Distributions and Their Graphs | [2,0,3,1,3] |
| 1.3 | `stat-reading-shape-before-numbers` | Reading Shape before Numbers | [0,2,1,3,2] |

Prerequisites chain: 1.1 ← `fm-collecting-and-tallying-data` +
`fm-mean-median-and-mode` (both written); 1.2 ← 1.1 +
`fm-bar-charts-line-graphs-and-pie-charts`; 1.3 ← 1.2 +
`fm-reading-graphs-critically`.

## The datasets (ALL pinned in pin_check_stat101.py — 84/84 GREEN)

- THE 40 HEIGHTS (cm): sum 6580, mean 164.5, median 164.5, mode 164
  (f=4), range 29 (min 150, max 179); raw order deterministic
  (fixed-seed permutation, printed by the engine).
- Grouped (classes 150-154 .. 175-179): f = [3,6,11,12,6,2],
  cum = [3,9,20,32,38,40]; marks 152..177; ogive knots
  (149.5,0)..(179.5,40); grouped median read 164.5; ogive Q1 159.9545,
  Q3 168.6667; grouped mean 164.25 vs raw 164.5 (the honesty note).
- THE 28 QUIZ SCORES: sum 182, mean 6.5 = median 6.5, bimodal 6 and 7
  (each 6 times) — feeds 1.3's dot plot.
- SHAPE SETS (1.3): SYMM (n 18, mean = median = 55, mirrored
  deviations); INCOME (n 20, mean 114.85 vs median 32.5 — right skew);
  LEFTSKEW (mean 6.4 < median 7); BASE→WITH (mean 10→19, median stays
  10 — the outlier moves the mean and not the median); A_SHAPE vs
  B_SHAPE (both mean 50, median 50; one symmetric, one bimodal — one
  number cannot carry shape).
- CLASS-COUNT rules: 2^5 = 32 < 40 ≤ 64 = 2^6 → about 6 classes;
  Sturges 1 + 3.3·log10(40) = 6.29 → 6; width ceil(29/6) = 5.
- OGIVE percent reads: 9/40 = 22.5%, 32/40 = 80%, 38/40 = 95%.

## Scope guards (no-duplication contract)

- 1.1: no histogram/ogive (1.2), no formal central-tendency definitions
  (fm 10.4 recalled, Statistics ch.2 owns the grouped engines), no
  sampling distributions (ch.5), no inference.
- 1.2: the grouped mean/median appear only as read-back checks (ch.2
  owns their engines), no box plots (ch.3), no scatter (ch.4).
- 1.3: no box plots (ch.3), no Pearson skewness coefficient beyond a
  named forward glance, no correlation (ch.4), no density curves (the
  normal belongs to Probability Theory + ch.5).

## The swarm

Three seats in one message, one distinct deliverable each:
`part-stat101.ts` + `v-stat101.ts` (seat 1.1), `part-stat102.ts` +
`v-stat102.ts` (1.2), `part-stat103.ts` + `v-stat103.ts` (1.3) — all in
`docs/research/stat-ch01-wip/`. ENGINE FIRST, staged writes, ~35-minute
working windows. The orchestrator (this run) assembles `ch-01.ts`
(`scripts/assemble_stat1.py`), swaps it into `book.ts` (status
`in-progress`, ch.1 `complete`, its three plannedLessons lines removed),
writes `scripts/verify-stat-ch01.ts`, runs every gate, updates the
ledgers and ships per RUN_PROTOCOL v9.3.

## Reference ground (v9.2 amendment 9 — books AND internet, >= 2 each)

- NCERT class 11 Mathematics ch. 'Statistics' (the rationalized scope:
  data collection contexts, frequency distributions) — banked register.
- OpenStax Introductory Statistics ch. 1 'Sampling and Data' + ch. 2
  'Descriptive Statistics' (levels of measurement; histograms, frequency
  polygons, ogives; stem-and-leaf, dot plots) — banked TOC + web-checked.
- Cengage M2 ch. 11 (the Drive's statistics module) — banked TOC.
- Fresh web research this run (URLs logged in SOURCE_LOG.md under
  'exam-gap-lane run 1'): Pearson A-Level Mathematics 2017 specification
  (Statistics Topics 1-2), IB Mathematics AI guide (Topic 4), EDB Hong
  Kong M1 curriculum, SEAB Singapore, VITEEE 2026 official maths PDF,
  Cambridge IGCSE 0606 syllabus, College Board AP Statistics/Precalculus
  CED pages, SATHEE JEE Main 2026 maths syllabus, digital-SAT domain
  weighting references.

## Exam-callback facts (verified this run; seats quote them hedged)

- Digital SAT: four math domains — Algebra ~35%, Advanced Math ~35%,
  Problem Solving and Data Analysis ~15%, Geometry and Trigonometry
  ~15%; 44 questions in two modules.
- JEE Main 2026 (post-2024 rationalization): statistics scope =
  mean/median/mode of grouped and ungrouped data; standard deviation,
  variance, mean deviation of grouped and ungrouped data.
- A-Level Maths (Pearson 2017): Statistics Topic 1 Statistical sampling,
  Topic 2 Data presentation and interpretation (the ch.1 ground).
- IB Math AI SL: Topic 4 Statistics and Probability is the largest topic
  by teaching hours (36 h SL vs 27 h in AA).
- HKDSE Extended Part M1: 'Calculus and Statistics'.
- AP Statistics: opens on exploratory data analysis (Units 1-2).

## Gate battery (STEP 5)

`bun run lint` (0 new errors); `tsc --noEmit` (0 new errors; the 38
known hss-lane wh-ch03-wip errors ride); `bun run lib:pack` +
`lib:check`; the three lesson routes 200; live-DOM KaTeX probe 0 errors;
browser E2E on the three lessons (quiz 5/5 on pinned keys, solutions
expand, figures render, no console errors, no overflow at 390px and
1280px, dark mode); the SVG overlap audit (`scripts/audit-svg-overlaps.sh`
prefix map extended with `stat-`); VLM spot-check light + dark.
