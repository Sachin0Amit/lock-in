# SPEC stat404 — seat D, lesson 4.4 'Least Squares: the Two Regression Lines'

LOCKIN EXAM-GAP LANE RUN 29 (statistics ch.4 'Bivariate Data: Correlation and Regression'). You are seat D of a 4-seat chapter swarm. Deliverable: ONE file.

## Output (exact)
/home/z/my-project/docs/research/stat-ch04-wip/part-stat404.ts

## Read first (format contract — you must follow it exactly)
- docs/project/BOOK_FORMAT.md
- src/data/library/types.ts
- docs/research/qchem-ch02-wip/part-qchem201.ts (the exemplar: copy its SHAPE — header comment, palette consts, SVG helpers, Lesson layout, exercises/quiz encoding)

## File shape
- Line 1: `import type { Lesson } from '/home/z/my-project/src/data/library/types'`.
- Short header comment (seat D, the pin register pointer).
- Helper prefix: ALL your helpers/consts use the prefix `statD` — disjoint from seats A/B/C.
- Palette const cD with the vivid figure palette hexes ONLY: structure `#16a34a`, primary text `#166534`, mid text `#65a30d`, captions/teal `#0d9488`, teal ink `#0f766e`, connector `#d97706`, accent `#ea580c`, refusal `#dc2626`, panel fills `#fef3c7`/`#ffedd5`, separator `#fcd34d`, faint `#5eead4`, white `#ffffff`. NEVER blue/indigo; NEVER retired hexes (#3f6212,#365314,#6b7a72,#b45309,#9a6b2f,#4d7c0f,#1f5c4d,#123f35,#7c2d12,#9a3412,#fdf8ef,#f5eddd,#d8d2c2,#b9c6bd,#b9c4bd,#7c5a2e).
- Export: `export const lessonStatD: Lesson = { id: 'stat-least-squares-the-two-regression-lines', number: '4.4', title: 'Least Squares: the Two Regression Lines', prerequisites: ['stat-pearsons-r-derived-and-bounded', 'stat-spearmans-rank-correlation', 'stat-the-coefficient-of-variation'], concepts: [5-8], objectives: [4-5], sources: ['galton-1886', 'anscombe-1973'], blocks: [...] }`

## The pinned register (pin_check_stat4.py 185/185 — write EXACTLY these)
- REG flagship dataset, n=8: x=[1,2,3,4,5,6,7,8], y=[11,17,16,21,23,25,28,31]; means (4.500, 21.500); Sxx = 42, Syy = 308, Sxy = 112; cov 16.000; sx 2.449, sy 6.633; r = 0.985; r^2 = 0.970.
- The y-on-x line: b_yx = Sxy/Sxx = 8/3 = 2.667; a = 9.500; line y-hat = 9.5 + 2.667x; predictions: y-hat(4.5) = 21.5 (the mean point), y-hat(2) = 14.833, y-hat(10) = 36.167 (extrapolation).
- The x-on-y line: b_xy = Sxy/Syy = 4/11 = 0.3636 (in x = c + d y form); a_xy = -3.3182; both lines pass through (4.500, 21.500).
- SS decomposition: SS_tot = 308, SS_reg = b_yx x Sxy = 298.667, SS_res = 9.333; SS_reg/SS_tot = r^2 = 0.970; SS_tot = SS_reg + SS_res exactly.
- Slope product: b_yx x b_xy = 32/33 = 0.9697 = r^2; product <= 1 always; both slopes share r's sign.
- Angle between the two lines (as y = a + b x): tan(theta) = 0.0100 exactly; theta = 0.57 degrees; the tan law: tan(theta) = (1 - r^2)/|r| x (sx sy)/(sx^2 + sy^2) — verified on REG.
- HH regression (hours -> marks, n=10, x=[2,3,4,5,6,7,8,9,10,12], y=[41,45,43,55,50,64,58,74,66,84]): b_yx = 4.134, a = 30.714, line y-hat = 30.714 + 4.134x; y-hat(11) = 76.19; r^2 = 0.883; SS_tot 1788, SS_reg 1579.3, SS_res 208.7.
- K exercise dataset: x=[3,6,9,12,15], y=[10,17,26,30,38]: b_yx = 2.3, a = 3.5, r = 0.995, r^2 = 0.990, y-hat(18) = 44.9; b_xy gives the same r^2 by the product identity.
- Toward-the-mean mini census (our own): parents x=[60,62,64,66,68,70,72,74], children y=[63,65,66,66,69,68,72,70]: r = 0.927, slope 0.554, intercept 30.286; y-hat(74) = 71.25 — the predicted child sits NEARER the children's mean (67.375) than the parent sits to the parents' mean (67.000): 3.875 < 7.000.
- JEE-style registers: if b_yx = 0.64 and b_xy = 1.5625 then b_yx x b_xy = 1.0 so r = ±1 (lines coincide); if r = 0.6 and b_yx = 1.5 then b_xy = r^2/b_yx = 0.24; tan(theta) = 0.6 when r = 0.5 and sx = 2 sy.
- M dataset x=[1,2,3,4], y=[10,12,15,19]: cov 5.0, r 0.989.
- Quiz key (answer-index sequence, EXACT): [4, 4, 0, 1, 2].

## Outline (order fixed; 2-4 paragraphs of 3-5 sentences per heading)
1. 'From Agreement to Prediction' — correlation MEASURES, regression PREDICTS; the prediction question posed on the REG table (show it as a table, head ['x', 'y'] with the 8 rows); the fitted line teaser.
2. 'Least Squares, Derived' — minimize Q(a,b) = sum (y - a - bx)^2; the two normal equations from dQ/da = 0 and dQ/db = 0 (a full `derivation` block); solve: b = Sxy/Sxx, a = ybar - b xbar; price on REG (b 2.667, a 9.5); the Cengage `example` chain.
3. 'The Projection Reading' — re-derive as a projection: y-hat is the projection of y onto span{1, x}; the identity SS_tot = SS_reg + SS_res with SS_reg = b x Sxy; r^2 = SS_reg/SS_tot as the explained fraction; REG priced (308 = 298.667 + 9.333, r^2 0.970, 97.0% explained); cross-reference the Linear Algebra shelf by name in prose (its lessons are planned, so NO prerequisite chip).
4. 'The Two Regression Lines' — the x-on-y line from swapping roles: b_xy = Sxy/Syy, a_xy = xbar - b_xy ybar; REG priced (0.3636, -3.3182); both lines pass through (xbar, ybar); they coincide iff |r| = 1; the slope product r^2 (32/33) and the product <= 1 law; the angle: tan(theta) = 0.0100, theta = 0.57 degrees; the tan law derived and verified.
5. 'Prediction and Its Honesty' — interpolation vs extrapolation (y-hat(10) = 36.167 flagged honestly — beyond the data's x-range); the toward-the-mean phenomenon (Galton's regression to the mean) priced on the mini census (71.25 nearer the children's mean); residual reading (SS_res 9.333 on REG).
6. 'The Craft Census' — the JEE-style register: r from the slopes (0.64 x 1.5625 = 1 -> r = ±1), b_xy = r^2/b_yx (0.24), the sign law; when to use which line (predict y from x: use y-on-x — never the other line); correlation != causation restated with the prediction lens; terms block (8: least squares, normal equations, fitted line, regression coefficient, explained variance, sum-of-squares decomposition, regression to the mean, extrapolation); historical callout (Legendre's 1805 method of least squares, Gauss's 1809 justification, Galton's 1886 regression — cited, not reproduced); exam callout (JEE's regression-coefficient pairs, CUET/A-Level least-squares fits, AP Statistics' LSRL — exam-style).

## Figure plan (>= 4 BODY + >= 3 SOLUTION)
- statDFig1: the residual anatomy — the REG scatter with one point's residual drawn (y - y-hat) and the SS_tot = SS_reg + SS_res decomposition labeled.
- statDFig2: the two regression lines through (4.5, 21.5) with the angle theta between them (y-on-x steep 2.667, x-on-y shallow 0.3636 drawn as y = -3.3182 + 2.75x), U+2212 minus.
- statDFig3: the SS bar decomposition — a total bar 308 splitting into 298.667 + 9.333.
- statDFig4: the toward-the-mean funnel — the mini census scatter with the y-hat line and the two mean-gap arrows (7.000 shrinks to 3.875).
- SOLUTION figures: statDSol1 on the normal-equations assembly for K (the sums table); statDSol2 on the REG prediction census (the line with y-hat(2), y-hat(4.5), y-hat(10) marked); statDSol3 on the angle census (the two slopes and tan(theta) = 0.0100).

## Exercises (exactly 15: L1..L6 = 2/3/3/3/2/2; Cengage chains; every number from the register)
- L1 (2): what does least squares minimize (state Q); why does every least-squares line pass through (xbar, ybar)?
- L2 (3): derive the two normal equations from Q's partial derivatives; fit K (b 2.3, a 3.5); fit REG (b 2.667, a 9.5).
- L3 (3): the REG SS decomposition (298.667 + 9.333 = 308) and r^2 = 0.970; prove SS_reg = b_yx x Sxy; r^2 as the explained fraction on HH (0.883 -> 88.3%).
- L4 (3): the REG x-on-y line (0.3636, -3.3182); the slope product 32/33 = r^2 and the product <= 1 law; the angle between the REG lines (tan 0.0100, 0.57 degrees).
- L5 (3): the prediction census y-hat(2) = 14.833, y-hat(10) = 36.167 + the extrapolation caution; the toward-the-mean census (y-hat(74) = 71.25 nearer the children's mean); JEE: r = 0.6, b_yx = 1.5 -> b_xy = 0.24.
- L6 (2): JEE: b_yx x b_xy = 0.64 x 1.5625 = 1 -> r = ±1, the lines coincide (argue from the product law); prove the tan-theta law and evaluate for r = 0.5, sx = 2 sy (tan = 0.6).
NOTE the L5 set carries 3 — keep the census L1..L6 = 2/3/3/3/2/2 by balancing: L1 2, L2 3, L3 3, L4 3, L5 3... that totals 2+3+3+3+3 = 14 plus L6 2 = 16 — WRONG. Correct census: L1 2, L2 3, L3 3, L4 3, L5 2, L6 2 = 15. Move one L5 item to L6: L5 (2) = prediction census + toward-the-mean; L6 (2) = the JEE b_xy = 0.24 item + the tan-law proof item. The b_yx x b_xy = 1.0 item folds INTO the tan-law item's solution or is dropped — keep exactly 15 questions with census 2/3/3/3/2/2.

## Quiz (5 items x 5 options; answer-index sequence EXACTLY [4,4,0,1,2]; explain >= 40 chars each)
Cover: the normal-equation outcome, the mean-point property, the slope product law, the extrapolation honesty, the two-lines coincidence condition.

## Hard laws (identical to the chapter law)
- KaTeX: math only inside $...$; every TeX command DOUBLE-backslashed in TS source; results math-in-$...$ clause-wise, titles/labels plain; long $...$ split at '\\qquad'; plain-text fields no '^' (Unicode superscripts), minus U+2212, no lone backslash-letter outside math.
- SVG: hard-coded hexes, plain text, strokes >= 1.2, fonts >= 11, no overlap/clip at 360-400px viewBox, minus U+2212.
- Word floor >= 6000 counted words — deep, never thin.
- STUDY-NEVER-REPRODUCE: everything OUR OWN.
- Write IN STAGES (helpers+figures, theory, exercises, quiz), saving after each. No repo gates, no other files touched.
- Return: output path + self-report (key echo, figure counts, exercise census 2/3/3/3/2/2, word estimate).
