
## The Lesson object (exact shape)
`export const lessonStatC: Lesson = { id: 'stat-proportions-and-sample-size', number: '6.3', title: 'Proportions and Sample Size',
prerequisites: ['stat-confidence-intervals-for-means', 'stat-the-sample-mean-as-a-random-variable'], concepts: ['sample proportion', 'Wald interval', 'Wilson score interval', 'plus-four', 'margin of error', 'sample size', 'worst case', 'round-up law'], objectives: [4-5 'by the end you can ...' ELI5-voiced items],
sources: ['openstax-intro-stats-ci', 'jam-ms-2026-syllabus'], blocks: [...] }`
- The `sources` keys EXIST in docs/project/SOURCE_LOG.md (banked this fire) — use them verbatim.
- Exercise `answer` strings must carry the pinned values with units where the register has them.

## Output (exact)
/home/z/my-project/docs/research/stat-ch06-wip/part-stat603.ts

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
- A short header comment block (seat C, the pin register pointer).
- Helper prefix: ALL your helpers/consts use the prefix `statC` (statCFig1, statCTxt, statCSol1,
  cc palette...) — disjoint from the other seats.
- Palette const cc with the vivid figure palette hexes ONLY: structure `#16a34a`,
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
- The seedling register (240 of 400 germinate): p-hat = 0.6; SE = sqrt(0.6*0.4/400) = 0.0245; 95% margin 0.0480; CI [0.5520, 0.6480].
- The rare-event register (1 of 40): p-hat = 0.025; Wald SE = 0.0247; margin 0.0484; the Wald CI [-0.0234, 0.0734] — the LOWER END IS NEGATIVE (the honest weakness, named).
- The Wilson score register (1 of 40, 95%): center 0.0666; half-width 0.0622; CI [0.0044, 0.1288] — all positive.
- The plus-four register (1 of 40): p-tilde = (1+2)/(40+4) = 0.0682; SE = 0.0380; CI [-0.0063, 0.1427].
- The sample-size ladder (worst case p = 0.5, z = 1.96, n = z^2/(4 m^2), ROUND UP): m=0.05: raw 384.16 -> 385; m=0.03: raw 1067.1111 -> 1068; m=0.025: raw 1536.64 -> 1537; m=0.01: raw 9604.0 -> 9604; the quadruple law: halving m (0.05 -> 0.025) costs 4x (385 -> 1537).
- The prior-p version (p-hat 0.6, m 0.03): raw 1024.4267 -> 1025; the saving vs the worst case: 1068 - 1025 = 43.
- The mean version (sigma = 5, z = 1.96): m=1: raw 96.04 -> 97; m=0.5: raw 384.16 -> 385 (the same 385 as the proportion worst case at m=0.05 — a nice echo).
- The polling register: n = 1068 is the '±3 points' industry standard at 95%.
- Quiz key (answer-index sequence, EXACT): {k3}.

## Outline (sections in this order; each heading followed by 2-4 ELI5 paragraphs —
depth beats length, every symbol explained on first use)
1. 'Estimating a Share' — proportions: p-hat; the ELI5 scene (a jar of cookies, some raisin); the seedling register walked: p-hat 0.6, SE 0.0245, CI [0.5520, 0.6480].
2. 'When the Share Is Rare, Wald Breaks' — the 1-of-40 register: p-hat 0.025, the Wald interval [-0.0234, 0.0734]; a NEGATIVE share of seedlings is nonsense — the honest weakness named exactly as book.ts promises.
3. 'Two Repairs' — the Wilson score interval [0.0044, 0.1288] (all-positive; the boundary-respecting craft) and the plus-four interval [-0.0063, 0.1427] (p-tilde 0.0682); when each is worth reaching for.
4. 'Designing the Study: the Sample-Size Ladder' — n = z^2 p(1-p)/m^2; the worst-case 0.5 register (385/1068/1537/9604 with ceilings and the round-up law); the quadruple law priced (385 -> 1537); the prior-p saving (1025, 43 fewer).
5. 'The Mean Version and the Polling Standard' — n = (z sigma/m)^2: 96.04 -> 97 and 384.16 -> 385; the ±3-points polling standard derived from n=1068; why the margin m is a DESIGN CHOICE you pay for in data.
6. Closing calibration: estimation done honestly (point + interval + repair + design); terms block (8 terms: sample proportion, Wald interval, Wilson score interval, plus-four, margin of error, sample-size determination, worst case, round-up law); an exam callout (AP Statistics unit 7 owns proportional CIs + sample size; the digital SAT's data items; CUET/A-Level applied statistics; IIT JAM MS Section 9).

## Figure plan (>= 4 BODY figures + >= 3 SOLUTION figures)
- statCFig1: the seedling interval (a 0-1 proportion axis: p-hat 0.6 dot, the 95% bar [0.5520, 0.6480], the true-p question mark at the axis end).
- statCFig2: the Wald failure picture (the 1-of-40 axis: the Wald bar sticking LEFT of 0 into a red 'impossible' zone, the Wilson bar [0.0044, 0.1288] fully in-bounds beside it).
- statCFig3: the sample-size ladder (m on the x-axis 0.05/0.025/0.01, n 385/1537/9604 as rising bars — the cost of precision drawn).
- statCFig4: the worst-case vs prior-p contrast (two bars: 1068 vs 1025, the 43-study saving labeled).
- SOLUTION figures: statCSol1 on the L2 SE computation (sqrt(p(1-p)/n) annotated); statCSol2 on the L4 round-up question (the raw-to-ceiling ladder); statCSol3 on the L5 quadruple-law question (385 -> 1537 as a 4x area).

## Exercises (exactly 15 questions in sets L1..L6 with counts 2/3/3/3/2/2; every
solution an array of >= 2 short Cengage-chain lines — first line opens 'Sol.', later
lines open 'Now,'/'So,'/'Check'/'Hence'; every question carries an `answer` string;
every numeric answer must match the pinned register)
- L1 (2): define p-hat and its SE in words; why a proportion interval can break when p-hat is near 0 or 1 (the boundary idea).
- L2 (3): the seedling SE (0.0245); its 95% interval ([0.5520, 0.6480]); the Wald lower end for the 1-of-40 register (-0.0234) and why it is nonsense.
- L3 (3): the Wilson interval for 1 of 40 ([0.0044, 0.1288]) and what changed vs Wald; the plus-four p-tilde (0.0682) and its interval; which repair you would trust for a dashboard and why.
- L4 (3): the worst-case n for m=0.03 (raw 1067.1111, ceiling 1068) and the round-up law; the m=0.01 register (9604); the prior-p saving (1025, 43 fewer).
- L5 (2): the quadruple law priced (0.05 -> 0.025 costs 385 -> 1537); the mean version: n for m=1 at sigma 5 (raw 96.04 -> 97).
- L6 (2): derive n = z^2 p(1-p)/m^2 from the margin equation (the inversion argument); essay: the ±3-points polling standard (n=1068) — why media houses pick the worst case and what that costs them.

## Quiz (kind 'quiz', title, 5 items x 5 options; the answer INDEX sequence must be
EXACTLY [3, 0, 0, 4, 1]; every explain >= 40 chars and says why the wrong options fail; design the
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