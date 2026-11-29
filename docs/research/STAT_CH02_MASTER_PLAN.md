# STAT_CH02_MASTER_PLAN — the EXAM-GAP LANE RUN 2 chapter plan

**Chapter:** Statistics (mathematics shelf, book 19) ch. 2 "Central Tendency" —
3 lessons, opened and closed WHOLE in one fire per RUN_PROTOCOL v9.4.

**Exam demand being served (the research verdict, run 1 + run 2 re-check):**
JEE Main 2026 unit "Statistics" (mean/median/mode of grouped and ungrouped
data — the empirical relation and the assumed-mean/step-deviation crafts are
direct formula questions), A-Level Statistics Topic 2 (measures of central
tendency), IB Math AI 4.2, HKDSE M1, BITSAT, digital SAT Problem Solving and
Data Analysis, CUET quantitative aptitude.

**The running frames (ALL pinned in pin_check_stat201.py, 79/79 GREEN):**
- D1 the ungrouped frame: weekly study hours of 10 students
  [3, 5, 7, 4, 6, 2, 9, 8, 5, 11] — sum 60, mean 6.0, deviations sum 0,
  assumed-mean craft with A = 5 (sum(d) = 10).
- D2 the grouped frame: marks of 40 students, classes 0-10(4) 10-20(6)
  20-30(10) 30-40(8) 40-50(7) 50-60(5); midpoints 5,15,25,35,45,55;
  sum(fx) = 1230, mean 30.75; assumed-mean A=25 (sum(fd) = 230);
  step-deviation h=10 (sum(fu) = 23) — THREE methods agree on 30.75.
- D3 the weighted frame: credits (3,4,3) on grades (85,78,92) —
  weighted 843/10 = 84.3 vs simple 85.
- D4 the odd-n median frame: [2, 5, 1, 8, 6, 5, 9, 4, 3, 12, 5] —
  sorted median (6th) = 5, mean 60/11 (the outlier contrast).
- D5 the even-n frame: [1..9, 15] — median 5.5, mean 6.0.
- D6 the grouped table (2.2/2.3's shared frame): classes 10-20(5) 20-30(7)
  30-40(10) 40-50(11) 50-60(7), n = 40, cf [5,12,22,33,40]; median class
  30-40, median = 30 + ((20-12)/10)*10 = 38; mean = 1480/40 = 37;
  modal class 40-50, mode = 40 + ((11-10)/5)*10 = 42.
- D8 the mode frames: D4's mode 5 (f = 3); the bimodal honesty frame
  [1,2,2,3,7,8,8,9] (modes 2 and 8).
- E1 the empirical-relation witnesses: D6 predicted mode 3(38) - 2(37) = 40
  vs actual 42 (error 2); D4 predicted 45/11 vs actual 5 (error 10/11).
- E2 the skew law: D4 60/11 > 5 and D5 6.0 > 5.5 -> positive/right skew;
  D6 37 < 38 < 42 -> negative/left skew (the ordered ladder).
- E3 the combined-mean algebra: sections A n=30 mean 62, B n=20 mean 74 ->
  combined 3340/50 = 66.8; the naive trap 68; reverse problem (B = 74 from
  the combined); equal-size law (25/25 -> 68 = the simple average);
  three-group extension (10/20/20 @ 50/60/75 -> 64).

**Quiz keys (pairwise distinct, disjoint from ch.1's
[1,3,0,2,1] / [2,0,3,1,3] / [0,2,1,3,2]):** 2.1 [3,1,4,0,2]; 2.2 [0,4,2,3,1];
2.3 [2,0,1,4,3].

**Seats (one lesson per agent, launched in ONE message):**
1. stat201 — 2.1 "The Mean, Ungrouped and Grouped" (D1, D2, D3; the
   deviation identity; the three-methods ladder; weighted mean; failure
   modes: outliers and open classes).
2. stat202 — 2.2 "Median and Mode" (D4, D5, D6, D7, D8; position not value;
   the grouped interpolation; the modal interpolation; the choice census).
3. stat203 — 2.3 "The Empirical Relation and Combined Means" (E1, E2, E3;
   Pearson's approximate relation with its honest limits; the skew law;
   the combined-mean family and the mean-of-means fraud).

**Prerequisites chain (all resolve to WRITTEN lessons):**
2.1 <- [stat-populations-samples-data-types, fm-mean-median-and-mode];
2.2 <- [stat-the-mean-ungrouped-and-grouped,
stat-frequency-distributions-and-their-graphs];
2.3 <- [stat-median-and-mode, stat-reading-shape-before-numbers].

**Reference ground (books AND internet, logged in SOURCE_LOG.md at ship):**
- Cengage G. Tewani M2 "Algebra" ch. 11 "Statistics" (mean/median/mode and
  their relation; the assumed-mean and step-deviation crafts — the JEE
  ground; TOC extracted 2026-11-10, cited in book.ts).
- NCERT class 11 "Statistics" (rationalized ch. 13) — the grouped-data
  table craft and the Indian classroom register.
- OpenStax Introductory Statistics ch. 2 "Descriptive Statistics" (the
  mean/median/mode definitions, the skew language, the outlier discipline).
- Sibling cross-references: ch. 1's three written lessons (the 40-height
  sample mean 164.5 recalled, the shape vocabulary), Foundation Mathematics
  10.4 (fm-mean-median-and-mode — the first census, recalled not redefined).

**Assembly + gates:** scripts/assemble_stat2.py (the assemble_stat1.py
pattern, terminator-safe); scripts/verify-stat-ch02.ts (engines re-run +
pass-through + the Z closed census); e2e pages e2e-stat-21/22/23.page.js +
scripts/e2e-stat2.sh (the e2e-stat1.sh pattern); audit-svg-overlaps; lint /
tsc (baseline 38 wh-lane) / lib:pack / routes / topic-coverage / toc.
