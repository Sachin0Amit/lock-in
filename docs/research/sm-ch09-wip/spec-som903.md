# SPEC som903 — 9.3 "Castigliano's Theorem"
ENG RUN 33, strength-of-materials ch.9 (the FINAL chapter of the book). ONE
seat of a four-seat swarm; write ONE file:
`/home/z/my-project/lock-in/docs/research/sm-ch09-wip/part-som903.ts`
(Typescript, compile-clean against `src/data/library/types.ts`), then report
the file path + a content summary. Hard window: write EARLY, stage in order;
the file must ALWAYS parse (the STAGED SEATS law).

## THE MODULE CONTRACT (verbatim pattern from the banked ch.8 seats)
```ts
import type { Block, Lesson } from '../../../src/data/library/types'
```
Helper FAMILY (seat-only names, family somR): palette const
`c903 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }`, font `f903 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`, seat-prefixed helpers `somRSvg/somRTxt/somRLine/somRRect/somRCirc/somRDot/somRPoly/somRArrow/somRBadge/somRPill/somRHalo` — copy the EXACT helper bodies from the banked pattern (Svg viewBox + role/aria; Txt anchor middle weight 600; Arrow polygon head; Badge r 11 panel + 10.5 dark digit; Pill width computed `Math.ceil(s.length*size*0.62+24)`; Halo paint-order white plate + dark ink). SIX body-figure builders `somRF1()..somRF6()`. Export:
```ts
export const lessonSom903: Lesson = { id: 'som-castiglianos-theorem', number: '9.3', title: 'Castigliano\u2019s Theorem', concepts: [7-9 chips], objectives: [4], prerequisites: ['som-indeterminate-superposition'], sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'nptel-iitkgp-som'], blocks: [...] }
```
BLOCK BUDGET: >= 4 heading, >= 19 para, 6 figure, 1 example (8 steps +
answer), 1 exercises (12, L1-L6 spread 3/3/2/2/1/1, >= 2 with solution
figures), 1 quiz (5 items, seated key). countLessonWords floor 6,000.

## THE LESSON'S TEACHING ARC
The energy road to deflection. Strain energy stored in a bent member
$U = \int M^2/(2EI)\,dx$ (the area-energy identity on the M diagram);
Castigliano's second theorem $\delta = \partial U/\partial P$ for loads and
$\theta = \partial U/\partial M_0$ for couples — the derivative of the
stored energy with respect to a force is the displacement at that force in
its own direction. The dummy-load artifice: a displacement where NO load
acts is priced by applying a dummy Q there and differentiating before
letting Q vanish. THE PROOF OF CRAFT: the carried four-point specimen —
ch.8 priced its deflections by FOUR roads (double integration, Macaulay,
moment-area, superposition); Castigliano is the FIFTH road and it must land
on the SAME anchors. Then the axial-member trivial road (delta = PL/AE)
and the honest limits (linear-elastic, small-deflection, one theorem per
load-family). The indeterminate use NAMED (NPTEL lecs 42-43's register)
as the forward pointer.

## THE PINNED NUMBERS (engine scripts/pin_check_sm9.py 43/43 GREEN —
quote EXACTLY; these ARE the lesson's spine)
- The carried specimen (chs 5-8): SS L 6 m, two 6 kN loads at x 2 and 4,
  R_A = R_B = 6 kN, M = 6x | 12 | 6(6-x) kN·m, EI = 16,000 kN·m².
- U = integral M²/(2EI) dx = 20P²/(3EI) EXACT (two roads: symbolic vs
  midpoint numerics identical); at P = 6 kN: U = 0.015 kN·m = 15 J EXACT.
- delta_load = dU/dP = 20P/(3EI) = 2.5 mm at BOTH load points
  (the ch.8 anchor EI v(2) = -40 kN·m³ -> 40/16,000 x 1000 = 2.5 mm).
- The dummy-load midspan road: with dummy Q at x = 3,
  delta_mid = dU/dQ|_Q->0 = 23P/(3EI) = 2.875 mm (ch.8's EI v(3) = -46
  anchor; the unit-load integral road identical to 1e-4).
- The dummy-COUPLE slope road: with dummy couple M0 at A (its unit field
  m1(x) = 1 - x/6, zero at B), theta_A = dU/dM0|_0 = 4P/EI = 1.5e-3 rad
  (ch.8's EI v'(0) = -24 anchor; the integral road identical).
- The axial trivial road: delta = PL/(AE) = 0.8333333 mm at P = 1,000 kN
  on the WS2 bar (A 24,000 mm², L 4 m, E 200 GPa).
- The three-roads deck: 2.5 / 2.875 / 1.5e-3 — THREE ch.8 anchors landed
  by the FIFTH road.
- The U-ladder on the three spans (for the figure): span-wise integrals
  [0,2]: P²x²/(2EI) -> 4P/3; [2,4]: 4P²/(2EI) -> 8P... quoted in the
  example as the region ladder: total (16/3 + 8)/... the engine's closed
  form 20P²/(3EI) is the contract; the span shares are U_ends = 8P²/(3EI)
  each x... quote ONLY the total and the two dU/dP reads plus the region
  ladder M-forms; do not invent intermediate totals.

## FIGURE PLAN (6 body figures, seat helpers, no overlap, DLD palette)
- somRF1 DECK: energy as area — the M diagram of the carried specimen with
  the M²/2EI area shading, the U = 15 J read.
- somRF2 DECK: the theorem stated — deck A a member with force P and the
  displacement delta it produces, deck B the dU/dP identity (KaTeX beside,
  no raster), deck C the couple form theta = dU/dM0.
- somRF3 DECK: the dummy-load artifice — the real loads + the dummy Q at
  midspan drawn dashed, the differentiate-then-vanish sequence.
- somRF4 DECK: the fifth-road verdict — the three anchors (2.5 mm load
  points, 2.875 mm midspan, 1.5e-3 rad slope) as badge ledger against the
  ch.8 pinned values, ALL EQUAL pills.
- somRF5 DECK: the region ladder — the three spans' M-forms and their
  energy contributions feeding the 20P²/(3EI) closed form.
- somRF6 DECK: the family of uses — axial PL/AE (0.8333 mm read), truss
  member named, the indeterminate forward pointer (named, not priced).
Solution figures (>= 2): S1 the dummy-Q superposition sketch for the
midspan exercise; S2 the axial-bar PL/AE bar with the exercise's numbers.

## THE EXERCISE ROSTER (12, L1-L6 3/3/2/2/1/1; every answer rides the
pins) — sketch: L1 x3 (energy/theorem concept reads); L2 x3 (U and
delta_load computations on the carried specimen: 15 J; 2.5 mm; the 20P²/
(3EI) scaling at 2P = 12 kN -> U x 4 = 60 J, delta x 2 = 5 mm — engine
laws: U ~ P², delta ~ P); L3 x2 (the dummy-load midspan 2.875 mm; the
dummy-couple slope 1.5e-3); L4 x2 (the axial road 0.8333333 mm at 1,000
kN; the unit conversion chain); L5 x1 (the three-roads consistency
synthesis); L6 x1 (the limits/indeterminate forward read).

## THE QUIZ (5 items, seated key [3,4,1,0,0] EXACTLY — answer indices
3, 4, 1, 0, 0 in order). Every distractor a real misconception (U ~ P not
P²; differentiating AFTER vanishing the dummy; the load-point vs midspan
confusion; the couple-vs-force derivative swap); explains >= 60 chars.
Suggested skeletons: (1) what dU/dP gives [idx 3]; (2) the U scaling law
[idx 4]; (3) the dummy-load rule [idx 1]; (4) the midspan read [idx 0];
(5) the axial road [idx 0].

## LAWS (absolute)
- CARET LAW: no ASCII ^; Unicode superscripts (kN·m², mm³, P²) or $...$
  KaTeX; SVG text likewise.
- SVG-TEXT ESCAPING for & and <.
- AMENDMENT-16: badges >= 10.5 dark-on-light; pill width computed; Halo
  the only sanctioned halo; no white-on-white self-halo.
- DLD PALETTE ONLY (c903); no retired hexes; no lone backslashes; no
  undefined/NaN literals.
- STUDY-NEVER-REPRODUCE: all our own; NPTEL lecs 39-43 (strain energy,
  Castigliano incl. indeterminate), Beer 7e ch.11 arc, Gere 9e ch.11-12
  arc — concepts only, never text.
- Word floor 6,000; figures 6 body + 2 solution; prereq
  `som-indeterminate-superposition`; id `som-castiglianos-theorem`.
- Every figure prose-referenced; captions accurate.
