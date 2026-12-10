# BRIEF seat 1004 — lesson 10.4 'Heating and Power in Circuits' (part-pf1004.ts, letter V)

Read `docs/research/pf-ch10-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.
REFERENCE ON DISK (study before writing; study-never-reproduce absolute): `docs/research/pf-ch10-wip/jesc111.txt` (class 10 ch.11 §11.7-11.8 — Joule's law H = I²Rt, power P = VI = I²R = V²/R, Examples 11.10-11.13, the kWh, the fuse law) and `docs/research/pf-ch10-wip/jesc112.txt` (§12.4 domestic electric circuits — live RED, neutral BLACK, earth GREEN, 220 V, the 15 A/5 A circuits, earthing, short-circuit, overloading). School first-pass depth. NOTE: the pointer's stragglers 'Heating Curve' folds OUT to the heat book and 'Effect of Humidity' to the waves book — do not carry them here.

## Identity
- File: `docs/research/pf-ch10-wip/part-pf1004.ts`; export `lessonPf1004`; harness `v-pf1004.ts`.
- id `pf-heating-and-power-in-circuits`, number `10.4`, title `Heating and Power in Circuits`.
- concepts (exact, 7): `['Joule\u2019s law of heating H = I\u00b2Rt', 'electrical power P = VI = I\u00b2R = V\u00b2/R', 'appliance ratings: the bulb and the iron', 'the kilowatt-hour and the bill', 'the fuse: heating on purpose', 'domestic circuits: live, neutral and earth', 'overloading and short-circuiting']`
- sources (exact): `['ncert-class10-electricity', 'ncert-class10-magnetic-effects', 'school-electricity-web-register']`
- prerequisites: `['pf-series-and-parallel-grouping']`

## Arc (sections in order)
1. **Opening (2 paras):** 10.3 (pf-series-and-parallel-grouping) shaped the circuit; this seat follows the ENERGY. A battery spends chemical energy to keep charge moving; where does it go? In a pure resistor it lands as HEAT — the filament glows, the coil cooks, the fuse melts. Name the seat's ladder: Joule's law → power → ratings → the bill → the fuse → the household wiring.
2. **Joule's law of heating:** the derivation at school depth — the source moves charge Q through the element's PD V: energy W = QV = (It)(IR) = I²Rt (the charge crossed by I = Q/t and the PD by V = IR); H = I²Rt, all three forms (VIt, I²Rt, (V²/R)t) the same law. Worked (NCERT Ex 11.11 as our own): 100 J of heat each second in a 4 Ω resistor → I = √(100/4) = 5 A, V = IR = 20 V. The three jobs callout: the filament glows, the fuse melts on purpose, the nichrome coil cooks — ONE law, three fates.
3. **Power — the rate:** P = W/t = VI = I²R = V²/R; 1 watt = 1 joule per second. Worked (NCERT Ex 11.12 as our own): a bulb on a 220 V generator drawing 0.50 A → P = 110 W. Ratings: a 220 V, 100 W bulb draws 0.45 A and its filament is R = V²/P = 484 Ω; the 60 W bulb is 806.7 Ω — the BRIGHTER bulb is the LOWER resistance (the surprise the arithmetic proves). Worked (NCERT Ex 11.10 as our own): the iron at 840 W → 3.82 A, 57.6 Ω; at 360 W → 1.64 A, 134.15 Ω (the thermostat changes the coil's path).
4. **The kilowatt-hour — the bill:** 1 kWh = 1000 W for one hour = 3.6 × 10⁶ J — the 'unit' the meter counts. Worked (NCERT Ex 11.13 as our own): a 400 W refrigerator running 8 h/day for 30 days → 96 kWh; at Rs 3.00 per kWh the line is Rs 288.00. The motor register: 5 A from a 220 V line → 1100 W; two hours → 2.2 kWh. Money is written 'Rs 288.00', never a currency symbol.
5. **The fuse — heating on purpose:** a short wire of low-melting alloy IN SERIES with the live line, chosen to melt at just above the circuit's safe current; an overcurrent's Joule heating melts it first and opens the circuit; the 5 A lighting line and 15 A power line named with their fuses.
6. **Domestic circuits:** the three wires — LIVE (red insulation), NEUTRAL (black), EARTH (green); 220 V between live and neutral; every appliance in PARALLEL with its own switch ON THE LIVE wire; the earth wire bolted to metal bodies (press, toaster, fridge) so leakage takes the low-resistance path and never the user. Overloading (too many appliances on one socket, or a voltage hike) and short-circuiting (live meets neutral directly) — the two named dangers the fuse answers.
7. **Close (1 para):** the household ledger is closed — the circuit delivers, rates, bills and protects; the next seat turns to the companion discovery the current carries with it: MAGNETISM, and the taster the deep book will inherit: `pf-the-magnetic-taster`.

## Quiz key [3,0,2,1,0] — item plan
1. (key 3) Joule's law reads H = I²Rt (option 3), not IRt / VI²t / IR²t.
2. (key 0) 1 kWh = 3.6 × 10⁶ J (option 0); the meter's 'unit' is the kilowatt-hour.
3. (key 2) A 220 V, 100 W bulb's filament resistance is 484 Ω (option 2) — V²/P, not V/P or P/V.
4. (key 1) The earth wire's insulation is GREEN (option 1) — live red, neutral black, earth green.
5. (key 0) The fuse protects by MELTING first and opening the circuit (option 0); it does not store current or add voltage.

## Exercises (12, L1..L6 x 2)
L1: state Joule's law in words; name the commercial unit of electrical energy. L2: H = I²Rt arithmetic (2 A through 5 Ω for 10 min → 12,000 J; a 60 W bulb for 10 h → 0.6 kWh); P = VI arithmetic (a 12 V lamp drawing 2 A → 24 W). L3: the Ex 11.11 chain retold (√(H/Rt) → 5 A → 20 V); why the fuse wire's melting point must be LOW. L4: the ratings ladder (220 V 60 W → 0.27 A, 806.7 Ω; 100 W → 0.45 A, 484 Ω) with the brighter-lower-R argument; the Ex 11.10 iron retold (3.82 A/57.6 Ω; 1.64 A/134.15 Ω). L5: the full bill (ten 60 W bulbs, 5 h a night, 30 days, Rs 6/unit → 90 kWh, Rs 540); the fridge bill retold with the meter's arithmetic (96 × 3 = 288). L6: 'a fuse blows because the appliance consumes too much charge' retired (it blows on CURRENT — I²Rt in the fuse wire itself); 'the earth wire carries the usual current' retired (it is a standby path for leakage; the circuit's current lives in live and neutral).

## Figure plan (body >= 3; solution figures where they aid)
- BODY 1 (Joule's law): a resistor in a circuit with the energy ledger drawn as three arrows leaving the element — glow (filament), melt (fuse wire), cook (coil) — each labelled.
- BODY 2 (power forms + ratings): a panel with the three power forms written honestly (P = VI, I²R, V²/R) beside two bulb ratings (60 W → 806.7 Ω, 100 W → 484 Ω) as a bar-ladder of resistance values.
- BODY 3 (domestic circuits): the house wiring sketch — live (red line), neutral (black line), earth (green dashed line) running to two parallel appliances with their own switches, the earth wire bolted to a metal body, the main fuse on the live line. Use the slate hexes for the wire colours as an HONEST map (red #dc2626, black #1e293b, blue #2563eb standing in for green per the palette law, the caption naming the real colours).
- SOLUTION figures: the bill-time line sketch (L5, the 90 kWh accumulation); the fuse-in-circuit sketch (L6) with the melt point marked.

## Pinned numbers (pre-verified in scripts/pin_check_pf10.py; quote exactly)
H = I²Rt; Ex 11.11: 100 J/s in 4 Ω → I = 5 A, V = 20 V; P = VI = I²R = V²/R; Ex 11.12: 220 × 0.50 = 110 W; 100 W bulb: 0.45 A, 484 Ω; 60 W: 0.27 A, 806.7 Ω; Ex 11.10: 840 W → 3.82 A, 57.6 Ω; 360 W → 1.64 A, 134.15 Ω; motor 5 A × 220 V = 1100 W, 2 h → 2.2 kWh; 1 kWh = 3.6 × 10⁶ J; Ex 11.13: 96 kWh, Rs 288.00; ten 60 W bulbs 5 h × 30 d = 90 kWh, Rs 540; live red, neutral black, earth green; 220 V; 15 A and 5 A circuits. Only the 11 slate hexes.
