# SPEC stat304 — lesson 3.4 "The Coefficient of Variation" (EXAM-GAP LANE RUN 10, statistics ch.3)

You are authoring agent stat304 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/stat-ch03-wip/v-stat304.ts` — the verify-first ENGINE + PIN harness, ALL GREEN
2. `docs/research/stat-ch03-wip/part-stat304.ts` — the lesson object, >= 6,000 words (target 8,000+)

Report (final message): file paths, engine score X/X GREEN, word count, quiz key (5 indices), figure counts (body + solution), any catches where the engine overruled the spec.

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard working window: ~35 minutes from now. ENGINE FIRST (`v-stat304.ts` ALL GREEN before any prose). Then `part-stat304.ts` SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run command: `cd /home/z/my-project && bun run docs/research/stat-ch03-wip/v-stat304.ts`

## READ FIRST (in this order)
- `/home/z/my-project/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/docs/research/STAT_CH03_MASTER_PLAN.md` (frames + pins — THE NUMBERS)
- `/home/z/my-project/docs/research/stat-ch03-wip/pin_check_stat301.py` (THE PIN REGISTER — 202/202 GREEN)
- `/home/z/my-project/src/data/library/types.ts`
- `/home/z/my-project/docs/research/stat-ch02-wip/part-stat201.ts` + `v-stat201.ts` (the SAME BOOK's exemplars — house voice, harness contract, the palette block you copy verbatim as c31/f31, helpers prefixed stat3D; NOTE the double-backslashed TeX in TS strings)

## LESSON OBJECT (pinned — verbatim)
- `id: 'stat-the-coefficient-of-variation'`, `number: '3.4'`, `title: 'The Coefficient of Variation'`
- `concepts` (5-8): coefficient of variation, relative spread, consistency, unit-free comparison, zero-shift trap, grouped CV, more-consistent verdict
- `prerequisites: ['stat-variance-and-standard-deviation-derived', 'stat-the-mean-ungrouped-and-grouped']`
- `sources: ['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-statistics']`
- quiz key PINNED: [4, 3, 1, 0, 2] (exactly 5 items, 5 options each)

## CONTENT OUTLINE (pinned — EVERY number engine-verified against pin_check_stat301.py)
1. **Opening motivation**: σ carries units (marks, rupees, minutes) — comparing a σ of 8 marks with a σ of 8 rupees is nonsense. The honest cross-scale instrument: the RELATIVE spread, σ as a fraction of the mean.
2. **CV defined** (definition callout): CV = (σ/x̄)·100 — the spread per unit of level. The A/B pair: A `[40, 45, 50, 55, 60]` mean 50, σ² = 50, σ = 5√2 ≈ 7.0711, CV = 10√2 ≈ 14.14%; B `[30, 35, 40, 45, 50]` mean 40, σ² = 50, σ = 5√2 — SAME absolute spread, CV = 12.5√2 ≈ 17.68%: B is relatively wilder. Figure F1: the two-ruler contrast — the SAME σ band (5√2) drawn on both scales, the relative band 14.14% vs 17.68% annotated.
3. **The consistency verdict** (the classic exam craft): X `[40, 60, 70, 50, 55]` mean 55, σ² = 100, σ = 10, CV = 10/55·100 ≈ 18.18%; Y `[55, 45, 50, 60, 65]` mean 55, σ² = 50, σ = 5√2 ≈ 7.0711, CV = 100√2/11 ≈ 12.86%. SAME mean → the lower CV wins: Y is the more consistent. Figure F2: the face-off — two dot-rows about the same centre 55, σ 10 vs σ 7.07, the CV verdicts boxed.
4. **The zero-shift trap** (warn callout — the lesson's honesty crown): CV depends on WHERE ZERO SITS, not just on the unit. The Celsius/Fahrenheit witness: one city, mean 20°C, σ 5°C → CV = 25%; the SAME climate in Fahrenheit: mean 68°F, σ 9°F (1.8× both — the spread rescaled, the level re-zeroed) → CV = 9/68·100 ≈ 13.24%. Same weather, two CVs — CV is honest ONLY for scales with a true zero (ratio scales): marks, rupees, heights. Figure F3: the two-thermometers picture (the same σ bar attached at 20°C and at 68°F, the CV labels 25% vs 13.24%).
5. **The grouped CV** (the table craft): G1 REUSED (3.1/3.3's table): mean 35, σ = 5√6 ≈ 12.2474 → CV = 5√6/35·100 = (√6/7)·100 ≈ 34.99%. The ch.2 40-student table REUSED (classes 0–60, f = [4, 6, 10, 8, 7, 5], mean 30.75): σ² computed HERE by both routes (Σf(x − 30.75)² = 8977.5 → σ² = 224.4375; assumed-mean route A = 25: Σf(x−25)² = 10300 → 257.5 − 33.0625 = 224.4375 — routes agree), σ ≈ 14.9812, CV ≈ 48.72%. The verdict: the ch.2 group is relatively more spread (48.72% vs 34.99%). Figure F4: the two grouped CV bars (34.99% vs 48.72%) with the table names.
6. **The failure modes, honestly** (warn callouts): (a) mean near zero → CV explodes (the temperature trap above); (b) CV is blind to SHAPE — two series with the same mean and σ but different skew share a CV; (c) comparing CVs across DIFFERENT KINDS of things (marks vs heights) answers nothing — CV enables same-kind cross-scale comparisons only.
7. **Worked Illustrations** (>= 3, >= 4 steps): (a) the A/B computation line by line (σ² 50 both, CVs 14.14% vs 17.68%); (b) the X/Y consistency verdict (the full CV arithmetic); (c) the °C→°F CV collapse (the 25% → 13.24% derivation with 1.8 factors); (d) the grouped pair (G1's 34.99% vs the ch.2 table's 48.72% with the σ² = 224.4375 routes).
8. **Exam corner** (tone 'exam'): JEE Main statistics unit (the "more consistent" family — always a CV comparison); NEET-adjacent data questions no; CUET/aptitude DI consistency tables; IB/A-Level relative spread; SAT PSDA.
9. **Quiz** (5 MCQs, key [4,3,1,0,2]) + **Exercises** (15, L1..L6 = 2/3/3/3/2/2, full Cengage step solutions; >= 3 solutions carry small SVG figures — e.g. the same-σ band fragment, the face-off fragment, the CV bars fragment).
10. **The chapter close**: a 3-4 paragraph synthesis — range → IQR → MD → σ² → CV as an escalating price of spread, each instrument's failure mode named (the honest census the book demands); the doorstep to ch.4 (two variables at last: correlation).

## HYGIENE LAWS (the verifier scans for ALL of these)
- SVG text PLAIN: no `$`, minus is U+2212 (−), ranges use the en dash (–); degree signs and % are fine; labels match prose.
- TeX in TS strings DOUBLE-BACKSLASHED (`\\sigma`, `\\bar{x}`, `\\frac{...}{...}`); no lone backslash-letter.
- Vivid palette ONLY (copy the exemplar's palette block verbatim, renamed c31; NO retired muted hexes, NO blue/indigo).
- No `words` field; quiz `explain` >= 40 chars each; exercise solutions are steps arrays with a boxed `answer`.
