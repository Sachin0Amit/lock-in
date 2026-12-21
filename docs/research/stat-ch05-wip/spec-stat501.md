# SPEC stat501 — seat A, lesson 5.1 'The Sample Mean as a Random Variable'

LOCKIN EXAM-GAP LANE RUN 41 (statistics ch.5 'Probability Meets Data: Sampling Distributions'). You are seat A of a 4-seat chapter swarm. Deliverable: ONE file.

## Output (exact)
/home/z/my-project/docs/research/stat-ch05-wip/part-stat501.ts

## Read first (format contract — you must follow it exactly)
- docs/project/BOOK_FORMAT.md (the authoring contract)
- src/data/library/types.ts (Lesson/Block types; countLessonWords)
- docs/research/qchem-ch02-wip/part-qchem201.ts (the exemplar: copy its SHAPE — header comment, palette consts, helper functions building SVG strings, the Lesson object layout, the exercises/quiz block encoding)

## File shape
- Line 1: `import type { Lesson } from '/home/z/my-project/src/data/library/types'` (the assembler strips it later).
- A short header comment block (seat A, the pin register pointer).
- Helper prefix: ALL your helpers/consts use the prefix `statA` (statAFig1, statATxt, statASol1, cA palette...) — disjoint from seats B/C/D.
- Palette const cA with the vivid figure palette hexes ONLY: structure `#16a34a`, primary text `#166534`, mid text `#65a30d`, captions/teal `#0d9488`, teal ink `#0f766e`, connector `#d97706`, accent `#ea580c`, refusal `#dc2626`, panel fills `#fef3c7`/`#ffedd5`, separator `#fcd34d`, faint `#5eead4`, white `#ffffff`. NEVER blue/indigo; NEVER retired hexes (#3f6212,#365314,#6b7a72,#b45309,#9a6b2f,#4d7c0f,#1f5c4d,#123f35,#7c2d12,#9a3412,#fdf8ef,#f5eddd,#d8d2c2,#b9c6bd,#b9c4bd,#7c5a2e).
- Export: `export const lessonStatA: Lesson = { id: 'stat-the-sample-mean-as-a-random-variable', number: '5.1', title: 'The Sample Mean as a Random Variable', prerequisites: ['stat-populations-samples-data-types', 'stat-variance-and-standard-deviation-derived'], concepts: [5-8 chips], objectives: [4-5], sources: ['openstax-intro-stats-clt', 'sampling-distribution-register'], blocks: [...] }` (sources keys must exist in docs/project/SOURCE_LOG.md — grep before using; if missing, omit the sources field).

## The pinned register (EVERY number below is pinned by pin_check_stat5.py 171/171 — write EXACTLY these, no new numeric claims unless you recompute them yourself carefully)
- The die census (a fair six-sided die as the population): mu 3.5, sigma^2 = 35/12 = 2.9167 (4 dp), sigma = 1.7078 (4 dp).
- The SD(xbar) = sigma/sqrt(n) ladder: n=1: 1.7078; n=4: 0.8539; n=9: 0.5693; n=25: 0.3416; n=36: 0.2846; n=64: 0.2135; n=100: 0.1708 (all 4 dp). The sqrt law: quadruple n to halve the error (n=1->4 and n=9->36 both ratio 2).
- The enumerated n=2 sampling distribution from population {1,2,3} WITH replacement (9 ordered draws): xbar = 1 (1/9), 1.5 (2/9), 2 (3/9), 2.5 (2/9), 3 (1/9). E[xbar] = 2 exactly = mu; Var(xbar) = 1/3; population var = 2/3 (divisor N); sigma^2/n = 1/3 MATCHES the enumeration.
- WITHOUT replacement (3 unordered pairs): xbar = 1.5, 2.0, 2.5 each 1/3; Var(xbar) = 1/6; the finite-population correction factor (N-n)/(N-1) = 1/2; its sqrt 0.7071.
- The N=6 crew register (years of service {1,2,4,4,7,12}): mu 5, population var 80/6 = 13.3333 (4 dp), sigma 3.6515 (4 dp). n=2 WITH replacement: Var(xbar) 6.6667, SD 2.5820. n=2 WITHOUT: Var 5.3333, SD 2.3094, fpc = sqrt(4/5) = 0.8944 (4 dp). n=3 WITHOUT: Var 2.6667, SD 1.6330, fpc = sqrt(3/5) = 0.7746 (4 dp).
- The Chebyshev/normal contrast pair (n=64, deviation 0.4 from 3.5): Chebyshev BOUND 0.2848; normal approximation 0.0610 (z = 1.8737); the bound >= the estimate (a bound, not an estimate).
- Quiz key (answer-index sequence, EXACT): [1, 3, 0, 4, 1].

## Outline (sections in this order; each heading followed by 2-4 paragraphs of 3-5 sentences — depth beats length, every symbol explained on first use)
1. 'From One Number to a Random Variable' — the sample mean recomputed on every fresh sample; the sampling distribution defined; the die population as the teaching census (show it as a table: faces 1-6, mu 3.5, sigma^2 35/12).
2. 'The Expectation Law: E[xbar] = mu' — stated, argued from linearity, then VERIFIED on the enumerated {1,2,3} register (the full 9-draw table as a list/table: each draw pair, its mean, then the distribution 1:1/9 ... 3:1/9); unbiasedness named for what comes in ch.6.
3. 'The Standard Error: sigma/sqrt(n)' — the ladder table (n=1..100) + the sqrt law; the two consequences (diminishing returns — the quadruple-n law; the sample mean five times tighter than a single observation at n=25); a callout distinguishing sigma (individual) from sigma/sqrt(n) (the mean's own spread).
4. 'Sampling Without Replacement and the Finite-Population Correction' — the {1,2,3} without-replacement contrast (Var 1/6 vs 1/3); the crew register with BOTH variances 6.6667 vs 5.3333 and SDs 2.5820 vs 2.3094; the fpc formula sqrt((N-n)/(N-1)); when it can be ignored (n small vs N — the 5% rule named honestly as a rule of thumb).
5. 'How Tight Is the Guarantee? Chebyshev vs the Engine' — the 0.2848 bound vs the 0.0610 normal approx at n=64 (z 1.8737); Chebyshev needs no shape assumption and pays for it; the honest division of labor (the bound for ANY population, the CLT for the honest price — pointer to 5.2).
6. Closing calibration: what the sample-mean-as-RV view buys (every ch.6-7 tool is a statement about THIS distribution); terms block (8 terms: sampling distribution, standard error, sampling variability, sampling frame, with/without replacement, finite-population correction, unbiased estimator, Chebyshev's inequality); an exam callout (the digital SAT prices sampling variability; JEE Main's statistics unit prices mean/SD of grouped data — this lesson is the bridge to both; A-Level/IB statistics open the inference half here).

## Figure plan (>= 4 BODY figures + >= 3 SOLUTION figures)
- statAFig1: the die population strip (six bars heights 1..6? NO — flat 1..6 uniform population: six equal bars, mu line at 3.5, sigma band) + caption.
- statAFig2: the enumerated sampling distribution (bars at 1, 1.5, 2, 2.5, 3 with heights 1/9, 2/9, 3/9, 2/9, 1/9 — labeled fractions) + the mu line at 2.
- statAFig3: the SD ladder (log-x or grouped line: points at n=1,4,9,25,36,64,100 with the pinned values labeled, the sigma/sqrt(n) curve overlaid).
- statAFig4: the crew register fpc contrast (two bars: with-replacement var 6.6667 vs without 5.3333, plus n=3 2.6667 — labeled; the fpc values under each).
- SOLUTION figures: statASol1 on the L2 standard-error computation question (the sigma/sqrt(n) arithmetic annotated); statASol2 on the fpc question (the (N-n)/(N-1) ladder); statASol3 on the enumerated-distribution question (the 9 draws folded into 5 bars). Captions accurate + referenced by the solution text.

## Exercises (exactly 15 questions in sets L1..L6 with counts 2/3/3/3/2/2; every solution an array of >= 2 short Cengage-chain lines — first line opens 'Sol.', later lines open 'Now,'/'So,'/'Check'/'Hence'; every question carries an `answer` string; every numeric answer must match the pinned register)
- L1 (2): define the sampling distribution in words; why E[xbar] = mu for the die census (no computation).
- L2 (3): compute SD(xbar) for the die census at n=9 (0.5693) and n=36 (0.2846) from sigma 1.7078; the fpc at N=25, n=5: sqrt(20/24) = 0.9129 (recompute: sqrt(5/6) = 0.912871 — pin 0.9129); read the SD ladder: what happens from n=100 (0.1708) to n=25 (0.3416).
- L3 (3): the enumerated {1,2,3} register: verify E[xbar] = 2 from the five-bar table; Var 1/3 = sigma^2/n check; the without-replacement Var 1/6 and why it halves.
- L4 (3): the crew register: Var(xbar) n=2 wr 6.6667 vs nr 5.3333 with SDs; the quadruple-n law (how much n to halve the error — 4x, priced on the ladder); Chebyshev bound 0.2848 vs normal 0.0610 — why both are true statements.
- L5 (2): prove E[xbar] = mu from linearity of expectation (general n); design a population where the fpc matters (N=10, n=4: fpc = sqrt(6/9) = 0.8165 — recompute to 4 dp).
- L6 (2): prove Var(xbar) = sigma^2/n for independent draws (the covariance-zero argument); the Chebyshev-vs-normal tradeoff essay (when each is the honest instrument).

## Quiz (kind 'quiz', title, 5 items x 5 options; the answer INDEX sequence must be EXACTLY [1,3,0,4,1]; every explain >= 40 chars and says why the wrong options fail; design the questions so the correct option lands on the pinned index)
Questions cover: the sampling distribution definition, the standard-error formula, E[xbar] = mu, the fpc direction (smaller without replacement), the quadruple-n law.

## Hard laws
- KaTeX escaping: math ONLY inside $...$ in RichText fields; every TeX command DOUBLE-backslashed in TS source ('\\frac', '\\times', '\\sum'); derivation `result` math inside $...$ clause-wise, derivation titles/step labels PLAIN; split long $...$ at '\\qquad' joins; plain-text fields (captions, terms defs, quiz q/options/explain, concepts, objectives) show NO '^' (use Unicode superscripts like sigma², 10⁻³) and use U+2212 for minus; no lone backslash-letter anywhere outside math.
- SVG: hard-coded #rrggbb only, text plain (no TeX, no raw LaTeX, no '^'), strokes >= 1.2, font sizes >= 11, NO overlapping/clipped labels at 360-400px wide viewBox; minus in SVG text U+2212.
- Word floor: >= 6000 counted words (countLessonWords counts prose incl. solutions) — write deep, never thin.
- STUDY-NEVER-REPRODUCE: every sentence, figure and exercise is OUR OWN.
- Write the file IN STAGES (helpers+figures first, then theory, then exercises, then quiz) and save after each stage. Do NOT run any repo gates (no bun/lint/pack); do NOT touch any other file.
