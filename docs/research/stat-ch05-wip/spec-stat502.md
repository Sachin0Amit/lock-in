# SPEC stat502 — seat B, lesson 5.2 'The Central Limit Engine, Applied'

LOCKIN EXAM-GAP LANE RUN 41 (statistics ch.5 'Probability Meets Data: Sampling Distributions'). You are seat B of a 4-seat chapter swarm. Deliverable: ONE file.

## Output (exact)
/home/z/my-project/docs/research/stat-ch05-wip/part-stat502.ts

## Read first (format contract — you must follow it exactly)
- docs/project/BOOK_FORMAT.md (the authoring contract)
- src/data/library/types.ts (Lesson/Block types; countLessonWords)
- docs/research/qchem-ch02-wip/part-qchem201.ts (the exemplar: copy its SHAPE — header comment, palette consts, helper functions building SVG strings, the Lesson object layout, the exercises/quiz block encoding)

## File shape
- Line 1: `import type { Lesson } from '/home/z/my-project/src/data/library/types'` (the assembler strips it later).
- A short header comment block (seat B, the pin register pointer).
- Helper prefix: ALL your helpers/consts use the prefix `statB` (statBFig1, statBTxt, statBSol1, cB palette...) — disjoint from seats A/C/D.
- Palette const cB with the vivid figure palette hexes ONLY: structure `#16a34a`, primary text `#166534`, mid text `#65a30d`, captions/teal `#0d9488`, teal ink `#0f766e`, connector `#d97706`, accent `#ea580c`, refusal `#dc2626`, panel fills `#fef3c7`/`#ffedd5`, separator `#fcd34d`, faint `#5eead4`, white `#ffffff`. NEVER blue/indigo; NEVER retired hexes (#3f6212,#365314,#6b7a72,#b45309,#9a6b2f,#4d7c0f,#1f5c4d,#123f35,#7c2d12,#9a3412,#fdf8ef,#f5eddd,#d8d2c2,#b9c6bd,#b9c4bd,#7c5a2e).
- Export: `export const lessonStatB: Lesson = { id: 'stat-the-central-limit-engine-applied', number: '5.2', title: 'The Central Limit Engine, Applied', prerequisites: ['stat-the-sample-mean-as-a-random-variable', 'stat-variance-and-standard-deviation-derived'], concepts: [5-8 chips], objectives: [4-5], sources: ['openstax-intro-stats-clt'], blocks: [...] }` (verify the source key exists in docs/project/SOURCE_LOG.md — grep; if missing, omit the sources field).

## The pinned register (EVERY number below is pinned by pin_check_stat5.py 171/171 — write EXACTLY these; the exact die-36 probability came from a full enumeration of all 6^36 outcomes via DP convolution — cite it as an exact computation)
- The skewed population {1, 2, 2, 3, 7}: mu 3, var 4.4, sigma 2.0976 (4 dp). SD(xbar) at n=49: 0.29966 (5 dp). P(xbar >= 3.5): z = 1.6686 (4 dp), tail 0.0476 (4 dp).
- The die-36 honesty register: the outcome space 6^36 = 10314424798490535546171949056 (write it once, full digits); EXACT P(sum >= 144) = 0.04379 (5 dp); the naive normal approximation z = 1.7566, tail 0.0395 (4 dp); the continuity-corrected z = 1.7078, tail 0.0438 (4 dp); the cc tail matches exact to 3 dp (within 0.0005); the naive tail misses exact by > 0.004 (the honesty gap priced).
- Service times (mu 4 min, sigma 1.5 min, n = 36): SD(xbar) = 0.25; P(xbar <= 4.4) = Phi(1.6) = 0.9452 (4 dp); P(xbar > 4.5) = P(z > 2) = 0.0228 (4 dp).
- The proportion engine (p = 0.4, n = 250): SD(p-hat) = 0.030984 (6 dp); np = 100 and n(1-p) = 150 (both >= 10 — the success-failure law); P(p-hat > 0.45): z = 1.6137 (4 dp), tail 0.0533 (4 dp).
- The binomial honesty trio (n = 50, p = 0.5, P(X >= 30)): EXACT 0.1013 (4 dp); naive normal z = 1.4142, tail 0.0786 (4 dp); continuity-corrected z = 1.2728, tail 0.1015 (4 dp); cc within 0.003 of exact; naive off by 0.022 (the lesson's price).
- Bolts (mu 60.0 mm, sigma 0.8, n = 25 clamped per batch): SD(xbar) = 0.16; P(xbar > 60.2): z = 1.25, tail 0.1056 (4 dp); P(within +/-0.3): z = 1.875, probability 0.9392 (4 dp).
- Quiz key (answer-index sequence, EXACT): [0, 2, 4, 1, 0].

## Outline (sections in this order; each heading followed by 2-4 paragraphs of 3-5 sentences — depth beats length, every symbol explained on first use)
1. 'Why the Shape Stops Mattering' — the CLT statement APPLIED (its proof stays Probability Theory's promise — name that honestly); what the engine needs (finite sigma, independent draws); the skewed population {1,2,2,3,7} as the anti-normal teaching census (show it as a table/bars).
2. 'The Engine's First Turn' — the skewed register at n=49: SD(xbar) 0.29966, P(xbar >= 3.5) via z 1.6686 -> 0.0476; the z recipe for xbar: z = (xbar - mu)/(sigma/sqrt(n)) spelled out step by step.
3. 'Exact vs Approximated: the Die-36 Honesty Register' — the exact 6^36 enumeration (0.04379) vs naive (0.0395) vs continuity-corrected (0.0438); what the continuity correction is (the lattice half-step 143.5); the honest moral: the engine is good, the cc makes it honest at lattice boundaries; the outcome-space number written in full once.
4. 'Aisles of the Engine' — three applied registers: service times (0.9452 / 0.0228), bolts (0.1056 / 0.9392), and the sample-proportion engine p-hat (0.030984, the success-failure law np >= 10 and n(1-p) >= 10, tail 0.0533); each worked start to finish in the z recipe.
5. 'When the Engine Misleads' — the binomial trio at n=50: exact 0.1013 vs naive 0.0786 vs cc 0.1015 — the naive answer is 22% of the truth off; the guard rails (the success-failure law, checking sigma finite, the lattice warning); what to do when n is small (5.3's t engine, named forward).
6. Closing calibration: what the CLT buys practice (normal prices from non-normal worlds); terms block (8 terms: central limit theorem, sampling distribution of the mean, standard error of the mean, continuity correction, sample proportion, success-failure condition, lattice distribution, normal approximation); an exam callout (the digital SAT prices sampling proportions; JEE Main's probability unit prices the normal approximation of binomial sums; A-Level/IB statistics run exactly this engine).

## Figure plan (>= 4 BODY figures + >= 3 SOLUTION figures)
- statBFig1: the skewed population bars ({1,2,2,3,7} — heights 1,2,2,3,7 with the long right tail visible; mu line at 3).
- statBFig2: the CLT convergence strip for the die census: three mini panels of SD(xbar) shrinking (n=1, 9, 36 — normal curves with the same center 3.5 and shrinking widths from the pinned ladder 1.7078/0.5693/0.2846).
- statBFig3: the die-36 honesty register: the exact tail 0.04379 marked against naive 0.0395 and cc 0.0438 (a small bar/needle chart with the three values labeled).
- statBFig4: the proportion engine: the p-hat sampling distribution (center 0.4, SD 0.030984) with the 0.45 threshold shaded tail = 0.0533.
- SOLUTION figures: statBSol1 on the L2 service-time question (the z recipe annotated on a curve); statBSol2 on the L4 success-failure question (np and n(1-p) bars vs the 10 floor); statBSol3 on the L5 continuity-correction question (the lattice vs curve picture: the binomial bars at n=50 with the 29.5 boundary marked). Captions accurate + referenced by the solution text.

## Exercises (exactly 15 questions in sets L1..L6 with counts 2/3/3/3/2/2; every solution an array of >= 2 short Cengage-chain lines — first line opens 'Sol.', later lines open 'Now,'/'So,'/'Check'/'Hence'; every question carries an `answer` string; every numeric answer must match the pinned register)
- L1 (2): state what the CLT licenses in one sentence; why a skewed population can still yield near-normal means (no computation).
- L2 (3): the service register: P(xbar <= 4.4) = 0.9452 (compute z = 1.6); P(xbar > 4.5) = 0.0228 (z = 2); the bolt register: P(xbar > 60.2) = 0.1056 (z = 1.25).
- L3 (3): the skewed register: SD(xbar) at n=49 (0.29966) and the tail 0.0476 (z 1.6686); the die-36 naive tail 0.0395 (z 1.7566) vs exact 0.04379; the bolt within-register P = 0.9392 (z 1.875).
- L4 (3): the proportion engine: SD(p-hat) 0.030984 and the success-failure law (100/150); P(p-hat > 0.45) = 0.0533 (z 1.6137); why the law needs BOTH np and n(1-p) >= 10.
- L5 (2): the binomial trio: compute the cc z (1.2728) and tail (0.1015) and compare with exact 0.1013 vs naive 0.0786 — write the honesty gap; the die-36 cc z (1.7078) and tail (0.0438) vs exact 0.04379.
- L6 (2): prove SD(p-hat) = sqrt(p(1-p)/n) from SD(xbar) = sigma/sqrt(n) with the indicator trick (sigma^2 = p(1-p) for the 0/1 population); the essay: when the continuity correction is worth its cost (price both registers' gaps: 0.0044 die-36 naive gap vs 0.0001 cc gap; 0.0227 binomial naive gap vs 0.0002 cc gap).

## Quiz (kind 'quiz', title, 5 items x 5 options; the answer INDEX sequence must be EXACTLY [0,2,4,1,0]; every explain >= 40 chars and says why the wrong options fail; design the questions so the correct option lands on the pinned index)
Questions cover: the CLT's license, the z recipe for xbar, the continuity correction's direction, the success-failure law, the honesty gap of the naive approximation.

## Hard laws
- KaTeX escaping: math ONLY inside $...$ in RichText fields; every TeX command DOUBLE-backslashed in TS source ('\\frac', '\\times', '\\sum'); derivation `result` math inside $...$ clause-wise, derivation titles/step labels PLAIN; split long $...$ at '\\qquad' joins; plain-text fields show NO '^' (use Unicode superscripts like sigma², 10⁻³) and use U+2212 for minus; no lone backslash-letter anywhere outside math.
- SVG: hard-coded #rrggbb only, text plain (no TeX, no raw LaTeX, no '^'), strokes >= 1.2, font sizes >= 11, NO overlapping/clipped labels at 360-400px wide viewBox; minus in SVG text U+2212.
- Word floor: >= 6000 counted words (countLessonWords counts prose incl. solutions) — write deep, never thin.
- STUDY-NEVER-REPRODUCE: every sentence, figure and exercise is OUR OWN.
- Write the file IN STAGES (helpers+figures first, then theory, then exercises, then quiz) and save after each stage. Do NOT run any repo gates (no bun/lint/pack); do NOT touch any other file.
