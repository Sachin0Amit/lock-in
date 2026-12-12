# SEAT 1.4 — 'The Gibbs Engine' (pchem-the-gibbs-engine, export lessonFphys104)

FILE: docs/research/fphys-ch01-wip/part-fphys104.ts. Helper prefix: fpD / fpD2 / fphysD / pd* (all D-names).

OUTLINE (six sections, ~6,600 words):
1. 'Two Drivers, One Engine' — energy (dH) and dispersion (dS) as the two drivers; the iron-oxidation honest re-read (dS negative, dH dominant — spontaneous anyway); the need for one number that weighs both at a given temperature; Gibbs energy defined dG = dH − T·dS (the historical callout: Josiah Willard Gibbs).
2. 'The Quadrant Map' — the four dH/dS quadrants worked as a map: always-spontaneous (−, +), never (+, −), temperature-divided (−, −) below T = dH/dS and (+, +) above; our own quadrant witness PINNED: dH = −50 kJ, dS = −100 J/K/mol → spontaneous below 500 K (dG(300) = −20 kJ, dG(600) = +10 kJ).
3. 'The Limestone Flip' — CaCO3 -> CaO + CO2 worked COMPLETELY: dH = +178.3 kJ/mol; dS = +160.6 J/K/mol; dG(298) = +130.4 kJ/mol (non-spontaneous); flip temperature T = dH/dS = 178300/160.6 ≈ 1110 K; the dGf-table route (+131.4) agreeing within 1 kJ (Chemguide corroboration: +178, +0.1604, +131 at 293 K) — two routes, one answer, the honesty aside.
4. 'The Equilibrium Bridge' — dG° = −2.303 RT log K; the ozone witness (Problem 5.12): Kp = 2.47e-29 -> dG° = +163 kJ/mol (Lange table dGf(O3) 163.2 corroborates); the reverse witness (Problem 5.13): dG° = −13.6 -> log K = 2.38 -> K = 2.4e2; dGf table PINNED values: CO2 −394.4, H2O(l) −237.1, H2O(g) −228.6, NH3 −16.4, NaCl −384.1, C2H5OH −174.8, glucose −910.6; why dGf(elements) = 0 makes the table usable.
5. 'Reading dG in the Real Register' — dG < 0 means possible, NOT fast (rust, diamond->graphite both dG-negative and glacially slow — kinetics owns speed, thermodynamics owns direction; hand off to chemical kinetics honestly); the delta-G as the maximum non-expansion work statement (first-pass level).
6. 'The Exam Craft' — the three-question ladder: (1) compute dG at 298, (2) find the flip temperature, (3) classify the quadrant; worked mini-witnesses re-running the quadrant witness and the limestone flip; the standard vs actual register (dG = dG° + RT ln Q named, taught at census level — full Q arithmetic rides the equilibrium chapter).

PINNED: all Seat 1.4 pins in SPEC_CORE.
FIGURES (A/B/C + 2 solution): A=the quadrant map (four labelled quadrants with the T-flip lines drawn, computed positions, no label collisions); B=the limestone flip thermometer (dG vs T line: dG = 178.3 − 0.1606·T crossing zero at 1110 K, axes computed, zero-crossing marked on a light disc badge); C=the K bridge number line (log K vs dG° for ozone +163 and problem-13 −13.6 with pinned read-outs). Solution figures: the quadrant classifier strip + the iron-oxidation dG ledger.
RASTER: src '/figures/physical-chemistry/fphys-1-4-rust.webp' — a macro shot of rust spreading on an old iron chain or gate (AI-generated, NO text inside). Reference in section 1 or 5's prose (spontaneity you can watch; slow, not fast).
QUIZ KEY [2, 1, 0, 3, 0]. Tone plan: insight (the two-driver ledger), historical (Gibbs 1873-78), exam (flip temperature), warn (dG < 0 is NOT 'fast'; kinetics owns speed).
VOCAB (>=40 hits): Gibbs, free energy, spontaneity, quadrant, flip temperature, equilibrium, K, log, standard, formation, driver, dispersion, limestone, calcite, quicklime, rust, kinetics, thermodynamics.
PREREQS ['pchem-hesss-craft', 'pchem-entropys-direction']. SOURCES ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'].
LEAK LINES: 'Thermodynamics', 'Reactivity 1.1 Measuring Enthalpy Change'.
