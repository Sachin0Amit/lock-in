# BRIEF — seat 2.2 'The Combination Laws' (part-fchem202.ts, export lessonFchem202)

## Identity (exact)
- id `fchem-combination-laws`, number `2.2`, title `The Combination Laws`
- concepts: `law of conservation of mass`, `law of definite proportions`, `law of multiple proportions`, `Gay-Lussac's law of combining volumes`, `Avogadro's hypothesis`, `Dalton's atomic theory`
- sources: `['ncert-class9-atoms-molecules', 'ncert-class11-chem-u1']`
- prerequisites: `['fchem-particulate-nature', 'fchem-pure-against-mixed']`
- quiz key (exact order): `[0, 3, 1, 0, 3]`
- word floor 6000 (write ~6,900); body figures: 3 SVG + 1 image raster; solution figures where they aid

## Arc (teach in this order)
1. Open: why 18th-century chemistry needed laws — the balance was becoming trustworthy (2.1's discipline) and the data demanded patterns. Tell the four laws as one story: what the weighings showed, what each law claims, what each one FORCED on the atom idea.
2. Conservation of mass (Lavoisier, the closed-vessel experiments): matter is neither created nor destroyed in a chemical change — the ledger balances both sides. Pinned decompositions: 100.0 g HgO → 92.6 g mercury + 7.4 g oxygen (mercury takes 92.61% of HgO's mass); 10.00 g copper(II) oxide → 7.99 g copper + 2.01 g oxygen. Both ledgers close. Work an exercise on the same pattern (7 g Fe + 4 g S → 10.97 g FeS with S limiting — the ch.1 pin reused; the school 7:4 ratio is the rounded honest form, precise 55.845/32.06 = 1.742).
3. Definite proportions (Proust, 1799 — the copper-carbonate argument): a pure compound always carries the same elements in the same mass ratio, whatever its source. Pinned: copper carbonate is 51.43% copper by mass (63.546/123.55 of CuCO3's 123.55 g/mol); water is hydrogen : oxygen = 1 : 7.94 by mass (the school 1:8 is the rounded form — say the honest precise value beside it); electrolysis of 18.0 g water gives 2.02 g hydrogen + 16.0 g oxygen.
4. Multiple proportions (Dalton, 1803): when two elements form MORE than one compound, the masses of one element combining with a FIXED mass of the other are in small whole-number ratios. Pinned ladder: carbon oxides CO (C:O = 3:4) and CO2 (3:8) — oxygen ratio 1:2; the nitrogen-oxide ladder N2O, NO, N2O3, NO2 — oxygen per fixed 14 g nitrogen = 8, 16, 24, 32 g → 1:2:3:4. FIGURE 2 (SVG) = the two ladders as paired bars. This law is the evidence that made Dalton's atom bookkeeping: atoms combine whole.
5. Gay-Lussac's combining volumes (1808) + Avogadro's hypothesis (1811): 2 volumes hydrogen + 1 volume oxygen → 2 volumes steam; 1 volume nitrogen + 3 volumes hydrogen → 2 volumes ammonia. Avogadro's equal volumes ⇔ equal numbers rescued the atomic masses — the counting idea the next lesson builds the whole ledger on. FIGURE 3 (SVG) = the combining-volumes boxes (2:1 → 2 for steam; 1:3 → 2 for ammonia).
6. The image raster: a Lavoisier-era laboratory balance with glass vessels (src `/figures/foundation-chemistry/fchem-2-2-lavoisier.webp`) — place early (after the conservation section opens), prose names the scene.
7. Close: the four laws as the spine of stoichiometry — every later ledger in this chapter is one of these laws recomputed; the exam register (NCERT class 9 ch.3 'Laws of Chemical Combination'; NCERT class 11 U1; the JEE 'laws of chemical combination' line).

## Pinned arithmetic (verified by pin_check_fchem2.py 65/65 GREEN — never contradict)
- HgO: 100.0 g → 92.6 g Hg + 7.4 g O (92.61% Hg); CuO: 10.00 g → 7.99 g Cu + 2.01 g O
- water H:O = 1:7.94 by mass (11.19% H : 88.81% O — the ch.1 pins); electrolysis 18.0 g → 2.02 g + 16.0 g
- CuCO3: 51.43% Cu by mass; Fe + S → FeS: 7 g + 4 g → 10.97 g (school 7:4 rounded, precise 1.742)
- CO 3:4 vs CO2 3:8 → oxygen 1:2; N-oxide ladder oxygen per 14 g N: 8, 16, 24, 32 → 1:2:3:4
- Gay-Lussac: 2 vol H2 + 1 vol O2 → 2 vol steam; 1 vol N2 + 3 vol H2 → 2 vol NH3
- ammonia N:H = 14:3 by mass (82.25% N)

## Exercises (6, three sets L1/L3/L5 × 2)
- L1: one conservation check (a closed flask holds 5.00 g reactants and ends at 5.00 g — name the law and why the flask must be closed); one definite-proportions ratio (two water samples, both 1:7.94).
- L3: one multiple-proportions computation on the nitrogen ladder (oxygen per 14 g N = 8/16/24/32 → 1:2:3:4, show the division); one HgO decomposition ledger (100.0 g → 92.6 + 7.4, show both sides closing). Include a solution figure here (the HgO mass ledger as a two-pan balance SVG).
- L5: one Gay-Lussac reasoning item (why 2:1:2 volumes forces diatomic molecules — the Avogadro rescue, told honestly); one ammonia composition ledger (N:H = 14:3, 82.25% N, from 17.03 g/mol). Solution figure allowed on either.

## Figures (each caption starts straight with the teaching line, no 'Figure N.' prefix)
F1 four-laws timeline (Lavoisier → Proust → Dalton → Gay-Lussac → Avogadro with year + one-claim box each); F2 multiple-proportions paired bars (C oxides + N ladder); F3 combining-volumes boxes; IMAGE Lavoisier-balance scene. Every figure referenced in prose by name.
