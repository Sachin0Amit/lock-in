# SPEC seat 13-b — lesson 2.2 "The Money-Demand Trio" → part-macro202.ts / v-macro202.ts
- id `macro-mon-demand-trio`, number `2.2`, title `The Money-Demand Trio`
- quiz key **[1,0,4,0,4]** (library-fresh repeated-digit tuple)
- prerequisites `['macro-mon-measures-census']`
- sources `['ncert-12-macro-leec103', 'keynes-general-theory-ch13-15', 'ugc-net-econ-syllabus']`
- concepts: transactions demand, precautionary demand, speculative demand,
  liquidity preference, bond price arithmetic, liquidity trap,
  Baumol–Tobin inventory rule

## Teaching arc
1. **Why people hold money at all** — money earns little interest yet is
   held: Keynes's three motives named and separated; the Cambridge k
   quantity equation M = kPY as the transactions backbone.
2. **The transactions + precautionary motives** — income-proportional;
   the precautionary buffer; why both are (mostly) rate-insensitive in the
   first pass.
3. **The speculative motive** — the bond-price law price = coupon/r; the
   inverse money-demand/rate schedule (the pinned table); expectations of
   rate rises → capital-loss fear → hold money.
4. **The Baumol–Tobin refinement** — the inventory approach derived: the
   square-root law; the pinned worked world; interest elasticity −1/2.
5. **The liquidity trap** — the horizontal floor of the speculative curve;
   why monetary policy goes limp there; the exam corner (CUET/UGC-NET/IES
   standard framings).

## PINNED NUMBERS (recompute in the engine; print EXACTLY these)
- Bond-price law, coupon 10 per year, price = 10/r: r = 10% → **100**;
  r = 12.5% → **80**; r = 8% → **125**; r = 5% → **200**. Capital-loss
  pair: buy at 100 (r 10%), r rises to 12.5% → price 80 → **loss 20 (20%)**.
- Speculative schedule table (OUR OWN schedule): r 12% → 100; 10% → 200;
  8% → 350; 6% → 550; 5% → 800; 4% → 1,200 (then horizontal — the trap
  floor). Strictly inverse ✓ (100 < 200 < 350 < 550 < 800 < 1,200).
- Baumol–Tobin world: T = 20,000 spent evenly through the year; each
  withdrawal costs b = 40; the rate r = 10%. Optimal withdrawals
  **n* = sqrt(rT/(2b)) = sqrt(2000/80) = sqrt(25) = 5**; average money
  holdings **T/(2n*) = 2,000**; withdrawal costs **n*·b = 200**; interest
  foregone **2,000 × 0.10 = 200**; total cost **400**. Elasticity of
  average holdings w.r.t. r: **−1/2** (doubling r to 20% → n* = sqrt(4000/80)
  = sqrt(50) ≈ 7.07 → holdings ≈ 1,414 ≈ 2,000/√2).
- Cambridge k arithmetic: k = 0.25, P = 1 → transactions demand at Y = 8,000
  is **2,000**; at Y = 10,000 is **2,500**.
- Trap definition: at the floor rate the speculative schedule is infinitely
  elastic (horizontal); monetary expansion adds idle balances, not spending.

## Figure plan (5 body figures)
F1 the three-motive map (three doors out of one wallet: transactions kY,
precautionary buffer, speculative inverse-r); F2 the bond-price seesaw
(coupon 10 on a rail: rate up → price down, the 100/80/125/200 chips, the
20% loss arrow); F3 the speculative schedule curve through the six pinned
pairs with the trap floor shaded at 4%; F4 the Baumol–Tobin sawtooth (the
wallet refilled n* = 5 times, average 2,000, the two cost bars 200 + 200);
F5 the total money-demand assembly (transactions 2,000 + speculative 200 at
r 10% → the total schedule, the trio stacked). Solution figures: the
schedule-table plot, the sawtooth cost census, the capital-loss walk.
Obey the svg hygiene law exactly (the schedule curve's axis labels plain,
U+2212 nowhere needed except the elasticity −1/2 chips).

## Quiz (key [1,0,4,0,4])
Q1 the motive that is INVERSELY related to the rate → speculative (index 1);
Q2 bond price at coupon 10, r 8% → 125 (index 0); Q3 the Baumol–Tobin n*
at the pinned world → 5 (index 4); Q4 the trap's shape → horizontal/
infinitely elastic (index 0); Q5 the elasticity of average holdings in
Baumol–Tobin → −1/2 (index 4). 5 options + explains each.

## Exercise answer pins (the computational ones)
- Bond prices (L2): coupon 10 at r 12.5% → 80; at r 5% → 200.
- Capital loss (L3): 100 → 80 = 20% loss (the pinned pair).
- Schedule read (L3): at r 6% speculative demand = 550.
- Baumol–Tobin (L4): n* = 5, holdings 2,000, total cost 400.
- BT rate doubling (L4): r 20% → n* ≈ 7.07, holdings ≈ 1,414.
- Cambridge k (L3): k 0.25, Y 8,000 → 2,000.
- Trap drill (L4): money supply doubles at the floor → demand absorbs it
  all, the rate does not fall.
Conceptual: why money is held despite zero yield; the precautionary
buffer's income link; expectation-driven hoarding; why the trap breaks the
quantity equation's transmission; the trio's rate sensitivities ranked.

## Craft floors
terms ≥ 2 (liquidity trap, speculative demand), derivations ≥ 1 (the
square-root law), formulas ≥ 2 (price = coupon/r, n* = sqrt(rT/(2b))),
examples ≥ 1, tables ≥ 1 (the schedule table). Callout tones: definition +
exam + warn + insight all present.
