# BRIEF — seat 2.1 'The Unit Discipline' (part-fchem201.ts, export lessonFchem201)

## Identity (exact)
- id `fchem-unit-discipline`, number `2.1`, title `The Unit Discipline`
- concepts: `measurement`, `SI units`, `mass and weight`, `volume and density`, `temperature`, `significant figures`, `precision and accuracy`, `scientific notation`
- sources: `['ncert-class11-chem-u1', 'nist-si-units']`
- prerequisites: `['fchem-properties-read']`
- quiz key (exact order): `[2, 0, 3, 1, 2]`
- word floor 6000 (write ~6,900); body figures: 3 SVG + 1 image raster; solution figures on L3/L5 questions where they aid

## Arc (teach in this order)
1. Open: chemistry is an experimental science — every claim about matter ends in a number read off an instrument. The 2.1 job is the discipline that makes those numbers trustworthy. Name the SI base units (metre, kilogram, second, ampere, kelvin, mole, candela — 7 of them; kilogram carries its honest oddity as the base unit defined by a physical artefact historically, now by Planck's constant since 2019 — keep one sentence, no math). FIGURE 1 (SVG) = the SI-unit map: the seven base units in a row + the chemical derived trio (litre, g/cm3, g/mol) hanging off mass/volume/amount.
2. Mass against weight (the balance compares masses; the spring scale reads weight); volume and its units (1 L = 1000 mL = 1000 cm3; 1 m3 = 1000 L); density as the working derived quantity (pinned: brass block 85.2 g on 10.0 cm3 = 8.52 g/cm3; water 25.0 g / 25.0 mL = 1.00; mercury 13.6 g/cm3 = 13600 kg/m3 — the ch.1 pins reused honestly); temperature scales (K = °C + 273.15: 25°C = 298.15 K, 100°C = 373.15 K, dry ice −78.5°C = 194.65 K).
3. Uncertainty: every measurement carries a least count (mm ruler 0.1 cm; a 10 mL graduated cylinder read to 0.1 mL; a 50 mL burette read to 0.1 mL and estimated to 0.05 mL — the school register). Precision against accuracy told apart: three masses 10.06, 10.08, 10.07 g are precise (mean 10.07, spread 0.02) but inaccurate if the true value is 11.20. FIGURE 2 (SVG) = the precision-vs-accuracy target panel (4 mini-targets: precise+accurate cluster centre, precise not accurate, scattered neither, average-only).
4. Significant figures: the counting rules (nonzero digits count; captive zeros count; leading zeros don't; trailing zeros count after a decimal — 0.0120 has 3 sf, 100 has 1 sf, 100. has 3 sf); the two rounding rules (add/subtract → fewest decimal places: 12.11 + 18.0 + 1.012 = 31.122 → 31.1; multiply/divide → fewest significant figures: 4.2 × 1.41 = 5.922 → 5.9); scientific notation as the honest sf-carrier ($6.022 \\times 10^{23}$ style). FIGURE 3 (SVG) = the sig-fig decision ladder (read number → count → apply +− or ×÷ rule → round).
5. The image raster: a lab scene of a modern electronic balance with flasks and a graduated cylinder nearby (src `/figures/foundation-chemistry/fchem-2-1-balance.webp`) — place after the uncertainty section, prose names the scene and why the picture helps.
6. Close: why the discipline matters downstream — every mole-ledger entry this chapter writes inherits its significant figures from the measurement that produced it; the exam register (NCERT class 11 U1's uncertainty-in-measurement sections; JEE/NEET 'Some Basic Concepts' line). Honest cross-reference: the physics shelf's foundation book deepens dimensional analysis from its own side.

## Pinned arithmetic (verified by pin_check_fchem2.py 65/65 GREEN — never contradict)
- 1 L = 1000 mL = 1000 cm3; 1 m3 = 1000 L
- brass 85.2 g / 10.0 cm3 = 8.52 g/cm3; water 25.0 g / 25.0 mL = 1.00 g/cm3; mercury 13.6 g/cm3 = 13600 kg/m3
- 25°C = 298.15 K; 100°C = 373.15 K; −78.5°C = 194.65 K
- sig-fig sum 12.11 + 18.0 + 1.012 = 31.122 → 31.1 (3 sf, decimal-place rule); product 4.2 × 1.41 = 5.922 → 5.9 (2 sf)
- 0.0120 = 3 sf; 100 = 1 sf; 100. = 3 sf
- mean 10.06/10.08/10.07 = 10.07 g, spread 0.02 g

## Exercises (6, three sets L1/L3/L5 × 2)
- L1: one density computation (brass 85.2 g / 10.0 cm3 → 8.52 with units); one kelvin conversion (dry ice −78.5°C → 194.65 K).
- L3: one sig-fig rounding pair (the 12.11+18.0+1.012 sum AND the 4.2×1.41 product, both rules shown); one precision-vs-accuracy judgement using the 10.06/10.08/10.07 vs 11.20 register. Include a solution figure here (the two rounding rules as a two-lane flow SVG).
- L5: one density cross-check (mercury 13.6 g/cm3 → 13600 kg/m3 with the ×1000 ladder); one burette least-count reading reasoning (0.1 mL read, 0.05 mL estimate — why a volume 25.35 mL is honest). Solution figure allowed on either.

## Figures (each caption starts straight with the teaching line, no 'Figure N.' prefix)
F1 SI-unit map; F2 precision-vs-accuracy target panel; F3 sig-fig decision ladder; IMAGE lab-balance scene. Every figure referenced in prose by name.
