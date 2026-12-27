
## The Lesson object (exact shape)
`export const lessonStatB: Lesson = { id: 'stat-confidence-intervals-for-means', number: '6.2', title: 'Confidence Intervals for Means',
prerequisites: ['stat-point-estimates-and-their-properties', 'stat-students-t', 'stat-the-central-limit-engine-applied'], concepts: ['confidence interval', 'margin of error', 'critical value', 'standard error', 'degrees of freedom', 'Student t', 'interval width', 'capture rate'], objectives: [4-5 'by the end you can ...' ELI5-voiced items],
sources: ['openstax-intro-stats-ci', 'jam-ms-2026-syllabus'], blocks: [...] }`
- The `sources` keys EXIST in docs/project/SOURCE_LOG.md (banked this fire) — use them verbatim.
- Exercise `answer` strings must carry the pinned values with units where the register has them.

## Output (exact)
/home/z/my-project/docs/research/stat-ch06-wip/part-stat602.ts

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
- A short header comment block (seat B, the pin register pointer).
- Helper prefix: ALL your helpers/consts use the prefix `statB` (statBFig1, statBTxt, statBSol1,
  cb palette...) — disjoint from the other seats.
- Palette const cb with the vivid figure palette hexes ONLY: structure `#16a34a`,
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
- The z* census (erf-exact, 4 dp): 90%: 1.6449; 95%: 1.9600 (erf-exact 1.959964); 99%: 2.5758.
- The sugar-bag register (sigma = 5 g known, n = 25, xbar = 502 g): SE = 1.0; margins 1.6449 / 1.96 / 2.5758; the intervals: 90% [500.355, 503.645], 95% [500.04, 503.96], 99% [499.424, 504.576]; widths 3.2898 / 3.92 / 5.1516.
- The width ladder (95%, sigma = 5): n=25: 3.92; n=100: 1.96; n=400: 0.98 — the quadruple-n law again.
- The capture identity: 2*Phi(1.959964) - 1 = 0.95 exactly (erf-verified); the die-at-n=64 statement is the CLT approximation (honest naming).
- The t* table (95%, closed forms df 1-2 + symmetric Simpson, scipy cross-checked 3 dp): df1 12.706; df2 4.303; df3 3.182; df4 2.776; df5 2.571; df6 2.447; df7 2.365; df8 2.306; df9 2.262; df10 2.228; df30 2.042; df100 1.984. Exact 4 dp: df3 3.1824; df4 2.7764; df9 2.2622; df30 2.0423; df100 1.9840.
- The t fattening ratios vs z: df4: 1.4166; df9: 1.1542; df30: 1.0420; df100: 1.0122.
- The brewing register (4 batch fills {501.2, 498.7, 500.3, 499.8}): xbar = 500.0; sum sq dev = 3.26; s^2 = 1.0867; s = 1.0424; SE = 0.5212; t*(0.95, df=3) = 3.182; 95% margin 1.6587, CI [498.3413, 501.6587]; t*(0.90, df=3) = 2.3534; 90% margin 1.2266, CI [498.7734, 501.2266].
- Quiz key (answer-index sequence, EXACT): {k2}.

## Outline (sections in this order; each heading followed by 2-4 ELI5 paragraphs —
depth beats length, every symbol explained on first use)
1. 'From One Guess to an Honest Range' — the interval idea: the estimate plus an honesty margin; ELI5 scene: 'the tower is about 12 blocks tall, give or take two'; the two parts (center = the estimate, half-width = z* SE).
2. 'The Confidence Interval, Built' — the sugar-bag register walked: SE 1.0, the three margins, the three intervals; the anatomy (center/width/units); why the SE is sigma/sqrt(n) (ch.5's standard error carried).
3. 'The Confidence Dial' — 90/95/99: widths 3.2898/3.92/5.1516; the dial tradeoff (more confidence = wider = less useful); the capture identity 2*Phi(1.959964)-1 = 0.95 exact for the normal engine, the CLT approximation naming for real data.
4. 'The Width Ladder and Its Price' — 3.92/1.96/0.98 at n 25/100/400; the quadruple-n law; the honest price of precision (data costs; the n you choose in 6.3 answers to this ladder).
5. 'When Sigma Is Unknown: Student's t' — the brewing register: s replaces sigma, df = n-1 = 3, t* 3.182 vs z* 1.96 (the 1.4166 fattening), CI [498.3413, 501.6587]; the t* table df 1..10 (a table block); the fattening ratios ladder (1.4166 -> 1.1542 -> 1.0420 -> 1.0122): the honesty tax fades as n grows; the Gosset story cross-referenced to 5.3 (Student, 1908, Guinness).
6. Closing calibration: known-sigma vs unknown-sigma as two doors; what the interval still cannot say (the reading discipline — 6.4); terms block (8 terms: confidence interval, margin of error, critical value, standard error, degrees of freedom, Student's t, interval width, capture rate); an exam callout (AP Statistics units 7-8 own this craft; A-Level/IB confidence intervals; JEE's statistics unit prices the SE arithmetic; IIT JAM MS Section 9's CI lines).

## Figure plan (>= 4 BODY figures + >= 3 SOLUTION figures)
- statBFig1: the interval anatomy diagram (a number line 496-506: the point estimate dot at 502, the three nested intervals 90/95/99 drawn as horizontal bars, widths labeled 3.2898/3.92/5.1516).
- statBFig2: the width ladder (n on the x-axis 25/100/400, widths 3.92/1.96/0.98 as falling bars — the sqrt law drawn).
- statBFig3: the t fattening (bars: t*/z* ratio at df 4/9/30/100 = 1.4166/1.1542/1.0420/1.0122 against the dashed 1.0 line).
- statBFig4: the brewing interval (a number line 497.5-502.5: xbar 500, the 95% interval [498.3413, 501.6587] and the 90% [498.7734, 501.2266], the target 500 marked).
- SOLUTION figures: statBSol1 on the L2 SE computation (sigma/sqrt(n) annotated); statBSol2 on the L4 t-interval question (the df-3 margin arithmetic); statBSol3 on the L5 width-vs-confidence question (the three widths as nested bars).

## Exercises (exactly 15 questions in sets L1..L6 with counts 2/3/3/3/2/2; every
solution an array of >= 2 short Cengage-chain lines — first line opens 'Sol.', later
lines open 'Now,'/'So,'/'Check'/'Hence'; every question carries an `answer` string;
every numeric answer must match the pinned register)
- L1 (2): name the two parts of a confidence interval and what each is; why a wider interval is 'more honest but less useful' (the dial idea, no computation).
- L2 (3): compute the SE for sigma=5, n=25 (1.0); the 95% interval for xbar=502 ([500.04, 503.96]); the width at n=100 (1.96) — what halved it.
- L3 (3): the 90% and 99% intervals for the sugar-bag register ([500.355, 503.645] and [499.424, 504.576]); why 99% is wider (2.5758 vs 1.96); the capture identity in words (the procedure's rate, not one interval's).
- L4 (3): the brewing register: s^2 = 1.0867 and s = 1.0424 from the four fills; the df-3 t interval ([498.3413, 501.6587]); why t* 3.182 > z* 1.96 (the fattening, df 3).
- L5 (2): the width ladder pricing: how much n to halve the 95% width (4x — the quadruple law); the 95->99 price (5.1516/3.92 = 1.3142, a 31.4% wider interval for 4 more confidence points).
- L6 (2): derive the interval formula from the CLT engine (the z* inversion argument); essay: when is the known-sigma door honest in practice (name the case sigma comes from history/spec) and when must you walk the t door.

## Quiz (kind 'quiz', title, 5 items x 5 options; the answer INDEX sequence must be
EXACTLY [1, 3, 3, 4, 2]; every explain >= 40 chars and says why the wrong options fail; design the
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