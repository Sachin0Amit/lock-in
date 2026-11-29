# SPEC stat201 — lesson 2.1 "The Mean, Ungrouped and Grouped" (EXAM-GAP LANE RUN 2, statistics ch.2)

You are authoring agent stat201 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/stat-ch02-wip/v-stat201.ts` — the verify-first ENGINE + PIN harness, ALL GREEN
2. `docs/research/stat-ch02-wip/part-stat201.ts` — the lesson object, >= 6,000 words (target 8,000+)

Report (final message): file paths, engine score X/X GREEN, word count, quiz key (5 indices), figure counts (body + solution), any catches where the engine overruled the spec.

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard working window: ~35 minutes from now. ENGINE FIRST (`v-stat201.ts` ALL GREEN before any prose). Then `part-stat201.ts` SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run command: `cd /home/z/my-project && bun run docs/research/stat-ch02-wip/v-stat201.ts`

## READ FIRST (in this order)
- `/home/z/my-project/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/docs/research/STAT_CH02_MASTER_PLAN.md` (frames + pins)
- `/home/z/my-project/docs/research/stat-ch02-wip/pin_check_stat201.py` (THE PIN REGISTER — 79/79 GREEN)
- `/home/z/my-project/src/data/library/types.ts`
- `/home/z/my-project/docs/research/stat-ch01-wip/part-stat102.ts` + `v-stat102.ts` (the SAME BOOK's exemplars — house voice, harness contract, palette/helper conventions; NOTE the double-backslashed TeX in TS strings)

## REFERENCE GROUND (v9.2 amendment 9 — author AGAINST these, never memory alone)
- Cengage G. Tewani M2 "Algebra" ch. 11 "Statistics": the mean crafts — direct, assumed-mean, step-deviation — as JEE formula questions; the weighted mean in mixed-weight problems.
- NCERT class 11 "Statistics": the grouped-data table craft (class intervals, class marks), the Indian classroom register.
- OpenStax Introductory Statistics ch. 2 "Descriptive Statistics": the mean as the balance point, the outlier discipline.
- Sibling cross-references (WRITTEN lessons — cite in `prerequisites` and prose, never re-teach): `stat-populations-samples-data-types` (ch.1's sample/parameter grammar: x̄ the statistic, μ the parameter), `fm-mean-median-and-mode` (Foundation Mathematics 10.4's first census — recalled as the starting ground).

## LESSON OBJECT (pinned — verbatim)
- `id: 'stat-the-mean-ungrouped-and-grouped'`, `number: '2.1'`, `title: 'The Mean, Ungrouped and Grouped'`
- `concepts` (5-8): arithmetic mean, the deviation identity, assumed mean, step deviation, class mark, grouped frequency table, weighted mean, open-ended classes
- `prerequisites: ['stat-populations-samples-data-types', 'fm-mean-median-and-mode']`
- `sources: ['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-statistics']`
- quiz key PINNED: [3, 1, 4, 0, 2] (exactly 5 items, 5 options each)

## THE RUNNING FRAMES (pinned — every number in pin_check_stat201.py, 79/79 GREEN)
- **D1 ungrouped:** weekly study hours of 10 students `[3, 5, 7, 4, 6, 2, 9, 8, 5, 11]`; sum 60, mean 6.0; deviations from 6: `[-3, -1, 1, -2, 0, -4, 3, 2, -1, 5]` summing to 0 (the identity ON THIS DATA); assumed-mean craft A = 5: deviations sum 10, so mean = 5 + 10/10 = 6.
- **D2 grouped:** marks of 40 students, classes/midpoints/frequencies: 0-10 (5, 4), 10-20 (15, 6), 20-30 (25, 10), 30-40 (35, 8), 40-50 (45, 7), 50-60 (55, 5). n = 40; sum(fx) = 1230; mean = 30.75. Assumed-mean A = 25: d column [-20, -10, 0, 10, 20, 30], sum(fd) = 230, mean = 25 + 230/40 = 30.75. Step-deviation h = 10: u = (x-25)/10 column [-2, -1, 0, 1, 2, 3], sum(fu) = 23, mean = 25 + (23/40)*10 = 30.75. All three methods agree.
- **D3 weighted:** credits (3, 4, 3) on grades (85, 78, 92): weighted mean = 843/10 = 84.3, while the simple mean = 85 — the 4-credit 78 pulls it down. The honest contrast is the lesson's weighted-mean caution.
- The shift law (exercises): a constant +3 to every value moves the mean by exactly +3 (12 -> 15 on the pinned instance).

## CONTENT OUTLINE (pinned — EVERY number engine-verified)
1. **Opening motivation**: ch.1 made data speak its SHAPE; this chapter prices its CENTRE. The mean recalled from Foundation Mathematics 10.4 (one sentence, cross-referenced) and upgraded: here it becomes a computed instrument with three crafts and honest failure modes.
2. **The mean, ungrouped, formally** (Definition callout + is-said-to-be dress + symbolic restatement x-bar = sum(x)/n): D1 computed line by line; the mean as the balance point of the data (OpenStax's see-saw picture). Figure F1: the deviation-balance see-saw — D1's ten values as dots on a beam pivoting at 6, each dot's deviation arm drawn and labelled (-3, -1, 1, -2, 0, -4, 3, 2, -1, 5), the arms left vs right balanced.
3. **The deviation identity** (derivation 1): sum(x - x-bar) = 0 proved algebraically (x-bar = sum(x)/n -> sum(x - x-bar) = sum(x) - n*x-bar = 0), then witnessed on D1 (the deviation multiset [-4, -3, -2, -1, -1, 0, 1, 2, 3, 5] sums to 0). Insight callout: the mean is the UNIQUE point with this property — the defining property of the centre.
4. **The assumed-mean craft** (derivation 2): write x = A + d -> sum(x) = n*A + sum(d) -> x-bar = A + sum(d)/n. Witnessed on D1 (A = 5, sum(d) = 10, mean 6) and on D2 (A = 25, sum(fd) = 230, mean 30.75). WHY the craft exists: the 1230-scale arithmetic shrinks to 230-scale (the labour argument, JEE's speed law).
5. **The grouped-data table**: class intervals, class marks (midpoints), the frequency column; the direct method on D2 (sum(fx) = 1230, mean 30.75). Figure F2: the three-methods ladder — three horizontal rails (direct / assumed-mean / step-deviation) each ending at the same arrow "30.75", with their working sums (1230; 25+230/40; 25+(23/40)*10) labelled on the rails.
6. **The step-deviation method** (the scaled assumed mean): u = (x - A)/h -> x-bar = A + h*(sum(fu)/n). Witnessed on D2: sum(fu) = 23, mean 25 + 230/40 = 30.75. The exam corner note: JEE answers accept any of the three — they are the SAME number; the step method is the fastest on equal class widths.
7. **The weighted mean** (definition + D3 worked): x-bar(w) = sum(wx)/sum(w); the credit-weight example (84.3 vs 85); when weights are honest (credits, probabilities, group sizes) and when they are fraud (double-counting). Formula card.
8. **Failure modes, honestly** (warn callouts): (a) the outlier pull — one large value drags the mean (the exercise's exact before/after); (b) open-ended classes ("below 20" / "above 60") have no midpoint — the mean needs an assumption, and the assumed midpoint moves the mean by f*(chosen shift)/n (quantified in the L6 exercise); (c) the mean of nominal codes is nonsense (the ch.1 fraud, one-sentence tie-back).
9. **Worked Illustrations** (>= 3, >= 4 steps): (a) D1's mean three ways (direct 60/10; assumed A=5; the identity check sum of deviations = 0); (b) D2's mean three ways (the full table arithmetic 1230; 25+230/40; 25+(23/40)*10); (c) D3's weighted vs simple (843/10 = 84.3 vs 85, why the 4-credit 78 wins); (d) the shift law instance (mean 12 -> +3 -> 15) with the why.
10. **Exam corner** (tone 'exam'): JEE Main 2026 unit Statistics opens with exactly this craft (mean of grouped and ungrouped data; the assumed-mean and step-deviation shortcuts are marked-time savers); A-Level Statistics Topic 2; IB Math AI 4.2; HKDSE M1; digital SAT PSDA means from tables and weighted contexts (grade calculators); BITSAT/CUET speed rounds.
11. **Quiz** (5 MCQs, key [3,1,4,0,2]) + **Exercises** (15, L1..L6 = 2/3/3/3/2/2, full Cengage step solutions; >= 3 solutions carry small SVG figures — e.g. the see-saw fragment for the identity, the u-column ladder, the weighted-contrast bars).

**The exercise register (pinned answers — the engine recomputes each):**
Ex1 (L1): mean of [4, 8, 6, 10, 7] = 35/5 = 7. Ex2 (L1): mean of first 10 natural numbers = 55/10 = 5.5. Ex3 (L2): assumed-mean A=15 on [12, 15, 18, 20, 25] -> sum 90, sum(d) = 15, mean = 18 (three-methods witness). Ex4 (L2): missing value — mean of [5, 7, x, 11, 10] is 8 -> sum 40 -> x = 7. Ex5 (L2): shift law — mean 12, every value +3 -> 15 (and every value doubled -> 24). Ex6 (L3): step-deviation on D2 -> verify u column and mean 30.75. Ex7 (L3): weighted 30%/70% on 72 and 86 -> 0.3*72 + 0.7*86 = 81.8. Ex8 (L3): deviations from the mean are [-4, -1, 2, 6, x] -> x = -3 (the identity). Ex9 (L3): grouped mini-table 0-4(3), 5-9(5), 10-14(2): midpoints 2/7/12, sum(fx) = 65, mean 6.5. Ex10 (L4, exam-style JEE): mean of 9 observations is 8; adding one makes 9 -> the 10th = 90 - 72 = 18. Ex11 (L4, exam-style SAT): weighted 80 (weight 2), 90 (weight 3) -> 430/5 = 86. Ex12 (L4, exam-style): 20 numbers mean 30; replace 5 and 7 by 11 and 9 -> new sum 608 -> 30.4. Ex13 (L5): D3 read as a combined problem (credits as group sizes) -> 84.3; explain why the simple 85 mis-tells the story. Ex14 (L5): open classes — "below 20", 20-40 (f = 5), "above 60": why no mean without an assumption; quantify the shift if "above 60" takes midpoint 65 vs 70 (mean moves f*5/n per the class frequency). Ex15 (L6): the balance proof (sum(x - x-bar) = 0, general algebra + the D1 numeric witness); and the mean-of-codes tie-back argued from the identity.

## FIGURE PLAN (v9.2 amendments 10-11)
>= 4 body figures (F1 the see-saw balance of D1; F2 the three-methods ladder of D2; F3 the weighted-vs-simple contrast bars (84.3 vs 85 with the 4-credit bar shaded); F4 the outlier-pull strip: a dot line where one orange 20 pulls a green circle from 7 to 9 with both positions marked). ALL computed SVG; vivid palette; SVG text PLAIN (minus = U+2212, never a hyphen-minus before a digit); aria-labels; >= 20 px label-to-stroke clearance (compute from coordinates); every figure referenced by the prose. NO AI rasters.

## FORMAT LAW (binding)
Cengage voice; formal definitions + symbolic restatement; result math in `$...$` clause-wise; no `\qquad` in `$...$`; no `$$`; headings plain; `terms` (>= 8: mean, deviation, assumed mean, step deviation, class mark, class interval, weighted mean, open-ended class); `formula` cards (>= 3: x-bar = sum(x)/n; x-bar = sum(fx)/sum(f); x-bar = A + sum(d)/n; x-bar = A + h*sum(fu)/n; x-bar(w) = sum(wx)/sum(w) — at least 3 of these); >= 3 `example` blocks >= 4 steps; >= 2 `derivation` blocks; >= 6,000 words; palette `const c21 = { ink:'#166534', mid:'#65a30d', teal:'#0d9488', tealInk:'#0f766e', amber:'#d97706', orange:'#ea580c', red:'#dc2626', green:'#16a34a', panel:'#fef3c7', panel2:'#ffedd5', sep:'#fcd34d', faint:'#5eead4', white:'#ffffff', paper:'#fffdf5' }`, font `const f21 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`, ALL your SVG helpers prefixed `stat2A` (unique per seat); export `export const lessonStat201: Lesson`; import line EXACT: `import type { Lesson } from '../../../src/data/library/types'`. The part defines c21 + f21 + helpers at its top (self-contained; the assembler keeps the first copy of c21/f21 and asserts helper-name uniqueness).
**THE KATEX ESCAPE LAW (BINDING):** in TS string literals EVERY TeX command is written double-backslashed — `\\bar{x}`, `\\sum`, `\\mu`, `\\times`, `\\frac{d}{n}` — a lone `\s`, `\f`, `\t` is a JS escape and produces live KaTeX errors. Before you finish, scan your part for lone backslash-letter sequences (regex `(?<!\\)\\[a-zA-Z]` excluding genuine `\uXXXX` escapes) and fix every hit. Minus in SVG text is the character U+2212 (`−`), never `-` before a digit.

## ENGINE LAW (verify-first)
`v-stat201.ts` starts with EXACTLY:
```
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
```
then `export {}`, Chk + collectors + helpers (copy the harness pattern from `docs/research/stat-ch01-wip/v-stat102.ts`), then the ENGINE section (NO part import): recompute EVERY pin in TypeScript — D1 (sum 60, mean 6, deviation multiset, identity, A=5 craft), D2 (n 40, sum(fx) 1230, mean 30.75, d column, sum(fd) 230, u column, sum(fu) 23, three-methods agreement), D3 (843/10 = 84.3 vs 85), the shift law (12 -> 15), the exercise register's answers (Ex1..Ex15 above, every one recomputed), the quiz-key self-check [3,1,4,0,2] AND whole-book distinctness (ch.1's [[1,3,0,2,1],[2,0,3,1,3],[0,2,1,3,2]] hardcoded, no equality with your key) — all exact (integers or tolerance 1e-9). Then `async function runPins()` (with `mod = await import('./part-stat201')`) auditing: identity fields exact (id/number/title/prerequisites/sources); word floor >= 6,000; quiz key [3,1,4,0,2] with 5 items x 5 options; 15 exercises in the L1..L6 census 2/3/3/3/2/2 with every solution a steps array; >= 4 body + >= 3 solution figures; >= 8 terms + >= 3 formula blocks; >= 3 examples >= 4 steps; >= 2 derivations; hygiene scans (no `\qquad`, no `$$`, headings plain, no `words` field, SVG text has no `$`, no hyphen-minus before a digit inside SVG text, NO lone backslash-letter TeX in TS strings outside `\uXXXX`, no retired muted hexes #3f6212 #365314 #6b7a72 #b45309 #4d7c0f #1f5c4d #123f35, no blue/indigo #2563eb #1d4ed8 #3b82f6 #4f46e5 #6366f1 #4338ca). End with EXACTLY:
```
/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
```
plus the report/exit harness copied from v-stat102.ts. ENGINE wins over prose — where they disagree, fix the prose and flag the catch in your report.
