# BRIEF seat 1002 — lesson 10.2 'Resistance Arithmetic' (part-pf1002.ts, letter T)

Read `docs/research/pf-ch10-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.
REFERENCE ON DISK (study before writing; study-never-reproduce absolute): `docs/research/pf-ch10-wip/jesc111.txt` (class 10 ch.11 §11.3-11.5 — Ohm's law, R = V/I, the factors of resistance, resistivity ρ = RA/l, Table 11.2 THE RESISTIVITY REGISTER, Examples 11.3-11.6, the rheostat) and `docs/research/pf-ch10-wip/leph203.txt` (class 12 ch.3 — read for the doorstep register only; the deep book owns drift and mobility). School first-pass depth (no-duplication contract).

## Identity
- File: `docs/research/pf-ch10-wip/part-pf1002.ts`; export `lessonPf1002`; harness `v-pf1002.ts`.
- id `pf-resistance-arithmetic`, number `10.2`, title `Resistance Arithmetic`.
- concepts (exact, 7): `['Ohm\u2019s law V = IR', 'resistance and the ohm', 'the factors of resistance: length, area, material', 'resistivity and the ohm metre', 'the Table 11.2 resistivity register', 'the rheostat as a variable resistor', 'resistivity and temperature']`
- sources (exact): `['ncert-class10-electricity', 'ncert-leph203-current-electricity', 'school-electricity-web-register']`
- prerequisites: `['pf-charge-current-and-voltage']`

## Arc (sections in order)
1. **Opening (2 paras):** 10.1 (pf-charge-current-and-voltage) named the charge and the push. This seat measures the opposition: the same 220 V source drives 0.18 A through a bulb filament and 2.2 A through a heater coil — the difference is RESISTANCE. Ohm's law V ∝ I at constant temperature, V = IR, R = V/I, 1 ohm = 1 V/A. Worked (NCERT Ex 11.3 as our own, both parts). Worked (NCERT Ex 11.4 as our own): the heater's 60 V/4 A → R = 15 Ω; at 120 V the same coil draws 8 A — the resistance did not care about the change.
2. **The factors of resistance:** R ∝ l (longer wire, harder journey), R ∝ 1/A (wider pipe, easier flow), and the material. Worked (NCERT Ex 11.6 as our own): replace a 4 Ω wire by one of length l/2 and area 2A → R = 1 Ω. Thick wire vs thin wire answered honestly (current flows more easily through the thick wire — more area, less resistance).
3. **Resistivity and the Table 11.2 register:** ρ = RA/l, unit ohm metre; resistivity belongs to the MATERIAL. Worked (NCERT Ex 11.5 as our own): R = 26 Ω, l = 1 m, d = 0.3 mm → A = πd²/4 = 7.069 × 10⁻⁸ m² → ρ = 1.84 × 10⁻⁶ Ω m → the table names it manganese. THE TABLE (draw it as a register table block): conductors silver 1.60 × 10⁻⁸, copper 1.62 × 10⁻⁸, aluminium 2.63 × 10⁻⁸, tungsten 5.20 × 10⁻⁸, nickel 6.84 × 10⁻⁸, iron 10.0 × 10⁻⁸, chromium 12.9 × 10⁻⁸, mercury 94.0 × 10⁻⁸, manganese 1.84 × 10⁻⁶; alloys manganin 44 × 10⁻⁸, constantan 49 × 10⁻⁸, nichrome 100 × 10⁻⁸ (all Ω m); insulators glass 10¹⁰-10¹⁴, hard rubber 10¹³-10¹⁶, ebonite 10¹⁵-10¹⁷, diamond 10¹²-10¹³, paper (dry) 10¹². The reading lesson: an alloy resists harder than its parents (nichrome ~62× copper), and the insulator band sits ~25 orders of magnitude above the metals.
4. **Materials doing their jobs:** wires are copper (low ρ, ductile); heater coils are nichrome (high ρ so the WIRE does the heating, and it will not oxidise readily); the bulb filament is tungsten (ρ high enough to glow and a melting point near 3400 °C). Callout (exam): the resistivity values are given, never memorised — the table is the working tool.
5. **The rheostat:** a variable resistor — a sliding contact along a coiled track; the symbol; the uses (fan-speed, volume, dimming). Why the symbol shows a resistor with an arrow.
6. **Resistivity and temperature:** both R and ρ vary with temperature; metals resist MORE as they warm (the honest caveat — the mechanism belongs to the deep book). The bulb's cold-vs-glowing filament named as the everyday witness.
7. **Close (1 para):** one element, one resistance — arithmetic in hand; the next seat groups elements into circuits where the arithmetic compounds: `pf-series-and-parallel-grouping`.

## Quiz key [0,3,1,2,1] — item plan
1. (key 0) Ohm's law at constant temperature: V = IR (option 0), not V ∝ I² / V ∝ R / R ∝ V always.
2. (key 3) Doubling a wire's length AND halving its area multiplies its resistance by 4 (option 3) — R ∝ l/A.
3. (key 1) The resistivity of a material depends on the MATERIAL (and temperature), not on length or thickness (option 1).
4. (key 2) Heater coils are nichrome (option 2) — high resistivity and it will not oxidise readily; copper is for connecting wires.
5. (key 1) A metal wire's resistance RISES as it warms (option 1).

## Exercises (12, L1..L6 x 2)
L1: state Ohm's law with its condition; give the unit of resistance in volts per ampere. L2: V = IR arithmetic (a 12 V battery through 240 Ω → 0.05 A; what resistance draws 0.5 A from a 6 V battery → 12 Ω); classify three resistivities as conductor/alloy/insulator from the table. L3: Ex 11.3's two-part arithmetic retold with our own words; why the heater coil's R does not change when V is doubled (R is the coil's own property). L4: R ∝ l/A ratio arithmetic (a wire's R = 8 Ω; same material four times as long, half the area → 64 Ω); the ρ = RA/l worked back (find A for a copper wire R = 1.62 Ω, l = 1 m → A = 10⁻⁸ m²). L5: the Ex 11.5 method on a new witness (R = 13 Ω, l = 1 m, d = 0.3 mm → ρ = 9.2 × 10⁻⁷ Ω m; state the method's answer as the arithmetic — no invented metal name). L6: 'thick wires have more resistance' retired with the area law; 'the rheostat adds voltage' retired (it adds resistance; the current follows).

## Figure plan (body >= 3; solution figures where they aid)
- BODY 1 (Ohm's law): a circuit with a battery, a rheostat, an ammeter and a voltmeter across the resistor, PLUS a V-I graph panel: an honest straight line through the origin, axes labelled V (y) and I (x).
- BODY 2 (the factors): a wire drawn three ways — longer (same ρ), thicker (same length), the l/2-and-2A replacement — with R values labelled from the pinned Ex 11.6 arithmetic.
- BODY 3 (the resistivity ladder): a log-scale ladder figure from metals (10⁻⁸) up alloys (10⁻⁷-10⁻⁶) to insulators (10¹²-10¹⁷), three labelled bands with witness names.
- SOLUTION figures: the l/2-and-2A wire sketch (L4); the ρ = RA/l measurement sketch with d and l marked (L5).

## Pinned numbers (pre-verified in scripts/pin_check_pf10.py; quote exactly)
V = IR; 1 Ω = 1 V/A; 220 V: 1200 Ω → 0.18 A, 100 Ω → 2.2 A; 60 V/4 A → 15 Ω, 120 V → 8 A; 4 Ω → l/2 & 2A → 1 Ω; ρ = RA/l; R = 26 Ω, l = 1 m, d = 0.3 mm → A = 7.069 × 10⁻⁸ m², ρ = 1.84 × 10⁻⁶ Ω m (manganese); Table 11.2 values as listed in the arc; nichrome ≈ 62 × copper; tungsten melting point ≈ 3400 °C. Only the 11 slate hexes.
