# STAT_CH03_MASTER_PLAN — statistics ch.3 "Dispersion" (EXAM-GAP LANE RUN 10)

Rotation slot 1, mathematics — the cycle restarts. Book #19 of the maths shelf.
The book's plan (book.ts plannedLessons, 4 lessons — the WHOLE chapter):

| seat | number | title | id |
|---|---|---|---|
| A | 3.1 | Range, Quartiles and Box Plots | stat-range-quartiles-and-box-plots |
| B | 3.2 | Mean Deviation | stat-mean-deviation |
| C | 3.3 | Variance and Standard Deviation, Derived | stat-variance-and-standard-deviation-derived |
| D | 3.4 | The Coefficient of Variation | stat-the-coefficient-of-variation |

PIN REGISTER: `docs/research/stat-ch03-wip/pin_check_stat301.py` — **202/202 ALL GREEN pre-prose**.
Exemplar (house voice + harness contract): `docs/research/stat-ch01-wip/part-stat102.ts` + `v-stat102.ts` and `stat-ch02-wip/part-stat201.ts` + `v-stat201.ts`.

## THE PINNED FRAMES

- **D1 (3.1, clean):** quiz marks of 10 students `[4, 6, 7, 9, 10, 12, 13, 15, 18, 24]`; min 4, max 24, range 20; (n+1)-convention quartiles Q1 6.75 (2.75th), median 11 (5.5th), Q3 15.75 (8.25th); IQR 9; QD 4.5; fences ±1.5·IQR: lower −6.75, upper 29.25 → NO outliers; mean 11.8.
- **D2 (3.1, the outlier frame):** `[5, 7, 8, 8, 9, 10, 11, 12, 14, 30]`; range 25; Q1 7.75, median 9.5, Q3 12.5; IQR 4.75; QD 2.375; upper fence 19.625 → the 30 IS an outlier; upper whisker ends at 14; mean 11.4 vs median 9.5 (drops to 84/9 ≈ 9.33 without the 30).
- **D3 (3.1, odd-n hand frame):** `[2, 3, 5, 7, 8, 10, 12]`; positions 2nd/4th/6th → Q1 3, median 7, Q3 10; IQR 7.
- **G1 (the chapter's SHARED grouped frame, 3.1 + 3.3):** marks of 40 students, classes 10–20 … 50–60 (h = 10), midpoints 15/25/35/45/55, f = [6, 8, 10, 12, 4], N = 40, cf = [6, 14, 24, 36, 40]. Q1 = 20 + (10−6)/8·10 = **25**; Q2 = 30 + (20−14)/10·10 = **36**; Q3 = 40 + (30−24)/12·10 = **45**; IQR 20, QD 10. sum(fx) = 1400 → mean **35 exactly**; sum(f(x−35)²) = 6000 → σ² = **150**, σ = 5√6 ≈ 12.2474; step route A = 35: u = [−2,−1,0,1,2], sum(fu) = 0, sum(fu²) = 60 → σ² = 100·(60/40 − 0) = 150 (routes agree).
- **MD frames (3.2):** ungrouped `[3, 4, 7, 8, 10, 12, 16]` (n = 7, sum 60, mean 60/7 ≈ 8.5714, median 8): MD about mean = 172/49 ≈ 3.5102; MD about median = 24/7 = 168/49 ≈ 3.4286 (MINIMAL); c-scan witnesses: MD(7) = MD(9) = 25/7 ≈ 3.5714, MD(8.5) = 3.5; signed deviations from the mean sum to 0. Grouped (ch.2's median/mode frame reused): classes 10–60, f = [5, 7, 10, 11, 7], N = 40, mean 37, median 38, mode 42 → MD about mean 428/40 = **10.7** < MD about median 432/40 = **10.8** < MD about mode 448/40 = **11.2** (the honest ladder + the class-mark warn).
- **Variance frames (3.3):** pristine `[2, 4, 6, 8, 10]`: mean 6, deviations [−4,−2,0,2,4], squares [16,4,0,4,16], Σ = 40, σ² = 8, σ = 2√2 ≈ 2.8284; identity Σx²/n − x̄²: 220/5 − 36 = 44 − 36 = 8. Reused ch.2 study hours `[3, 5, 7, 4, 6, 2, 9, 8, 5, 11]`: mean 6, Σ(x−6)² = 70, σ² = 7, σ = √7 ≈ 2.6458; Σx² = 430 → 43 − 36 = 7; contribution shares of the 11: 5/22 ≈ 22.7% of Σ|dev| but 25/70 ≈ 35.7% of Σ squares. Shift law: D1+5 → σ² still 8; scale law: 2·D1 → σ² = 32 = 4·8 (σ doubles).
- **CV frames (3.4):** A `[40,45,50,55,60]` mean 50, σ² = 50, σ = 5√2, CV = 10√2 ≈ 14.14%; B `[30,35,40,45,50]` mean 40, σ² = 50, σ = 5√2, CV = 12.5√2 ≈ 17.68% (SAME σ, B relatively wilder). X `[40,60,70,50,55]` mean 55, σ² = 100, σ = 10, CV ≈ 18.18%; Y `[55,45,50,60,65]` mean 55, σ² = 50, σ = 5√2, CV = 100√2/11 ≈ 12.86% (SAME mean, Y more consistent). Zero-shift trap: 20°C/σ 5°C → CV 25% vs 68°F/σ 9°F → CV 9/68·100 ≈ 13.24% (SAME climate — the zero moved). Grouped CVs: G1 CV = 5√6/35·100 ≈ 34.99%; the ch.2 40-student table (classes 0–60, f = [4,6,10,8,7,5], mean 30.75): Σf(x−30.75)² = 8977.5, σ² = 224.4375, σ ≈ 14.9812, CV ≈ 48.72% (assumed-mean route 10300/40 − (230/40)² = 257.5 − 33.0625 = 224.4375 — routes agree).

## THE BOOK LAWS (binding)
- quiz keys ch.3 PINNED (library-fresh, verified 0 collisions in the 679-key library scan): 3.1 `[3,2,0,4,1]`, 3.2 `[4,2,3,1,0]`, 3.3 `[4,3,0,1,2]`, 3.4 `[4,3,1,0,2]`; whole-book 10 keys pairwise distinct (ch.1 + ch.2 pinned in the register).
- Exercises: 15 per lesson, L1..L6 = 2/3/3/3/2/2, every solution a steps array + boxed answer; ≥ 3 solutions carry SVG figures.
- ≥ 4 body figures + ≥ 3 solution figures per lesson; vivid palette (the c31/f31 block), helpers seat-prefixed stat3A/stat3B/stat3C/stat3D; SVG text PLAIN (no $, minus U+2212, en dash ranges); TeX double-backslashed in TS strings; ≥ 8 terms, ≥ 3 formula cards, ≥ 3 examples (≥ 4 steps), ≥ 2 derivations; callout tones definition + exam + warn + insight per lesson; word floor ≥ 6000/lesson (target 8000+).
- Prerequisites (pinned): 3.1 → ['stat-median-and-mode', 'stat-frequency-distributions-and-their-graphs']; 3.2 → ['stat-range-quartiles-and-box-plots', 'stat-the-mean-ungrouped-and-grouped']; 3.3 → ['stat-mean-deviation', 'stat-the-mean-ungrouped-and-grouped']; 3.4 → ['stat-variance-and-standard-deviation-derived', 'stat-the-mean-ungrouped-and-grouped'].
- sources: ['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-statistics'].
- Shared-frame continuity: G1 is INTRODUCED in 3.1 (the ogive + quartiles), REUSED in 3.3 (the step-deviation σ²); ch.2's study-hours D1 and the two 40-student tables are REUSED with their ch.2 numbers re-verified — never re-derived from scratch.
