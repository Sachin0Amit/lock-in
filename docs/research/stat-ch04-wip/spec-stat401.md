# SPEC stat401 — seat A, lesson 4.1 'Scatter Diagrams and the Anscombe Discipline'

LOCKIN EXAM-GAP LANE RUN 29 (statistics ch.4 'Bivariate Data: Correlation and Regression'). You are seat A of a 4-seat chapter swarm. Deliverable: ONE file.

## Output (exact)
/home/z/my-project/docs/research/stat-ch04-wip/part-stat401.ts

## Read first (format contract — you must follow it exactly)
- docs/project/BOOK_FORMAT.md (the authoring contract)
- src/data/library/types.ts (Lesson/Block types; countLessonWords)
- docs/research/qchem-ch02-wip/part-qchem201.ts (the exemplar: copy its SHAPE — header comment, palette consts, helper functions building SVG strings, the Lesson object layout, the exercises/quiz block encoding)

## File shape
- Line 1: `import type { Lesson } from '/home/z/my-project/src/data/library/types'` (the assembler strips it later).
- A short header comment block (seat A, the pin register pointer).
- Helper prefix: ALL your helpers/consts use the prefix `statA` (statAFig1, statATxt, statASol1, cA palette...) — disjoint from seats B/C/D.
- Palette const cA with the vivid figure palette hexes ONLY: structure `#16a34a`, primary text `#166534`, mid text `#65a30d`, captions/teal `#0d9488`, teal ink `#0f766e`, connector `#d97706`, accent `#ea580c`, refusal `#dc2626`, panel fills `#fef3c7`/`#ffedd5`, separator `#fcd34d`, faint `#5eead4`, white `#ffffff`. NEVER blue/indigo (#0000ff,#1d4ed8,#2563eb,#3b82f6,#60a5fa,#93c5fd,#4338ca,#4f46e5,#6366f1,#818cf8,#1e40af,#1e3a8a); NEVER retired hexes (#3f6212,#365314,#6b7a72,#b45309,#9a6b2f,#4d7c0f,#1f5c4d,#123f35,#7c2d12,#9a3412,#fdf8ef,#f5eddd,#d8d2c2,#b9c6bd,#b9c4bd,#7c5a2e).
- Export: `export const lessonStatA: Lesson = { id: 'stat-scatter-diagrams-and-the-anscombe-discipline', number: '4.1', title: 'Scatter Diagrams and the Anscombe Discipline', prerequisites: ['stat-populations-samples-data-types', 'stat-frequency-distributions-and-their-graphs', 'stat-reading-shape-before-numbers'], concepts: [5-8 chips], objectives: [4-5], sources: ['anscombe-1973', 'sat-data-analysis'], blocks: [...] }`

## The pinned register (EVERY number below is pinned by pin_check_stat4.py 185/185 — write EXACTLY these, no new numeric claims unless you recompute them yourself carefully)
- The Anscombe quartet (cited dataset, Anscombe 1973): x = [10,8,13,9,11,14,6,4,12,7,5]; y1 = [8.04,6.95,7.58,8.81,8.33,9.96,7.24,4.26,10.84,4.82,5.68]; y2 = [9.14,8.14,8.74,8.77,9.26,8.10,6.13,3.10,9.13,7.26,4.74]; y3 = [7.46,6.77,12.74,7.11,7.81,8.84,6.08,5.39,8.15,6.42,5.73]; set 4: x = [8,8,8,8,8,8,8,19,8,8,8], y4 = [6.58,5.76,7.71,8.84,8.47,7.04,5.25,12.50,7.91,6.89,5.56].
- All four: mean x 9.00, mean y 7.50 (2 dp), sample var x 11.00, var y 4.1273/4.1276/4.1226/4.1232, r 0.8164/0.8162/0.8163/0.8165 (3 dp 0.816, 0.816, 0.816, 0.817), the same fitted line y = 3.00 + 0.500x (2 dp), SS_res 13.76/13.78/13.76/13.74.
- Sign trio: [(1,1),(2,2),(3,3)] r=+1; [(1,3),(2,2),(3,1)] r=-1; parabola [(-2,4),(-1,1),(0,0),(1,1),(2,4)] r=0 with var x 2.5, var y 3.5.
- HH flagship dataset (hours x, marks y), n=10: x=[2,3,4,5,6,7,8,9,10,12], y=[41,45,43,55,50,64,58,74,66,84]; cov 42.44 (hour-mark units), sx 3.204, sy 14.095, r 0.940.
- Outlier register: base [(1,2),(2,4),(3,6),(4,8)] r=1; add (5,6): r drops to 0.832. Leverage: [(0,0),(1,1),(2,2),(3,3),(10,0)] r flips to -0.252 (SIGN flips). Far-x on-line point keeps r=1.
- cov(2x,3y) = 6 cov(x,y); r symmetric; r invariant under u=2x+3 (positive scale + origin shift).
- Quiz key (answer-index sequence, EXACT): [1, 1, 4, 0, 3].

## Outline (sections in this order; each heading followed by 2-4 paragraphs of 3-5 sentences — depth beats length, every symbol explained on first use)
1. 'Two Variables at Last' — bivariate data, paired observations, explanatory/response framing; motivate with the HH census (show it as a table: head ['Hours studied (x)', 'Marks (y)'] with the 10 rows).
2. 'The Scatter Diagram' — construction and the reading discipline (direction, form, strength, outliers); the sign trio priced.
3. 'Covariance: the Raw Scent of Association' — definition cov(x,y) = sum of deviation products over (n-1); sign meaning; HH cov 42.44; the UNITS problem (hour-marks); cov(2x,3y)=6cov(x,y); why covariance cannot compare two variable pairs.
4. 'The Anscombe Discipline' — the quartet table + the four-identical-summaries story + plot-first discipline; SS_res equality; cite the dataset honestly (exam-style framing).
5. 'Outliers and Leverage' — 0.832 gentle drop; -0.252 sign flip; r=1 far-on-line; the always-plot law.
6. Closing calibration: what covariance DOES say (a signed linear-scent, nothing more); terms block (8 terms: bivariate data, paired observation, scatter diagram, covariance, deviation product, outlier, leverage point, Anscombe discipline); a historical callout (Anscombe 1973, The American Statistician 27(1) 17-21 — the four plots built to expose summary-statistic complacency); an exam callout (the digital SAT's Problem Solving and Data Analysis prices scatterplots and association reads; A-Level/IB statistics open on exactly this craft).

## Figure plan (>= 4 BODY figures + >= 3 SOLUTION figures)
- statAFig1: the sign trio — three mini scatters side by side (positive/negative/zero), labeled, minus U+2212.
- statAFig2: the HH scatter with the mean lines x=6.6, y=58 and the deviation quadrant shading (positive quadrant products shaded `#ffedd5`).
- statAFig3: the quartet 2x2 panels (four mini scatters, one shared caption noting the identical summaries r 0.816-0.817, line y = 3.00 + 0.500x).
- statAFig4: the outlier/leverage pair (before/after scatters: r 1 -> 0.832; r 1 -> -0.252 with the flipping line).
- SOLUTION figures (embedded as `figures: [{ svg: statASol1(), caption: '...' }]` on exercise questions): statASol1 on the L2 covariance-by-deviation-products question; statASol2 on the outlier r-drop question; statASol3 on the zero-r parabola question. Every solution figure's caption accurate + referenced by the solution text.

## Exercises (exactly 15 questions in sets L1..L6 with counts 2/3/3/3/2/2; every solution an array of >= 2 short Cengage-chain lines — first line opens 'Sol.', later lines open 'Now,'/'So,'/'Check'/'Hence'; every question carries an `answer` string; every numeric answer must match the pinned register)
- L1 (2): define bivariate data + paired observation; read the sign of the covariance from a described scatter (no numbers).
- L2 (3): compute cov for x=[1,2,3,4], y=[10,12,15,19] (pinned 5.0, sx 1.581... use deviations); compute cov for E3 x=[1,2,3,4,5], y=[2,1,4,3,5] (pinned 2.0) + state its units problem; the HH cov 42.44 with the hour-mark units read.
- L3 (3): compute r for E3 (pinned 0.8); the outlier drop 1 -> 0.832 (compute); match each quartet panel to its story (set 2 curved, set 3 outlier, set 4 leverage) with the pinned r/SS_res numbers.
- L4 (3): prove cov(aX+b, cY+d) = ac cov(X,Y); the leverage flip to -0.252 (compute + explain the sign flip); the parabola: cov 0, var x 2.5, var y 3.5, r 0 yet dependence functional.
- L5 (2): Cauchy-Schwarz on the M dataset: (15)^2 = 225 <= 5 x 46 = 230 (compute both sides); design a dataset with r exactly 0 and strong functional dependence (use the parabola, verify cov = 0).
- L6 (2): prove r is unchanged when x,y are rescaled by positive constants and flipped when either flips (verify on HH: 0.940 both ways); the quartet SS_res 13.74-13.78 equality argument (why summaries cannot separate the four stories).

## Quiz (kind 'quiz', title, 5 items x 5 options; the answer INDEX sequence must be EXACTLY [1,1,4,0,3]; every explain >= 40 chars and says why the wrong options fail; design the questions so the correct option lands on the pinned index)
Questions cover: bivariate data definition, covariance sign reading, the quartet's identical summaries, the leverage flip, the units problem of covariance.

## Hard laws
- KaTeX escaping: math ONLY inside $...$ in RichText fields; every TeX command DOUBLE-backslashed in TS source ('\\frac', '\\times', '\\sum'); derivation `result` math inside $...$ clause-wise, derivation titles/step labels PLAIN; split long $...$ at '\\qquad' joins; plain-text fields (captions, terms defs, quiz q/options/explain, concepts, objectives) show NO '^' (use Unicode superscripts like x², 10⁻³) and use U+2212 for minus; no lone backslash-letter anywhere outside math.
- SVG: hard-coded #rrggbb only, text plain (no TeX, no raw LaTeX, no '^'), strokes >= 1.2, font sizes >= 11, NO overlapping/clipped labels at 360-400px wide viewBox; minus in SVG text U+2212.
- Word floor: >= 6000 counted words (countLessonWords counts prose incl. solutions) — write deep, never thin.
- STUDY-NEVER-REPRODUCE: every sentence, figure and exercise is OUR OWN; the Anscombe DATA is a cited factual dataset (fine), its paper's prose is not reproduced.
- Write the file IN STAGES (helpers+figures first, then theory, then exercises, then quiz) and save after each stage. Do NOT run any repo gates (no bun/lint/pack); do NOT touch any other file.
- Return: the output path + a self-report (quiz key echo, body/solution figure counts, exercise census 2/3/3/3/2/2, estimated word count).
