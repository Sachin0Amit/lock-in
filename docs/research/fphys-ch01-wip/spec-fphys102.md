# SEAT 1.2 — 'Hess's Craft' (pchem-hesss-craft, export lessonFphys102)

FILE: docs/research/fphys-ch01-wip/part-fphys102.ts. Helper prefix: fpB / fpB2 / fphysB / pb* (all B-names).

OUTLINE (six sections, ~6,600 words):
1. 'Paths That Cost the Same' — state functions revisited; dH is route-blind; Hess's law 1840 (the historical callout: Germain Hess measured before the first law was named); the law stated: dH(total) = sum of dH(steps), whatever the route.
2. 'The Formation Register' — dHf defined (1 mol from elements in standard states); elements in standard states carry dHf = 0 (the zero-census); the reaction-enthalpy sum law dHr = SUM(nu·dHf products) − SUM(nu·dHf reactants); PINNED: dHf CO2 −393.5, H2O(l) −285.83/−285.8, H2O(g) −241.8.
3. 'The Benzene Cycle' — Problem 5.9 worked COMPLETELY as our own example: dCH benzene −3267.0; 6 CO2 + 3 H2O sums −2361.0 + −857.49 = −3218.49; reverse the combustion step; dHf(C6H6,l) = −48.51 kJ/mol (impossible to measure directly — the cycle measures what the lab cannot).
4. 'Combustion Routes' — the CH4 derivation from exercise-5.11 data: −393.5 − 571.6 + 890.3 = −74.8; the forward check (formation sums reproduce −890.3 EXACT); the ethanol derivation −1644.49 + 1366.8 = −277.69 ≈ −277.7; the glucose (−2802.0) and butane (−2658.0) fuel registers.
5. 'The Bond-Enthalpy Estimate' — bond enthalpies as AVERAGES (the honesty law): H–H 436, O=O 498, O–H 463; the estimate for H2 + 1/2 O2 -> H2O(g): 685 − 926 = −241 vs table −241.8 (within 1 kJ); atomisation registers dHa H2 435.0, dHa CH4 1665 → average C–H 416.25; when estimates serve and when exact formation sums are required.
6. 'Hess in the Exam Register' — the four-step craft: write the target, arrange the given equations, flip-and-scale (dH flips sign when you reverse, scales by nu), sum and check signs; worked mini-cycles: the CO two-route witness (−393.5 = −110.5 − 283.0).

PINNED: all Seat 1.2 pins in SPEC_CORE (pin_check_fphys1.py GREEN).
FIGURES (A/B/C + 2 solution): A=the benzene Hess cycle (a loop diagram: two routes from C + H2 to C6H6, arrows labelled with pinned values, computed positions, no label collisions); B=the formation-sum plate (the CH4 combustion sum as stacked value bars −393.5, −571.6, +890.3 → −74.8... forward: [−965.1] − [−74.8] = −890.3); C=the bond-estimate bridge (685 broken − 926 made = −241 vs table −241.8, two-bar comparison). Solution figures: the ethanol derivation ladder + the CO two-route strip.
RASTER: src '/figures/physical-chemistry/fphys-1-2-mountain.webp' — several switchback trails climbing one mountain to the same summit (AI-generated, NO text inside). Reference in section 1's prose (path independence made visible).
QUIZ KEY [1, 2, 2, 3, 1]. Tone plan: insight (path independence), historical (Hess 1840), exam (route selection), warn (bond enthalpy = average → estimates carry ±few kJ).
VOCAB (>=40 hits): Hess, enthalpy, formation, combustion, standard state, elements, zero, cycle, route, reverse, scale, sum, bond enthalpy, average, atomisation, estimate, exact, fuel, glucose, butane.
PREREQS ['pchem-enthalpy-ledger', 'fchem-covalent-ledger']. SOURCES ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'].
LEAK LINES: 'Thermodynamics', 'Reactivity 1.1 Measuring Enthalpy Change'.
