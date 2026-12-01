# BRIEF — seat 2.5 'Molarity, Molality, Mole Fraction and Normality' (part-fchem205.ts, export lessonFchem205)

## Identity (exact)
- id `fchem-concentration-ledger`, number `2.5`, title `Molarity, Molality, Mole Fraction and Normality`
- concepts: `concentration`, `mass percent`, `molarity`, `molality`, `mole fraction`, `normality`, `dilution`
- sources: `['ncert-class11-chem-u1', 'libretexts-solutions']`
- prerequisites: `['fchem-mole-ledger']`
- quiz key (exact order): `[2, 3, 0, 1, 2]`
- word floor 6000 (write ~6,900); body figures: 3 SVG + 1 image raster; solution figures where they aid

## Arc (teach in this order)
1. Open: reactions run in SOLUTIONS — the ledger needs a concentration family. Five terms, one rule each: what goes on top, what on the bottom. FIGURE 1 (SVG) = the five-term comparison map (each term as a fraction card: solute quantity over solution/solvent quantity).
2. Mass percent and ppm: 10 g sugar in 90 g water = 10% w/w; 20 g salt in 100 g solution = 20%; seawater ≈ 3.5% by mass (35 g salts per litre — the ch.1 pin reused); ppm = mg per kg ≈ mg per litre of dilute aqueous solution (15 mg salt in 1 L water ≈ 15 ppm — the drinking-water register).
3. Mole fraction: $x_A$ = moles of A over total moles; the ethanol-water example pinned (0.30 + 0.70 mol → x_ethanol = 0.30); fractions sum to 1.
4. Molarity: moles of solute per LITRE of solution. Pinned: 5.85 g NaCl (58.44) made up to 500 mL → 0.100 mol → 0.200 M; 4.0 g NaOH (40.00) in 500 mL → 0.2 M. Temperature honesty: molarity drifts with temperature because the solution's volume expands — say it plainly.
5. Molality: moles of solute per KG of SOLVENT. Pinned: 18 g glucose (180.16) in 500 g water → 0.100 mol / 0.500 kg = 0.200 m; temperature-independent (mass doesn't expand) — the term physical chemists prefer for colligative work.
6. Normality: equivalents per litre — equivalents = moles × n-factor (the reactive units per formula: HCl 1, H2SO4 2, NaOH 1). Pinned: 4.9 g H2SO4 (98.08) in 250 mL → 0.0500 mol → 0.200 M → 0.400 N; 4.0 g NaOH in 500 mL → 0.2 M = 0.2 N. The honest note: normality is context-dependent (the same H2SO4 is 2 N for full neutralisation but 1 N if only one proton reacts) — the term is older and narrower than molarity; titration chapters (book 5) will use it properly.
7. Dilution: $M_1 V_1 = M_2 V_2$ — moles conserved, only the volume changes. Pinned: 100 mL of 1.0 M made to 0.25 M → final volume 400 mL (add 300 mL water). FIGURE 2 (SVG) = the dilution before/after bars (same mole count spread over more volume).
8. The image raster: a lab bench with a row of volumetric flasks and pipettes holding pale solutions (src `/figures/foundation-chemistry/fchem-2-5-glassware.webp`) — place after the molarity section; prose names the scene (the glassware IS the definition: the volumetric flask fixes the litre).
9. Close: choosing the right term per task (recipe table); the exam register (NCERT class 11 U1 concentration-terms section; the JEE/NEET molarity/molality/normality conversions line).

## Pinned arithmetic (verified by pin_check_fchem2.py 65/65 GREEN — never contradict)
- 10% w/w sugar; 20% in-solution; seawater 3.5% (35 g/L); 15 ppm register
- x_ethanol = 0.30 in the 0.30+0.70 mix
- 5.85 g NaCl → 0.200 M (500 mL); 4.0 g NaOH → 0.2 M = 0.2 N (500 mL)
- 18 g glucose in 500 g water = 0.200 m; 4.9 g H2SO4 in 250 mL = 0.2 M = 0.4 N (n-factor 2)
- dilution 1.0 M × 100 mL → 0.25 M at 400 mL (M1V1 = M2V2)
- molar masses: NaCl 58.44, NaOH 40.00, glucose 180.16, H2SO4 98.08

## Exercises (6, three sets L1/L3/L5 × 2)
- L1: one molarity computation (5.85 g NaCl to 500 mL → 0.200 M); one mass percent (20 g salt in 100 g solution → 20%).
- L3: one molality walk (18 g glucose in 500 g water → 0.200 m, the kg-of-solvent denominator shown); one dilution computation (1.0 M 100 mL → 0.25 M, final 400 mL via M1V1 = M2V2). Include a solution figure here (the dilution bar pair re-drawn as the solution SVG).
- L5: one normality ledger (4.9 g H2SO4 in 250 mL → 0.2 M → 0.4 N with the n-factor 2 named, plus the honest context note); one mole-fraction computation (0.30 ethanol + 0.70 water → x = 0.30, sum-to-1 check). Solution figure allowed on either.

## Figures (each caption starts straight with the teaching line, no 'Figure N.' prefix)
F1 five-term comparison map; F2 dilution before/after bars; F3 molarity-vs-molality temperature panel (two solution beakers, warm arrow expands volume one side); IMAGE glassware scene. Every figure referenced in prose by name.
