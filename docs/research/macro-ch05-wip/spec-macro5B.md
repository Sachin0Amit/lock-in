# SPEC-macro5B — lesson 5.2 "The AS Register" (seat B, RUN 59 wave 1)

You are seat B of the four-seat swarm closing MACROECONOMICS chapter 5
"Aggregate Demand and Supply". Read `docs/research/macro-ch05-wip/SPEC-CORE.md`
FIRST — it carries every pinned number, the format contract, the ELI5 law and
the output contract. Work in /home/z/my-project. Write code, not research.

## Outputs (exact)

1. `docs/research/macro-ch05-wip/part-macro5B.ts` — the lesson
2. `docs/research/macro-ch05-wip/v-macro5B.ts` — the engine

Save OFTEN: staged remains must survive a deadline death (Write the
header+palette+helpers first, then Edit-append blocks in groups).

## Identity (pinned)

- export `export const lessonMacro5B: Lesson` — NO other exports; helper
  prefix `macro5B` only;
- id `macro-as-register`, number `'5.2'`, title `'The AS Register'`;
- concepts (5-8): the aggregate supply register, the sticky-price wedge,
  the short-run equilibrium, the classical vertical, the recessionary gap,
  monetary neutrality, the two-regime honesty;
- prerequisites EXACTLY `['macro-ad-assembled']`;
- quiz key `[3, 1, 4, 2, 0]`;
- sources: `['keynes-1936-general-theory', 'ncert-macro-xii-income-determination']`.

## The lesson (outline; every number from SPEC-CORE — no invention)

Opening: demand alone cannot set a price. The supply side is the second
blade of the scissors. ELI5 scene: a bakery that keeps its price stickers
fixed for a year (contracts) even when the queue grows.

Sections:
1. "Three Supply Stories, One Economy" — the Keynesian horizontal
   (P = 1 floor: slack economy, output expands at a fixed price), the
   classical vertical (Y_FE = 3050: full employment, no long-run output
   gift), the modern expectations-graded SRAS (upward: sticky input prices
   and wage contracts make the wedge dP/dY = 1/1600).
2. "The Expectations-Graded SRAS" — P = 1 + (Y − 2800)/1600; the table
   Y = 2000/2400/2800/3200/3600 → P = 0.5/0.75/1.0/1.25/1.5; the slope
   anatomy (why up: contracts, menu costs, the price-wage wedge);
   the expectations shift Pᵉ 1 → 1.25 lifts SRAS +0.25 at every Y.
3. "The Short-Run Equilibrium" — AD × SRAS at (2800, 1): the SAME point the
   Keynesian floor gives; the honest reading (the short-run equilibrium
   sits on both).
4. "The Long Run and the Gap" — classical vertical Y_FE = 3050 crossing AD
   at (3050, 0.8); the recessionary gap 250; the classical closure slide
   (2800, 1) → (3050, 0.8) with P falling 20%; Figure 3 draws both
   equilibria + the gap bar.
5. "The Two-Regime Honesty" — same ΔM = +250: the Keynesian receipt
   (Y 2800 → 3050 at the fixed floor P=1; ΔP = 0) vs the classical receipt
   (P_FE 0.8 → 1.0 via P_FE = M/1250; Y fixed) — the neutrality theorem
   exact (M +25% → P_FE +25%); Figure 4 draws the panel.
6. "The exam corner" + formulas + terms + closing orientation (5.3 turns
   the gap into unemployment and inflation arithmetic).

Callout tones: definition (AS register / SRAS), insight (why three regimes
coexist), warn (the classic slip: reading the vertical AS as a supply curve
in the micro sense; confusing a shift of AD along SRAS with a shift of
SRAS), exam (UGC-NET asks the three ranges by name).

## Quiz (5 items, key [3,1,4,2,0] — EXACTLY)

Cover: SRAS(2800) read; the slope 1/1600; the classical crossing P at
Y_FE; the gap 250; the neutrality receipt (M +25% → P_FE +25%). 5 options
each, explains that teach each wrong option.

## Exercises — 15, L1..L6 = 2/3/3/3/2/2 (answers PINNED in SPEC-CORE)

Use the census verbatim (L1a..L6b). Cengage steps arrays; terminal Hence;
solution figures on the closure slide, the expectations shift and the
two-regime receipt bars (2 questions max may carry figures).

## Engine (v-macro5B.ts)

ENGINE section recomputes from primitives: the SRAS line at the five rows;
the slope; the expectations lift; the crossings (2800,1), (3050,0.8);
the gap; the closure slide P 1 → 0.8; the Keynesian receipt (+250 at
P=1); the classical receipt (P_FE 0.8 → 1.0) and the neutrality identity.
PIN section audits the part: identity, prereqs exact, block census,
4 body figures with "Figure N · " captions + aria-labels, quiz key EXACTLY
[3,1,4,2,0] with 5 × 5 options + explains, the 15-exercise census
2/3/3/3/2/2 with steps-array solutions ending in Hence, >= 3 solution
figures, word floor >= 6000, svg hygiene (plain text, U+2212, no caret,
fonts >= 10.5, strokes >= 1.2), palette hexes legal.
GREEN = `ENGINE: N PASS / 0 FAIL`, N >= 55, exit(1) on any fail.
