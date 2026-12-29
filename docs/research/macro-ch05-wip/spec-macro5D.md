# SPEC-macro5D — lesson 5.4 "The Sacrifice Ratio" (seat D, RUN 59 wave 1)

You are seat D of the four-seat swarm closing MACROECONOMICS chapter 5
"Aggregate Demand and Supply". Read `docs/research/macro-ch05-wip/SPEC-CORE.md`
FIRST — it carries every pinned number, the format contract, the ELI5 law and
the output contract. Work in /home/z/my-project. Write code, not research.

## Outputs (exact)

1. `docs/research/macro-ch05-wip/part-macro5D.ts` — the lesson
2. `docs/research/macro-ch05-wip/v-macro5D.ts` — the engine

Save OFTEN: staged remains must survive a deadline death (Write the
header+palette+helpers first, then Edit-append blocks in groups).

## Identity (pinned)

- export `export const lessonMacro5D: Lesson` — NO other exports; helper
  prefix `macro5D` only;
- id `macro-sacrifice-ratio`, number `'5.4'`, title `'The Sacrifice Ratio'`;
- concepts (5-8): the sacrifice ratio, the adaptive ladder's price tag,
  cold turkey vs gradualism, path independence, the credibility dividend,
  the overshoot hazard;
- prerequisites EXACTLY `['macro-phillips-arithmetic']`;
- quiz key `[1, 0, 3, 4, 2]`;
- sources: `['friedman-1968-aea', 'ncert-macro-income-determination']`
  (the first key is added to SOURCE_LOG.md by the orchestrator this fire;
  the ncert key exists).

## The lesson (outline; every number from SPEC-CORE — no invention)

Opening: disinflation is not free. The ladder from 5.3 (each year above the
NAIRU shaves 2 points of inflation) has a price tag, and the price tag has
a NAME. ELI5 scene: saving pocket money by skipping treats — the skipped
treats are the sacrifice; some plans skip one big treat, others many small
ones; the total can come out the same.

Sections:
1. "Naming the Price Tag" — definition: SR = cumulative unemployment-gap
   point-years ÷ total disinflation (Δπ points); the units honesty
   (point-years); Figure 1 draws the register (gap bar over Δπ bar).
2. "The Pinned World" — π₀ = 8, π_T = 4, β = 2, u_N = 5: total cost
   (8 − 4)/2 = 2 point-years; SR = 2/4 = 0.5.
3. "Cold Turkey vs Gradualism" — cold turkey: u = 7, one year, gap 2,
   π lands 4 at once; gradual: u = 6, two years, gaps 1+1, π 8 → 6 → 4;
   PATH INDEPENDENCE: both cost exactly 2 point-years, SR = 0.5 either
   way — the theorem (linear PC + adaptive expectations: SR = 1/β);
   what differs is TIMING (front-loaded vs spread), Figure 2 draws both
   profiles.
4. "The Credibility Dividend" — if the announcement is believed, πᵉ drops
   to 4 at once: π = 4 − 2(u − 5): at u = 5, π = 4 with zero gap — SR = 0;
   the bound 0 ≤ SR ≤ 1/β; why central banks court credibility (named
   honestly: the argument, not a promise).
5. "The Hazards" — the overshoot: cold turkey at u = 9 lands π = 0 (below
   the 4 target — overkill); the reverse-engineering bridge: from an
   observed register (gap 6, Δπ 4) recover SR = 1.5; Figure 4's honesty:
   the Volcker register (US CPI 13.5% in 1980 → 3.2% in 1983, unemployment
   peak 10.8% in December 1982) with the sacrifice-ratio ESTIMATES near
   2-3 in the literature — labelled ESTIMATES, never presented as pins.
6. "The exam corner" + formulas + terms + chapter closing orientation
   (the AD-AS register now runs both blades: demand assembled, supply
   graded, inflation priced, disinflation costed).

Callout tones: definition (sacrifice ratio), theorem (path independence /
SR = 1/β), warn (the overshoot hazard; estimates are not pins), insight
(the credibility dividend).

## Quiz (5 items, key [1,0,3,4,2] — EXACTLY)

Cover: the SR definition; SR = 1/β; the cold-turkey gap; the credibility
SR = 0; the reverse-engineering 6/4 = 1.5. 5 options each, explains that
teach each wrong option.

## Exercises — 15, L1..L6 = 2/3/3/3/2/2 (answers PINNED in SPEC-CORE)

Use the census verbatim (L1a..L6b). Cengage steps arrays; terminal Hence;
solution figures on the ladder arithmetic, the overshoot hazard and the
reverse-engineering bridge (2 questions max may carry figures).

## Engine (v-macro5D.ts)

ENGINE section recomputes from primitives: the definition arithmetic;
SR = 1/β; the total cost 2; the cold-turkey receipt (gap 2, π lands 4);
the gradual receipt (8 → 6 → 4, gaps 1+1); path independence; the
credibility receipt (SR = 0); the overshoot (u=9 → π=0); the
reverse-engineering 6/4 = 1.5; the Volcker Δπ = 10.3. PIN section audits
the part: identity, prereqs exact, block census (terms/derivation/
formula/example/table >= 1 each; callout tones definition+theorem+warn+
insight), 4 body figures "Figure N · " with aria-labels, quiz key EXACTLY
[1,0,3,4,2] with 5 × 5 options + explains, the 15-exercise census
2/3/3/3/2/2 with steps-array solutions ending in Hence, >= 3 solution
figures, word floor >= 6000, svg hygiene (plain text, U+2212, no caret,
fonts >= 10.5, strokes >= 1.2), palette legal.
GREEN = `ENGINE: N PASS / 0 FAIL`, N >= 55, exit(1) on any fail.
