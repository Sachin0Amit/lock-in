# SPEC stat302 — lesson 3.2 "Mean Deviation" (EXAM-GAP LANE RUN 10, statistics ch.3)

You are authoring agent stat302 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/stat-ch03-wip/v-stat302.ts` — the verify-first ENGINE + PIN harness, ALL GREEN
2. `docs/research/stat-ch03-wip/part-stat302.ts` — the lesson object, >= 6,000 words (target 8,000+)

Report (final message): file paths, engine score X/X GREEN, word count, quiz key (5 indices), figure counts (body + solution), any catches where the engine overruled the spec.

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard working window: ~35 minutes from now. ENGINE FIRST (`v-stat302.ts` ALL GREEN before any prose). Then `part-stat302.ts` SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run command: `cd /home/z/my-project && bun run docs/research/stat-ch03-wip/v-stat302.ts`

## READ FIRST (in this order)
- `/home/z/my-project/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/docs/research/STAT_CH03_MASTER_PLAN.md` (frames + pins — THE NUMBERS)
- `/home/z/my-project/docs/research/stat-ch03-wip/pin_check_stat301.py` (THE PIN REGISTER — 202/202 GREEN)
- `/home/z/my-project/src/data/library/types.ts`
- `/home/z/my-project/docs/research/stat-ch02-wip/part-stat201.ts` + `v-stat201.ts` (the SAME BOOK's exemplars — house voice, harness contract, the palette block you copy verbatim as c31/f31, helpers prefixed stat3B; NOTE the double-backslashed TeX in TS strings)

## LESSON OBJECT (pinned — verbatim)
- `id: 'stat-mean-deviation'`, `number: '3.2'`, `title: 'Mean Deviation'`
- `concepts` (5-8): mean deviation, absolute deviation, deviation about the mean, deviation about the median, minimality of the median, grouped mean deviation, class-mark smoothing
- `prerequisites: ['stat-range-quartiles-and-box-plots', 'stat-the-mean-ungrouped-and-grouped']`
- `sources: ['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-statistics']`
- quiz key PINNED: [4, 2, 3, 1, 0] (exactly 5 items, 5 options each)

## CONTENT OUTLINE (pinned — EVERY number engine-verified against pin_check_stat301.py)
1. **Opening motivation**: 3.1's instruments were positional (they look at ORDER); the range ignores n − 2 values entirely. The honest average-distance instrument: the mean deviation — how far, ON AVERAGE, the values sit from their centre.
2. **Absolute deviation, defined** (definition callout): MD(a) = Σ|x − a|/n — the average distance from a. The sign question: why absolute values (signed deviations sum to 0 about the mean — the ch.2 identity, RECALLED and re-witnessed on the new frame: signed deviations of `[3, 4, 7, 8, 10, 12, 16]` about 60/7 sum to 0; absolute distances do not cancel).
3. **MD about the mean** (the ungrouped engine): D1 = `[3, 4, 7, 8, 10, 12, 16]`: mean 60/7 ≈ 8.5714; the |x − 60/7| column 39/7, 32/7, 11/7, 4/7, 10/7, 24/7, 52/7 → Σ = 172/7 → MD = 172/49 ≈ 3.5102.
4. **The minimality theorem** (derivation 1 — the lesson's crown): among ALL anchors a, Σ|x − a| is minimized at the MEDIAN. Proof sketch by the count argument (move a right by ε: n_below terms gain ε, n_above lose ε; the sum shrinks while more points sit below than above — the minimum sits where counts balance, i.e. the median). Numeric witness: MD(8) = 24/7 = 168/49 ≈ 3.4286 < MD(60/7) = 172/49 ≈ 3.5102; the c-scan: MD(7) = MD(9) = 25/7, MD(8.5) = 3.5 — the V bottoms at the median 8. Figure F1: the V-curve of MD(c) against c for D1 (integer anchors 4..13 plotted exactly, minimum ring at c = 8, the mean 8.57 marked on the axis — just right of the minimum).
5. **MD about the mean vs MD about the median** (the two-ruler contrast): 172/49 vs 168/49 — Figure F2: the two rulers (the mean-anchor ruler 3.5102, the median-anchor ruler 3.4286) with the honest note: for symmetric data the two coincide; D1 leans right, so the median anchors tighter.
6. **The grouped MD** (the table craft): the ch.2 median/mode frame REUSED (classes 10–60, midpoints 15/25/35/45/55, f = [5, 7, 10, 11, 7], N = 40, mean 37, median 38, mode 42): MD about mean = 428/40 = 10.7; about median = 432/40 = 10.8; about mode = 448/40 = 11.2. Figure F3: the three-anchor ladder (three rails with their f·|x − a| sums 428/432/448 all divided by 40). Warn callout: the computed median route (10.8) EXCEEDS the mean route (10.7) — the minimality theorem is exact for UNgrouped data; class marks smooth the table and shift the computed minimizer (honesty about what the formula does and does not promise).
7. **Why squares win the calculus game** (the bridge to 3.3 — insight callout): |·| has a kink at 0 — no derivative, so minimization crafts stumble; squaring is differentiable AND penalizes big misses harder (the D1 witness: the 16's |dev| is 8/25 ≈ 32% of Σ|x − mean| but its square 64/… — use the 3.3 pinned shares: on ch.2's study-hours frame the 11 carries 5/22 ≈ 22.7% of Σ|x − 6| but 25/70 ≈ 35.7% of Σ(x − 6)²). Figure F4: the |x − c| kink vs the (x − c)² parabola — two small plots side by side, the kink ringed on the V, the smooth parabola below.
8. **Worked Illustrations** (>= 3, >= 4 steps): (a) D1's MD about the mean, line by line (the fraction column 172/49); (b) D1's MD about the median + the minimality verdict (24/7 < 172/49); (c) the grouped three-anchor ladder (428/432/448 over 40); (d) the c-scan proof-witness (MD(7) = MD(9) = 25/7 > MD(8) = 24/7: the V bottoms at 8).
9. **Exam corner** (tone 'exam'): JEE Main statistics unit (MD of grouped and ungrouped data, the median-anchor minimality fact); A-Level/IB average-distance questions; SSC/aptitude DI consistency tables; CUET.
10. **Quiz** (5 MCQs, key [4,2,3,1,0]) + **Exercises** (15, L1..L6 = 2/3/3/3/2/2, full Cengage step solutions; >= 3 solutions carry small SVG figures — e.g. the V-curve fragment, the grouped ladder fragment, the kink-vs-parabola pair).

## HYGIENE LAWS (the verifier scans for ALL of these)
- SVG text PLAIN: no `$`, minus is U+2212 (−), ranges use the en dash (–); labels match prose.
- TeX in TS strings DOUBLE-BACKSLASHED (`\\bar{x}`, `\\frac{...}{...}`); no lone backslash-letter.
- Vivid palette ONLY (copy the exemplar's palette block verbatim, renamed c31; NO retired muted hexes, NO blue/indigo).
- No `words` field; quiz `explain` >= 40 chars each; exercise solutions are steps arrays with a boxed `answer`.
