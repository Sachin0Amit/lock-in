# SPEC-macro5A — lesson 5.1 "AD Assembled" (seat A, RUN 59 wave 1)

You are seat A of the four-seat swarm closing MACROECONOMICS chapter 5
"Aggregate Demand and Supply". Read `docs/research/macro-ch05-wip/SPEC-CORE.md`
FIRST — it carries every pinned number, the format contract, the ELI5 law and
the output contract. Everything you need lives in these two files. Work in
/home/z/my-project. Write code, not research.

## Outputs (exact)

1. `docs/research/macro-ch05-wip/part-macro5A.ts` — the lesson
2. `docs/research/macro-ch05-wip/v-macro5A.ts` — the engine

Save OFTEN: build the part in 4-5 stages (Write header+palette+helpers,
then Edit-append blocks in groups). A deadline death must still leave
staged remains. Engine AFTER the part body exists, then iterate both green.

## Identity (pinned)

- export `export const lessonMacro5A: Lesson` — NO other exports; helper
  prefix `macro5A` only (const macro5A, macro5AFONT, macro5ASvg, ...);
- import `import type { Lesson } from '../../../src/data/library/types'`;
- id `macro-ad-assembled`, number `'5.1'`, title `'AD Assembled'`;
- concepts (5-8): the aggregate demand curve, the Keynes effect, the
  chained IS-LM solve, the AD shift registers, the real-balance channel,
  the fiscal-vs-monetary shift anatomy;
- objectives (4-6 lines, "…you can…");
- prerequisites EXACTLY `['macro-isl-is-derived', 'macro-isl-lm-derived']`;
- quiz key `[2, 4, 1, 3, 0]`;
- sources: `['keynes-1936-general-theory', 'ncert-macro-xii-income-determination']`.

## The lesson (outline; every number from SPEC-CORE — no invention)

Opening: chapter 4 built two machines that shared one dial (r). Chapter 5
asks: what happens to the JOINT equilibrium when the price level P moves?
ELI5 opening scene: a lemonade stand's price tag and how much people buy —
then the honest macro version. Name-and-gloss: aggregate demand.

Sections:
1. "Why the Price Level Moves the LM Curve" — M/P = 1000/P; the LM curve
   Y = 2000/P + 100r at every P; at P = 1 it IS chapter 4's LM (the
   continuity receipt: the cross (8, 2800) is the P=1 point).
2. "The Chained Solve: One Curve from Two Markets" — derivation: substitute
   r = (3600 − Y)/100 into the LM equation → Y − 1800 = 1000/P →
   **AD: Y = 1800 + 1000/P**; r = 18 − 10/P; the inverse read
   P = 1000/(Y − 1800); asymptote 1800.
3. "Reading the AD Table" — table P = 0.625/0.8/1/1.25/2 →
   Y = 3400/3050/2800/2600/2300 and r = 2/5.5/8/10/13; why AD slopes down
   (three channels named: the Keynes effect, the real-balance/Pigou effect,
   the exchange-rate channel — the third named and parked honestly for the
   open-economy book).
4. "The Keynes-Effect Chain, Rung by Rung" — P 1 → 0.8: M/P 1000 → 1250,
   r 8 → 5.5, I 350 → 412.5, ΔI = +62.5, ΔY = 4 × 62.5 = 250 = 3050 − 2800;
   Figure 2 draws the chaining construction (two LM positions).
5. "Moving the Whole Curve: the Shift Registers" — fiscal ΔG = +100 →
   AD: Y = 2000 + 1000/P (+200 at EVERY P; promise 400, actual 200 — the
   ch.4 triplet carry); monetary ΔM = +250 → AD: Y = 1800 + 1250/P (+250 at
   P=1, +312.5 at P=0.8); dY/dM = 1 at P=1; the shift-comparison table.
6. "The exam corner" + formulas + terms + closing orientation (lesson 5.2
   will meet the supply side).

Callout tones: definition (AD), insight (why three channels), warn (the
two classic slips: reading AD as a market demand curve; forgetting the
crowding-out haircut on the fiscal shift), exam (CUET/UGC-NET/IES/A-Level).

## Quiz (5 items, key [2,4,1,3,0] — EXACTLY)

Cover: AD(1)=2800 read; the asymptote 1800; the fiscal shift size 200
(actual, promise 400); the inverse read P at Y=2600 → 1.25; the Keynes
chain arithmetic. 5 options each, explains that teach each wrong option.

## Exercises — 15, L1..L6 = 2/3/3/3/2/2 (answers PINNED in SPEC-CORE)

Use the census verbatim (L1a..L6b). Cengage steps arrays; terminal Hence;
solution figures on the Keynes-chain ladder, the inverse-read hyperbola and
the shift-comparison bars (2 questions max may carry figures).

## Engine (v-macro5A.ts)

ENGINE section recomputes from primitives: multiplier 4; the chained solve;
AD at the five P rows; r at the five rows; the inverse read at 2600/2300;
the asymptote; the Keynes chain every rung; both shift registers; dY/dM = 1.
PIN section audits the part: identity, prereqs exact, block census
(terms/derivation/formula/example/table >= 1 each; callout tones
definition+insight+warn+exam), 4 body figures "Figure N · " with
aria-labels, quiz key EXACTLY [2,4,1,3,0] with 5 × 5 options + explains,
the 15-exercise census 2/3/3/3/2/2 with steps-array solutions ending in
Hence, >= 3 solution figures, word floor >= 6000, svg hygiene (plain text,
U+2212, no caret, fonts >= 10.5, strokes >= 1.2), palette hexes legal.
GREEN = `ENGINE: N PASS / 0 FAIL`, N >= 55, exit(1) on any fail.
