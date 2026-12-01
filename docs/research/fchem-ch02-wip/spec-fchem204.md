# BRIEF — seat 2.4 'First Stoichiometry' (part-fchem204.ts, export lessonFchem204)

## Identity (exact)
- id `fchem-first-stoichiometry`, number `2.4`, title `First Stoichiometry`
- concepts: `stoichiometry`, `balanced equation`, `mole ratio`, `limiting reagent`, `excess reagent`, `reaction yield`, `conservation check`
- sources: `['ncert-class11-chem-u1', 'libretexts-stoichiometry']`
- prerequisites: `['fchem-mole-ledger']`
- quiz key (exact order): `[3, 1, 0, 2, 3]`
- word floor 6000 (write ~6,900); body figures: 3 SVG + 1 image raster; solution figures where they aid

## Arc (teach in this order)
1. Open: 2.2's conservation law + 2.3's mole ledger together give chemistry's arithmetic engine — a balanced equation is a mole-to-mole conversion ledger whose coefficients ARE the ratio. A quick balancing note (balancing is treated fully in 2.6; here the equations arrive already balanced and the job is to read them).
2. The stoichiometry walk: equation → coefficients → mole ratio → convert to whatever the problem asks (mass, volume at STP, particles). Pinned mass ledgers: CH4 + 2 O2 → CO2 + 2 H2O with 16.04 + 64.00 → 44.01 + 36.03 (both sides 80.04 — the conservation check every ledger closes with); 2 H2 + O2 → 2 H2O with 4.032 + 32.00 → 36.03; propane C3H8 + 5 O2 → 3 CO2 + 4 H2O with 204.10 → 204.09 (the honest 0.01 rounding tail). FIGURE 1 (SVG) = the stoichiometry flow (equation → mole ratio → grams → check).
3. Limiting reagent: the reagent that runs out first sets the ceiling; everything else is excess. The NCERT walk pinned: 3.0 mol N2 + 5.0 mol H2 → NH3 (N2 + 3 H2 → 2 NH3): hydrogen limits — ammonia = 5.0 × 2/3 = 3.333 mol = 56.8 g; nitrogen used 5/3 = 1.667 mol, left 1.333 mol = 37.4 g. The sandwich/skillet analogy told honestly (recipe-ratio logic). FIGURE 2 (SVG) = the limiting-reagent bar model (two ingredient bars against the 1:3 recipe ruler, the shorter one flagged).
4. The image raster: a bright metal ribbon burning with a dazzling white flame in a crucible (src `/figures/foundation-chemistry/fchem-2-4-magnesium.webp`) — place after the reaction-ledger section: 2 Mg + O2 → 2 MgO with 4.86 g magnesium (0.2 mol, the ch.1 pin) → 8.06 g oxide needing 3.2 g oxygen. Prose names the scene.
5. Yield: actual/theoretical × 100. Pinned: theoretical 28.4 g NH3 (the school's rounded ask), actual 25.0 g → 88.0%. Calcination ledger: CaCO3 → CaO + CO2 with 100.09 = 56.08 + 44.01; from 25.0 g limestone: 14.0 g CaO + 11.0 g CO2.
6. Close: the four-step discipline (balance, convert to moles, mole-ratio, convert back + the closing conservation check) as THE exam procedure; the exam register (NCERT class 11 U1 'Stoichiometry and Stoichiometric Calculations'; the JEE/NEET stoichiometry + limiting-reagent line).

## Pinned arithmetic (verified by pin_check_fchem2.py 65/65 GREEN — never contradict)
- CH4 ledger 16.04 + 64.00 → 44.01 + 36.03 (80.04 both sides); 2 H2 + O2 → 2 H2O: 4.032 + 32.00 → 36.03
- propane 204.10 → 204.09; Mg: 4.86 g → 8.06 g MgO + 3.2 g O2 (0.2 mol walk)
- limiting: 5.0 mol H2 → 3.333 mol NH3 = 56.8 g; N2 left 1.333 mol = 37.4 g
- yield 25.0/28.4 = 88.0%; CaCO3 100.09 = 56.08 + 44.01; 25.0 g → 14.0 g CaO + 11.0 g CO2
- molar masses: CH4 16.04, O2 32.00, CO2 44.01, H2O 18.015, C3H8 44.10, NH3 17.03, N2 28.01, Mg 24.305, MgO 40.304, CaCO3 100.09, CaO 56.08

## Exercises (6, three sets L1/L3/L5 × 2)
- L1: one methane combustion ledger (16 g CH4 → 44 g CO2, 2.0 mol walk on school masses); one water-synthesis ledger (36 g water from 4 g hydrogen + 32 g oxygen — the conservation check).
- L3: one limiting-reagent walk (the 3.0 mol N2 + 5.0 mol H2 → 56.8 g NH3 with the 37.4 g excess named, every step); one yield computation (25.0/28.4 → 88.0%). Include a solution figure here (the limiting-reagent bar model re-drawn as the solution diagram).
- L5: one calcination ledger (25.0 g CaCO3 → 14.0 g CaO + 11.0 g CO2 with the both-sides check); one propane oxygen ledger (11.0 g propane = 0.25 mol → 1.25 mol O2 = 40.0 g needed, with the CO2 33.0 g output). Solution figure allowed on either.

## Figures (each caption starts straight with the teaching line, no 'Figure N.' prefix)
F1 stoichiometry flow; F2 limiting-reagent bar model; F3 conservation check bars (propane 204.10 in / 204.09 out); IMAGE burning-ribbon scene. Every figure referenced in prose by name.
