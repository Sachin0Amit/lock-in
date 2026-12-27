
## The Lesson object (exact shape)
`export const lessonStatA: Lesson = { id: 'stat-point-estimates-and-their-properties', number: '6.1', title: 'Point Estimates and Their Properties',
prerequisites: ['stat-the-sample-mean-as-a-random-variable', 'stat-variance-and-standard-deviation-derived'], concepts: ['point estimate', 'unbiased estimator', 'biased estimator', 'efficiency', 'relative efficiency', 'consistency', 'n-1 correction', 'Chebyshev bound'], objectives: [4-5 'by the end you can ...' ELI5-voiced items],
sources: ['openstax-intro-stats-ci', 'jam-ms-2026-syllabus'], blocks: [...] }`
- The `sources` keys EXIST in docs/project/SOURCE_LOG.md (banked this fire) — use them verbatim.
- Exercise `answer` strings must carry the pinned values with units where the register has them.

## Output (exact)
/home/z/my-project/docs/research/stat-ch06-wip/part-stat601.ts

## Read first (format contract — you must follow it exactly)
- docs/project/BOOK_FORMAT.md (the authoring contract)
- docs/project/ELI5_PEDAGOGY.md (the VOICE law — binding, owner directive 2026-12-28)
- src/data/library/types.ts (Lesson/Block types; countLessonWords)
- docs/research/stat-ch05-wip/part-stat501.ts (the exemplar: copy its SHAPE — header
  comment, palette consts, helper functions building SVG strings, Lesson layout,
  exercises/quiz encoding)

## File shape
- Line 1: `import type { Lesson } from '/home/z/my-project/src/data/library/types'`
  (the assembler strips it later).
- A short header comment block (seat A, the pin register pointer).
- Helper prefix: ALL your helpers/consts use the prefix `statA` (statAFig1, statATxt, statASol1,
  ca palette...) — disjoint from the other seats.
- Palette const ca with the vivid figure palette hexes ONLY: structure `#16a34a`,
  primary text `#166534`, mid text `#65a30d`, captions/teal `#0d9488`, teal ink `#0f766e`,
  connector `#d97706`, accent `#ea580c`, refusal `#dc2626`, panel fills `#fef3c7`/`#ffedd5`,
  separator `#fcd34d`, faint `#5eead4`, white `#ffffff`. NEVER blue/indigo; NEVER retired
  hexes (#3f6212,#365314,#6b7a72,#b45309,#9a6b2f,#4d7c0f,#1f5c4d,#123f35,#7c2d12,#9a3412,#fdf8ef,#f5eddd,#d8d2c2,#b9c6bd,#b9c4bd,#7c5a2e).

## THE ELI5 VOICE (binding on every prose field)
Tiny sentences (aim <= 15 words; hard cap ~25). One idea per sentence. Home first, then
the term (a child's-world scene opens each new idea; the official name arrives second,
bold, with a one-line plain gloss). Warm coach voice (direct 'you', tiny questions,
steady encouragement — never baby talk). Show, then tell (every number arrives with a
tiny concrete scene first). Definition callouts keep the formal 'X is said to be ...'
anchor AND gain an 'In five-year-old words: ...' line inside the same callout. Solution
chains keep the Cengage staircase (first line 'Sol.', later 'Now,'/'So,'/'Check'/'Hence',
terminal answer line, no step numbers). Math stays math: $...$ spans exact.

## The pinned register (EVERY number below is pinned by pin_check_stat6.py 131/131 GREEN
— write EXACTLY these; no new numeric claims unless you recompute them yourself carefully)
- The die census (carried from ch.5): mu 3.5, sigma^2 = 35/12 = 2.9167 (4 dp), sigma = 1.7078 (4 dp).
- The {2,4,6} sample register (three die rolls): xbar = 4.0; sum of squared deviations = 8; s^2 (n-1 divisor) = 4; the biased n-divisor version = 2.6667.
- The algebra identity on that sample: sum (xi-mu)^2 = 8.75; n (xbar-mu)^2 = 0.75; 8.75 - 0.75 = 8 = the deviations sum.
- The exact 36-ordered-pair enumeration (two die rolls): E[xbar] = 3.5 EXACT; E[s^2 with n-1] = sigma^2 = 2.9167 EXACT; E[s^2 with n] = (1/2) sigma^2 = 1.4583.
- The bias ladder (n-1)/n: n=2: 0.5; n=4: 0.75; n=9: 0.8889; n=36: 0.9722; n=100: 0.99.
- The median-vs-mean efficiency census (all 216 triples of three rolls): Var(mean of 3) = sigma^2/3 = 0.9722 EXACT; Var(median of 3) = 1.8796; the relative efficiency Var(mean)/Var(median) = 0.5172; E[median of 3] = 3.5 exact (unbiased here too).
- The consistency ladder (Chebyshev bound for P(|xbar - 3.5| > 0.5) <= sigma^2/(n*0.25)): n=25: 0.4667; n=100: 0.1167; n=400: 0.0292. The normal approximation at n=100: z = 2.9277, two-tail P = 0.0034 — the bound is true for ANY population, the approximation needs the CLT and is far tighter.
- Quiz key (answer-index sequence, EXACT): {k1}.

## Outline (sections in this order; each heading followed by 2-4 ELI5 paragraphs —
depth beats length, every symbol explained on first use)
1. 'Guessing the Whole Population from a Handful' — the point estimate idea: one number standing for the truth; xbar estimates mu, s estimates sigma, p-hat estimates p; the die census as the teaching population (a table: faces 1-6, mu 3.5, sigma^2 35/12); ELI5 scene: tasting one spoon of soup to judge the whole pot.
2. 'What Makes a Guess Good? Unbiasedness' — E[estimator] = the truth; the {2,4,6} register; the 36-pair enumeration proving E[xbar] = 3.5 exactly and E[s^2] = sigma^2 with the n-1 divisor; the n-divisor version's 1.4583 bias named; the bias ladder table.
3. 'The n-1, Derived (Not Folklore)' — the algebra identity 8.75 - 0.75 = 8 as the worked instance; the general derivation (a derivation block: sum (xi-xbar)^2 = sum (xi-mu)^2 - n (xbar-mu)^2; take expectations; (n-1) sigma^2); why dividing by n-1 is exactly the undo.
4. 'Efficiency: Two Good Guesses Race' — the 216-triple census: Var(mean) 0.9722 vs Var(median) 1.8796; relative efficiency 0.5172; unbiased AND tight is the professional bar; a figure of the two sampling distributions side by side.
5. 'Consistency: More Data, Less Error' — the Chebyshev ladder 0.4667/0.1167/0.0292 vs the normal approx 0.0034 at n=100 (z 2.9277); the honest division of labor (bound for any population, CLT price for the honest estimate); the quadruple-n law echoed from ch.5.
6. Closing calibration: what a point estimate cannot say (no honesty about its own wobble — the door into 6.2); terms block (8 terms: point estimate, estimator, unbiased, biased, efficiency, relative efficiency, consistency, sampling variability); an exam callout (JEE Main's statistics unit prices mean/SD; the digital SAT data-inference items; A-Level/IB statistics open estimation here; IIT JAM MS Section 9 owns this ground at university depth).

## Figure plan (>= 4 BODY figures + >= 3 SOLUTION figures)
- statAFig1: the die population strip (six equal bars 1..6, the mu line at 3.5, the sigma band 1.79-5.21) + caption.
- statAFig2: the 36-pair xbar sampling distribution (bars at 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6 with heights 1/36..6/36..1/36) + the mu line — the unbiasedness picture.
- statAFig3: the bias ladder (five bars or a line: 0.5, 0.75, 0.8889, 0.9722, 0.99 climbing to the dashed 1.0 line labeled 'unbiased').
- statAFig4: the efficiency race (two sampling distributions over one axis: mean of 3 tight around 3.5, median of 3 wide; variances 0.9722 vs 1.8796 labeled).
- SOLUTION figures: statASol1 on the L2 s^2 computation (the {2,4,6} deviations annotated, 8.75 - 0.75 = 8); statASol2 on the L4 bias-factor question (the (n-1)/n ladder bars); statASol3 on the L5 consistency question (the Chebyshev bound falling with n on a log scale). Captions accurate + referenced by the solution text.

## Exercises (exactly 15 questions in sets L1..L6 with counts 2/3/3/3/2/2; every
solution an array of >= 2 short Cengage-chain lines — first line opens 'Sol.', later
lines open 'Now,'/'So,'/'Check'/'Hence'; every question carries an `answer` string;
every numeric answer must match the pinned register)
- L1 (2): define a point estimate in words (the soup-spoon idea); why E[xbar] = mu makes xbar unbiased for the die census (no computation).
- L2 (3): compute s^2 for {2,4,6} both ways (4 vs 2.6667) and say which is unbiased; the 36-pair check: why E[s^2] = 2.9167 with n-1 but 1.4583 with n; compute the bias factor at n=9 (0.8889).
- L3 (3): verify the identity 8.75 - 0.75 = 8 on {2,4,6}; state the identity in symbols and what each piece means; explain why the n-1 undo works (E[n(xbar-mu)^2] = sigma^2).
- L4 (3): the efficiency race: Var(mean) 0.9722 vs Var(median) 1.8796 — which estimator wins and by what factor; compute the relative efficiency 0.5172 and read it; a sample can over-state (s^2 = 4 > 2.9167) — why unbiasedness is about the long run, not one sample.
- L5 (2): prove Var(mean of 3) = sigma^2/3 from the variance-of-a-sum law; the consistency ladder: Chebyshev 0.1167 at n=100 vs the normal 0.0034 — why both are honest statements.
- L6 (2): derive E[s^2] = sigma^2 from the identity (the general n argument); essay: unbiasedness + efficiency + consistency as three virtues — can an estimator have two and miss one (name a case).

## Quiz (kind 'quiz', title, 5 items x 5 options; the answer INDEX sequence must be
EXACTLY [1, 2, 3, 1, 4]; every explain >= 40 chars and says why the wrong options fail; design the
questions so the correct option lands on the pinned index)

## Hard laws
- KaTeX escaping: math ONLY inside $...$ in RichText fields; every TeX command
  DOUBLE-backslashed in TS source ('\\frac', '\\times'); derivation `result` math inside
  $...$ clause-wise, derivation titles/step labels PLAIN; split long $...$ at '\\qquad'
  joins; plain-text fields (captions, terms defs, quiz q/options/explain, concepts,
  objectives) show NO '^' (use Unicode superscripts like sigma², x², 10⁻³) and use
  U+2212 for minus; no lone backslash-letter anywhere outside math.
- SVG: hard-coded #rrggbb only, text plain (no TeX, no raw LaTeX, no '^'), strokes
  >= 1.2, font sizes >= 11, NO overlapping/clipped labels at 360-400px wide viewBox;
  minus in SVG text U+2212; every SVG honest aria-label or title/desc.
- Word floor: >= 6000 counted words (countLessonWords counts prose incl. solutions) —
  write deep, never thin.
- STUDY-NEVER-REPRODUCE: every sentence, figure and exercise is OUR OWN.
- Write the file IN STAGES (helpers+figures first, then theory, then exercises, then
  quiz) and SAVE after each stage. Do NOT run any repo gates (no bun/lint/pack); do NOT
  touch any other file. Return the file path + a 10-line summary (word estimate, the
  census you built, the figure count).