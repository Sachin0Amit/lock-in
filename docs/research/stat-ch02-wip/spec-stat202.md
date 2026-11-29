# SPEC stat202 — lesson 2.2 "Median and Mode" (EXAM-GAP LANE RUN 2, statistics ch.2)

You are authoring agent stat202 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/stat-ch02-wip/v-stat202.ts` — the verify-first ENGINE + PIN harness, ALL GREEN
2. `docs/research/stat-ch02-wip/part-stat202.ts` — the lesson object, >= 6,000 words (target 8,000+)

Report (final message): file paths, engine score X/X GREEN, word count, quiz key (5 indices), figure counts (body + solution), any catches where the engine overruled the spec.

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard working window: ~35 minutes from now. ENGINE FIRST (`v-stat202.ts` ALL GREEN before any prose). Then `part-stat202.ts` SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run command: `cd /home/z/my-project && bun run docs/research/stat-ch02-wip/v-stat202.ts`

## READ FIRST (in this order)
- `/home/z/my-project/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/docs/research/STAT_CH02_MASTER_PLAN.md` (frames + pins)
- `/home/z/my-project/docs/research/stat-ch02-wip/pin_check_stat201.py` (THE PIN REGISTER — 79/79 GREEN)
- `/home/z/my-project/src/data/library/types.ts`
- `/home/z/my-project/docs/research/stat-ch01-wip/part-stat103.ts` + `v-stat103.ts` (the SAME BOOK's exemplars — house voice, harness contract, palette/helper conventions; NOTE the double-backslashed TeX in TS strings)

## REFERENCE GROUND (v9.2 amendment 9 — author AGAINST these, never memory alone)
- Cengage G. Tewani M2 "Algebra" ch. 11 "Statistics": the grouped-median interpolation and the modal formula as JEE formula questions.
- NCERT class 11 "Statistics": the median-class identification from the cumulative-frequency column; the ogive read.
- OpenStax Introductory Statistics ch. 2: the median's robustness to outliers; the mode for categorical data.
- Sibling cross-references (WRITTEN lessons — cite in `prerequisites` and prose): `stat-the-mean-ungrouped-and-grouped` (2.1's mean, the contrast measure), `stat-frequency-distributions-and-their-graphs` (ch.1's ogive/cumulative graphs — the median's picture), `fm-mean-median-and-mode` (10.4's first census, recalled).

## LESSON OBJECT (pinned — verbatim)
- `id: 'stat-median-and-mode'`, `number: '2.2'`, `title: 'Median and Mode'`
- `concepts` (5-8): median, cumulative frequency, median class, interpolation, mode, modal class, bimodal, robustness
- `prerequisites: ['stat-the-mean-ungrouped-and-grouped', 'stat-frequency-distributions-and-their-graphs']`
- `sources: ['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-statistics']`
- quiz key PINNED: [0, 4, 2, 3, 1] (exactly 5 items, 5 options each)

## THE RUNNING FRAMES (pinned — every number in pin_check_stat201.py, 79/79 GREEN)
- **D4 odd-n median:** `[2, 5, 1, 8, 6, 5, 9, 4, 3, 12, 5]` — sorted `[1, 2, 3, 4, 5, 5, 5, 6, 8, 9, 12]`, n = 11, the median is the (n+1)/2 = 6th value = 5; the mean is 60/11 (~5.45) — the outlier 12 pulls the mean, the median holds its position.
- **D5 even-n median:** `[1, 2, 3, 4, 5, 6, 7, 8, 9, 15]` — median = (5th + 6th)/2 = (5+6)/2 = 5.5; mean 6.0.
- **D6 grouped median:** marks of 40 students, classes 10-20(5), 20-30(7), 30-40(10), 40-50(11), 50-60(7); cumulative [5, 12, 22, 33, 40]; n/2 = 20; the median class is the FIRST class whose cf reaches 20 -> 30-40 (cf before = 12, f = 10, h = 10); median = 30 + ((20-12)/10)*10 = 38 exactly. (Its mean, for contrast, is 1480/40 = 37.)
- **D7 grouped mode (same table):** modal class 40-50 (f1 = 11, f0 = 10, f2 = 7); mode = 40 + ((11-10)/(2*11-10-7))*10 = 40 + (1/5)*10 = 42 exactly.
- **D8 ungrouped mode:** D4's mode is 5 (frequency 3, every other value once); the bimodal honesty frame `[1, 2, 2, 3, 7, 8, 8, 9]` has TWO modes (2 and 8) — no single mode; its mean 5 and median 5 sit between the clusters while the modes mark them.

## CONTENT OUTLINE (pinned — EVERY number engine-verified)
1. **Opening motivation**: the mean prices the centre by arithmetic; the median prices it by POSITION — the middle rank after sorting. Where the mean moves when a rich outlier walks in, the median barely stirs: robustness is the lesson's spine.
2. **The median, defined formally** (Definition callout + is-said-to-be dress): order the data; the median is the middle value — the (n+1)/2-th for odd n; the average of the (n/2)-th and (n/2+1)-th for even n. D4 computed (6th = 5) and D5 computed (5.5). Figure F1: the sorted dot strip of D4 with the 6th position ringed (teal) and the outlier 12 marked (orange) at the far right; Figure F2: the even-n rule on D5 — the two middle dots 5 and 6 bracketed and averaged to 5.5 (dashed midpoint tick).
3. **Why position beats arithmetic under outliers** (the robustness argument): D4's mean 60/11 vs median 5; the exercise's exact before/after (drop the 12: mean 48/10 = 4.8 moved by ~0.65; median 5 -> 4.5 moved by 0.5 — the mean moved MORE). Caution callout: incomes, house prices, hospital waits — the median is the honest centre for skewed money data; the mean is the honest centre for balanced physical data.
4. **The mode, ungrouped**: the most frequent value; D4's mode 5 (f = 3); the mode is the ONLY centre a categorical variable can own (the ch.1 tie-back: the mean of nominal codes is fraud, but the modal travel mode is honest). The bimodal honesty frame [1,2,2,3,7,8,8,9]: modes 2 AND 8 — a data set may have no single mode; report both, never average them (2+8)/2 = 5 is NOT a mode (it occurs once!). Warn callout.
5. **The grouped median, derived** (derivation 1 — the interpolation argument): within the median class, the n/2-th reading is assumed to spread uniformly across the h-wide interval; position (n/2 - cf) of the way through gives median = L + ((n/2 - cf)/f)*h. Witnessed on D6 step by step: the cf column [5, 12, 22, 33, 40], n/2 = 20, the class hunt (cf 12 < 20 <= 22 -> 30-40), then 30 + ((20-12)/10)*10 = 38. Figure F3: the cumulative-frequency ladder — five rising bars with cf labels, a dashed horizontal line at 20 (n/2) crossing ON the 30-40 bar, the bar highlighted with L = 30 / cf = 12 / f = 10 / h = 10 annotation brackets.
6. **The grouped mode, derived** (derivation 2 — the neighbour-pull argument): inside the modal class, the peak is pulled toward the higher neighbour; the mode divides the class width in the ratio (f1 - f0) : (f1 - f2), giving mode = L + ((f1 - f0)/(2f1 - f0 - f2))*h. Witnessed on D7: f1 = 11, f0 = 10, f2 = 7, denominator 5, mode = 40 + (1/5)*10 = 42. Figure F4: the histogram of D6 with the 40-50 bar tallest, the three class tops labelled 10/11/7, and the interpolation geometry inside the modal bar (the (1/5)*10 = 2 step from 40 marked to land at 42).
7. **The three-measure choice census** (table): balanced numeric data -> mean; skewed money/time data -> median; categorical or "most typical" asks -> mode; D6's own verdict previewed (mean 37, median 38, mode 42 — the ordered ladder named for 2.3).
8. **Worked Illustrations** (>= 3, >= 4 steps): (a) D4's full median protocol (sort, position, read) with the mean contrast; (b) D6's median hunt (cf column, class identification, interpolation to 38); (c) D7's mode (modal class, neighbour pull, 42) with the mean/median/mode trio 37/38/42 stated; (d) the shop-census bimodal read (sizes 6,7,8,9 with frequencies 4,9,9,3 — two modes 7 and 8, report both).
9. **Exam corner** (tone 'exam'): JEE Main statistics asks the grouped median and mode as direct formula questions (know the denominator 2f1 - f0 - f2 cold); A-Level Statistics Topic 2 (medians and modes from tables); IB Math AI 4.2; HKDSE M1's median class; digital SAT PSDA reads medians from dot plots/histograms; CUET speed rounds.
10. **Quiz** (5 MCQs, key [0,4,2,3,1]) + **Exercises** (15, L1..L6 = 2/3/3/3/2/2, full Cengage step solutions; >= 3 solutions carry small SVG figures — the sorted-strip fragment, the cf-ladder fragment, the modal-bar geometry).

**The exercise register (pinned answers — the engine recomputes each):**
Ex1 (L1): median of [7, 3, 9, 5, 11] = 7 (sorted 3,5,7,9,11; 3rd). Ex2 (L1): mode of [2, 4, 4, 7, 9, 4] = 4. Ex3 (L2): median of [12, 5, 9, 3] = (5+9)/2 = 7 (even rule). Ex4 (L2): median of the first 9 natural numbers = 5. Ex5 (L2): for n = 15 the median is the 8th value ((n+1)/2). Ex6 (L3): grouped median mini — classes 5-15(6), 15-25(8), 25-35(10), 35-45(4): n = 28, cf [6, 14, 24, 28], n/2 = 14 -> median class 15-25 (cf before 6, f 8, h 10), median = 15 + ((14-6)/8)*10 = 25 exactly. Ex7 (L3): grouped mode mini — classes 0-10(6), 10-20(9), 20-30(7): modal 10-20, mode = 10 + ((9-6)/(2*9-6-7))*10 = 10 + (3/5)*10 = 16 exactly. Ex8 (L3): D6's median class identification only — build cf, find where 20 lands (30-40), no interpolation yet. Ex9 (L3): the position law — median of [2, 5, 1, 8, 6, 5, 9, 4, 3, 12, 5] is the 6th sorted value (write the sorted list and read 5). Ex10 (L4, exam-style JEE): the median of [5, 7, x, 11, 13] is 9 with 7 <= x <= 11 -> the 3rd sorted value is x -> x = 9. Ex11 (L4, exam-style SAT): shop census sizes 6,7,8,9 with frequencies 4,9,9,3 -> bimodal (7 and 8); report both, and why (7+8)/2 = 7.5 is NOT a mode. Ex12 (L4): robustness quantified — D4 with vs without the 12: mean 60/11 -> 48/10 (moved ~0.65), median 5 -> 4.5 (moved 0.5); the mean moved more. Ex13 (L5): D7's ratio argument — show the mode splits 40-50 in ratio (11-10):(11-7) = 1:4, hence 2 units in from 40 (verify 42); explain the denominator 2f1 - f0 - f2. Ex14 (L5): the D6 choice census — mean 37, median 38, mode 42; argue which measure honestly reports the centre given the thin right tail (f = 7 at 50-60) and the ordered ladder (verdict: the median for skewed money-like marks). Ex15 (L6): derivation — prove the interpolation formula from the uniform-spread assumption (with the D6 witness 38); and the bimodal essay on [1,2,2,3,7,8,8,9] (mean 5, median 5, modes {2, 8}: no single centre is honest when two clusters exist — report the shape).

## FIGURE PLAN (v9.2 amendments 10-11)
>= 4 body figures (F1 D4's sorted strip with the ringed 6th position and the orange outlier; F2 D5's even-rule bracket with the 5.5 tick; F3 D6's cumulative ladder with the n/2 = 20 line and the 30-40 bar highlighted; F4 D6's histogram with the modal-bar interpolation geometry landing at 42). ALL computed SVG; vivid palette; SVG text PLAIN (minus = U+2212); aria-labels; >= 20 px label clearance; every figure referenced by the prose. NO AI rasters.

## FORMAT LAW (binding)
Cengage voice; formal definitions + symbolic restatement; result math in `$...$` clause-wise; no `\qquad` in `$...$`; no `$$`; headings plain; `terms` (>= 8: median, position, cumulative frequency, median class, interpolation, mode, modal class, bimodal, robustness); `formula` cards (>= 3: the odd/even median rules; median = L + ((n/2 - cf)/f)*h; mode = L + ((f1 - f0)/(2f1 - f0 - f2))*h); >= 3 `example` blocks >= 4 steps; >= 2 `derivation` blocks; >= 6,000 words; palette `const c21 = { ink:'#166534', mid:'#65a30d', teal:'#0d9488', tealInk:'#0f766e', amber:'#d97706', orange:'#ea580c', red:'#dc2626', green:'#16a34a', panel:'#fef3c7', panel2:'#ffedd5', sep:'#fcd34d', faint:'#5eead4', white:'#ffffff', paper:'#fffdf5' }`, font `const f21 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`, ALL your SVG helpers prefixed `stat2B` (unique per seat); export `export const lessonStat202: Lesson`; import line EXACT: `import type { Lesson } from '../../../src/data/library/types'`. The part defines c21 + f21 + helpers at its top (self-contained; the assembler keeps the FIRST copy of c21/f21 and asserts helper-name uniqueness — yours must not collide with stat2A/stat2C names).
**THE KATEX ESCAPE LAW (BINDING):** in TS string literals EVERY TeX command is written double-backslashed — `\\bar{x}`, `\\frac{n}{2}`, `\\times`, `\\le`, `\\ne` — a lone `\f`, `\t`, `\n` inside a string is a JS escape and produces live KaTeX errors or silent newlines. Before you finish, scan your part for lone backslash-letter sequences (regex `(?<!\\)\\[a-zA-Z]` excluding genuine `\uXXXX` escapes) and fix every hit. Minus in SVG text is the character U+2212 (`−`), never `-` before a digit.

## ENGINE LAW (verify-first)
`v-stat202.ts` starts with EXACTLY:
```
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
```
then `export {}`, Chk + collectors + helpers (copy the harness pattern from `docs/research/stat-ch01-wip/v-stat103.ts`), then the ENGINE section (NO part import): recompute EVERY pin in TypeScript — D4 (sorted list, median 5, position 6, mean 60/11 exact fraction, the drop-the-12 moves 0.65 vs 0.5), D5 (median 5.5, mean 6), D6 (cf [5,12,22,33,40], n/2 20, median class 30-40, median 38, mean 37), D7 (f1 11/f0 10/f2 7, denominator 5, mode 42, the 1:4 ratio), D8 (mode 5 with f 3; the bimodal frame's modes [2,8], its mean 5, median 5), the exercise register's answers (Ex1..Ex15 above, every one recomputed), the quiz-key self-check [0,4,2,3,1] AND whole-book distinctness (ch.1's [[1,3,0,2,1],[2,0,3,1,3],[0,2,1,3,2]] + ch.2's [3,1,4,0,2] hardcoded, no equality with your key) — all exact (integers or tolerance 1e-9). Then `async function runPins()` (with `mod = await import('./part-stat202')`) auditing: identity fields exact (id/number/title/prerequisites/sources); word floor >= 6,000; quiz key [0,4,2,3,1] with 5 items x 5 options; 15 exercises in the L1..L6 census 2/3/3/3/2/2 with every solution a steps array; >= 4 body + >= 3 solution figures; >= 8 terms + >= 3 formula blocks; >= 3 examples >= 4 steps; >= 2 derivations; hygiene scans (no `\qquad`, no `$$`, headings plain, no `words` field, SVG text has no `$`, no hyphen-minus before a digit inside SVG text, NO lone backslash-letter TeX in TS strings outside `\uXXXX`, no retired muted hexes #3f6212 #365314 #6b7a72 #b45309 #4d7c0f #1f5c4d #123f35, no blue/indigo #2563eb #1d4ed8 #3b82f6 #4f46e5 #6366f1 #4338ca). End with EXACTLY:
```
/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
```
plus the report/exit harness copied from v-stat103.ts. ENGINE wins over prose — where they disagree, fix the prose and flag the catch in your report.
