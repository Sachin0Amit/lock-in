# SPEC seat 33-e — lesson 3.5 "The Determination of Income and Employment"
Part: docs/research/macro-ch03-wip/part-macro305.ts | Engine: v-macro305.ts
Palette prefix macro3E. Export `lessonMacro305`.

- id: `macro-kc-income-employment` | number: `3.5` | title: `The Determination of Income and Employment`
- prerequisites: `['macro-kc-s-i-balance']`
- sources: `['ncert-macro-income-determination', 'mankiw-macro-arc']`
- quiz key (EXACT): `answer` = [2,3,2,0,2]

World W: C = 120 + 0.75Y, I = 150, full-employment output Y_f = 1200.
Equilibrium Y* = 1080 < Y_f.

PINNED NUMBERS (engine recomputes from primitives):
- Equilibrium: Y* = (120+150)/0.25 = 1080 (below full employment — the
  Keynesian boundary case; involuntary unemployment exists AT equilibrium).
- AD(Y_f) = 120 + 0.75×1200 + 150 = 1170 < 1200: the DEFLECTIONARY
  (recessionary) gap = 1200 − 1170 = 30 (the vertical AD shortfall measured
  AT Y_f); the income shortfall = Y_f − Y* = 120 = k×30 = 4×30 (the two
  measures tie by the multiplier).
- Closure: ΔI = +30 → Y = (120+180)/0.25 = 1200 exactly (engine-checks).
- Inventory arrows (consistent with 3.4): AD(1000) = 1020 → +20 excess →
  inventories −20 → expansion; AD(1200) = 1170 → −30 shortfall →
  inventories +30 → contraction.
- Inflationary case: I = 270 → Y = (120+270)/0.25 = 1560 > Y_f = 1200;
  AD(Y_f) = 120+900+270 = 1290 → the INFLATIONARY gap = 90; the overshoot
  = 360 = k×90; closure ΔI = −90 → (120+180)/0.25 = 1200.
- The fixed-price + excess-capacity assumption named as the model's
  boundary; classical vs Keynesian named honestly; the gap pair as the
  policy register.

OUTLINE (headings):
1. The full determination story (the cross assembled: AD = C + I; the 45°
   line; E at 1080; why the economy rests there — the inventory mechanism).
2. Equilibrium BELOW full employment (Y* = 1080 vs Y_f = 1200; the
   deflationary gap 30 at Y_f; the income shortfall 120 = 4×30; the
   involuntary-unemployment register).
3. Closing the gap (the ΔI = +30 closure landing exactly on 1200; the
   policy lever named; the multiplier as the gap bridge).
4. The inflationary mirror (I = 270 → 1560; the gap 90 at Y_f; the
   overshoot 360; the ΔI = −90 closure; the fixed-price boundary honest).
5. The exam corner (CBSE gap numericals — the most-asked shape; CUET;
   UGC-NET unit 2's determination-of-output register; IES paper 1; the
   classical-vs-Keynesian one-paragraph verdict).

BLOCK CONTRACT: 4-5 body figures + table (the gap pair census: deflationary
30/120 vs inflationary 90/360) + >= 1 derivation (the gap identity
Y_f − AD(Y_f) and ΔY = k × gap) + >= 1 terms + >= 1 formula + >= 2 examples
(one per gap) + callouts (warn + definition + exam + insight); >= 6
solution figures. Word floor 6000, aim 6,300–7,200.

FIGURE PLAN (SVG, palette macro3E only):
- F1 the full cross with E at (1080,1080), Y_f = 1200 dashed vertical, the
  AD(1200) = 1170 dot and the 30-unit deflationary wedge shaded.
- F2 the closure shift: AE shifts +30, E lands on (1200,1200) exactly.
- F3 the inflationary mirror: I = 270 line, E′ at (1560,1560), the 90-unit
  excess wedge at Y_f shaded in warn red tint.
- F4 the inventory arrows at 1000 (+20 demand, stocks fall) and 1200
  (−30 demand, stocks rise) — the adjustment mechanism.
- F5 the gap-pair ledger bars: 30/120 vs 90/360 (AD gap vs income gap) on
  one scale.
- Solution figures: the gap read at Y_f; the closure landing.

15 EXERCISES L1..L6 = 2/3/3/3/2/2: worlds W plus variants V5 (a=100, b=0.8,
I=140 → Y* 1200; Y_f = 1500; AD(Y_f) = 1440; gap 60; income 300 = 5×60;
closure +60) and V6 (I = 260 → Y 1800; AD(Y_f) = 1560; excess 60;
overshoot 300; closure −60). L6 = the gap-identity proof + a policy-mix
essay (fiscal lever named, not pinned to real events).
