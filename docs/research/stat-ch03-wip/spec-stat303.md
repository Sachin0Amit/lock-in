# SPEC stat303 — lesson 3.3 "Variance and Standard Deviation, Derived" (EXAM-GAP LANE RUN 10, statistics ch.3)

You are authoring agent stat303 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/stat-ch03-wip/v-stat303.ts` — the verify-first ENGINE + PIN harness, ALL GREEN
2. `docs/research/stat-ch03-wip/part-stat303.ts` — the lesson object, >= 6,000 words (target 8,000+)

Report (final message): file paths, engine score X/X GREEN, word count, quiz key (5 indices), figure counts (body + solution), any catches where the engine overruled the spec.

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard working window: ~35 minutes from now. ENGINE FIRST (`v-stat303.ts` ALL GREEN before any prose). Then `part-stat303.ts` SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run command: `cd /home/z/my-project && bun run docs/research/stat-ch03-wip/v-stat303.ts`

## READ FIRST (in this order)
- `/home/z/my-project/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/docs/research/STAT_CH03_MASTER_PLAN.md` (frames + pins — THE NUMBERS)
- `/home/z/my-project/docs/research/stat-ch03-wip/pin_check_stat301.py` (THE PIN REGISTER — 202/202 GREEN)
- `/home/z/my-project/src/data/library/types.ts`
- `/home/z/my-project/docs/research/stat-ch02-wip/part-stat201.ts` + `v-stat201.ts` (the SAME BOOK's exemplars — house voice, harness contract, the palette block you copy verbatim as c31/f31, helpers prefixed stat3C; NOTE the double-backslashed TeX in TS strings)

## LESSON OBJECT (pinned — verbatim)
- `id: 'stat-variance-and-standard-deviation-derived'`, `number: '3.3'`, `title: 'Variance and Standard Deviation, Derived'`
- `concepts` (5-8): variance, standard deviation, squared deviation, computational formula, step-deviation sigma, shift invariance, scale linearity, units law
- `prerequisites: ['stat-mean-deviation', 'stat-the-mean-ungrouped-and-grouped']`
- `sources: ['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-statistics']`
- quiz key PINNED: [4, 3, 0, 1, 2] (exactly 5 items, 5 options each)

## CONTENT OUTLINE (pinned — EVERY number engine-verified against pin_check_stat301.py)
1. **Opening motivation**: MD told the truth but squared nothing — 3.2 ended at the calculus wall (the kink). The square is the instrument that plays well with calculus and punishes big misses: variance and its square root.
2. **Variance defined** (definition callout): σ² = Σ(x − x̄)²/n. The pristine frame D1 = `[2, 4, 6, 8, 10]`: mean 6, deviations [−4, −2, 0, 2, 4], squares [16, 4, 0, 4, 16], Σ = 40, σ² = 8, σ = 2√2 ≈ 2.8284. Figure F1: the squared-deviation AREA picture — each deviation drawn as a literal square of area (x − 6)², the five areas 16/4/0/4/16 totalling 40, the caption "σ² = 40/5 = 8 = the average square".
3. **The computational identity DERIVED** (derivation 1 — per house discipline, never folklore): Σ(x − x̄)² = Σx² − n·x̄² → σ² = Σx²/n − x̄². Witnessed BOTH frames: D1 (220/5 − 36 = 44 − 36 = 8) and D2 (ch.2's study hours `[3, 5, 7, 4, 6, 2, 9, 8, 5, 11]`, mean 6: Σx² = 430 → 43 − 36 = 7; definitional route Σ(x−6)² = 70 → σ² = 7; σ = √7 ≈ 2.6458). Figure F2: the two-ruler bridge on D2 (definitional 70/10 = 7 vs computational 430/10 − 36 = 7 — two routes, one number).
4. **The outlier penalty, priced** (insight callout): on D2 the 11's deviation 5 carries 5/22 ≈ 22.7% of Σ|x − 6| but 25/70 ≈ 35.7% of Σ(x − 6)² — the square grows faster than the line; WHY the statistician tolerates the square's distortion: differentiability (the kink is gone) and the big-miss penalty.
5. **The grouped engine + the step-deviation σ** (derivation 2): G1 REUSED (the 3.1 table: classes 10–60, midpoints 15/25/35/45/55, f = [6, 8, 10, 12, 4], N = 40): mean 35 exactly (Σfx = 1400); direct route Σf(x − 35)² = 6000 → σ² = 150; the step route A = 35, h = 10: u = (x − 35)/10 = [−2, −1, 0, 1, 2], Σfu = 0, Σfu² = 60 → σ² = h²·(Σfu²/N − (Σfu/N)²) = 100·(60/40 − 0) = 150; σ = √150 = 5√6 ≈ 12.2474. Figure F3: the G1 step-deviation ladder (the u and fu and fu² columns as three rails with their sums 0 / 60 and the final 150).
6. **The shift and scale laws** (derivation-adjacent, instance-witnessed): shift EVERY value by +5 → D1 becomes [7, 9, 11, 13, 15]: mean 11, Σ(x − 11)² = 40, σ² STILL 8 (the spread is shift-blind — the deviations ride along); scale by 2 → [4, 8, 12, 16, 20]: σ² = 32 = 2²·8, σ = 2·2√2 (σ scales by |a|). Formula cards for both laws. Figure F4: the shift/scale strip (three mini number lines: original σ² 8; shifted σ² 8 unchanged; scaled σ² 32 quadrupled).
7. **The units law + the reporting craft** (warn callout): variance of marks is marks² — a SQUARE unit nobody thinks in; σ returns to marks. This is WHY σ, not σ², is the reportable spread. Also the sampling note: the sample variance's n − 1 belongs to ch.6 (estimation) — named, deferred, honest.
8. **Worked Illustrations** (>= 3, >= 4 steps): (a) D1's variance both routes (definitional 40/5; computational 220/5 − 36); (b) D2's σ = √7 with the identity check; (c) G1's σ² = 150 by the step route (the full fu/fu² table) with the direct-route cross-check 6000/40; (d) the shift-then-scale drill (compute σ after +5 and after ×2 on the pinned instances).
9. **Exam corner** (tone 'exam'): JEE Main statistics unit (variance and SD of grouped and ungrouped data — the computational formula is the SPEED craft); A-Level/IB; CUET; SAT PSDA spread questions.
10. **Quiz** (5 MCQs, key [4,3,0,1,2]) + **Exercises** (15, L1..L6 = 2/3/3/3/2/2, full Cengage step solutions; >= 3 solutions carry small SVG figures — e.g. the square-areas fragment, the two-ruler bridge fragment, the u-column ladder fragment).

## HYGIENE LAWS (the verifier scans for ALL of these)
- SVG text PLAIN: no `$`, minus is U+2212 (−), ranges use the en dash (–); labels match prose.
- TeX in TS strings DOUBLE-BACKSLASHED (`\\bar{x}`, `\\sigma`, `\\sqrt{}`); no lone backslash-letter.
- Vivid palette ONLY (copy the exemplar's palette block verbatim, renamed c31; NO retired muted hexes, NO blue/indigo).
- No `words` field; quiz `explain` >= 40 chars each; exercise solutions are steps arrays with a boxed `answer`.
