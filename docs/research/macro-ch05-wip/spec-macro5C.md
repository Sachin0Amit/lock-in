# SPEC-macro5C — lesson 5.3 "The Phillips Arithmetic" (seat C, RUN 59 wave 1)

You are seat C of the four-seat swarm closing MACROECONOMICS chapter 5
"Aggregate Demand and Supply". Read `docs/research/macro-ch05-wip/SPEC-CORE.md`
FIRST — it carries every pinned number, the format contract, the ELI5 law and
the output contract. Work in /home/z/my-project. Write code, not research.

## Outputs (exact)

1. `docs/research/macro-ch05-wip/part-macro5C.ts` — the lesson
2. `docs/research/macro-ch05-wip/v-macro5C.ts` — the engine

Save OFTEN: staged remains must survive a deadline death (Write the
header+palette+helpers first, then Edit-append blocks in groups).

## Identity (pinned)

- export `export const lessonMacro5C: Lesson` — NO other exports; helper
  prefix `macro5C` only;
- id `macro-phillips-arithmetic`, number `'5.3'`, title `'The Phillips Arithmetic'`;
- concepts (5-8): the Phillips curve, the expectations-augmented register,
  the NAIRU, the supply shock, the adaptive ladder, the long-run vertical;
- prerequisites EXACTLY `['macro-as-register']`;
- quiz key `[4, 2, 0, 3, 1]`;
- sources: `['phillips-1958-economica', 'friedman-1968-aea', 'ncert-macro-income-determination']`
  (the first two keys are added to SOURCE_LOG.md by the orchestrator this fire;
  the ncert key exists).

## The lesson (outline; every number from SPEC-CORE — no invention)

Opening: lesson 5.2 ended with a gap — 250 of idle capacity. Gaps have a
price: they show up as unemployed workers and surprised inflation. ELI5
scene: a seesaw where one side going up (prices) forces the other side
(short-run only!) to go down (joblessness) — and the trick is that the
seesaw itself drifts once people catch on.

Sections:
1. "The Original Seesaw" — Phillips 1958: UK wage inflation vs
   unemployment 1861-1957 (the honesty anchor: WAGE inflation, not prices);
   Samuelson-Solow carried it to US prices in 1960 (named, no invented
   numbers); the linear world: π = πᵉ − β(u − u_N) with β = 2, u_N = 5,
   πᵉ = 6.
2. "Reading SRPC₀" — π = 16 − 2u; the table u = 2/3/4/5/6/7 →
   π = 12/10/8/6/4/2; the surprise term −β(u − u_N) = −2(u − 5); the
   NAIRU name-and-gloss (at u = 5 expectations are validated: π = πᵉ = 6).
3. "The Menu Moves: Expectations" — πᵉ 6 → 10: SRPC₁ = 20 − 2u (at u=5,
   π=10); the Friedman-Phelps critique named (no long-run menu; the
   natural-rate hypothesis); Figure 2 draws the shift.
4. "The Shock Menu" — ν = +2: π = 18 − 2u (at u=5, π=8); the stagflation
   marker (6, 6): higher inflation AND higher unemployment together — the
   1970s named honestly as the episode that broke the simple menu.
5. "The Adaptive Ladder" — πᵉ = last year's π; holding u at 6: π 6 → 4 →
   2 → 0 (three years, 2 points per year); the LRPC vertical at u = 5;
   Figure 4 draws the ladder against the vertical.
6. "The exam corner" + formulas + terms + closing orientation (5.4 prices
   the ladder's cost: the sacrifice ratio).

Callout tones: definition (Phillips curve / NAIRU), historical (Phillips
1958 + Samuelson-Solow 1960 + Friedman 1968, honest labels), warn (the
classic slips: calling the SRPC a policy menu forever; forgetting the
shock term), insight (why expectations move the whole curve).

## Quiz (5 items, key [4,2,0,3,1] — EXACTLY)

Cover: π at the NAIRU; the SRPC₀ slope; the expectations shift size; the
stagflation marker read; the ladder's per-year shave. 5 options each,
explains that teach each wrong option.

## Exercises — 15, L1..L6 = 2/3/3/3/2/2 (answers PINNED in SPEC-CORE)

Use the census verbatim (L1a..L6b). Cengage steps arrays; terminal Hence;
solution figures on the ladder steps, the surprise arithmetic and the
sacrifice teaser (2 questions max may carry figures).

## Engine (v-macro5C.ts)

ENGINE section recomputes from primitives: SRPC₀ at the six u rows; the
slope; the surprise term at u=3; the expectations shift; the shock curve;
the stagflation marker; the adaptive ladder (three years, ratio 3/6 = 0.5);
the LRPC claim. PIN section audits the part: identity, prereqs exact, block
census (terms/derivation/formula/example/table >= 1 each; callout tones
definition+historical+warn+insight), 4 body figures "Figure N · " with
aria-labels, quiz key EXACTLY [4,2,0,3,1] with 5 × 5 options + explains,
the 15-exercise census 2/3/3/3/2/2 with steps-array solutions ending in
Hence, >= 3 solution figures, word floor >= 6000, svg hygiene (plain text,
U+2212, no caret, fonts >= 10.5, strokes >= 1.2), palette legal.
GREEN = `ENGINE: N PASS / 0 FAIL`, N >= 55, exit(1) on any fail.
