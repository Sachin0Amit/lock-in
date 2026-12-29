# MACROECONOMICS CH.5 'Aggregate Demand and Supply' — SPEC-CORE (RUN 59 staging)

STATUS: verify-first COMPLETE pre-prose (pin_check_macro5.py **ALL GREEN**,
RUN 59, 2026-12-30). The four seats ride with THIS spec + their per-lesson
spec file. Nothing of ch.5 exists yet; nothing is in flight anywhere.

## The chapter spine — WORLD W (pinned; chained from ch.4's world V)

World V (ch.4, the raw material): C = 200 + 0.75(Y − T); T = 200;
I = 550 − 25r; G = 300; L = 0.5Y − 50r; multiplier 4; IS: Y = 3600 − 100r.
World W adds ONE new number: nominal money M = 1000 (so at P = 1 the real
balance M/P = 1000 = world V — the ch.4 cross (8, 2800) IS world W's P=1 point).

| Register | Value |
|---|---|
| LM at price level P | 0.5Y − 50r = 1000/P → Y = 2000/P + 100r |
| Chained solve | r = (3600 − Y)/100 → Y − 1800 = 1000/P |
| **AD** | **Y = 1800 + 1000/P** (hyperbola; asymptote Y = 1800) |
| r on the AD chain | r = 18 − 10/P |
| Inverse read | P = 1000/(Y − 1800) |
| AD table (P = 0.625/0.8/1/1.25/2) | Y = 3400/3050/2800/2600/2300 |
| r table (same rows) | r = 2/5.5/8/10/13 |
| At (2800, 1) | M/P = 1000, r = 8, I = 350, C = 2150 — the ch.4 cross |

## The shift registers (all pinned)

| Shift | New AD | Receipt |
|---|---|---|
| ΔG = +100 (IS → 4000 − 100r) | Y = 2000 + 1000/P | +200 at EVERY P (actual; promise 400 — the ch.4 triplet carry) |
| ΔM = +250 (M = 1250) | Y = 1800 + 1250/P | +250 at P = 1 (+312.5 at P = 0.8); dY/dM = 1 at P = 1 |

## The Keynes-effect chain at P 1 → 0.8 (pinned ladder)

M/P 1000 → 1250; r 8 → 5.5; I 350 → 412.5 (ΔI = +62.5);
ΔY = 4 × 62.5 = 250 = 3050 − 2800. Every rung exact.

## The AS register (5.2's pinned curves, world W)

| Curve | Form | Crossings with AD |
|---|---|---|
| SRAS (expectations-graded) | P = 1 + (Y − 2800)/1600; slope dP/dY = 1/1600 = 0.000625 | table Y = 2000/2400/2800/3200/3600 → P = 0.5/0.75/1.0/1.25/1.5; crosses AD at (2800, 1) |
| Keynesian horizontal | P = 1 (price floor) | crosses AD at (2800, 1) — the same short-run point |
| Classical vertical | Y_FE = 3050 | crosses AD at (3050, 0.8) — the long-run point |
| Recessionary gap | Y_FE − Y_SR = 3050 − 2800 = 250 | |
| Classical closure | slide along AD (2800, 1) → (3050, 0.8); P falls 20% | |
| Expectations shift | Pᵉ 1 → 1.25 lifts SRAS +0.25 at every Y | |

## The neutrality arithmetic (pinned)

P_FE = M/(Y_FE − 1800) = M/1250: M = 1000 → P_FE = 0.8; M = 1250 → P_FE = 1.0.
M +25% → P_FE +25% (0.8 → 1.0), Y_FE unchanged — the classical neutrality
theorem, exact. The Keynesian receipt: same ΔM at the fixed floor P = 1:
Y 2800 → 3050 (+250), ΔP = 0. Two regimes, one ΔM, honest.

## The Phillips world (5.3, pinned)

π = πᵉ − β(u − u_N) with β = 2, u_N = 5 (NAIRU), πᵉ = 6 baseline.
SRPC₀: π = 16 − 2u; table u = 2/3/4/5/6/7 → π = 12/10/8/6/4/2.
Expectations shift πᵉ 6 → 10: SRPC₁ = 20 − 2u (at u=5, π=10).
Supply shock ν = +2: π = 18 − 2u (at u=5, π=8; stagflation marker (6, 6)).
Adaptive ladder at u = 6: πᵉ 6 → π 4 → πᵉ 4 → π 2 → πᵉ 2 → π 0
(three years, 2 points/year, cumulative gap 3, ratio 3/6 = 0.5).
LRPC: vertical at u = 5. Phillips 1958 plotted WAGE inflation (honesty anchor).

## The sacrifice worlds (5.4, pinned)

Definition: SR = cumulative u-gap point-years ÷ Δπ points. Theorem: SR = 1/β.
World: π₀ = 8, π_T = 4, β = 2, u_N = 5 → total cost 2 point-years, SR = 0.5.
Cold turkey: u = 7, one year, gap 2, π lands 4. Gradual: u = 6, two years,
gaps 1+1, π 8 → 6 → 4. Path independence: both cost exactly 2.
Credibility dividend: πᵉ drops to 4 at once → u stays 5, gap 0, SR = 0.
Overshoot hazard: cold turkey at u = 9 → π = 0 (below the 4 target).
Reverse-engineering: observed gap 6, Δπ 4 → SR = 1.5.
Volcker register (RESEARCH-VERIFIED, honest labels): US CPI inflation
13.5% (1980) → 3.2% (1983); unemployment peak 10.8% (Dec 1982);
sacrifice-ratio ESTIMATES cluster near 2-3 in the literature (an estimate).

## Lessons, ids, prereqs, keys (all pinned)

| # | id | title | prerequisites | quiz key |
|---|---|---|---|---|
| 5.1 | macro-ad-assembled | AD Assembled | macro-isl-is-derived, macro-isl-lm-derived | [2,4,1,3,0] |
| 5.2 | macro-as-register | The AS Register | macro-ad-assembled | [3,1,4,2,0] |
| 5.3 | macro-phillips-arithmetic | The Phillips Arithmetic | macro-as-register | [4,2,0,3,1] |
| 5.4 | macro-sacrifice-ratio | The Sacrifice Ratio | macro-phillips-arithmetic | [1,0,3,4,2] |

Key law: pairwise distinct; distinct from the book's 22 shipped keys;
donor-fresh vs the sibling-donor census + the recent ships (both green in
the pin register). CENSUS FACT (log honestly): every whole-library
5-permutation (120) is already shipped across the library — the operative
bars are the strict whole-book bank + the donor/recent bar (both green).

## Exercise census — 15 per lesson, L1..L6 = 2/3/3/3/2/2 (60 total, answers pinned)

### 5.1 AD Assembled
- L1a AD(1) = 2800 · L1b r(P=1) = 8
- L2a AD(2) = 2300 · L2b AD(0.8) = 3050 · L2c asymptote 1800
- L3a fiscal AD at P=1 → 3000 (+200) · L3b chained receipt Y − 1800 = 1000/P at P=1.25 → 800 · L3c r = 18 − 10/P at P=2 → 13
- L4a monetary AD at P=1 → 3050 (+250) · L4b inverse read: Y = 2600 → P = 1.25 · L4c dY/dM = 1 at P=1
- L5a Keynes chain 250 = 4 × 62.5 · L5b AD(0.625) = 3400 with r = 2
- L6a general AD Y = 1800 + M/P derivation · L6b shift anatomy: fiscal actual 200 / monetary 250 / promise 400

### 5.2 The AS Register
- L1a SRAS(2800) = 1.0 · L1b SRAS(3200) = 1.25
- L2a slope 1/1600 · L2b SRAS(2000) = 0.5 · L2c AD × SRAS at (2800, 1)
- L3a classical crossing (3050, 0.8) · L3b gap 250 · L3c floor crossing (2800, 1)
- L4a closure slide P 1 → 0.8 (−20%) · L4b Keynesian receipt +250 at P=1 · L4c classical receipt P_FE 0.8 → 1.0
- L5a expectations lift +0.25 · L5b the sticky-price wedge read (SRAS(3200) = 1.25)
- L6a three crossings pinned · L6b neutrality proof P_FE = M/(Y_FE − 1800)

### 5.3 The Phillips Arithmetic
- L1a π(5) = 6 · L1b π(4) = 8
- L2a SRPC₀ slope −2 · L2b π(6) = 4 · L2c π(7) = 2
- L3a SRPC₁ at u=5 → 10 · L3b shock at u=5 → 8 · L3c stagflation (6, 6)
- L4a ladder 6 → 4 → 2 → 0 · L4b LRPC vertical at u=5 · L4c teaser ratio 2/4 = 0.5
- L5a π(3) = 10 with surprise +4 · L5b wage-inflation honesty
- L6a LRPC proof · L6b demand-pull (u=4 world: π=8) vs cost-push (shock world: π=8) classification

### 5.4 The Sacrifice Ratio
- L1a SR = gap/Δπ definition · L1b SR = 1/β = 0.5
- L2a total cost 2 point-years · L2b cold turkey gap 2 in 1 year · L2c gradual gaps 1+1 = 2 over 2 years
- L3a path independence · L3b credibility SR = 0 · L3c ladder 8 → 6 → 4
- L4a Volcker 13.5 → 3.2 (Δπ = 10.3) · L4b estimate range 2-3 honesty · L4c reverse-engineering 6/4 = 1.5
- L5a overshoot u=9 → π=0 · L5b design trade-off (same total 2, different timing)
- L6a SR = 1/β proof · L6b bound SR ∈ [0, 1/β]

## Figure plans (4 body + 3 solution per lesson; vivid palette, no blue/indigo)

- 5.1: (1) the AD hyperbola with the five table points; (2) the chaining
  construction (two LM positions P=1 and P=2 crossing IS → two AD points);
  (3) the fiscal shift AD → AD' (+200 at every P); (4) the monetary shift
  AD → AD'' (+ΔM/P at every P). Solutions: the Keynes-effect ladder, the
  inverse-read hyperbola, the shift-comparison bars (200 vs 250 vs promise 400).
- 5.2: (1) the three-regime AS overlay on AD; (2) the SRAS table points +
  slope 1/1600 anatomy; (3) the two equilibria + the 250 gap bar; (4) the
  neutrality panel (classical: only P moves; Keynesian: only Y moves).
  Solutions: the closure slide, the expectations shift +0.25, the
  two-regime receipt bars.
- 5.3: (1) SRPC₀ with the table points; (2) the expectations shift
  (SRPC₀ → SRPC₁); (3) the shock curve + the stagflation marker;
  (4) the LRPC vertical with the adaptive ladder. Solutions: the ladder
  steps, the surprise arithmetic, the sacrifice teaser.
- 5.4: (1) the definition register (gap bar over Δπ bar); (2) cold turkey
  vs gradual timing profiles (same total); (3) the credibility dividend
  bars (0 vs 0.5); (4) the Volcker register (honest estimate label).
  Solutions: the ladder arithmetic, the overshoot hazard, the
  reverse-engineering bridge.

## Format contract digest (binding on every seat)

- Export `export const lessonMacro5X: Lesson` in
  docs/research/macro-ch05-wip/part-macro5{A,B,C,D}.ts (5A=5.1, 5B=5.2,
  5C=5.3, 5D=5.4); helper prefix `macro5X` only; import
  `import type { Lesson } from '../../../src/data/library/types'`; NO other
  exports in the part file. Engine `v-macro5X.ts` imports the part + prints
  `ENGINE: N PASS / 0 FAIL` (N >= 55) and exit(1) on any fail.
- Blocks: para/heading/callout/terms/equation/derivation/example/figure/
  table/list/quiz/exercises/formula.
- Quiz: `kind: 'quiz', title: 'Self-check — …', items: [5 × { q,
  options:[5], answer: <pinned key index>, explain }]` — the key arrays
  above, EXACTLY.
- Exercises: `kind: 'exercises', title: 'Exercises — …', sets:` with level
  fields 'L1'..'L6' holding 2/3/3/3/2/2 questions; every question
  `answer: '…'` + `solution: [Cengage steps array]` (one move per line,
  led by Split / Take / Check / Now, / So, / or / Hence …) with a terminal
  `Hence …` line; optional solution figures on 2 questions max.
- Word floor >= 6000 words/lesson (the honest count via countLessonWords);
  concepts 5-8; objectives 4-6; >= 4 body figures ("Figure N · " captions,
  aria-label) + >= 3 solution figures.
- ELI5 LAW (binding, born-ELI5): every NEW lesson is written in ELI5
  pedagogy from the first draft — tiny sentences (aim <= 15 words, hard cap
  ~25), one idea per sentence, home-first analogies from a child's world
  BEFORE the technical name arrives, name-and-gloss on every technical term
  at first use (bold name + one-line plain gloss), warm coach voice (direct
  "you", tiny questions, steady encouragement, no baby talk), show-then-tell.
  Cengage anchors KEPT: the formal definition opens its callout ("X is said
  to be … if …"), and the line `In five-year-old words: …` follows INSIDE
  the same callout; solution chains keep the Sol./Now,/So,/Hence staircase
  with the terminal answer line; no step numbers. Math, figures, quiz keys,
  answers and pinned facts stay exact — only the words around them simplify.
- Every figure svg uses the vivid palette (#16a34a/#166534/#65a30d/#0d9488/
  #0f766e/#d97706/#ea580c/#dc2626/#fef3c7/#ffedd5/#fcd34d/#5eead4, white in
  filled bars; NEVER blue/indigo; never the retired hexes); structure strokes
  >= 1.2; SVG text plain (minus U+2212, no caret, no raw $, no TeX; font
  sizes >= 10.5).
- Math in prose/result fields inside $...$ with DOUBLE-backslashed TeX in
  TS strings; derivation titles and step labels plain; every TeX command
  double-backslashed, no lone backslash-letter. Superscript law: powers in
  plain text use Unicode superscripts; carets only inside $...$.
- Exam corner callouts label items exam-style (CUET economics, UGC-NET
  Economics unit 2, IES, A-Level/IB economics).
- Self-check with bun/node one-liners while drafting; the pin register is
  the final authority: docs/research/macro-ch05-wip/pin_check_macro5.py.

## ASSEMBLY CONTRACT (orchestrator, RUN 59)

assemble_macro5.py on the assemble_macro4.py pattern → ch-05.ts (palette
deduped, helpers preserved per seat prefix, terminator-safe STATUS splice);
book.ts swap (planned ch.5 object → chapter5 import, STATUS header
refreshed to 22 written lessons in 5 chapters); scripts/verify-macro-ch05.ts
on the verify-macro-ch04.ts pattern (engines re-run, shipped == parts, the
Z census). Gates: lint 0 new, scoped tsc 0 new, pack +4 EXACTLY + lib:check,
routes 200 x4, audit-svg-overlaps.sh 0 issues x4 (source fixes at every
flag), e2e-macro5.sh grid (quiz 5/5 on the pinned keys, KaTeX 0, console 0,
overflow 0 at 390+1280, dark clean), coverage + toc verifiers green.
