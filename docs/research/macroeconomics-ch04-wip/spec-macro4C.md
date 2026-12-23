# SPEC-macro4C — lesson 4.3 "Comparative Statics" (seat C, RUN 46 wave 1)

You are seat C of the four-seat swarm closing MACROECONOMICS chapter 4
"The IS-LM Machinery". Everything you need is in THIS file. Work in
/home/z/my-project. Write code, not research.

## Outputs (exact)

1. `docs/research/macroeconomics-ch04-wip/part-macro4C.ts` — the lesson
2. `docs/research/macroeconomics-ch04-wip/v-macro4C.ts` — the engine

Save OFTEN: build the part in 4-5 stages (Write header+palette+helpers,
then Edit-append blocks in groups). A deadline death must still leave
staged remains. Engine AFTER the part body exists, then iterate both green.

## Identity (pinned)

- export `export const lessonMacro4C: Lesson` — NO other exports; helper
  prefix `macro4C` only; import
  `import type { Lesson } from '../../../src/data/library/types'`;
- id `macro-isl-comparative-statics`, number `'4.3'`, title
  `'Comparative Statics'`;
- concepts (5-8): the joint solve, the fiscal shift endpoint, the
  monetary shift endpoint, policy accommodation, the crowding preview,
  steep-IS / flat-LM regimes, the policy mix;
- objectives list (4-6 lines);
- prerequisites EXACTLY `['macro-isl-is-derived', 'macro-isl-lm-derived']`;
- quiz key `[2, 3, 1, 4, 0]`.

## World V (pinned, shared spine)

IS: Y = 3600 − 100r; LM: Y = 2000 + 100r.
Joint solve: 3600 − 100r = 2000 + 100r → **r* = 8, Y* = 2800**.
General formula: IS Y = a_IS − βr, LM Y = a_LM + γr →
r = (a_IS − a_LM)/(β + γ) = (3600 − 2000)/200 = 8; then Y = 2800.

## Comparative-statics endpoints (ALL pinned, identity-checked)

| Shift | New curve(s) | Endpoint (r, Y) | Receipts |
|---|---|---|---|
| ΔG = +100 (G=400) | IS: Y = 4000 − 100r | (10, 3000) | ΔI = −50 (350→300); ΔC = +150 (2150→2300); identity 2300+300+400 = 3000 |
| ΔM/P = +200 (M/P=1200) | LM: Y = 2400 + 100r | (6, 3000) | ΔI = +50 (350→400); ΔC = +150; identity 2300+400+300 = 3000 |
| Both (accommodation) | IS 4000−100r, LM 2400+100r | (8, 3200) | Δr = 0, ΔI = 0, ΔC = +300 → 2450+350+400 = 3200; the full multiplier rides |
| ΔT = −40 (T=160) | IS: Y = 3720 − 100r (A=930) | (8.6, 2860) | tax-cut receipt |
| Balanced budget ΔG=ΔT=+100 | IS: Y = 3700 − 100r (A=925) | (8.5, 2850) | ΔY = 50, ratio 0.5 |
| d falls 25→15 | IS: Y = 3600 − 60r | (10, 3000) | steep-IS receipt: 1600 = 160r |
| h rises 50→150 | LM: Y = 2000 + 300r | (4, 3200) | flat-LM receipt: 1600 = 400r |
| Policy mix: hold Y=2800 with G=400 | IS 4000−100r wants r=12 | LM must pass (2800, 12) | required M/P = 800 → ΔM/P = −200 |

## Exercise census — 15 questions, L1..L6 = 2/3/3/3/2/2, answers PINNED

- L1a r* = 8 · L1b Y* = 2800
- L2a fiscal r = 10 · L2b fiscal Y = 3000 · L2c monetary r = 6
- L3a monetary Y = 3000, ΔI = +50 · L3b accommodated (8, 3200) ·
  L3c fiscal ΔC = +150
- L4a tax cut (8.6, 2860) · L4b monetary multiplier ΔY/ΔM = 1 ·
  L4c balanced budget (8.5, 2850)
- L5a steep-IS (d=15) endpoint (10, 3000) · L5b flat-LM (h=150)
  endpoint (4, 3200)
- L6a policy-mix ΔM/P = −200 · L6b joint-solve formula
  r = (a_IS − a_LM)/(β+γ) = 8

Every question: `solution: string[]` Cengage steps (connective-led, one
move per line), terminal `Hence …`, crisp `answer:`. Solution figures
on ≤ 2 questions.

## Quiz — 5 items, 5 options each, EXACTLY key [2,3,1,4,0]

Ask on: the joint-solve arithmetic (r* = 8), the fiscal endpoint's
interest-rate rise (8→10), the monetary endpoint's rate fall (8→6),
the accommodation endpoint (8, 3200) with Δr = 0, and the policy-mix
receipt (ΔM/P = −200). Explain every wrong option.

## Figure plan — 4 body + 3 solution figures (vivid palette, aria-labels)

1. The IS×LM cross at (8, 2800): both schedules, dotted guides, E star.
2. Fiscal shift: IS slides to 4000 − 100r, movement ALONG LM to
   (10, 3000); the r-rise arrow.
3. Monetary shift: LM slides to 2400 + 100r, movement ALONG IS to
   (6, 3000); the r-fall arrow.
4. The accommodation overlay: both shift → (8, 3200), Δr = 0 highlighted.
Solutions: the tax-cut receipt (8.6, 2860), the steep-IS/flat-LM slope
panel (two mini-panels), the policy-mix M/P = 800 panel.

## Format contract (binding)

- Block kinds only: para/heading/callout/terms/equation/derivation/
  example/figure/table/list/quiz/exercises/formula.
- Craft floors: ≥1 terms, ≥1 derivation (the joint solve), ≥1 formula,
  ≥1 example, ≥1 table (the endpoints table above, condensed).
- Callout tones: include definition, exam, warn AND insight callouts.
- Palette: `const macro4C = { structure:'#16a34a', ink:'#166534',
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

## Engine v-macro4C.ts (write after the part body)

Import `countLessonWords` + `lessonMacro4C`. ENGINE section recomputes
EVERY pinned endpoint by re-solving each shifted system from primitives
(the joint solve; fiscal/monetary/accommodated; tax cut; balanced
budget; steep-IS; flat-LM; policy mix M/P = 800; the ΔI and ΔC
receipts). PIN section audits the part: quiz key EXACTLY [2,3,1,4,0],
5×5 quiz with explains, 15 exercises census 2/3/3/3/2/2 + steps-array
solutions + answers, word floor ≥ 6000, ≥4 body + ≥3 solution figures,
caption "Figure " prefix, aria-labels, svg text hygiene, palette
legality. Print `ENGINE: N PASS / 0 FAIL`, N ≥ 55; exit(1) on any fail.

Run: `cd /home/z/my-project && bun run docs/research/macroeconomics-ch04-wip/v-macro4C.ts`
Type check: `bunx tsc --noEmit -p tsconfig.macro-ch04.json` (must add 0 errors).

STUDY-NEVER-REPRODUCE: never copy prose from any existing book file.
