# SPEC stat402 — seat B, lesson 4.2 'Pearson's r, Derived and Bounded'

LOCKIN EXAM-GAP LANE RUN 29 (statistics ch.4 'Bivariate Data: Correlation and Regression'). You are seat B of a 4-seat chapter swarm. Deliverable: ONE file.

## Output (exact)
/home/z/my-project/docs/research/stat-ch04-wip/part-stat402.ts

## Read first (format contract — you must follow it exactly)
- docs/project/BOOK_FORMAT.md (the authoring contract)
- src/data/library/types.ts (Lesson/Block types; countLessonWords)
- docs/research/qchem-ch02-wip/part-qchem201.ts (the exemplar: copy its SHAPE — header comment, palette consts, helper functions building SVG strings, the Lesson object layout, the exercises/quiz block encoding)

## File shape
- Line 1: `import type { Lesson } from '/home/z/my-project/src/data/library/types'` (the assembler strips it later).
- Short header comment (seat B, the pin register pointer).
- Helper prefix: ALL your helpers/consts use the prefix `statB` — disjoint from seats A/C/D.
- Palette const cB with the vivid figure palette hexes ONLY: structure `#16a34a`, primary text `#166534`, mid text `#65a30d`, captions/teal `#0d9488`, teal ink `#0f766e`, connector `#d97706`, accent `#ea580c`, refusal `#dc2626`, panel fills `#fef3c7`/`#ffedd5`, separator `#fcd34d`, faint `#5eead4`, white `#ffffff`. NEVER blue/indigo; NEVER retired hexes (#3f6212,#365314,#6b7a72,#b45309,#9a6b2f,#4d7c0f,#1f5c4d,#123f35,#7c2d12,#9a3412,#fdf8ef,#f5eddd,#d8d2c2,#b9c6bd,#b9c4bd,#7c5a2e).
- Export: `export const lessonStatB: Lesson = { id: 'stat-pearsons-r-derived-and-bounded', number: '4.2', title: 'Pearson's r, Derived and Bounded', prerequisites: ['stat-scatter-diagrams-and-the-anscombe-discipline', 'stat-mean-deviation', 'stat-variance-and-standard-deviation-derived'], concepts: [5-8], objectives: [4-5], sources: ['pearson-1896', 'sat-data-analysis'], blocks: [...] }` (write the title with a proper apostrophe \u2019).

## The pinned register (EVERY number below is pinned by pin_check_stat4.py 185/185 — write EXACTLY these)
- HH flagship dataset (hours x, marks y), n=10: x=[2,3,4,5,6,7,8,9,10,12], y=[41,45,43,55,50,64,58,74,66,84]; cov 42.44, sx 3.204, sy 14.095, r 0.940; r^2 0.883.
- E1 dataset x=[1,2,3,4,5], y=[3,5,6,8,8]: cov 3.25, sx 1.581, sy 2.121, r 0.969; computational formula census: n x sum(xy) - sum(x)sum(y) = 5x103 - 15x30 = 65; sum(x^2)=55, sum(y^2)=198 so (5x198-900) = 90; sqrt(50x90) = 67.082; 65/67.082 = 0.969.
- E2 x=[10,20,30,40,50], y=[90,76,68,55,41]: r = -0.997.
- E3 x=[1,2,3,4,5], y=[2,1,4,3,5]: cov 2.0, r 0.8.
- Parabola [(-2,4),(-1,1),(0,0),(1,1),(2,4)]: cov 0, r 0, var x 2.5, var y 3.5.
- Scale/origin laws: r invariant under u = 2x+3 and v = y/2 - 10 (verified 0.940 both ways); r flips sign under y -> -y (0.940 -> -0.940); cov(2x,3y) = 6 cov(x,y); r symmetric.
- JEE-style: r(u=2x+3, v=5y-1) = r(x,y) verified on E1 (0.969); r(x+2, 3-y) = -r(x,y) = -0.969.
- M dataset x=[1,2,3,4], y=[10,12,15,19]: cov 5.0, r 0.989; Cauchy-Schwarz census: (15)^2 = 225 <= 5 x 46 = 230.
- The |r| <= 1 proof registers: z_x = (x-xbar)/s_x, z_y = (y-ybar)/s_y, var(z_x + z_y) = 2(1+r) >= 0, var(z_x - z_y) = 2(1-r) >= 0; r = +1 iff z_x = z_y (collinear, positive slope), r = -1 iff z_x = -z_y.
- Anscombe cross-reference: all four sets share r = 0.8164/0.8162/0.8163/0.8165 (3 dp 0.816, 0.816, 0.816, 0.817) yet four different stories (lesson 4.1).
- Quiz key (answer-index sequence, EXACT): [2, 2, 0, 4, 3].

## Outline (order fixed; each heading followed by 2-4 paragraphs of 3-5 sentences)
1. 'From Units to a Pure Number' — the units problem inherited from 4.1; standardization; r = cov(x,y)/(s_x s_y); price it on HH (42.44/(3.204 x 14.095) = 0.940); include a `derivation` block for the standardization (statement, 3-4 steps, boxed result).
2. 'The Bound |r| <= 1, Proved' — the z-score route: var(z_x + z_y) = 2(1+r) >= 0 gives r >= -1; var(z_x - z_y) = 2(1-r) >= 0 gives r <= 1; a full `derivation` block; the equality census: r = +1 iff collinear positive, r = -1 iff collinear negative; verify on the perfect trio.
3. 'The Computational Formula' — r = (n sum(xy) - sum(x) sum(y)) / sqrt(...); run it on E1 (the pinned census 65/67.082 = 0.969) and cross-read against the definition route; an `example` block (Cengage Sol. chain).
4. 'The Change-of-Origin-and-Scale Law' — r(u,v) = r(x,y) when both scales positive; sign flip when either negative; the JEE-style exercises priced (u=2x+3, v=5y-1 -> 0.969; (x+2, 3-y) -> -0.969); why examiners love this law.
5. 'What r Does Not Say' — nonlinearity blindness (parabola r=0 with var 2.5/3.5), outlier sensitivity (0.832 / -0.252 cross-refs to 4.1), r is NOT the slope, NO universal benchmark (name the dishonest 'strong = 0.7' folklore and refuse it), correlation != causation; the quartet's shared 0.816 as the standing warning.
6. Closing: properties list (symmetry, unit-free, bounds, linear-transform behavior) as a plain bullet list each with a verified instance; terms block (8: correlation coefficient, standardized variable, z-score, Cauchy-Schwarz, bound, computational formula, change of scale, correlation-causation gap); historical callout (Bravais 1844's precursor, Galton's 1888 correlation index, Karl Pearson's 1896 formalization in Philosophical Transactions — honest, cited); exam callout (the digital SAT's data-analysis standards, A-Level/IB correlation, CUET statistics — exam-style only, nothing sourced from a real paper).

## Figure plan (>= 4 BODY + >= 3 SOLUTION)
- statBFig1: the standardization pipeline (cov box divided by sx sy -> r), a small flow diagram.
- statBFig2: the bound sketch — an r axis from -1 to +1 with var(z_x+z_y) = 2(1+r) and var(z_x-z_y) = 2(1-r) bars, U+2212 minus.
- statBFig3: the shape fan — six mini scatters labelled r = +0.99, +0.94, +0.8, 0, -0.94, -0.99 (caption: shapes, not benchmarks).
- statBFig4: the quartet-equal-r panel (four mini scatters, shared caption r = 0.816-0.817).
- SOLUTION figures: statBSol1 on the E1 definition-route computation (deviation table); statBSol2 on the computational-formula census (the 65/67.082 assembly); statBSol3 on the sign-flip law ((x+2, 3-y) transform sketch).

## Exercises (exactly 15: L1..L6 = 2/3/3/3/2/2; Cengage solution chains; every numeric answer from the pinned register)
- L1 (2): state the definition of r in words + formula; why is r unit-free (the sx sy divisor)?
- L2 (3): compute r for E3 (0.8); compute r for E1 via cov/(sx sy) (3.25/(1.581x2.121) = 0.969); compute r for E1 via the computational formula (65/67.082 = 0.969).
- L3 (3): prove var(z_x + z_y) = 2(1+r) and conclude r >= -1; verify the invariance law u=2x+3, v=5y-1 on E1 (0.969); the sign-flip law (x+2, 3-y) -> -0.969.
- L4 (3): the full bound proof (both variances); r = ±1 iff collinear (prove + verify the perfect trio r=±1); E2 (r = -0.997) + a one-sentence interpretation.
- L5 (2): prove cov(2x,3y) = 6 cov(x,y) and that r is unchanged (verify on HH: 6 x 42.44 = 254.66 with sx 6.408, sy 42.285, r 0.940); r(x, -y) = -r(x,y) on HH (-0.940) + interpretation.
- L6 (2): prove r = 0 for the parabola census algebraically (cov = 0, var x 2.5, var y 3.5) while the dependence is functional — linear-only blindness; the quartet: shared r = 0.816-0.817 yet four stories — prove r cannot separate them and name what does (SS_res 13.74-13.78 + curvature).

## Quiz (5 items x 5 options; answer-index sequence EXACTLY [2,2,0,4,3]; explain >= 40 chars each)
Cover: the bound, the invariance law, the units-freeness, the linear-only blindness, the computational formula's shape.

## Hard laws (identical to the chapter law)
- KaTeX: math only inside $...$; every TeX command DOUBLE-backslashed in TS source; derivation results math-in-$...$ clause-wise, titles/labels plain; long $...$ split at '\\qquad'; plain-text fields no '^' (Unicode superscripts), minus U+2212, no lone backslash-letter outside math.
- SVG: hard-coded hexes, plain text, strokes >= 1.2, fonts >= 11, no overlap/clip at 360-400px viewBox, minus U+2212.
- Word floor >= 6000 counted words — deep, never thin.
- STUDY-NEVER-REPRODUCE: everything OUR OWN.
- Write IN STAGES (helpers+figures, theory, exercises, quiz), saving after each. No repo gates, no other files touched.
- Return: output path + self-report (key echo, figure counts, exercise census, word estimate).
