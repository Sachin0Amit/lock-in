# SPEC stat403 — seat C, lesson 4.3 'Spearman's Rank Correlation'

LOCKIN EXAM-GAP LANE RUN 29 (statistics ch.4 'Bivariate Data: Correlation and Regression'). You are seat C of a 4-seat chapter swarm. Deliverable: ONE file.

## Output (exact)
/home/z/my-project/docs/research/stat-ch04-wip/part-stat403.ts

## Read first (format contract — you must follow it exactly)
- docs/project/BOOK_FORMAT.md
- src/data/library/types.ts
- docs/research/qchem-ch02-wip/part-qchem201.ts (the exemplar: copy its SHAPE — header comment, palette consts, SVG helpers, Lesson layout, exercises/quiz encoding)

## File shape
- Line 1: `import type { Lesson } from '/home/z/my-project/src/data/library/types'`.
- Short header comment (seat C, the pin register pointer).
- Helper prefix: ALL your helpers/consts use the prefix `statC` — disjoint from seats A/B/D.
- Palette const cC with the vivid figure palette hexes ONLY: structure `#16a34a`, primary text `#166534`, mid text `#65a30d`, captions/teal `#0d9488`, teal ink `#0f766e`, connector `#d97706`, accent `#ea580c`, refusal `#dc2626`, panel fills `#fef3c7`/`#ffedd5`, separator `#fcd34d`, faint `#5eead4`, white `#ffffff`. NEVER blue/indigo; NEVER retired hexes (#3f6212,#365314,#6b7a72,#b45309,#9a6b2f,#4d7c0f,#1f5c4d,#123f35,#7c2d12,#9a3412,#fdf8ef,#f5eddd,#d8d2c2,#b9c6bd,#b9c4bd,#7c5a2e).
- Export: `export const lessonStatC: Lesson = { id: 'stat-spearmans-rank-correlation', number: '4.3', title: 'Spearman's Rank Correlation' (with \u2019), prerequisites: ['stat-pearsons-r-derived-and-bounded'], concepts: [5-8], objectives: [4-5], sources: ['spearman-1904', 'pearson-1896'], blocks: [...] }`

## The pinned register (pin_check_stat4.py 185/185 — write EXACTLY these)
- No-tie judges on 8 contestants: judge A ranks [1,2,3,4,5,6,7,8], judge B [2,1,4,3,5,7,6,8]; sum d^2 = 6; denominator n(n^2-1) = 504; rs = 1 - 36/504 = 0.929 (exactly 0.928571...).
- rs equals Pearson ON THE RANKS when there are no ties (identity verified on the judges data to 9 dp).
- Full reversal n=6: ranks [1..6] vs [6,5,4,3,2,1], rs = -1, denominator 6x35 = 210.
- Three transpositions n=6: [1..6] vs [2,1,4,3,6,5], sum d^2 = 6, rs = 1 - 36/210 = 0.829.
- Monotone-transform robustness: x=[1..8] vs y=x^3: Pearson r = 0.932, Spearman rs = 1 (the ranks of x^3 are the identity 1..8).
- Ties: judge A strict [1..8], judge B [2,1,3,3,5,6,7,8] ties contestants 3 and 4; AVERAGE ranks give B = [2,1,3.5,3.5,5,6,7,8]; sum d^2 = 2.5; EXACT rs (Pearson on the average ranks) = 0.970; the textbook correction formula rs = 1 - (6 sum(d^2) + sum (t^3 - t)/12)/(n(n^2-1)) gives 0.969 (correction term (2^3-2)/12 = 0.5); the naive formula ignoring the tie gives 0.970. The three differ by at most 0.002.
- Examiners exercise (n = 10, no ties): A = [72,65,81,70,90,58,77,84,69,75], B = [68,70,79,71,85,62,80,81,66,73]; sum d^2 = 12; denominator 990; rs = 0.927.
- Rank variance identity: for ranks 1..n without ties, sum (r - rbar)^2 = n(n^2-1)/12 (for n=8: 42).
- Design pin: for n=8 and target rs = 0.5, sum d^2 = (1 - rs) x 504/6 = 42.
- Quiz key (answer-index sequence, EXACT): [3, 3, 1, 0, 4].

## Outline (order fixed; 2-4 paragraphs of 3-5 sentences per heading)
1. 'When Numbers Are Ranks' — ordinal data (judges' placements, preference ballots, qualitative grades); ranks defined; why ranking tames outliers and units.
2. 'The Rank-Difference Formula' — d = rank(x) - rank(y), rs = 1 - 6 sum(d^2)/(n(n^2-1)); the no-tie judges worked `example` (sum d^2 = 6, 504, 0.929); include a `derivation` block sketching WHY the formula measures rank agreement (each d^2 pair contribution against the max-possible sum n(n^2-1)/2... keep honest and elementary).
3. 'Pearson in Disguise' — with no ties, rs IS Pearson's r computed on the ranks (state + the identity claim); the rank-variance identity sum (r - rbar)^2 = n(n^2-1)/12; connect to 4.2's standardization view.
4. 'The Robustness Census' — x vs x^3: r drops to 0.932, rs stays 1; monotone transforms leave ranks untouched; when this robustness matters (ordinal scales, skewed tails, outlier-heavy data).
5. 'Ties and the Honest Treatments' — average ranks (justify: they preserve sum(ranks) = n(n+1)/2); the tied-judges census: EXACT 0.970 (Pearson on average ranks), textbook correction 0.969 with term (t^3-t)/12 = 0.5, naive 0.970; name the correction formula as the exam convention and the exact method as the gold standard, all three within 0.002.
6. 'Choosing Between r and rs' — a comparison table (data type, outlier behavior, monotone-transform behavior, computation); closing calibration; terms block (8: rank, ordinal data, rank difference, average rank, tie correction, monotone transform, rank variance, concordance); historical callout (Charles Spearman's 1904 American Journal of Psychology paper 'The Proof and Measurement of Association between Two Things' — cited, not reproduced); exam callout (UGC-NET/CUET statistics, A-Level Statistics, bank-PO DI rank reads — exam-style).

## Figure plan (>= 4 BODY + >= 3 SOLUTION)
- statCFig1: the ranking pipeline (raw scores -> ranks -> d -> d^2 -> rs) as a flow of small boxes.
- statCFig2: the judges' d^2 ladder — 8 rows with A rank, B rank, d, d^2 bars (sum 6 highlighted).
- statCFig3: the monotone-transform pair — two mini scatters (x vs x, x vs x^3) with rs = 1 note and r = 0.932 note.
- statCFig4: the average-rank diagram — the 3-4 tie producing ranks 3.5, 3.5.
- SOLUTION figures: statCSol1 on the examiners rank-table computation; statCSol2 on the full-reversal/three-transposition census (the d^2 bars); statCSol3 on the tie-correction census (three treatments side by side).

## Exercises (exactly 15: L1..L6 = 2/3/3/3/2/2; Cengage chains; every number from the register)
- L1 (2): rank the marks list [72,65,81] ... (rank a small list, state the ranks); when is rs preferred over r (two reasons)?
- L2 (3): compute rs for the no-tie judges (0.929); full reversal n=6 (-1, denominator 210); three transpositions (0.829).
- L3 (3): the examiners census — rank both mark lists, sum d^2 = 12, rs = 0.927 (show the table); the x^3 census (r 0.932 vs rs 1); prove sum(d^2) = 0 iff the rankings agree perfectly.
- L4 (3): the tied judges EXACT treatment (average ranks, 0.970); the textbook correction (0.969, term 0.5); justify average ranks via sum(ranks) = n(n+1)/2.
- L5 (2): prove that for untied ranks sum(r - rbar)^2 = n(n^2-1)/12 (evaluate for n=8: 42) and conclude rs equals Pearson on ranks; the monotone-transform invariance argument + the x^3 census.
- L6 (2): design — for n=8 and target rs = 0.5, find sum d^2 = 42 (derive from the formula); compare the examiners (0.927, n=10, denominator 990) with the judges (0.929, n=8, 504) and explain why the denominators differ and what that does to interpretation.

## Quiz (5 items x 5 options; answer-index sequence EXACTLY [3,3,1,0,4]; explain >= 40 chars each)
Cover: the formula's shape, the reversal bound, tie handling, robustness, denominator growth with n.

## Hard laws (identical to the chapter law)
- KaTeX: math only inside $...$; every TeX command DOUBLE-backslashed in TS source; results math-in-$...$ clause-wise, titles/labels plain; long $...$ split at '\\qquad'; plain-text fields no '^' (Unicode superscripts), minus U+2212, no lone backslash-letter outside math.
- SVG: hard-coded hexes, plain text, strokes >= 1.2, fonts >= 11, no overlap/clip at 360-400px viewBox, minus U+2212.
- Word floor >= 6000 counted words — deep, never thin.
- STUDY-NEVER-REPRODUCE: everything OUR OWN.
- Write IN STAGES (helpers+figures, theory, exercises, quiz), saving after each. No repo gates, no other files touched.
- Return: output path + self-report (key echo, figure counts, exercise census, word estimate).
