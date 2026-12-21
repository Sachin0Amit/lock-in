# SPEC stat504 — seat D, lesson 5.4 'Chi-Square and F Introduced'

LOCKIN EXAM-GAP LANE RUN 41 (statistics ch.5 'Probability Meets Data: Sampling Distributions'). You are seat D of a 4-seat chapter swarm. Deliverable: ONE file.

## Output (exact)
/home/z/my-project/docs/research/stat-ch05-wip/part-stat504.ts

## Read first (format contract — you must follow it exactly)
- docs/project/BOOK_FORMAT.md (the authoring contract)
- src/data/library/types.ts (Lesson/Block types; countLessonWords)
- docs/research/qchem-ch02-wip/part-qchem201.ts (the exemplar: copy its SHAPE — header comment, palette consts, helper functions building SVG strings, the Lesson object layout, the exercises/quiz block encoding)

## File shape
- Line 1: `import type { Lesson } from '/home/z/my-project/src/data/library/types'` (the assembler strips it later).
- A short header comment block (seat D, the pin register pointer).
- Helper prefix: ALL your helpers/consts use the prefix `statD` (statDFig1, statDTxt, statDSol1, cD palette...) — disjoint from seats A/B/C.
- Palette const cD with the vivid figure palette hexes ONLY: structure `#16a34a`, primary text `#166534`, mid text `#65a30d`, captions/teal `#0d9488`, teal ink `#0f766e`, connector `#d97706`, accent `#ea580c`, refusal `#dc2626`, panel fills `#fef3c7`/`#ffedd5`, separator `#fcd34d`, faint `#5eead4`, white `#ffffff`. NEVER blue/indigo; NEVER retired hexes (#3f6212,#365314,#6b7a72,#b45309,#9a6b2f,#4d7c0f,#1f5c4d,#123f35,#7c2d12,#9a3412,#fdf8ef,#f5eddd,#d8d2c2,#b9c6bd,#b9c4bd,#7c5a2e).
- Export: `export const lessonStatD: Lesson = { id: 'stat-chi-square-and-f-introduced', number: '5.4', title: 'Chi-Square and F Introduced', prerequisites: ['stat-the-central-limit-engine-applied', 'stat-variance-and-standard-deviation-derived'], concepts: [5-8 chips], objectives: [4-5], sources: ['openstax-intro-stats-clt'], blocks: [...] }` (verify the source key exists in docs/project/SOURCE_LOG.md — grep; if missing, omit the sources field).

## The pinned register (EVERY number below is pinned by pin_check_stat5.py 171/171 — the chi-square and F criticals were COMPUTED by numeric integration of the densities (closed forms routed where needed), cross-checked against scipy to 3 dp; write EXACTLY these)
- The chi-square construction laws: Z^2 ~ chi-square(1); the sum of k independent squared standard normals ~ chi-square(k); mean = k; variance = 2k.
- The chi-square table (upper 0.05 criticals, computed): df 1: 3.841; df 2: 5.991; df 3: 7.815; df 4: 9.488; df 5: 11.070; df 6: 12.592; df 7: 14.067; df 8: 15.507; df 9: 16.919; df 10: 18.307. Monotone growing with df.
- The dice-fairness teaser: observed counts [16, 18, 22, 21, 15, 18] across six faces, n = 110, expected 18.3333 (4 dp); the statistic sum (O-E)^2/E = 2.0364 (4 dp); df 5 critical 11.070; 2.0364 << 11.070 — these dice look fair (the FULL testing craft is ch.7's — named honestly as a teaser).
- The F construction: F = (U/d1)/(V/d2) for independent chi-square U, V; the F(1, d2) = t^2(d2) identity: F(1,5) upper 0.05 critical = 6.608 = t(5) two-tail 0.05 critical 2.571 squared (verified to 3 dp).
- The F table cells (upper 0.05, computed): F(5,10) = 3.326; F(10,5) = 4.735; F(5,7) = 3.972. The asymmetry law: F(5,10) < F(10,5).
- The variance-ratio register: machine A s^2 = 14.0 (n1 = 6), machine B s^2 = 4.2 (n2 = 8): F = 14/4.2 = 3.3333 (4 dp) vs F(5,7) critical 3.972 -> 3.3333 < 3.972, NOT significant (borderline — the honest read).
- The E[F] law: E[F] = d2/(d2 - 2) for d2 > 2: d2 = 10 -> 1.25; d2 = 5 -> 1.6667 (4 dp); d2 = 8 -> 1.3333 (4 dp). (E[F] sits ABOVE 1 — the F ratio's asymmetry priced.)
- Quiz key (answer-index sequence, EXACT): [1, 1, 3, 0, 4].

## Outline (sections in this order; each heading followed by 2-4 paragraphs of 3-5 sentences — depth beats length, every symbol explained on first use)
1. 'The Tables the Testing Chapters Will Spend' — the chapter's honest framing: chi-square and F introduced as DISTRIBUTIONS (shapes, laws, table reading), not yet as tests (ch.7 spends them); the squared-normal construction Z^2 ~ chi-square(1).
2. 'The Chi-Square Family' — the sum construction, mean k, variance 2k; why the density starts at 0 and skews right; the df 1..10 table (3.841 ... 18.307) and how to read it (upper-tail probability 0.05); the growth law with df (more squares, larger typical sums).
3. 'A First Look at a Count Register' — the dice teaser worked end to end: the observed/expected table (16/18/22/21/15/18 vs 110/6 = 18.3333), the statistic 2.0364, the df 5 critical 11.070, the fair-looking verdict; the explicit honesty callout: this chapter prices the STATISTIC and the TABLE, the test's decision craft is ch.7's.
4. 'The F Family' — the variance-ratio construction F = (U/d1)/(V/d2); the F(1, d2) = t^2(d2) identity verified (6.608 = 2.571^2); the table cells F(5,10) 3.326, F(10,5) 4.735, F(5,7) 3.972; the asymmetry law and why (numerator/denominator df are NOT interchangeable); the E[F] = d2/(d2-2) law (1.25 at d2=10 — above 1).
5. 'The Variance-Ratio Register' — machines A vs B: s^2 14.0 vs 4.2, F = 3.3333 vs critical 3.972 — not significant, and WHY that verdict is the honest one (the borderline zone priced: 3.3333 is 84% of the critical); what would have certified (a larger n1/n2 shrinks the criticals — named forward to ch.7's power idea).
6. Closing calibration: the four-engine census (z for known-sigma means, t for estimated-sigma means, chi-square for counts, F for variance ratios — one page that ch.7 will spend); terms block (8 terms: chi-square distribution, degrees of freedom, upper-tail critical, goodness of fit (as a forward name), F distribution, variance ratio, numerator/denominator df, mean of F); an exam callout (NEET/USMLE-style analyses and A-Level/IB statistics price chi-square and F tables; JEE Main stays descriptive — named honestly; the data-science doorstep (A/B tests) spends F).

## Figure plan (>= 4 BODY figures + >= 3 SOLUTION figures)
- statDFig1: the chi-square densities at df 1, 3, 5, 10 (four overlaid curves on one axis, right-skew decaying with df; the 0.05 criticals 3.841/7.815/11.070/18.307 marked as ticks).
- statDFig2: the chi-square table growth curve (df 1..10, values 3.841 ... 18.307, labeled points, monotone rising).
- statDFig3: the dice teaser (observed vs expected bars side by side: 16/18/22/21/15/18 against the flat 18.3333 line; the statistic 2.0364 vs critical 11.070 in a margin box).
- statDFig4: the F-table asymmetry contrast (F(5,10) 3.326 vs F(10,5) 4.735 as two labeled bars + the F(5,7) 3.972 vs the register's F 3.3333 with the critical line and the verdict).
- SOLUTION figures: statDSol1 on the L2 chi-square-table question (how to enter the table: df row, 0.05 column, the read annotated); statDSol2 on the L3 dice-statistic question (the (O-E)^2/E six-cell arithmetic annotated); statDSol3 on the L5 variance-ratio question (the F = s1^2/s2^2 fraction vs the critical line). Captions accurate + referenced by the solution text.

## Exercises (exactly 15 questions in sets L1..L6 with counts 2/3/3/3/2/2; every solution an array of >= 2 short Cengage-chain lines — first line opens 'Sol.', later lines open 'Now,'/'So,'/'Check'/'Hence'; every question carries an `answer` string; every numeric answer must match the pinned register)
- L1 (2): what Z^2's distribution is (chi-square df 1); why the chi-square density lives on x > 0 only.
- L2 (3): read the chi-square table at df 5 (11.070) and df 10 (18.307); the mean/var laws at k = 5 (5 and 10); why the criticals grow with df.
- L3 (3): the dice teaser: compute the statistic (2.0364) from the six (O-E)^2/E cells; the df (faces - 1 = 5); the verdict vs 11.070.
- L4 (3): the F identity: verify 2.571^2 = 6.608 = F(1,5); the asymmetry read: why F(5,10) 3.326 differs from F(10,5) 4.735; the E[F] prices at d2 = 10 and 5 (1.25, 1.6667).
- L5 (2): the variance-ratio register: F = 3.3333 vs 3.972 — state the verdict and the borderline caveat; design the certification: what sample-size change would shrink F(5,7)'s critical (named honestly as a forward pointer, no new numbers).
- L6 (2): prove E[chi-square(k)] = k from E[Z^2] = 1 and independence; the essay: why chi-square owns COUNTS and F owns VARIANCE RATIOS (the squared-deviation vs squared-normal census — no new numeric claims).

## Quiz (kind 'quiz', title, 5 items x 5 options; the answer INDEX sequence must be EXACTLY [1,1,3,0,4]; every explain >= 40 chars and says why the wrong options fail; design the questions so the correct option lands on the pinned index)
Questions cover: the chi-square construction, the table's read direction, the dice teaser's verdict, the F identity, the F asymmetry.

## Hard laws
- KaTeX escaping: math ONLY inside $...$ in RichText fields; every TeX command DOUBLE-backslashed in TS source ('\\frac', '\\times', '\\sum'); derivation `result` math inside $...$ clause-wise, derivation titles/step labels PLAIN; split long $...$ at '\\qquad' joins; plain-text fields show NO '^' (use Unicode superscripts like sigma², chi², 10⁻³) and use U+2212 for minus; no lone backslash-letter anywhere outside math.
- SVG: hard-coded #rrggbb only, text plain (no TeX, no raw LaTeX, no '^'), strokes >= 1.2, font sizes >= 11, NO overlapping/clipped labels at 360-400px wide viewBox; minus in SVG text U+2212.
- Word floor: >= 6000 counted words (countLessonWords counts prose incl. solutions) — write deep, never thin.
- STUDY-NEVER-REPRODUCE: every sentence, figure and exercise is OUR OWN; the chi-square/F tables are factual data (fine to print as tables).
- Write the file IN STAGES (helpers+figures first, then theory, then exercises, then quiz) and save after each stage. Do NOT run any repo gates (no bun/lint/pack); do NOT touch any other file.
