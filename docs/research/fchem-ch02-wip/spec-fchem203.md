# BRIEF — seat 2.3 'The Mole Ledger' (part-fchem203.ts, export lessonFchem203)

## Identity (exact)
- id `fchem-mole-ledger`, number `2.3`, title `The Mole Ledger`
- concepts: `mole`, `Avogadro constant`, `molar mass`, `relative atomic mass`, `molar volume`, `percentage composition`, `empirical formula`, `molecular formula`
- sources: `['ncert-class9-atoms-molecules', 'ncert-class11-chem-u1']`
- prerequisites: `['fchem-combination-laws']`
- quiz key (exact order): `[1, 2, 3, 2, 1]`
- word floor 6000 (write ~6,900); body figures: 3 SVG + 1 image raster; solution figures where they aid

## Arc (teach in this order)
1. Open: counting atoms is impossible one by one — chemistry counts by weighing, exactly the way a bank counts coins by mass. The mole is the subject's counting unit: one mole = the number of carbon-12 atoms in exactly 12 g of carbon-12 = $6.022 \\times 10^{23}$ particles (the Avogadro constant, $N_A$).
2. The mass side: relative atomic masses are ratios against carbon-12 (= 12 exactly); one atomic mass unit $u = 1.6605 \\times 10^{-24}$ g; one atom of carbon-12 masses $12/N_A = 1.99 \\times 10^{-23}$ g. Molar mass: the mass of one mole of a species in grams — numerically the formula mass (H2O = 18.015, CO2 = 44.01, NaCl = 58.44, glucose C6H12O6 = 180.16, NH3 = 17.03).
3. The ladder: mass ⇄ moles ⇄ particles ⇄ volume (gas at STP). Pinned walks: 36.0 g water = 2.0 mol (school 18.0; precise 36.03/18.015); 4.4 g CO2 = 0.1 mol; 0.5 mol O2 = $3.011 \\times 10^{23}$ molecules = $6.022 \\times 10^{23}$ atoms; 52 g helium = 13 mol = $7.83 \\times 10^{24}$ atoms (the NCERT problem); 0.5 mol gas at STP occupies 11.2 L; 5.6 L at STP = 0.25 mol = $1.5055 \\times 10^{23}$ molecules. FIGURE 1 (SVG) = the mole-ladder conversion map (the four stations + the conversion constants on each rung). This figure is the lesson's spine — reference it from every later section.
4. Percentage composition: CaCO3 = 40% calcium, 12% carbon, 48% oxygen by the school masses (precise 40.04/12.00/47.96 on 100.09); glucose = 40.00% C, 6.71% H, 53.29% O (180.16 g/mol). FIGURE 2 (SVG) = the two composition stacked bars.
5. Empirical against molecular formula: the classic walk — a compound 40.0% C, 6.7% H, 53.3% O: take 100 g, divide by molar masses (3.33 / 6.65 / 3.33 mol), divide by the smallest → 1:2:1 → CH2O empirical; molecular formula CH2O × n with n = molar mass ÷ empirical mass; glucose n = 180.16/30.03 = 6 → C6H12O6. FIGURE 3 (SVG) = the empirical→molecular walk as a five-step flow.
6. The image raster: a vast landscape covered edge to edge in identical marbles stretching to the horizon (src `/figures/foundation-chemistry/fchem-2-3-moles.webp`) — place after the Avogadro-scale honesty paragraph: a mole of 1-cm marbles spread over Earth's whole surface (5.1 × 10^20 cm2) would stack ~1181 layers deep (~1.2 km) — the picture carries the scale the number cannot. Caption asserts structure only (no counts).
7. Close: the mole as THE ledger entry — 2.4 turns it into reaction arithmetic; the STP honesty note (school 22.4 L at 1 atm, 273.15 K; the newer IUPAC standard 1 bar gives 22.7 L — say both, use the school one in the sums); the exam register (NCERT class 9 ch.3 'Mole Concept'; NCERT class 11 U1; the JEE/NEET mole line).

## Pinned arithmetic (verified by pin_check_fchem2.py 65/65 GREEN — never contradict)
- NA = 6.022e23 mol−1; 1 u = 1.6605e-24 g; 1 C-12 atom = 1.99e-23 g
- molar masses: H2O 18.015, CO2 44.01, NaCl 58.44, glucose 180.16, NH3 17.03, CaCO3 100.09, He 4.00
- 36.0 g water = 2.0 mol; 4.4 g CO2 = 0.1 mol; 52 g He = 13 mol = 7.83e24 atoms
- 0.5 mol O2 = 3.011e23 molecules = 6.022e23 atoms; 11.2 L STP per 0.5 mol; 5.6 L = 0.25 mol = 1.5055e23 molecules
- CaCO3 40/12/48 school (precise 40.04/12.00/47.96); glucose 40.00/6.71/53.29
- 40.0/6.7/53.3 → CH2O → C6H12O6 (n = 6, 180.16/30.03)
- marble estimate: 6.022e23 marbles over 5.1e20 cm2 ≈ 1181 layers ≈ 1.2 km
- STP honesty: 22.4 L at 1 atm 273.15 K (school); 22.7 L at 1 bar (new IUPAC)

## Exercises (6, three sets L1/L3/L5 × 2)
- L1: one mole-from-mass (36.0 g water → 2.0 mol); one molecules-from-moles (0.5 mol O2 → 3.011e23 molecules, 6.022e23 atoms).
- L3: one percentage-composition ledger (CaCO3 40/12/48, show the three divisions); one empirical-formula walk (the 40.0/6.7/53.3 → CH2O walk, all steps). Include a solution figure here (the CH2O→C6H12O6 ladder re-used as the solution walk SVG).
- L5: one STP volume ledger (5.6 L → 0.25 mol → 1.5055e23 molecules); one Avogadro-scale estimate (the marble/Earth 1181-layer arithmetic, each step shown). Solution figure allowed on either.

## Figures (each caption starts straight with the teaching line, no 'Figure N.' prefix)
F1 mole-ladder conversion map; F2 composition stacked bars; F3 empirical→molecular flow; IMAGE marble-landscape scene. Every figure referenced in prose by name.
