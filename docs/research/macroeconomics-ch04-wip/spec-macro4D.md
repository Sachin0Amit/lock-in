# SPEC-macro4D — lesson 4.4 "Crowding-Out Priced" (seat D, RUN 46 wave 1)

You are seat D of the four-seat swarm closing MACROECONOMICS chapter 4
"The IS-LM Machinery". Everything you need is in THIS file. Work in
/home/z/my-project. Write code, not research.

## Outputs (exact)

1. `docs/research/macroeconomics-ch04-wip/part-macro4D.ts` — the lesson
2. `docs/research/macroeconomics-ch04-wip/v-macro4D.ts` — the engine

Save OFTEN: build the part in 4-5 stages (Write header+palette+helpers,
then Edit-append blocks in groups). A deadline death must still leave
staged remains. Engine AFTER the part body exists, then iterate both green.

## Identity (pinned)

- export `export const lessonMacro4D: Lesson` — NO other exports; helper
  prefix `macro4D` only; import
  `import type { Lesson } from '../../../src/data/library/types'`;
- id `macro-isl-crowding-out-priced`, number `'4.4'`, title
  `'Crowding-Out Priced'`;
- concepts (5-8): the promise, the wedge, the investment displacement,
  the honesty formula, the fiscal ratio, policy accommodation, the
  liquidity-trap limit, the classical limit;
- objectives list (4-6 lines);
- prerequisites EXACTLY `['macro-isl-comparative-statics']`;
- quiz key `[0, 2, 4, 3, 1]`.

## World V (pinned, shared spine)

IS: Y = 3600 − 100r; LM: Y = 2000 + 100r; equilibrium (8, 2800);
I = 550 − 25r; multiplier 4; d = 25 (interest sensitivity of investment).

## The crowding-out ledger (pinned)

- Promise: ΔG = +100 with multiplier 4 → ΔY = 400 (the cross-model claim).
- Actual (the joint market): IS Y = 4000 − 100r meets LM 2000 + 100r →
  r rises 8 → 10, **ΔY = 200**, endpoint (10, 3000).
- The wedge: gap 200 = mult × |ΔI| = 4 × 50; ΔI = d·Δr = 25 × 2 = 50
  (investment 350 → 300 as r rises).
- Honesty formula: ΔY_actual = promise − mult·d·Δr = 400 − 4·25·2 = 200.
- Ratios: fiscal ratio ΔY/ΔG = 2; accommodated ratio 4.
- Accommodation: ΔM/P = +200 slides LM to 2400 + 100r; endpoint (8, 3200),
  Δr = 0, ΔI = 0, ΔY = 400 — the promise kept, investment untouched.
- Liquidity trap (h→∞, LM horizontal): fiscal full 400, monetary 0.
- Classical (h→0, LM vertical at Y = 2·M/P = 2000): fiscal 0,
  monetary +400 (M/P 1200 → Y = 2400).

## Exercise census — 15 questions, L1..L6 = 2/3/3/3/2/2, answers PINNED

- L1a I falls 350→300 (ΔI = −50) · L1b promise = 400
- L2a actual ΔY = 200 · L2b gap = 200 · L2c gap = mult·ΔI = 4·50
- L3a accommodated ΔI = 0 · L3b fiscal ratio 2 · L3c accommodated ratio 4
- L4a trap: fiscal 400, monetary 0 · L4b classical: fiscal 0,
  monetary +400 · L4c ΔI = d·Δr = 25·2 = 50
- L5a accommodated Δr = 0 · L5b balanced-budget ΔY = 50
- L6a the triplet receipt (400, 200, 400) · L6b honesty formula
  actual = promise − mult·d·Δr

Every question: `solution: string[]` Cengage steps (connective-led, one
move per line), terminal `Hence …`, crisp `answer:`. Solution figures
on ≤ 2 questions.

## Quiz — 5 items, 5 options each, EXACTLY key [0,2,4,3,1]

Ask on: the promise arithmetic (4 × 100), the actual endpoint ΔY = 200,
what ΔI equals in this world (50 = 25 × 2), the accommodated endpoint
(Δr = 0, promise kept), and the classical-limit receipt (fiscal 0,
monetary +400). Explain every wrong option.

## Figure plan — 4 body + 3 solution figures (vivid palette, aria-labels)

1. The triplet bar register: three bars 400 (promise) / 200 (actual) /
   400 (accommodated), values labeled on top, filled with white text
   inside.
2. The crowding-out wedge on the cross: IS shifts right; the promised
   landing (3200 at r=8, dashed) vs the actual landing (3000 at r=10);
   the wedge annotated 200.
3. The extreme-cases panel: horizontal LM (trap) next to vertical LM
   (classical), each with the fiscal and monetary arrows and receipts.
   (Split into two side-by-side mini SVGs if cleaner — still counts as
   one body figure block.)
Solutions: the ΔI = 50 ladder (350→300 against r 8→10), the
balanced-budget receipt (ΔY = 50, ratio 0.5), the honesty-formula
bridge (400 − 200 = 200).

## Format contract (binding)

- Block kinds only: para/heading/callout/terms/equation/derivation/
  example/figure/table/list/quiz/exercises/formula.
- Craft floors: ≥1 terms, ≥1 derivation (the honesty formula), ≥1
  formula, ≥1 example, ≥1 table (the ledger table).
- Callout tones: include definition, exam, warn AND insight callouts.
- Palette: `const macro4D = { structure:'#16a34a', ink:'#166534',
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

## Engine v-macro4D.ts (write after the part body)

Import `countLessonWords` + `lessonMacro4D`. ENGINE section recomputes
EVERY pinned number from primitives (the promise 400; the actual solve
(10, 3000); ΔI = 25×2 = 50; the gap identity 4×50 = 200; the honesty
formula; the fiscal/accommodated ratios; the accommodated solve
(8, 3200) with ΔI = 0; both extreme-regime receipts; the balanced-budget
ΔY = 50). PIN section audits the part: quiz key EXACTLY [0,2,4,3,1],
5×5 quiz with explains, 15 exercises census 2/3/3/3/2/2 + steps-array
solutions + answers, word floor ≥ 6000, ≥4 body + ≥3 solution figures,
caption "Figure " prefix, aria-labels, svg text hygiene, palette
legality. Print `ENGINE: N PASS / 0 FAIL`, N ≥ 55; exit(1) on any fail.

Run: `cd /home/z/my-project && bun run docs/research/macroeconomics-ch04-wip/v-macro4D.ts`
Type check: `bunx tsc --noEmit -p tsconfig.macro-ch04.json` (must add 0 errors).

STUDY-NEVER-REPRODUCE: never copy prose from any existing book file.
