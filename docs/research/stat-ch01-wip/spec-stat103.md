# SPEC stat103 — lesson 1.3 "Reading Shape before Numbers" (EXAM-GAP LANE RUN 1, statistics ch.1)

You are authoring agent stat103 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/stat-ch01-wip/v-stat103.ts` — the verify-first ENGINE + PIN harness, ALL GREEN
2. `docs/research/stat-ch01-wip/part-stat103.ts` — the lesson object, >= 6,000 words (target 8,000+)

Report (final message): file paths, engine score X/X GREEN, word count, quiz key (5 indices), figure counts (body + solution), any catches where the engine overruled the spec.

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard working window: ~35 minutes from now. ENGINE FIRST (`v-stat103.ts` ALL GREEN before any prose). Then `part-stat103.ts` SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN.
- Run command: `cd /home/z/my-project && bun run docs/research/stat-ch01-wip/v-stat103.ts`

## READ FIRST (in this order)
- `/home/z/my-project/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/docs/research/STAT_CH01_MASTER_PLAN.md` (arc + scope guards)
- `/home/z/my-project/docs/research/stat-ch01-wip/pin_check_stat101.py` (THE PIN REGISTER — 84/84 GREEN; the shape datasets)
- `/home/z/my-project/src/data/library/types.ts`
- `/home/z/my-project/docs/research/mech-ch03-wip/part-mech301.ts` + `v-mech301.ts` (exemplars — house voice, harness contract, palette/helper conventions; NOTE the parts use double-backslashed TeX in TS strings)

## REFERENCE GROUND (v9.2 amendment 9 — author AGAINST these, never memory alone)
- OpenStax Introductory Statistics ch. 2 (shape, center, spread; symmetric/skewed/right/left/unimodal/bimodal/uniform vocabulary; outliers).
- NCERT class 11 'Statistics' + class 12's statistics half (the Indian register; the empirical mean-median-mode relation is ch.2's engine — named once here as a forward glance).
- HKDSE M1 'Calculus and Statistics' (data interpretation at exam level — verified this run).
- AP Statistics Unit 1 'Exploring One-Variable Data' (shape, center, spread, outliers — the opening unit of the course; verified this run).
- Sibling cross-references (cite ids): prerequisite `stat-frequency-distributions-and-their-graphs` (the histograms/polygons whose SHAPE this lesson reads); `fm-reading-graphs-critically` (the graph-honesty craft); `fm-mean-median-and-mode` (the two centres this lesson positions under skew).

## LESSON OBJECT (pinned — verbatim)
- `id: 'stat-reading-shape-before-numbers'`, `number: '1.3'`, `title: 'Reading Shape before Numbers'`
- `concepts` (5-8): symmetric distribution, right skew, left skew, modality (unimodal, bimodal, uniform), outlier, tail, mean-median position, shape-first discipline
- `prerequisites: ['stat-frequency-distributions-and-their-graphs', 'fm-reading-graphs-critically']`
- `sources: ['openstax-intro-statistics', 'ncert-11-statistics', 'hkedb-m1-curriculum', 'collegeboard-ap-statistics']`
- quiz key PINNED: [0, 2, 1, 3, 2]

## THE DATASETS (pinned — EVERY number in pin_check_stat101.py, engine-verified)
- SYMM (n 18): [41,44,46,48,49,50,52,53,54,56,57,58,60,61,62,64,66,69] — mean 55, median 55, deviations mirrored exactly (−14,−11,−9,−7,−6,−5,−3,−2,−1,+1,+2,+3,+5,+6,+7,+9,+11,+14). The symmetric exemplar.
- INCOME (n 20): [12,14,15,16,18,20,22,25,28,30,35,42,50,65,85,110,150,240,420,900] — sum 2297, mean 114.85, median 32.5. The right-skew exemplar (monthly incomes, thousand INR).
- LEFTSKEW (n 10): [1,2,3,5,6,8,9,10,10,10] — mean 6.4, median 7. The left-skew exemplar (easy-marks test scores: most near 10, a tail of low scores).
- BASE→WITH: BASE [8,9,9,10,10,10,11,11,12] (mean 10, median 10) + one outlier 100 → WITH sum 190, mean 19, median STAYS 10 (the 5th and 6th values are still 10,10). The outlier moves the mean +90% and the median not at all.
- A_SHAPE vs B_SHAPE (both n 10): A [30,35,40,45,50,50,55,60,65,70] symmetric, B [20,25,30,30,35,65,70,70,75,80] bimodal — BOTH mean 50, median 50. One number cannot carry shape.
- The 28 quiz scores (bimodal at 6 and 7, each six times) — recalled from 1.2 as the dot-plot shape.
- The 40 heights' histogram (f = [3,6,11,12,6,2]) — roughly symmetric with a mild single peak; read as the running example.

## CONTENT OUTLINE (pinned — EVERY number engine-verified)
1. **Opening motivation**: two buyers, two streets. The average house price is the same on both streets — but one street is uniform plots and the other is mansions next to huts. The numbers agree; the shapes disagree. BEFORE any centre is computed, LOOK.
2. **The shape vocabulary, defined** (Definitions + terms): symmetric (a fold matches), right-skewed / positively skewed (the TAIL runs to the right, the high values), left-skewed / negatively skewed (tail left), unimodal / bimodal / uniform. THE NAMING DISCIPLINE (Caution box): the skew is named by the TAIL, not the peak — the income curve's hump is LEFT but its skew is RIGHT.
3. **The shape gallery** — Figure F1: five mini-panels (symmetric hump; right skew; left skew; bimodal; uniform) each drawn as a clean filled polygon on a shared mini-axis, labelled. Every panel named in the prose that follows.
4. **The datasets priced**: SYMM read (mean = median = 55 — symmetry's signature); INCOME read (mean 114.85 vs median 32.5 — the long right tail DRAGS the mean up; the ratio pinned 114.85/32.5 ≈ 3.5); LEFTSKEW read (mean 6.4 < median 7 — the low tail drags the mean down). THE LAW (insight box): under right skew mean > median; under left skew mean < median; under symmetry they agree — with the honest note that this is the empirical guide, not a theorem (the exact relation is ch.2's empirical formula, named once).
5. **Mean vs median position under skew** — Figure F2: three axis panels (symmetric: mean and median marks coincide; right skew: the mean mark sits RIGHT of the median mark, both labelled; left skew: mean LEFT of median) — the dragging drawn as an amber arrow on the tail pulling the mean dot.
6. **Modality**: unimodal (the heights histogram, peak class 165-169 with f 12), bimodal (the 28-score dot plot — two peaks at 6 and 7; the honest note that equal peaks are a tie, real data often has a dominant mode), uniform (flat). The real-world bimodal story told with hedges: the Old Faithful geyser's eruption durations cluster near about two minutes and about four to four-and-a-half minutes (documented in the US National Park Service's open data — say 'about', no invented counts).
7. **Outliers**: defined (a value far from the pack — no universal cutoff; ch.3's 1.5×IQR rule named as the coming formality). The BASE→WITH experiment priced exactly: mean 10 → 19 (+90%), median 10 → 10 (does not move) — Figure F3: the dot-strip before/after with the mean dot and median dot tracked (the mean dot slides right 9 units, the median dot stays). The craft: WHICH centre survives contact with an outlier.
8. **One number cannot carry shape**: the A_SHAPE vs B_SHAPE exhibit — both mean 50, both median 50, shapes entirely different (Figure F4: the two dot strips stacked, shared axis, the twin 50-marks). The moral: compute the number AND look at the shape (Anscombe named once as ch.4's two-variable version of this lesson).
9. **The shape-first checklist** (the working craft, list block): plot first; name the skew by the tail; mark both centres; count the modes; hunt outliers; only then interpret. Applied live to the 40-heights histogram (roughly symmetric, single peak, no outliers — the read that lets ch.2's mean-and-median machinery run safely).
10. **Worked Illustrations** (>= 3, >= 4 steps): (a) INCOME end to end (mean 114.85, median 32.5, the right-skew verdict, which centre to quote and why); (b) BASE→WITH (both centres before, both after, the verdict); (c) A vs B (same numbers, different shapes — what each street is like); (d) LEFTSKEW (the naming discipline applied: tail LEFT, mean 6.4 < median 7).
11. **Exam corner** (tone 'exam', hedged): AP Statistics opens with exactly this ('Exploring One-Variable Data' — shape, centre, spread, outliers); the digital SAT's data-analysis domain tests reading distributions in context; HKDSE M1's data questions expect shape commentary; JEE Main's statistics questions presuppose the grouped table's shape read (which centre the problem wants). The craft sentence: name the skew by the tail, then let the tail explain which mean the question deserves.
12. **Quiz** (5 MCQs, key [0,2,1,3,2]) + **Exercises** (15, L1-L6 census 2/3/3/3/2/2, full steps solutions; >= 3 solutions carry small SVG figures — a skew panel, a dot strip, an outlier strip).

**The exercise register (pinned answers):** Ex1 (L1): name the skew of three described distributions (verdicts only). Ex2 (L1): match five mini shape descriptions to the vocabulary. Ex3 (L2): INCOME — compute mean 114.85 and median 32.5 (given the sum 2297), verdict right skew. Ex4 (L2): LEFTSKEW — mean 6.4, median 7, verdict left skew + the naming discipline. Ex5 (L2): BASE→WITH — means 10 and 19, medians 10 and 10, which centre to report. Ex6 (L3): the A vs B exhibit — compute both means (50, 50) and medians (50, 50), explain why the shapes differ. Ex7 (L3): the heights histogram read (peak class 165-169, f 12; roughly symmetric verdict). Ex8 (L3): the 28-score dot plot read (bimodal 6 and 7; mean = median = 6.5 — the tie named). Ex9 (L4, exam-style): a right-skew salary table — the median quoted, the mean computed, why the job advert's 'average' misleads (the pinned INCOME numbers in a new story). Ex10 (L4, exam-style): an SAT-PSDA-style item — two histograms, same mean, different skew, which statement is true. Ex11 (L4, exam-style): an outlier-diagnosis item (the 100 in WITH — is it an error or a signal? both readings argued). Ex12 (L5): prove the symmetry signature (if deviations mirror, then mean = median — the pairing argument, on SYMM's exact deviations). Ex13 (L5): prove the outlier bound — adding ONE value v > max can move the mean by at most (v − mean)/n; compute for WITH: (100−10)/10 = 9 exactly (mean 10 → 19). Ex14 (L6): the bimodal-mixture argument — the 28-score class is two quiz groups (one drilled, one not); argue from the two peaks to the mixture, and say what extra evidence would confirm it. Ex15 (L6): the shape-first essay — given only (mean 50, median 50, one mode), argue every shape still possible (A, B and a skewed counterexample constructed by the student with the same centres — the deepest lesson of 1.3).

## FIGURE PLAN (v9.2 amendments 10-11)
>= 4 body figures (F1 the five-panel shape gallery; F2 the mean-median position trio; F3 the outlier before/after dot strips with tracked mean/median dots; F4 the A-vs-B twin dot strips). ALL computed SVG; vivid palette; SVG text PLAIN (minus = U+2212); aria-labels; the filled shape polygons drawn from pinned knot lists you compute (smooth humps via explicit coordinate arrays — NO freehand curves); LABEL CLEARANCE >= 20 px; every figure referenced in the prose. NO AI rasters.

## FORMAT LAW (binding)
Cengage voice; formal definitions + symbolic restatements; result math in `$...$` clause-wise; no `\qquad` in `$...$`; no `$$`; headings plain; `terms` (>= 8: symmetric distribution, right skew, left skew, tail, unimodal, bimodal, uniform, outlier); `formula` cards (>= 3: the symmetry signature mean = median; the skew law mean > median under right skew / mean < median under left skew (the empirical guide); the outlier mean-shift bound (v − mean)/(n+1) per new value — pinned: (100−10)/10 = 9); >= 3 `example` blocks >= 4 steps; >= 2 `derivation` blocks (1: the symmetry signature PROVED — mirrored deviations pair to zero, so the sum is n × centre, so mean = centre = median; 2: the outlier mean-shift bound DERIVED — the new mean = (n·mean + v)/(n+1) = mean + (v − mean)/(n+1)); >= 6,000 words; palette `const c11 = {...}` (ink #166534, mid #65a30d, teal #0d9488, tealInk #0f766e, amber #d97706, orange #ea580c, red #dc2626, green #16a34a, panel #fef3c7, panel2 #ffedd5, sep #fcd34d, faint #5eead4, white #ffffff, paper #fffdf5), font `const f11 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`, helpers prefixed `stat1C`; export `export const lessonStat103: Lesson`; import line EXACT: `import type { Lesson } from '../../../src/data/library/types'`. Self-contained part (defines c11 + f11 + its own stat1C helpers at its top; the assembler keeps the first palette copy).
**THE KATEX ESCAPE LAW (BINDING):** in TS string literals EVERY TeX command is double-backslashed — `\\bar{x}`, `\\mu`, `\\ge`, `\\times` — a lone `\m`, `\g`, `\t` is a JS escape and breaks KaTeX live. Scan before finishing (regex `(?<!\\)\\[a-zA-Z]` excluding `\uXXXX`) and fix every hit.

## ENGINE LAW (verify-first)
`v-stat103.ts` starts with EXACTLY:
```
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
```
then `export {}`, Chk + collectors + helpers (copy v-mech301.ts's harness pattern), then the ENGINE section (NO part import): recompute EVERY pin in TypeScript — SYMM (mean 55, median 55, mirrored deviations), INCOME (sum 2297, mean 114.85, median 32.5, the order mean > median), LEFTSKEW (mean 6.4, median 7, mean < median), BASE (mean 10, median 10) and WITH (mean 19, median 10 — the median UNMOVED), the outlier shift bound (100−10)/10 = 9, A_SHAPE and B_SHAPE (both mean 50 median 50; A's deviations mirrored), the 28-score bimodality (6 and 7 each six times), the heights histogram peak (f 12 at class 165-169), the quiz-key self-check. Then `async function runPins()` (with `mod = await import('./part-stat103')`) auditing: identity fields exact; word floor >= 6,000; quiz key [0,2,1,3,2]; 15 exercises census 2/3/3/3/2/2 with steps-array solutions; >= 4 body + >= 3 solution figures; >= 8 terms + >= 3 formula blocks; >= 3 examples >= 4 steps; >= 2 derivations; hygiene scans (no `\qquad`, no `$$`, headings plain, no `words` field, SVG text has no `$`, no hyphen-minus before a digit inside SVG text, NO lone backslash-letter TeX outside `\uXXXX`, no retired muted hexes #3f6212 #365314 #6b7a72 #b45309 #4d7c0f #1f5c4d #123f35). End with EXACTLY:
```
/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
```
plus the report/exit harness copied from v-mech301.ts. ENGINE wins over prose — where they disagree, fix the prose and flag the catch in your report.
