# SPEC stat301 — lesson 3.1 "Range, Quartiles and Box Plots" (EXAM-GAP LANE RUN 10, statistics ch.3)

You are authoring agent stat301 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/stat-ch03-wip/v-stat301.ts` — the verify-first ENGINE + PIN harness, ALL GREEN
2. `docs/research/stat-ch03-wip/part-stat301.ts` — the lesson object, >= 6,000 words (target 8,000+)

Report (final message): file paths, engine score X/X GREEN, word count, quiz key (5 indices), figure counts (body + solution), any catches where the engine overruled the spec.

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard working window: ~35 minutes from now. ENGINE FIRST (`v-stat301.ts` ALL GREEN before any prose). Then `part-stat301.ts` SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run command: `cd /home/z/my-project && bun run docs/research/stat-ch03-wip/v-stat301.ts`

## READ FIRST (in this order)
- `/home/z/my-project/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/docs/research/STAT_CH03_MASTER_PLAN.md` (frames + pins — THE NUMBERS)
- `/home/z/my-project/docs/research/stat-ch03-wip/pin_check_stat301.py` (THE PIN REGISTER — 202/202 GREEN)
- `/home/z/my-project/src/data/library/types.ts`
- `/home/z/my-project/docs/research/stat-ch02-wip/part-stat201.ts` + `v-stat201.ts` (the SAME BOOK's exemplars — house voice, harness contract, the palette block you copy verbatim as c31/f31, helpers prefixed stat3A; NOTE the double-backslashed TeX in TS strings)

## LESSON OBJECT (pinned — verbatim)
- `id: 'stat-range-quartiles-and-box-plots'`, `number: '3.1'`, `title: 'Range, Quartiles and Box Plots'`
- `concepts` (5-8): range, quartile, interquartile range, quartile deviation, five-number summary, box plot, outlier fence, cumulative frequency ogive
- `prerequisites: ['stat-median-and-mode', 'stat-frequency-distributions-and-their-graphs']`
- `sources: ['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-statistics']`
- quiz key PINNED: [3, 2, 0, 4, 1] (exactly 5 items, 5 options each)

## CONTENT OUTLINE (pinned — EVERY number engine-verified against pin_check_stat301.py)
1. **Opening motivation**: ch.2 priced the centre; one number can carry a lie — two groups with the same mean can live at utterly different spreads. This chapter prices the SPREAD, and 3.1 starts with the cheapest instruments: the range and the quartiles.
2. **The range** (definition callout): max − min. D1: 24 − 4 = 20. Its virtues (one glance, unit-honest) and its fraud (two points own it; one outlier inflates it). The D2 witness: range 25 mostly because of ONE value.
3. **The quartiles by the (n+1) convention** (derivation 1: positions (n+1)/4, (n+1)/2, 3(n+1)/4 with linear interpolation): D3 hand frame (n = 7: 2nd/4th/6th → 3, 7, 10, IQR 7); D1 full interpolation (2.75th → 6.75; 5.5th → 11; 8.25th → 15.75; IQR 9; QD 4.5). Warn callout: other conventions exist (median-of-halves / software hinges give slightly different Q1/Q3) — this book pins the NCERT/JEE (n+1) convention and says so.
4. **IQR and quartile deviation** (definition callouts): IQR = Q3 − Q1 = the range of the middle half; QD = IQR/2. Contrast on D1: range 20 vs IQR 9 — the middle half is half as spread as the extremes suggest.
5. **The grouped quartiles** (derivation 2: the cf ladder + the interpolation formula Q_k = L + ((kN/4 − cf_before)/f)·h): G1 introduced here as THE chapter's shared table (40 students, classes 10–60, f = [6, 8, 10, 12, 4], cf = [6, 14, 24, 36, 40]): Q1 = 20 + (10−6)/8·10 = 25; Q2 = 30 + (20−14)/10·10 = 36; Q3 = 40 + (30−24)/12·10 = 45; IQR 20, QD 10. Figure F1: the cumulative-frequency ogive of G1 with the three dashed read-off lines at N/4 = 10, N/2 = 20, 3N/4 = 30 landing on 25, 36, 45.
6. **The five-number summary and the box plot** (definition callout): min, Q1, median, Q3, max. Figure F2: the box plot of D1 drawn to scale (whiskers 4–24, box 6.75–15.75, median line 11, the range bracket 20 over the IQR bracket 9). 
7. **The outlier fence law** (1.5·IQR beyond the box): D2's prosecution — Q1 7.75, median 9.5, Q3 12.5, IQR 4.75, upper fence 19.625 → the 30 flagged; the upper whisker stops at 14 and the outlier rides as a dot. Figure F3: the box plot of D2 WITH the fence line at 19.625 (dashed) and the outlier dot at 30; annotate mean 11.4 vs median 9.5 (the mean leans toward the outlier — ch.2's honesty, seen in one picture).
8. **Box plots compared** (the honest census): D1 vs D2 side by side (Figure F4: two boxes, one clean IQR 9 vs one squeezed IQR 4.75 with a flag); the exam-corner craft of READING a box (skew from the median's off-centre seat, spread from the box not the whiskers).
9. **Worked Illustrations** (>= 3, >= 4 steps): (a) D3's quartiles by hand (the (n+1) positions); (b) D2's five-number summary + fence verdict (the full prosecution); (c) G1's Q1 by the cf ladder (the grouped formula, every column shown); (d) reading a box plot: which of two boxes is more spread and why IQR beats range.
10. **Exam corner** (tone 'exam'): JEE Main quartile-deviation craft; SAT PSDA box plots; IB/A-Level five-number summaries; HKDSE box-plot comparisons; CUET DI quartile readings.
11. **Quiz** (5 MCQs, key [3,2,0,4,1]) + **Exercises** (15, L1..L6 = 2/3/3/3/2/2, full Cengage step solutions; >= 3 solutions carry small SVG figures — e.g. a whisker-fence strip, an ogive read-off, a two-box comparison).

## HYGIENE LAWS (the verifier scans for ALL of these)
- SVG text PLAIN: no `$`, minus is U+2212 (−), ranges use the en dash (–); labels match prose.
- TeX in TS strings DOUBLE-BACKSLASHED (`\\bar{x}`, `\\frac{...}{...}`); no lone backslash-letter.
- Vivid palette ONLY (copy the exemplar's palette block verbatim, renamed c31; NO retired muted hexes, NO blue/indigo).
- No `words` field; quiz `explain` >= 40 chars each; exercise solutions are steps arrays with a boxed `answer`.
