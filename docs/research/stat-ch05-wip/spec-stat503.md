# SPEC stat503 — seat C, lesson 5.3 "Student's t"

LOCKIN EXAM-GAP LANE RUN 41 (statistics ch.5 'Probability Meets Data: Sampling Distributions'). You are seat C of a 4-seat chapter swarm. Deliverable: ONE file.

## Output (exact)
/home/z/my-project/docs/research/stat-ch05-wip/part-stat503.ts

## Read first (format contract — you must follow it exactly)
- docs/project/BOOK_FORMAT.md (the authoring contract)
- src/data/library/types.ts (Lesson/Block types; countLessonWords)
- docs/research/qchem-ch02-wip/part-qchem201.ts (the exemplar: copy its SHAPE — header comment, palette consts, helper functions building SVG strings, the Lesson object layout, the exercises/quiz block encoding)

## File shape
- Line 1: `import type { Lesson } from '/home/z/my-project/src/data/library/types'` (the assembler strips it later).
- A short header comment block (seat C, the pin register pointer).
- Helper prefix: ALL your helpers/consts use the prefix `statC` (statCFig1, statCTxt, statCSol1, cC palette...) — disjoint from seats A/B/D.
- Palette const cC with the vivid figure palette hexes ONLY: structure `#16a34a`, primary text `#166534`, mid text `#65a30d`, captions/teal `#0d9488`, teal ink `#0f766e`, connector `#d97706`, accent `#ea580c`, refusal `#dc2626`, panel fills `#fef3c7`/`#ffedd5`, separator `#fcd34d`, faint `#5eead4`, white `#ffffff`. NEVER blue/indigo; NEVER retired hexes (#3f6212,#365314,#6b7a72,#b45309,#9a6b2f,#4d7c0f,#1f5c4d,#123f35,#7c2d12,#9a3412,#fdf8ef,#f5eddd,#d8d2c2,#b9c6bd,#b9c4bd,#7c5a2e).
- Export: `export const lessonStatC: Lesson = { id: 'stat-students-t', number: '5.3', title: "Student's t", prerequisites: ['stat-the-sample-mean-as-a-random-variable', 'stat-the-central-limit-engine-applied'], concepts: [5-8 chips], objectives: [4-5], sources: ['gosset-1908'], blocks: [...] }` (verify the source key exists in docs/project/SOURCE_LOG.md — grep; if missing, omit the sources field and log the citation in your report).

## The pinned register (EVERY number below is pinned by pin_check_stat5.py 171/171 — the t table and tail prices were COMPUTED by numeric integration of the t density (closed forms at df 1-2), cross-checked against scipy to 3 dp; write EXACTLY these)
- The Gosset register (historical, cite honestly, do not reproduce his prose): William Sealy Gosset, the Guinness brewery in Dublin, quality control on very small samples (n as small as 4-8 barrels/hops lots); published 1908 under the pseudonym 'Student' ('The Probable Error of the Mean', Biometrika); the brewery's anti-trade-secret motive for the pseudonym; the t distribution's rise from brewery practice to every small-sample inference.
- The batch register (n = 9 pigment batch strengths, tested against the 10.0 target): x = [10.2, 9.8, 10.5, 9.9, 10.1, 10.3, 9.7, 10.4, 10.1]; mean 10.1111 (4 dp); s^2 = 0.07361 (5 dp); s = 0.2713 (4 dp); t = (xbar - 10)/(s/sqrt(9)) = 1.2286 (4 dp); df = 8; two-tail 0.05 critical 2.306; t < critical -> NOT significant (the honest small-sample verdict).
- The brewing register (n = 4, tested against 12.0): x = [12.9, 13.5, 12.8, 13.2]; mean 13.1; s^2 = 0.1 exactly; s = 0.3162 (4 dp); t = 6.957 (3 dp); df = 3; critical 3.182; t > critical -> significant (a big effect survives a tiny sample).
- The t-tail prices at 2.0: P(T > 2) df 1 (Cauchy) = 0.1476 (4 dp); df 3 = 0.0697 (4 dp); df 10 = 0.0367 (4 dp); P(Z > 2) = 0.0228 (4 dp); the Cauchy tail is ~6.4x the normal tail; df 10 still 1.6x.
- The t table (two-tail 0.05 criticals, computed by integration): df 1: 12.706; df 2: 4.303; df 3: 3.182; df 4: 2.776; df 5: 2.571; df 6: 2.447; df 7: 2.365; df 8: 2.306; df 9: 2.262; df 10: 2.228. Monotone shrinking; df 100 -> 1.984; the z limit 1.960.
- Quiz key (answer-index sequence, EXACT): [4, 0, 4, 3, 4].

## Outline (sections in this order; each heading followed by 2-4 paragraphs of 3-5 sentences — depth beats length, every symbol explained on first use)
1. 'The Small-Sample Wall' — why replacing sigma with s changes the game (the extra randomness of s itself); the CLT's honest caveat (n large); the brewery problem as the historical motivation (quality control cannot wait for n = 100 barrels).
2. 'Gosset, 1908' — the full historical callout (pseudonym, Guinness, Biometrika 1908, the small-sample register); what the paper priced (the probable error of the mean when s is used); why 'Student' (the brewery's trade-secret concern); the distribution's family name today.
3. 'The t Statistic and Its Degrees of Freedom' — t = (xbar - mu0)/(s/sqrt(n)); df = n - 1 (one constraint spent estimating mu); the batch register worked end to end (t 1.2286 vs 2.306 — NOT significant; the honest reading: a small sample cannot certify a small effect).
4. 'The Heavy Tails, Priced' — the tail table at 2.0 (0.1476 / 0.0697 / 0.0367 / 0.0228); what heavier tails mean (more surprise mass; larger criticals; the price of admitting s's wobble); the monotone table df 1..10 (12.706 down to 2.228); the df 100 -> 1.984 -> 1.960 limit story (t collapses onto z as df grows).
5. 'The Brewing Register: a Big Effect in a Tiny Sample' — the n=4 register worked end to end (t 6.957 vs 3.182 — significant); the twin lesson with the batch register (sample size caps certification, not discovery; effect size and df trade off); the caution: significance is not importance (a pointer to ch.8's honest-limits chapter).
6. Closing calibration: when t is the engine (small n, sigma estimated, roughly symmetric populations); what ch.6 spends (the t confidence interval named forward); terms block (8 terms: Student's t distribution, degrees of freedom, t statistic, heavy tails, critical value, two-tail probability, Cauchy limit, pseudonym 'Student'); an exam callout (NEET-PG/USMLE-style small clinical samples price t; JEE Main's statistics unit stays descriptive — name that honestly; A-Level/IB statistics require reading t tables).

## Figure plan (>= 4 BODY figures + >= 3 SOLUTION figures)
- statCFig1: the t density vs the normal density at df 3 (two overlaid curves, same center, heavier t tails visible; criticals 3.182 vs 1.960 marked).
- statCFig2: the tail-price bar ladder at 2.0 (df 1: 0.1476, df 3: 0.0697, df 10: 0.0367, normal: 0.0228 — four labeled bars).
- statCFig3: the critical-value shrink curve (df 1..10 from the pinned table, the 1.960 z line asymptote, df 100 at 1.984 marked).
- statCFig4: the twin-register contrast (two mini panels: the batch register's t 1.2286 under the 2.306 line vs the brewing register's t 6.957 over the 3.182 line — labeled bars/needles with verdicts).
- SOLUTION figures: statCSol1 on the L2 batch-register question (the s/sqrt(n) denominator arithmetic annotated); statCSol2 on the L3 df question (the df = n-1 ladder); statCSol3 on the L5 heavy-tail question (the two-tail picture with both tails shaded). Captions accurate + referenced by the solution text.

## Exercises (exactly 15 questions in sets L1..L6 with counts 2/3/3/3/2/2; every solution an array of >= 2 short Cengage-chain lines — first line opens 'Sol.', later lines open 'Now,'/'So,'/'Check'/'Hence'; every question carries an `answer` string; every numeric answer must match the pinned register)
- L1 (2): why the t distribution exists in one sentence; what df = n - 1 spends its one constraint on.
- L2 (3): the batch register: compute s (0.2713) from s^2 (0.07361) and t (1.2286); state the verdict vs 2.306; the brewing register: verify s^2 = 0.1 exactly from the four deviations.
- L3 (3): the df ladder: read t criticals at df 3 and df 8 from the pinned table (3.182, 2.306); why df 1's critical (12.706) is enormous; the df-100 limit (1.984) and where it is going (1.960).
- L4 (3): the tail prices: P(T > 2) at df 3 (0.0697) vs P(Z > 2) (0.0228) — the ratio ~3x; the Cauchy price 0.1476 (~6.4x); why heavier tails make tests more conservative.
- L5 (2): the brewing verdict: t 6.957 > 3.182 — state what this licenses and what it does NOT (significance is not importance); design a register where n=4 CANNOT certify (mirror the batch register's logic at df 3).
- L6 (2): prove the Cauchy limit: the t density at df 1 is 1/(pi(1 + t^2)) — integrate to get the 0.1476 tail at 2.0 (verify: 0.5 - atan(2)/pi); the essay: why Gosset's brewery context produced the right math (small batches were the point, not an approximation to be tolerated).

## Quiz (kind 'quiz', title, 5 items x 5 options; the answer INDEX sequence must be EXACTLY [4,0,4,3,4]; every explain >= 40 chars and says why the wrong options fail; design the questions so the correct option lands on the pinned index)
Questions cover: the t statistic's denominator, degrees of freedom, the heavy-tail direction, the df-100 limit, the batch register's verdict.

## Hard laws
- KaTeX escaping: math ONLY inside $...$ in RichText fields; every TeX command DOUBLE-backslashed in TS source ('\\frac', '\\times', '\\sum'); derivation `result` math inside $...$ clause-wise, derivation titles/step labels PLAIN; split long $...$ at '\\qquad' joins; plain-text fields show NO '^' (use Unicode superscripts like sigma², 10⁻³) and use U+2212 for minus; no lone backslash-letter anywhere outside math.
- SVG: hard-coded #rrggbb only, text plain (no TeX, no raw LaTeX, no '^'), strokes >= 1.2, font sizes >= 11, NO overlapping/clipped labels at 360-400px wide viewBox; minus in SVG text U+2212.
- Word floor: >= 6000 counted words (countLessonWords counts prose incl. solutions) — write deep, never thin.
- STUDY-NEVER-REPRODUCE: every sentence, figure and exercise is OUR OWN; Gosset's story is told in our own words from the cited facts; the t table is factual data (fine to print as a table).
- Write the file IN STAGES (helpers+figures first, then theory, then exercises, then quiz) and save after each stage. Do NOT run any repo gates (no bun/lint/pack); do NOT touch any other file.
