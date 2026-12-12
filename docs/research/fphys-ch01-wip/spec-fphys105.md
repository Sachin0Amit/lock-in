# SEAT 1.5 — 'Thermochemistry: Heat Capacities and Reaction Enthalpies' (pchem-thermochemistry-ledger, export lessonFphys105)

FILE: docs/research/fphys-ch01-wip/part-fphys105.ts. Helper prefix: fpE / fpE2 / fphysE / pe* (all E-names).

OUTLINE (six sections, ~6,600 words):
1. 'The Heat-Capacity Register' — heat capacity C = q/dT; molar vs specific; the PINNED ladder: Cp(H2O,l) 75.3 J/mol·K = 4.18 J/g·K vs Cp(H2O,s) 36.8 = 2.04 J/g·K; the intensive/extensive census (molar heat capacity is intensive per mole); why water's register is the ocean of the table.
2. 'Calorimetry: the q = mC dT Craft' — the three witnesses worked COMPLETELY: Al (exercise 5.9) 60.0 g = 2.222 mol × 24 × 20 = 1067 J; our own water heating 250 g × 4.184 × 7.5 = 7845 J; the coffee-cup register (constant pressure, dH) vs the bomb register (constant volume, dU) and which quantity each measures.
3. 'The Bomb Calorimeter, Honesty Included' — Problem 5.6's method: C_cal = 20.7 kJ/K, 1 g graphite, dT = 1 K -> 20.7 kJ/g -> dCU(1 mol, 12 g) = −248.4 kJ/mol, dng = 0 so dCH = dCU; THE HONESTY LABEL (required): these are method-toy numbers — the real dCH(graphite) −393.5 kJ/mol would lift the SAME calorimeter by 32.8/20.7 = 1.58 K per gram; the lesson teaches the method, the appendix carries the real register.
4. 'The Cp − Cv = R Bridge' — ideal gases: Cp − Cv = R = 8.314 J/mol·K; why (the piston's extra room at constant pressure); the registration in the exam register.
5. 'Reaction Enthalpies from the Formation Table' — dHr = SUM(nu·dHf) — the methane combustion exact check (−890.3, matching the tabulated dCH EXACTLY); the freezing path (Problem 5.10): −753 − 6030 − 368 = −7151 J = −7.15 kJ (the three-step path: cool, freeze, cool); exercise 5.11: 35.2 g CO2 = 0.8 mol × −393.5 = −314.8 kJ.
6. 'The Fuel Census' — combustion enthalpies as the energy register of fuels: glucose −2802.0 (the body's own combustion), butane −2658.0 (the cylinder), ethanol −1366.8; kJ-per-gram arithmetic (butane 2658/58 = 45.8 kJ/g; glucose 2802/180 = 15.6 kJ/g; ethanol 1366.8/46 = 29.7 kJ/g — PINNED, derive in prose); the exam craft: which register (dU vs dH, molar vs specific) answers which question.

PINNED: all Seat 1.5 pins in SPEC_CORE (pin_check_fphys1.py GREEN).
FIGURES (A/B/C + 2 solution): A=the two-calorimeter census (coffee-cup vs bomb side-by-side schematic, computed shapes, labels >= 12px, no collisions); B=the q = mC dT plate (Al 1067 J vs water 7845 J as to-scale bars with pinned read-outs); C=the freezing-path ladder (three steps −753 / −6030 / −368 → −7151 J as a descending staircase, computed). Solution figures: the bomb honesty ledger (toy 1 K vs real 1.58 K same-calorimeter strip) + the kJ-per-gram fuel bars.
RASTER: src '/figures/physical-chemistry/fphys-1-5-calorimeter.webp' — a simple calorimeter setup on a clean lab bench: insulated cup, lid with a hole, thermometer, stirring rod (AI-generated, NO text/labels inside). Reference in section 2's prose.
QUIZ KEY [0, 3, 3, 1, 2]. Tone plan: insight (heat as flow), historical (the bomb-calorimeter era, Berthelot), exam (register selection), warn (the toy-vs-real honesty label on the 20.7 kJ/K witness).
VOCAB (>=40 hits): heat capacity, molar, specific, calorimetry, coffee-cup, bomb, constant volume, constant pressure, dH, dU, formation, combustion, freezing path, fuel, glucose, butane, ethanol, kJ per gram.
PREREQS ['pchem-enthalpy-ledger', 'fchem-mole-ledger']. SOURCES ['ncert-class11-chem-thermo', 'atkins-physical-chemistry'].
LEAK LINES: 'Thermodynamics', 'Reactivity 1.1 Measuring Enthalpy Change'.
