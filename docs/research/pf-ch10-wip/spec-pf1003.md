# BRIEF seat 1003 — lesson 10.3 'Series and Parallel Grouping' (part-pf1003.ts, letter U)

Read `docs/research/pf-ch10-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.
REFERENCE ON DISK (study before writing; study-never-reproduce absolute): `docs/research/pf-ch10-wip/jesc111.txt` (class 10 ch.11 §11.6 — resistors in series (Ex 11.7), resistors in parallel (Ex 11.8), the mixed circuit (Ex 11.9), the fairy-lights disadvantage, the NCERT question register Q2/Q4/Q5) and `docs/research/pf-ch10-wip/leph203.txt` (doorstep register only). School first-pass depth.

## Identity
- File: `docs/research/pf-ch10-wip/part-pf1003.ts`; export `lessonPf1003`; harness `v-pf1003.ts`.
- id `pf-series-and-parallel-grouping`, number `10.3`, title `Series and Parallel Grouping`.
- concepts (exact, 7): `['resistors in series: one path, one current', 'the series law Rs = R1 + R2 + R3', 'resistors in parallel: one voltage, divided currents', 'the parallel law 1/Rp = 1/R1 + 1/R2 + 1/R3', 'mixed grouping: pockets first, then the leftovers', 'why house wiring is parallel', 'the series trap: fairy lights and failed circuits']`
- sources (exact): `['ncert-class10-electricity', 'ncert-leph203-current-electricity', 'school-electricity-web-register']`
- prerequisites: `['pf-resistance-arithmetic']`

## Arc (sections in order)
1. **Opening (2 paras):** 10.2 (pf-resistance-arithmetic) armed the single element with Ohm's arithmetic; real circuits chain elements together in two honest patterns — one after another (SERIES) or side by side (PARALLEL). Name both, promise the mixed case, and carry the chapter's question: why does the house wire its devices one way and the fairy lights the other?
2. **Series — one path, one current:** the same current MUST run through every element (the charge has nowhere else to go); the voltages add; Rs = R1 + R2 + R3 + … Worked (NCERT Ex 11.7 as our own): lamp 20 Ω in series with a 4 Ω conductor on a 6 V battery → Rs = 24 Ω, I = 0.25 A, V(lamp) = 5 V, V(conductor) = 1 V — and 5 + 1 = 6 (the voltage ledger closes). Derivation block: Rs = sum from V = V1 + V2 with the same I.
3. **Parallel — one voltage, divided currents:** every branch feels the SAME battery voltage; the branch currents add; 1/Rp = 1/R1 + 1/R2 + 1/R3 + …; Rp is SMALLER than the smallest branch. Worked (NCERT Ex 11.8 as our own): 5, 10, 30 Ω in parallel on 12 V → branch currents 2.4, 1.2, 0.4 A, total 4.0 A; 1/Rp = 1/3 → Rp = 3 Ω. Derivation block: 1/Rp = sum from I = I1 + I2 + I3 with the same V. Callout: Rp below the smallest branch — the surprise the arithmetic proves.
4. **Mixed grouping:** reduce the parallel pockets first, then add the series leftovers. Worked (NCERT Ex 11.9 as our own): (10 || 40) = 8 Ω, (30 || 20 || 60) = 10 Ω, in series → 18 Ω; on 12 V the circuit draws 0.67 A. The habit named: label pockets, collapse them, add the chain.
5. **The series trap and the parallel choice:** the fairy lights — one dead bulb kills the whole string, and the electrician hunts the dead one bulb by bulb; the bulb-vs-heater current mismatch (10.2's Ex 11.3 note) named as the reason they can never share one series line. The parallel choice: every device gets its rated 220 V, each has its own switch, one failure spares the rest; the house splits into a 15 A power line (geysers, coolers) and a 5 A lighting line (bulbs, fans). A comparison table block: series vs parallel (path count, current, voltage, resistance law, failure behaviour, the household verdict).
6. **The question register (worked):** NCERT Q4 — 2, 3, 6 Ω make 4 Ω as 2 + (3 || 6 = 2) and 1 Ω as 2 || 3 || 6; NCERT Q5 — four coils 4, 8, 12, 24 Ω: series 48 Ω (highest), parallel 2 Ω (lowest, 1/4 + 1/8 + 1/12 + 1/24 = 1/2); NCERT Q2 — lamp 100 Ω || toaster 50 Ω || filter 500 Ω on 220 V: Rp = 31.25 Ω, I = 7.04 A, and the iron that takes the same current is 31.25 Ω. Weave these as examples/exercises, not as a dump.
7. **Close (1 para):** grouping mastered — the circuit's shape is arithmetic now; the next seat asks what the wires DO with the energy they carry: heating, power and the household's rupee arithmetic: `pf-heating-and-power-in-circuits`.

## Quiz key [1,2,3,1,0] — item plan
1. (key 1) In a series chain the SAME current runs through every element (option 1); the voltage is what divides.
2. (key 2) Three resistors in parallel: the equivalent is SMALLER than the smallest branch (option 2).
3. (key 3) The parallel law reads 1/Rp = 1/R1 + 1/R2 + 1/R3 (option 3); Rp = sum is the series law.
4. (key 1) 3 Ω || 6 Ω = 2 Ω (option 1) — the product-over-sum check 18/9.
5. (key 0) House appliances are wired in parallel so each gets the full 220 V and its own switch (option 0); one failure spares the rest.

## Exercises (12, L1..L6 x 2)
L1: state the series law and name the quantity that stays the same in a parallel bank. L2: series arithmetic (1 + 2 + 3 Ω → 6 Ω; a 2 Ω and a 4 Ω on a 12 V battery in series → I = 2 A); parallel pair arithmetic (6 || 3 → 2 Ω; 4 || 4 → 2 Ω). L3: the Ex 11.7 lamp-and-conductor ledger retold (24 Ω, 0.25 A, 5 V + 1 V = 6 V); why Rp < smallest branch argued honestly. L4: the Ex 11.8 bank retold with our own connectives (2.4/1.2/0.4 A; Rp = 3 Ω); the product-over-sum shortcut proven on pairs (6×3/9 = 2; 10×40/50 = 8). L5: the Ex 11.9 mixed circuit retold pocket-by-pocket (8 + 10 = 18 Ω; 12/18 = 0.67 A); the Q5 coils ladder (48 Ω vs 2 Ω with the four-reciprocals arithmetic). L6: 'a series circuit wastes no current' retired (the SAME current is the point; it is not divided or lost); 'parallel circuits split the voltage' retired (they share the voltage equally; they SPLIT the current).

## Figure plan (body >= 3; solution figures where they aid)
- BODY 1 (series): the Ex 11.7 circuit drawn to the circuit-diagram law — battery, lamp (bulb symbol), 4 Ω resistor in a closed loop, I arrow, the 5 V/1 V labels riding the elements.
- BODY 2 (parallel): the Ex 11.8 bank — a battery rail with three honest parallel branches (5/10/30 Ω), branch currents labelled 2.4/1.2/0.4 A, the total 4.0 A on the main line.
- BODY 3 (mixed): the Ex 11.9 circuit with the two pockets boxed and labelled (8 Ω, 10 Ω) and the series link drawn.
- SOLUTION figures: the Q4 4 Ω construction sketch (2 + (3||6)); the Q2 three-appliance bank sketch (100/50/500 on 220 V).

## Pinned numbers (pre-verified in scripts/pin_check_pf10.py; quote exactly)
Rs = R1 + R2 + R3; Ex 11.7: 24 Ω, 0.25 A, 5 V + 1 V; 1/Rp = Σ1/Ri; Ex 11.8: 2.4/1.2/0.4 A, total 4.0 A, Rp = 3 Ω; Ex 11.9: 8 + 10 = 18 Ω, I = 0.67 A; Q4: 4 Ω = 2 + 2, 1 Ω = 2||3||6; Q5: 48 Ω vs 2 Ω (1/4+1/8+1/12+1/24 = 1/2); Q2: Rp = 31.25 Ω, I = 7.04 A, iron 31.25 Ω; 15 A power line, 5 A lighting line. Only the 11 slate hexes.
