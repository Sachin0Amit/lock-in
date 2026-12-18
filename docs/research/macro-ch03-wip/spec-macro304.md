# SPEC seat 33-d — lesson 3.4 "S and I Balance"
Part: docs/research/macro-ch03-wip/part-macro304.ts | Engine: v-macro304.ts
Palette prefix macro3D. Export `lessonMacro304`.

- id: `macro-kc-s-i-balance` | number: `3.4` | title: `S and I Balance`
- prerequisites: `['macro-kc-thrift-paradox']`
- sources: `['ncert-macro-income-determination', 'mankiw-macro-arc']`
- quiz key (EXACT): `answer` = [1,2,1,2,4]

World W: S = −120 + 0.25Y (saving function), I = 150 planned and autonomous.

PINNED NUMBERS (engine recomputes from primitives):
- Equilibrium via S = I: −120 + 0.25Y = 150 → Y* = 1080 (the SAME economy as
  3.3's start — the lesson re-derives the cross from the saving side).
- At Y = 1000: planned S = 130, planned I = 150 → ex-ante S falls short by
  20 → unplanned inventory DEcumulation of 20 → output expands.
- At Y = 1200: planned S = 180, planned I = 150 → planned S exceeds I by 30
  → unplanned inventory ACCUMULATION of 30 → output contracts.
- Investment variant: I = 190 → −120 + 0.25Y = 190 → Y = 1240; ΔY = 160
  = 4×40 (the multiplier read from the saving side).
- Leakage-injection census: in the two-sector loop, S is the ONLY leakage,
  I the ONLY injection; equilibrium ⟺ leakage = injection.
- Ex-post vs ex-ante: realized S ≡ realized I ALWAYS (the accounting
  identity, unintended inventory investment closing the gap); PLANNED
  S = PLANNED I only at equilibrium (the behavioral condition).

OUTLINE (headings):
1. The saving side of the cross (the saving function derived from
   C = 120+0.75Y: S = Y − C = −120 + 0.25Y; slope = MPS).
2. The equilibrium condition S = I (the crossing at 1080; why BELOW it
   saving falls short and output expands, ABOVE it saving overshoots and
   output contracts — the two-gap census).
3. Unplanned investment closes every gap (the ex-post identity; at 1000
   inventories fall 20, at 1200 they pile up 30; the engine ties both to
   the planned gap).
4. A shift read from the saving side (I 150 → 190: the flat injection line
   rises, the crossing slides to 1240, ΔY = 160 = k×40 — the multiplier
   re-derived without the consumption schedule).
5. The exam corner (CBSE S=I numericals; UGC-NET unit 2; CUET; the
   identity-vs-equilibrium distinction drilled).

BLOCK CONTRACT: 4 body figures + table (the two-gap census at 1000/1080/1200)
+ >= 1 derivation (S = I ⟺ the cross equilibrium) + >= 1 terms + >= 1
formula + >= 1 example + callouts (definition + warn + insight + exam);
>= 6 solution figures. Word floor 6000, aim 6,300–7,000.

FIGURE PLAN (SVG, palette macro3D only):
- F1 the S-I crossing: S line from (0,−120) rising with slope 0.25, the flat
  I = 150 line, E at (1080,150); the gap bands at 1000 and 1200.
- F2 the two-gap census zoom: at Y = 1000 the 20-unit shortfall band; at
  1200 the 30-unit excess band (different tints, badges).
- F3 the injection shift: I 150 vs 190 lines, crossings 1080 vs 1240, the
  ΔY = 160 read.
- F4 the two-sector circular flow: households ↔ firms loop, S the leakage
  arrow out, I the injection arrow back, the balance condition labelled.
- Solution figures: the unplanned-inventory read at 1000; the 1240 crossing.

15 EXERCISES L1..L6 = 2/3/3/3/2/2: worlds W plus variant V4 (S = −60+0.2Y,
I = 90 → Y* 750; at Y = 600 planned S 60, gap 30; I = 110 → 850). L6 = the
ex-post/ex-ante proof + the leakage-injection generalization (closed → open
economy named).
