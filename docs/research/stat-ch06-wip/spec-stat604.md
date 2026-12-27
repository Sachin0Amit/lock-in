
## The Lesson object (exact shape)
`export const lessonStatD: Lesson = { id: 'stat-what-confidence-does-and-does-not-mean', number: '6.4', title: 'What Confidence Does and Does Not Mean',
prerequisites: ['stat-confidence-intervals-for-means', 'stat-proportions-and-sample-size', 'stat-the-sample-mean-as-a-random-variable'], concepts: ['capture rate', 'repeated sampling', 'long-run frequency', 'credible interval', 'frequentist', 'Bayesian', 'individuals band', 'misreading'], objectives: [4-5 'by the end you can ...' ELI5-voiced items],
sources: ['openstax-intro-stats-ci', 'jam-ms-2026-syllabus'], blocks: [...] }`
- The `sources` keys EXIST in docs/project/SOURCE_LOG.md (banked this fire) — use them verbatim.
- Exercise `answer` strings must carry the pinned values with units where the register has them.

## Output (exact)
/home/z/my-project/docs/research/stat-ch06-wip/part-stat604.ts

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
- A short header comment block (seat D, the pin register pointer).
- Helper prefix: ALL your helpers/consts use the prefix `statD` (statDFig1, statDTxt, statDSol1,
  cd palette...) — disjoint from the other seats.
- Palette const cd with the vivid figure palette hexes ONLY: structure `#16a34a`,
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
- The binomial census (100 intervals from a 95% procedure, exact): P(exactly 95 capture) = 0.1800; P(>= 97 capture) = 0.2578; P(<= 92 capture) = 0.1280; P(93..96 capture) = 0.6142.
- The individuals-vs-mean contrast (the sugar-bag register): the CI [500.04, 503.96] is about mu; the individuals band mu ± 1.96 sigma = [490.2, 509.8]; widths 3.92 vs 19.6 — the exact ratio 5.
- The confidence-price register (carried): 99% width / 95% width = 1.3142 (the 31.4% price); 99/90 = 1.5659.
- Three hypothetical die intervals (n = 64, 95%, SE 0.2135, margin 0.4184): xbar 3.28 -> [2.8616, 3.6984] CAPTURES mu 3.5; xbar 3.90 -> [3.4816, 4.3184] captures (barely); xbar 3.05 -> [2.6316, 3.4684] MISSES — the 95% procedure in miniature.
- The misreading corrections: (a) 'there is a 95% probability mu is in THIS interval' — wrong (mu is fixed; the procedure is what is random); (b) '95% of the data lies in the interval' — wrong (that is the individuals band, 5x wider); (c) the frequentist reading named honestly; (d) the Bayesian credible interval named as the other philosophy (ch.8's doorstep).
- Quiz key (answer-index sequence, EXACT): {k4}.

## Outline (sections in this order; each heading followed by 2-4 ELI5 paragraphs —
depth beats length, every symbol explained on first use)
1. 'What 95% Actually Counts' — the procedure reading: over many studies, 95% of the INTERVALS capture; the ELI5 scene (a ring-toss game where the ring is the interval and the peg is mu); the three die intervals walked ([2.8616, 3.6984] and [3.4816, 4.3184] capture, [2.6316, 3.4684] misses).
2. 'The 100-Intervals Demonstration, Exactly' — the binomial census: P(exactly 95) = 0.1800; P(>= 97) = 0.2578; P(<= 92) = 0.1280; even in 100 tries the capture count wobbles — confidence is about the LONG RUN, not a promise about any batch.
3. 'The Four Misreadings, Corrected' — (a) the probability-of-mu error; (b) the data-in-the-interval error (the 5x width contrast: 3.92 vs 19.6, [500.04, 503.96] vs [490.2, 509.8]); (c) the next-sample error; (d) the probability-equating error — each corrected in one honest sentence.
4. 'What You Paid For: the Price Register' — the 95->99 price 1.3142 (31.4% wider) and 99/90 1.5659; confidence and width as the two dials; the design choice echoed from 6.3.
5. 'The Honest Reader's Checklist' — before quoting an interval: what parameter, what procedure, what capture rate, what width, what population; the frequentist/Bayesian naming (credible intervals as the other philosophy — ch.8's doorstep named).
6. Closing calibration: the chapter's arc (point -> interval -> proportion -> reading discipline) in one page; terms block (8 terms: capture rate, repeated sampling, long-run frequency, credible interval, frequentist, Bayesian, individuals band, misreading); an exam callout (AP Statistics' interpretation items grade EXACTLY this discipline; the digital SAT's inference items; A-Level/IB reading marks; IIT JAM MS Section 9's confidence-coefficient language).

## Figure plan (>= 4 BODY figures + >= 3 SOLUTION figures)
- statDFig1: the ring-toss picture (a mu peg at 3.5 on a die-mean axis; three thrown interval rings: two encircling the peg, one beside it — the 95% procedure in miniature).
- statDFig2: the binomial census (bars for the capture counts 88..100, the peak near 95 labeled 0.1800; the >=97 tail shaded 0.2578, the <=92 tail 0.1280).
- statDFig3: the 5x contrast (two bars on one axis: the CI width 3.92 vs the individuals band 19.6 — 'different questions, different widths').
- statDFig4: the two-dials panel (confidence 90/95/99 against width 3.2898/3.92/5.1516 — the tradeoff curve).
- SOLUTION figures: statDSol1 on the L2 capture question (the three intervals vs the mu line); statDSol2 on the L4 binomial question (the 0.1800 peak annotated); statDSol3 on the L5 price question (the 1.3142 ratio bar).

## Exercises (exactly 15 questions in sets L1..L6 with counts 2/3/3/3/2/2; every
solution an array of >= 2 short Cengage-chain lines — first line opens 'Sol.', later
lines open 'Now,'/'So,'/'Check'/'Hence'; every question carries an `answer` string;
every numeric answer must match the pinned register)
- L1 (2): state what 95% counts (the procedure's rate); why ONE interval either captures or does not (no probability left over).
- L2 (3): the die register: which of the three intervals capture ([2.8616, 3.6984] yes, [3.4816, 4.3184] yes, [2.6316, 3.4684] no); what a miss teaches; the SE 0.2135 check.
- L3 (3): correct misreading (a) in one sentence; correct (b) using the 5x width contrast (3.92 vs 19.6); the binomial census: why 97+ captures is NOT shocking (P = 0.2578).
- L4 (3): the 95->99 price (1.3142, 31.4% wider) and when it is worth paying; the individuals-vs-mean question: which band answers 'where is the next bag' ([490.2, 509.8]); P(exactly 95 of 100) = 0.1800 read honestly.
- L5 (2): the checklist applied to the sugar-bag register (parameter/procedure/rate/width/population); the credible-interval naming (why a Bayesian may say the probability sentence you cannot).
- L6 (2): prove P(exactly 95) = C(100,95) 0.95^95 0.05^5 and evaluate (0.1800); essay: a journalist writes 'the poll is 95% sure the true share is inside ±3 points' — rewrite it honestly in two sentences.

## Quiz (kind 'quiz', title, 5 items x 5 options; the answer INDEX sequence must be
EXACTLY [1, 4, 4, 3, 0]; every explain >= 40 chars and says why the wrong options fail; design the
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