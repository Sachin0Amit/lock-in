# SPEC-macro4A — lesson 4.1 "IS Derived" (seat A, RUN 46 wave 1)

You are seat A of the four-seat swarm closing MACROECONOMICS chapter 4
"The IS-LM Machinery". Everything you need is in THIS file. Work in
/home/z/my-project. Write code, not research.

## Outputs (exact)

1. `docs/research/macroeconomics-ch04-wip/part-macro4A.ts` — the lesson
2. `docs/research/macroeconomics-ch04-wip/v-macro4A.ts` — the engine

Save OFTEN: build the part in 4-5 stages (Write header+palette+helpers,
then Edit-append blocks in groups). A deadline death must still leave
staged remains. Engine AFTER the part body exists, then iterate both green.

## Identity (pinned)

- export `export const lessonMacro4A: Lesson` — NO other exports; helper
  prefix `macro4A` only (const macro4A, macro4AFONT, macro4ASvg, ...);
- import `import type { Lesson } from '../../../src/data/library/types'`
  (the part sits in docs/research/macroeconomics-ch04-wip/);
- id `macro-isl-is-derived`, number `'4.1'`, title `'IS Derived'`;
- concepts (5-8): the IS curve, the investment schedule, the goods-market
  equilibrium ladder, the multiplier-slope bridge, fiscal shifts of IS,
  the leakage-injection identity;
- objectives list (4-6 lines);
- prerequisites EXACTLY `['macro-kc-mpc-ledger', 'macro-kc-multiplier-geometry']`;
- quiz key `[0, 1, 3, 4, 2]`.

## World V (pinned, shared spine — every number below is final)

C = 200 + 0.75(Y − T); T = 200; I = 550 − 25r (r in percent points);
G = 300; L = 0.5Y − 50r; M/P = 1000; multiplier 4.
Autonomous spending A = a + I0 + G − bT = 200 + 550 + 300 − 150 = 900.
**IS: Y = 3600 − 100r** (intercept 4×900; slope −mult·d = −4×25 = −100).
IS table (r = 0/4/8/12/16) → Y = 3600/3200/2800/2400/2000.
At the joint equilibrium (8, 2800): C = 2150, I = 350,
C+I+G = 2800; leakages S+T = 450+200 = 650 = injections I+G = 350+300.

## Exercise census — 15 questions, L1..L6 = 2/3/3/3/2/2, answers PINNED

- L1a C(2800) = 2150 · L1b I(8) = 350
- L2a Y_IS(4) = 3200 · L2b Y_IS(12) = 2400 · L2c multiplier = 4
- L3a IS(G=400) at r=8: Y = 3200 · L3b IS(T=160) at r=8: Y = 2920 ·
  L3c slope = −100 = −mult·d
- L4a IS(I0=610) at r=8: Y = 3040 · L4b world V2 (b=0.8, mult 5, A=890):
  Y(8) = 3450, slope −125 · L4c S+T = I+G = 650 receipt (S = 450,
  T = 200, I = 350, G = 300)
- L5a world V3 (t=0.2): mult 2.5, IS Y = 2625 − 62.5r, Y(8) = 2125 ·
  L5b IS passes Y=3000 at r = 6
- L6a slope formula −d/(1−b) = −100 · L6b loanable-funds receipt
  650 = 650 at (8, 2800) — frame as the loanable-funds market clearing
  (distinct from L4c's leakage/injection framing)

Every question: `solution: string[]` (Cengage steps — one move per line,
led by Split / Take / Check / Now, / So, / or / Hence …), terminal
`Hence …` step, crisp `answer:` field (no "Answer:" prefix). Optional
solution figures on 2 questions max.

## Quiz — 5 items, 5 options each, EXACTLY key [0,1,3,4,2]

Ask on: reading the IS intercept (3600 = 4×900), the slope's anatomy
(−mult·d), a table read (r=12 → Y=2400), what shifts IS right (ΔG or
ΔI0 rise, ΔT fall), and the leakage/injection identity at the cross.
Explain every wrong option in one clause.

## Figure plan — 4 body + 3 solution figures (vivid palette, aria-labels)

1. The IS schedule: r on the vertical, Y horizontal, the 5 table points
   dotted in, line Y = 3600 − 100r (axes labeled, values 3600/2800/2000).
2. The goods-market cross at r = 8: 45° line, C+I(r=8)+G stack
   (slope 0.75, intercept 1050 = 200−150+550+300+... use A(r=8)=700:
   C+I+G at Y=0 is 200−150+350+300 = 700; crosses 45° at 2800), the E
   point, dashed to Y* = 2800.
3. The IS shift pair: ΔG = +100 → Y = 4000 − 100r drawn parallel-right
   of Y = 3600 − 100r with the +400 intercept arrow.
4. Slope anatomy: a two-panel decomposition — −mult·d = −4 × 25 = −100
   with the two levers labeled (multiplier arm, interest-sensitivity arm).
Solutions (in example/`example` blocks or exercise solution figures):
the L3b tax-parallel IS (3720 − 100r), the L4b V2 flatter IS
(3450 at r=8, slope −125), the L5a proportional-tax IS (2625 − 62.5r).

## Format contract (binding)

- Block kinds only: para/heading/callout/terms/equation/derivation/
  example/figure/table/list/quiz/exercises/formula.
- Craft floors: ≥1 terms, ≥1 derivation (the IS derivation itself),
  ≥1 formula, ≥1 example, ≥1 table (the IS table).
- Callout tones: include definition, exam, warn AND insight callouts.
- Palette: `const macro4A = { structure:'#16a34a', ink:'#166534',
  mid:'#65a30d', teal:'#0d9488', tealInk:'#0f766e', conn:'#d97706',
  accent:'#ea580c', warn:'#dc2626', tintA:'#fef3c7', tintB:'#ffedd5',
  sep:'#fcd34d', grid:'#5eead4', white:'#ffffff' } as const` — NO blue/
  indigo, NO retired muted hexes, white fill in filled bars.
- SVG hygiene: `<svg role="img" aria-label="...">` on EVERY svg; text
  elements carry PLAIN text only — no `$`, no TeX, no caret; negatives
  use the Unicode minus U+2212 (−); r-coordinates rounded to 0.1;
  font-family 'system-ui, sans-serif'; strokes ≥ 1.2.
- Math in prose/result fields inside $...$ with DOUBLE-backslashed TeX
  in TS strings (`\\frac{...}{...}`); derivation `formula` fields carry
  KaTeX WITHOUT $ delimiters, also double-backslashed; plain text uses
  Unicode superscripts, carets ONLY inside $...$/formula/latex.
- Word floor ≥ 6000 honest words (countLessonWords counts prose incl.
  quiz explains + solutions). Write real teaching prose: derivations
  walked line by line, the why of each parameter, the exam corner.

## Engine v-macro4A.ts (write after the part body)

Import `countLessonWords` from '../../../src/data/library/types' and
`lessonMacro4A` from './part-macro4A'. ENGINE section recomputes EVERY
pinned number from primitives declared in the engine (A=900, the IS
intercept/slope, all 5 table rows, C(2800)=2150, I(8)=350, every
exercise answer incl. the V2/V3 worlds and the tax variants, the
650=650 identity). PIN section audits the part object: quiz key EXACTLY
[0,1,3,4,2], 5 items × 5 options with explains, 15 exercises with
census 2/3/3/3/2/2 + steps-array solutions + answer strings, word floor
≥ 6000, ≥4 body figures with "Figure "-prefixed captions + aria-labels,
≥3 solution figures, svg text hygiene (no $, no caret, no lone
backslash-letter, U+2212 present), palette hexes legal. Print
`ENGINE: N PASS / 0 FAIL` with N ≥ 55; exit(1) on any fail.

Run: `cd /home/z/my-project && bun run docs/research/macroeconomics-ch04-wip/v-macro4A.ts`
Type check: `bunx tsc --noEmit -p tsconfig.macro-ch04.json` (must add 0 errors).

STUDY-NEVER-REPRODUCE: never copy prose from any existing book file.
