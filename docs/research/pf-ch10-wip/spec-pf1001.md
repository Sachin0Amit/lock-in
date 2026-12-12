# BRIEF seat 1001 — lesson 10.1 'Charge, Current and Voltage' (part-pf1001.ts, letter S)

Read `docs/research/pf-ch10-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.
REFERENCE ON DISK (study before writing; study-never-reproduce absolute): `docs/research/pf-ch10-wip/jesc111.txt` (class 10 ch.11 §11.1-11.2 — the electric circuit, current I = Q/t, the 6.25 × 10¹⁸-electron register, potential difference V = W/Q, the volt, the voltmeter-in-parallel law, Examples 11.1-11.2) and `docs/research/pf-ch10-wip/hesc111.txt` (class 8 ch.11 — the conduction tester, distilled water a poor conductor, salt water conducts). School first-pass depth (no-duplication contract — the deep electricity-and-magnetism book owns the class 11-12 arc; leph203.txt on disk for doorsteps only).

## Identity
- File: `docs/research/pf-ch10-wip/part-pf1001.ts`; export `lessonPf1001`; harness `v-pf1001.ts`.
- id `pf-charge-current-and-voltage`, number `10.1`, title `Charge, Current and Voltage`.
- concepts (exact, 7): `['the electric circuit as a closed loop', 'electric charge and the coulomb', 'current as the rate of flow of charge', 'potential difference and the volt', 'charging by friction, conduction and induction', 'conductors, insulators and the electroscope', 'voltage sources: the cell and the battery']`
- sources (exact): `['ncert-class10-electricity', 'ncert-class8-chemical-effects', 'ncert-leph203-current-electricity', 'school-electricity-web-register']`
- prerequisites: `['pf-the-light-register']`

## Arc (sections in order)
1. **Opening (2 paras):** ch.9 closed at its register (pf-the-light-register) with light bending through lenses and colours splitting in prisms. This final chapter of the book turns to the invisible traveller that runs the modern world: ELECTRIC CHARGE, moving in a closed race track called a circuit. Name the whole chapter ladder (charge/current/voltage → resistance arithmetic → series-parallel grouping → heating and power → the magnetic taster → the register). Anchor: flip a switch and a room lights before you can think — something moved through the wires faster than any message, and this chapter names it.
2. **The circuit and its charge:** an electric circuit = the closed conducting loop; break the loop and the flow dies mid-stride. Charge itself: the rubbing register (a plastic comb through dry hair — both bodies left charged, opposite signs); charging by friction, by conduction (contact → SAME charge), by induction (approach without contact → the near face charged opposite; temporary unless an earth path is provided). Conductors vs insulators (metals, the human body, the earth, salt solutions vs glass, rubber, ebonite, dry paper); the hesc111 register: plain/distilled water is a POOR conductor, salt water conducts — the conduction tester with its LED.
3. **Current — the rate of flow:** I = Q/t; 1 ampere = 1 coulomb per second; the coulomb defined through the electron: 1 C = the charge of about 6.25 × 10¹⁸ electrons (e = 1.6 × 10⁻¹⁹ C). Worked example (NCERT Ex 11.1 as our own): a bulb filament draws 0.5 A for 10 minutes → Q = 300 C. The ammeter sits IN SERIES with very low resistance so it does not disturb what it measures.
4. **Voltage — the push:** charges do not flow on their own, just as water does not flow through a flat tube; the potential difference V = W/Q, 1 volt = 1 joule per coulomb. Worked (NCERT Ex 11.2 as our own): moving 2 C across a PD of 12 V takes W = 24 J. The voltmeter sits IN PARALLEL with very high resistance. A terms block: charge, coulomb, ampere, volt, potential difference.
5. **The electroscope and induced charges:** the two-leaf electroscope — charge the cap, both leaves carry LIKE charge, they repel and spread; the spread measures the charge; touch the cap and the earth path drains it. Induced charges: a charged rod near a neutral conductor pulls opposite charge to the near face, leaves like charge on the far face, and the object stays neutral overall.
6. **Voltage sources — 'pumping' charges:** the cell maintains its terminal potential difference by chemical action (chemical energy → electrical energy); the battery = cells in series; a battery of three 2 V cells delivers 6 V; the pump analogy named honestly (the pointer's '"Pumping" Charges' line): the source lifts charge uphill on one leg so it can run downhill through the circuit, over and over. The circuit-symbols register (Table 11.1): cell, battery, open/closed key, wire joint, wires crossing without joining, bulb, resistor, rheostat, ammeter, voltmeter — draw the symbols figure.
7. **Close (1 para):** charge and push are named; the next seat measures what the push fights — resistance, and the arithmetic that Ohm built on it: `pf-resistance-arithmetic`.

## Quiz key [1,0,3,1,2] — item plan
1. (key 1) An electric circuit is a CLOSED conducting loop (option 1), not an open path / a source alone / a one-way street of electrons.
2. (key 0) 1 coulomb ≈ 6.25 × 10¹⁸ electron charges (option 0), not 10¹⁸/10²⁰/6.25 × 10¹⁹ orders.
3. (key 3) A voltmeter is connected IN PARALLEL across the element (option 3), because its resistance is very high; the ammeter sits in series.
4. (key 1) Charging by CONDUCTION gives the contacted body the SAME charge as the charger (option 1); induction gives the near face the opposite charge.
5. (key 2) A battery of three 2 V cells in series delivers 6 V (option 2); mis-stated options around it.

## Exercises (12, L1..L6 x 2)
L1: define the electric circuit and name the instrument that measures current; state 1 A in coulombs per second. L2: Q = It arithmetic (2 A for 5 min → 600 C; a torch draws 0.2 A for 1 min → 12 C); sort six substances into conductors/insulators (copper wire, glass rod, the human body, dry paper, salt solution, ebonite). L3: the 6.25 × 10¹⁸ register argued from e = 1.6 × 10⁻¹⁹ C (1/e with the arithmetic shown); explain why the ammeter's resistance must be very low. L4: W = QV arithmetic (20 C lifted through 12 V → 240 J; how much charge a 9 V source pushes when the source spends 45 J → 5 C); the electroscope leaf-spread explained. L5: charging-by-induction walk-through with the earthing step (the near face, the earth touch, the removal order); why distilled water fails the conduction tester while salt water passes. L6: 'the current in a torch is the electrons starting from the switch' retired honestly (the push travels, every charge in the loop starts together — the drift doorstep named for the deep book); 'a cell stores current' retired (it stores chemical energy and pumps charge).

## Figure plan (body >= 3; solution figures where they aid)
- BODY 1 (the circuit): a closed rectangular loop with a battery, a bulb, a closed key and an ammeter in series, current arrow labelled I, every element labelled in clear whitespace.
- BODY 2 (charging by the three routes): three small panels — friction (comb + hair, plus/minus strips), conduction (charged rod touching a sphere), induction (rod NEAR a sphere with the near face minus, far face plus, the earth line dashed).
- BODY 3 (the symbols register): the Table 11.1 symbols drawn in a labelled grid — cell, battery, key open/closed, wire joint, crossing wires, bulb, resistor, rheostat, ammeter, voltmeter.
- SOLUTION figures: the induction walk-through (L5) as a three-step strip; the electroscope (L4) with leaves spread.

## Pinned numbers (pre-verified in scripts/pin_check_pf10.py; quote exactly)
I = Q/t; 1 A = 1 C/s; 1 C = 6.25 × 10¹⁸ electrons (e = 1.6 × 10⁻¹⁹ C); 0.5 A × 600 s = 300 C; V = W/Q; 1 V = 1 J/C; 2 C × 12 V = 24 J; battery of three 2 V cells = 6 V; ammeter series/low-R, voltmeter parallel/high-R; distilled water poor conductor, salt water conducts. Only the 11 slate hexes.
