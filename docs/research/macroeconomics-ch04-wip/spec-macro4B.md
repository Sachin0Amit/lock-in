# SPEC-macro4B — lesson 4.2 "LM Derived" (seat B, RUN 46 wave 1)

You are seat B of the four-seat swarm closing MACROECONOMICS chapter 4
"The IS-LM Machinery". Everything you need is in THIS file. Work in
/home/z/my-project. Write code, not research.

## Outputs (exact)

1. `docs/research/macroeconomics-ch04-wip/part-macro4B.ts` — the lesson
2. `docs/research/macroeconomics-ch04-wip/v-macro4B.ts` — the engine

Save OFTEN: build the part in 4-5 stages (Write header+palette+helpers,
then Edit-append blocks in groups). A deadline death must still leave
staged remains. Engine AFTER the part body exists, then iterate both green.

## Identity (pinned)

- export `export const lessonMacro4B: Lesson` — NO other exports; helper
  prefix `macro4B` only; import
  `import type { Lesson } from '../../../src/data/library/types'`;
- id `macro-isl-lm-derived`, number `'4.2'`, title `'LM Derived'`;
- concepts (5-8): money demand, real balances, the LM curve, the k/h
  slope anatomy, the money-market diagram, liquidity trap vs classical
  limits, nominal vs real money;
- objectives list (4-6 lines);
- prerequisites EXACTLY `['macro-mon-lm-groundwork', 'macro-isl-is-derived']`;
- quiz key `[4, 0, 2, 1, 3]`.

## World V (pinned, shared spine)

Money demand L = 0.5Y − 50r (k = 0.5, h = 50); real balances M/P = 1000.
Money market clears: 0.5Y − 50r = 1000 → **LM: Y = 2000 + 100r**
(intercept M/(P·k) = 2000; slope h/k = 100; dr/dY = k/h = 0.01).
LM table (r = 0/4/8/12/16) → Y = 2000/2400/2800/3200/3600.
Joint equilibrium with IS (Y = 3600 − 100r) at **(8, 2800)**.
Velocity V = Y/(M/P) = 2800/1000 = 2.8.

## Exercise census — 15 questions, L1..L6 = 2/3/3/3/2/2, answers PINNED

- L1a L(2800, 8) = 1000 · L1b L(2400, 4) = 1000
- L2a LM Y(0) = 2000 · L2b r at Y=3200 is 12 · L2c slope k/h = 0.01
- L3a M/P=1200: r at Y=2800 is 4 · L3b M/P=900: r at Y=2800 is 10 ·
  L3c nominal M = 2000 at P=2
- L4a world M2 (k=0.4, h=40, M/P=800): the SAME LM (Y = 800/0.4 +
  40/0.4·r = 2000 + 100r), Y(8) = 2800 · L4b world M3 (h=25):
  Y = 2000 + 50r, r at Y=3000 is 20 · L4c velocity V = 2.8
- L5a quantity theory: ΔV = 0 → π = ΔM − ΔY = 10% when M grows 15% and
  Y grows 5% · L5b r at Y=2600 is 6
- L6a the trap limit: k/h → 0, LM horizontal (r pinned at its floor) ·
  L6b the classical limit: LM vertical at Y = 2·M/P = 2000 (output
  pinned by real balances alone)

Every question: `solution: string[]` Cengage steps (one move per line,
connective-led), terminal `Hence …`, crisp `answer:`. Solution figures
on ≤ 2 questions.

## Quiz — 5 items, 5 options each, EXACTLY key [4,0,2,1,3]

Ask on: the LM intercept's meaning (M/(P·k) = 2000), a table read
(Y=3200 → r=12), what shifts LM right (M/P up), the slope anatomy
(steeper when h smaller or k larger), and the two limit regimes
(trap horizontal / classical vertical). Explain every wrong option.

## Figure plan — 4 body + 3 solution figures (vivid palette, aria-labels)

1. The LM schedule: the 5 table points, line Y = 2000 + 100r
   (values 2000/2800/3600 marked).
2. The money-market pair: two L(r) lines — L(2400) = 1200 − 50r and
   L(3200) = 1600 − 50r — against the vertical M/P = 1000 line;
   equilibria r = 4 and r = 12 dotted; the +Y shift slides money demand
   right and raises r.
3. The LM shift: M/P 1000 → 1200 moves the line to Y = 2400 + 100r
   (parallel right, +400 intercept arrow).
4. Slope anatomy k/h = 0.01: two-panel — the transaction-coefficient
   arm (k) and the interest-sensitivity arm (h), steeper/flatter pairs
   sketched.
Solutions: the L3a/b money-supply shift receipts (r read at fixed Y),
the M3 steeper LM (Y = 2000 + 50r), the trap/classical limit panel.

## Format contract (binding)

- Block kinds only: para/heading/callout/terms/equation/derivation/
  example/figure/table/list/quiz/exercises/formula.
- Craft floors: ≥1 terms, ≥1 derivation (the LM derivation), ≥1 formula,
  ≥1 example, ≥1 table (the LM table).
- Callout tones: include definition, exam, warn AND insight callouts.
- Palette: `const macro4B = { structure:'#16a34a', ink:'#166534',
  mid:'#65a30d', teal:'#0d9488', tealInk:'#0f766e', conn:'#d97706',
  accent:'#ea580c', warn:'#dc2626', tintA:'#fef3c7', tintB:'#ffedd5',
  sep:'#fcd34d', grid:'#5eead4', white:'#ffffff' } as const` — NO blue/
  indigo, NO retired muted hexes, white fill in filled bars.
- SVG hygiene: aria-label on EVERY svg; text plain only (no $, no TeX,
  no caret; negatives U+2212 −); coords rounded 0.1; font-family
  'system-ui, sans-serif'; strokes ≥ 1.2.
- Math in prose inside $...$ with DOUBLE-backslashed TeX; formula/latex
  fields carry KaTeX without $, double-backslashed; plain text uses
  Unicode superscripts; carets ONLY inside $...$/formula/latex.
- Word floor ≥ 6000 honest words. Real teaching prose throughout.

## Engine v-macro4B.ts (write after the part body)

Import `countLessonWords` + `lessonMacro4B`. ENGINE section recomputes
EVERY pinned number from primitives (k=0.5, h=50, M/P=1000 → intercept
2000 slope 100; all 5 table rows; L(2800,8)=1000; the M/P=1200/900
variants; the M2 same-LM check; the M3 r=20; V=2.8; the π=10% identity;
both limit regimes). PIN section audits the part: quiz key EXACTLY
[4,0,2,1,3], 5×5 quiz with explains, 15 exercises census 2/3/3/3/2/2 +
steps-array solutions + answers, word floor ≥ 6000, ≥4 body + ≥3
solution figures, caption "Figure " prefix, aria-labels, svg text
hygiene, palette legality. Print `ENGINE: N PASS / 0 FAIL`, N ≥ 55;
exit(1) on any fail.

Run: `cd /home/z/my-project && bun run docs/research/macroeconomics-ch04-wip/v-macro4B.ts`
Type check: `bunx tsc --noEmit -p tsconfig.macro-ch04.json` (must add 0 errors).

STUDY-NEVER-REPRODUCE: never copy prose from any existing book file.
