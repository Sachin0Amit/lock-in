# MACROECONOMICS CH.4 'The IS-LM Machinery' — SPEC-CORE (RUN 45 staging bank)

STATUS: verify-first COMPLETE pre-prose (pin_check_macro4.py **108/108 ALL GREEN**,
run 2026-12-23 ~01:25 UTC). The four seats ride RUN 46 wave 1 with THIS spec +
their per-lesson brief below. No prose exists yet; nothing is in flight.

## The chapter spine — WORLD V (pinned; every lesson shares it)

| Parameter | Value |
|---|---|
| Consumption | C = 200 + 0.75(Y − T) |
| Lump-sum tax | T = 200 |
| Investment | I = 550 − 25r (r in percent points) |
| Government spending | G = 300 |
| Money demand | L = 0.5Y − 50r (real balances) |
| Real money supply | M/P = 1000 |
| Multiplier | 1/(1−0.75) = 4 |
| IS (derived) | Y = 3600 − 100r  (intercept 4×900; slope −4×25 = −100) |
| LM (derived) | Y = 2000 + 100r  (intercept M/(P·k) = 2000; slope h/k = 100; dr/dY = k/h = 0.01) |
| Joint equilibrium | r* = 8, Y* = 2800 |
| At the equilibrium | C = 2150, I = 350, identity C+I+G = 2150+350+300 = 2800; money identity 0.5·2800 − 50·8 = 1000 |
| IS table (r=0,4,8,12,16) | Y = 3600, 3200, 2800, 2400, 2000 |
| LM table (r=0,4,8,12,16) | Y = 2000, 2400, 2800, 3200, 3600 |

## Comparative-statics endpoints (all pinned, all identity-checked)

| Shift | New IS / LM | Endpoint (r, Y) | Receipts |
|---|---|---|---|
| ΔG = +100 (G=400) | IS: Y = 4000 − 100r | (10, 3000) | ΔI = −50 (350→300); ΔC = +150 (2150→2300); identity 2300+300+400=3000 |
| ΔM/P = +200 (M/P=1200) | LM: Y = 2400 + 100r | (6, 3000) | ΔI = +50 (350→400); ΔC = +150; identity 2300+400+300=3000 |
| Both (accommodation) | IS 4000−100r, LM 2400+100r | (8, 3200) | Δr = 0, ΔI = 0, ΔC = +300 → 2450+350+400=3200; full multiplier |
| ΔT = −40 (T=160) | IS: Y = 3720 − 100r (A=930) | (8.6, 2860) | tax-cut receipt |
| Balanced budget ΔG=ΔT=+100 | IS: Y = 3700 − 100r (A=925, ΔA=+25) | (8.5, 2850) | ΔY = 50, ratio 0.5 |
| d falls 25→15 | IS: Y = 3600 − 60r | (10, 3000) | steep-IS receipt |
| h rises 50→150 | LM: Y = 2000 + 300r | (4, 3200) | flat-LM receipt |
| Policy mix: hold Y=2800 with G=400 | IS 4000−100r wants r=12 | LM must pass (2800, 12) | required M/P = 800 → ΔM/P = −200 |

## The crowding-out ledger (4.4's pinned triplet)

promise 400 (multiplier × ΔG) / actual 200 (the joint market) / accommodated 400;
gap 200 = mult × |ΔI| = 4 × 50; ΔI = d·Δr = 25 × 2 = 50; honesty formula
ΔY_actual = 400 − 4·25·2 = 200; fiscal ratio 2; accommodated ratio 4;
liquidity trap (h→∞, LM horizontal): fiscal 400 full, monetary 0;
classical (h→0, LM vertical at Y = 2·M/P = 2000): fiscal 0, monetary +400.

## Lessons, ids, prereqs, keys (all pinned)

| # | id | title | prerequisites | quiz key |
|---|---|---|---|---|
| 4.1 | macro-isl-is-derived | IS Derived | macro-kc-mpc-ledger, macro-kc-multiplier-geometry | [0,1,3,4,2] |
| 4.2 | macro-isl-lm-derived | LM Derived | macro-mon-lm-groundwork, macro-isl-is-derived | [4,0,2,1,3] |
| 4.3 | macro-isl-comparative-statics | Comparative Statics | macro-isl-is-derived, macro-isl-lm-derived | [2,3,1,4,0] |
| 4.4 | macro-isl-crowding-out-priced | Crowding-Out Priced | macro-isl-comparative-statics | [0,2,4,3,1] |

Key law: pairwise distinct; distinct from all 14 shipped macro keys (ch.1
[3,0,1,4,2]/[1,2,4,0,3]/[2,1,4,3,0]/[0,3,1,2,4]; ch.2 [0,0,2,1,1]/[1,0,4,0,4]/
[3,0,0,0,1]/[1,4,4,0,4]/[1,4,3,1,3]; ch.3 [0,0,0,1,4]/[3,3,3,4,2]/[4,4,4,0,1]/
[1,2,1,2,4]/[2,3,2,0,2]); clear of the donor census (statistics/cell-biology/
anatomy/foundation-economics, 111 windows) and the recent ships (anat6, cellbio4,
stat5). CENSUS FACT (log honestly): every whole-library 5-permutation (120) is
already shipped across 1082 lessons — the run-10 "last free permutations" space
is finished; the operative bars are the strict whole-book bank + the donor/recent
bar (both green above).

## Exercise census — 15 per lesson, L1..L6 = 2/3/3/3/2/2 (60 total, answers pinned)

### 4.1 IS Derived
- L1a C(2800) = 2150 · L1b I(8) = 350
- L2a Y_IS(4) = 3200 · L2b Y_IS(12) = 2400 · L2c multiplier = 4
- L3a IS(G=400) at r=8: Y = 3200 · L3b IS(T=160) at r=8: Y = 2920 · L3c slope = −100 = −mult·d
- L4a IS(I0=610) at r=8: Y = 3040 · L4b world V2 (b=0.8, mult 5, A=890): Y(8) = 3450, slope −125 · L4c S+T = I+G = 650 receipt (S = 450, T = 200, I = 350, G = 300)
- L5a world V3 (t=0.2): mult 2.5, IS Y = 2625 − 62.5r, Y(8) = 2125 · L5b IS passes Y=3000 at r = 6
- L6a slope formula −d/(1−b) = −100 · L6b loanable-funds receipt 650 = 650 at (8, 2800)

### 4.2 LM Derived
- L1a L(2800, 8) = 1000 · L1b L(2400, 4) = 1000
- L2a LM Y(0) = 2000 · L2b r at Y=3200 is 12 · L2c slope k/h = 0.01
- L3a M/P=1200: r at Y=2800 is 4 · L3b M/P=900: r at Y=2800 is 10 · L3c nominal M = 2000 at P=2
- L4a world M2 (k=0.4, h=40, M/P=800): same LM, Y(8) = 2800 · L4b world M3 (h=25): r at Y=3000 is 20 · L4c velocity V = Y/(M/P) = 2.8
- L5a quantity theory π = ΔM − ΔY = 10% · L5b r at Y=2600 is 6
- L6a trap limit k/h → 0 (LM horizontal) · L6b classical vertical LM at Y = 2000

### 4.3 Comparative Statics
- L1a r* = 8 · L1b Y* = 2800
- L2a fiscal r = 10 · L2b fiscal Y = 3000 · L2c monetary r = 6
- L3a monetary Y = 3000, ΔI = +50 · L3b accommodated (8, 3200) · L3c fiscal ΔC = +150
- L4a tax cut (8.6, 2860) · L4b monetary multiplier ΔY/ΔM = 1 · L4c balanced budget (8.5, 2850)
- L5a steep-IS (d=15) endpoint (10, 3000) · L5b flat-LM (h=150) endpoint (4, 3200)
- L6a policy-mix ΔM/P = −200 · L6b joint-solve formula r = (a_IS − a_LM)/(β+γ) = 8

### 4.4 Crowding-Out Priced
- L1a I falls 350→300 (ΔI = −50) · L1b promise = 400
- L2a actual ΔY = 200 · L2b gap = 200 · L2c gap = mult·ΔI = 4·50
- L3a accommodated ΔI = 0 · L3b fiscal ratio 2 · L3c accommodated ratio 4
- L4a trap: fiscal 400, monetary 0 · L4b classical: fiscal 0, monetary +400 · L4c ΔI = d·Δr = 25·2 = 50
- L5a accommodated Δr = 0 · L5b balanced-budget ΔY = 50
- L6a the triplet receipt (400, 200, 400) · L6b honesty formula actual = promise − mult·d·Δr

## Figure plans (4 body + 3 solution per lesson; vivid palette, no blue/indigo)

- 4.1: (1) IS schedule with the 5-table points; (2) the goods-market cross at r=8 inheriting ch.3's ladder; (3) the IS shift pair (3600→4000 intercept line for ΔG=+100); (4) the slope anatomy (mult·d = 4·25 = 100 decomposition). Solutions: the L3b tax-parallel, the L4b world-V2 flatter IS, the L5a proportional-tax IS.
- 4.2: (1) LM schedule with the 5-table points; (2) the money-market pair (two L(r) curves at Y=2400/3200 + the vertical M/P=1000); (3) the LM shift (M/P 1000→1200, intercept 2000→2400); (4) the slope anatomy k/h. Solutions: the L3a/b shift receipts, the M3 steeper LM, the trap/classical limit panel.
- 4.3: (1) the IS×LM cross at (8, 2800); (2) fiscal shift → (10, 3000); (3) monetary shift → (6, 3000); (4) the accommodation overlay → (8, 3200). Solutions: the tax-cut receipt, the steep-IS/flat-LM slope panel, the policy-mix M/P=800 panel.
- 4.4: (1) the triplet bar register (400/200/400); (2) the crowding-out wedge on the cross (2800→3000 vs the promised 3200); (3) the extreme-cases panel (horizontal vs vertical LM). Solutions: the ΔI=50 ladder, the balanced-budget receipt, the honesty-formula bridge.

## Format contract digest (binding on every seat)

- Export `export const lessonMacro4X: Lesson` in docs/research/macroeconomics-ch04-wip/part-macro4{A,B,C,D}.ts
  (4A=4.1, 4B=4.2, 4C=4.3, 4D=4.4); helper prefix `macro4X` only; import
  `import type { Lesson } from '../../../src/data/library/types'`; NO other exports.
- Blocks: para/heading/callout/terms/equation/derivation/example/figure/table/list/quiz/exercises/formula.
- Quiz: `kind: 'quiz', title: 'Self-check — …', items: [5 × { q, options:[5], answer: <pinned key index>, explain }]` — the key arrays above, EXACTLY.
- Exercises: `kind: 'exercises', title: 'Exercises — …', sets:` with level fields 'L1'..'L6' holding
  2/3/3/3/2/2 questions; every question `answer: '…'` + `solution: [Cengage steps array]` with a
  terminal `Hence …` line and `answer:` crisp; exam corner callouts label items exam-style.
- Word floor ≥ 6000 words/lesson (the honest count); concepts 5-8; objectives list; ≥ 4 body figures +
  ≥ 3 solution figures; every figure svg uses the vivid palette (#16a34a/#166534/#65a30d/#0d9488/#0f766e/
  #d97706/#ea580c/#dc2626/#fef3c7/#ffedd5/#fcd34d/#5eead4, white in filled bars; NEVER blue/indigo;
  never the retired hexes); SVG text plain (minus U+2212, no caret, no raw $, no TeX).
- Math in prose/result fields inside $...$ with DOUBLE-backslashed TeX in TS strings; derivation titles
  and step labels plain; KaTeX-escape hygiene: every TeX command double-backslashed, no lone backslash-letter.
- Superscript law: powers in plain text use Unicode superscripts (10⁻³, 2ⁿ), carets only inside $...$.
- Self-check the engine pieces as you go (compute every number with bun/node one-liners during drafting;
  the pin register is the final authority: docs/research/macroeconomics-ch04-wip/pin_check_macro4.py).

## ASSEMBLY CONTRACT (orchestrator, RUN 46)

assemble_macro4.py on the assemble_macro3.py pattern → ch-04.ts (palette deduped, helpers preserved,
terminator-safe STATUS splice, files TOUCHED); book.ts swap (planned ch.4 object → chapter4 import,
STATUS header refreshed to 18 written lessons in 4 chapters); scripts/verify-macro-ch04.ts on the
verify-macro-ch03.ts pattern (engines re-run, shipped == parts, the Z census: identities, word floors
≥6000/lesson, quiz keys pinned + pairwise distinct across the whole 18-key book, the 15-exercise census
2/3/3/3/2/2 ×4 with steps-array solutions, ≥4 body + ≥3 solution figures, prerequisites resolve to
WRITTEN lessons, global id uniqueness, vivid-palette + KaTeX hygiene). Gates: lint/tsc scoped, pack +4
EXACTLY, routes 200, svg audit 0, e2e-macro4.sh grid on the e2e-anat6 pattern, coverage/toc verifiers.
