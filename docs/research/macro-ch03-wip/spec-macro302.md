# SPEC seat 33-b — lesson 3.2 "The Multiplier Geometry"
Part: docs/research/macro-ch03-wip/part-macro302.ts | Engine: v-macro302.ts
Palette prefix macro3B. Export `lessonMacro302`.

- id: `macro-kc-multiplier-geometry` | number: `3.2` | title: `The Multiplier Geometry`
- prerequisites: `['macro-kc-mpc-ledger']`
- sources: `['ncert-macro-income-determination', 'mankiw-macro-arc']`
- quiz key (EXACT): `answer` = [3,3,3,4,2]

World W: C = 120 + 0.75Y, I = 150 → Y* = 1080; ΔI = +60 → I = 210 →
Y₁ = 1320; k = 4.

PINNED NUMBERS (engine recomputes from primitives):
- Y* = (120+150)/0.25 = 1080; Y₁ = (120+210)/0.25 = 1320; ΔY = 240 = k·ΔI = 4×60.
- Round-by-round rounds: 60, 45, 33.75, 25.3125, 18.984375, 14.23828125;
  partial sums 60, 105, 138.75, 164.0625, 183.046875, 197.28515625 → ∞ 240.
- k ladder: MPC 0.5 → 2; 0.6 → 2.5; 0.75 → 4; 0.8 → 5; 0.9 → 10
  (k = 1/(1−MPC) = 1/MPS).
- The AE shift is PARALLEL: intercept +60 (a+I 270→330), slope unchanged 0.75.
- Named NCERT cross-check (cited, never reproduced): NCERT's own pair
  C = 40 + 0.8Y with I = 10 → Y* = 250, then I = 20 → 300 (k = 5, ΔY = 50).

OUTLINE (headings):
1. One injection, many rounds (why ΔY > ΔI — the consumption propagation;
   the spent-and-re-earned chain on world W).
2. The rounds table and the geometric series (the 6-round table above; the
   infinite sum Σ ΔI·bⁿ = ΔI/(1−b) = 240 derivation; the remainder after
   round 6 = 42.71484375 → engine-checks it).
3. The multiplier defined (k = 1/(1−MPC) = 1/MPS derivation; the ladder;
   why a bigger MPC stretches the chain).
4. The cross geometry of the shift (parallel upward AE shift; E → E′; the
   excess-demand wedge at the old Y* = 1080 read honestly: AD(1080) = 1140,
   excess 60 — engine-checks).
5. The exam corner (UGC-NET unit 2's multiplier register; CBSE ΔY-numericals;
   the NCERT named pair as the honest cross-check; IES paper 1).

BLOCK CONTRACT: 4 body figures + table (rounds) + >= 1 derivation
(k = 1/(1−b)) + >= 1 terms + >= 1 formula + >= 1 example + callouts
(definition + theorem + exam + insight); >= 6 solution figures. Word floor
6000, aim 6,300–7,000.

FIGURE PLAN (SVG, palette macro3B only):
- F1 the cross shift: AE₀ line (intercept 270) vs AE₁ line (intercept 330),
  E at (1080,1080), E′ at (1320,1320), the +60 wedge at Y = 1080.
- F2 the rounds bars: 60/45/33.75/25.31/18.98/14.24 decaying bars + the
  240 limit line.
- F3 the partial-sums staircase to 240 (60/105/138.75/164.06/183.05/197.29).
- F4 the k-vs-MPC curve through (0.5,2) (0.6,2.5) (0.75,4) (0.8,5) (0.9,10).
- Solution figures: the E→E′ read; the wedge zoom at 1080.

15 EXERCISES L1..L6 = 2/3/3/3/2/2: worlds W plus variant V2 (a=90, b=0.8,
I=110 → Y* 1000; +50 → 1250, k=5, rounds 50/40/32). L6 = the geometric-sum
proof + a rounds-reconstruction question.
