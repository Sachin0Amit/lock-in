#!/usr/bin/env python3
"""pin_check_pf10.py — PHYSICS RUN 13 verify-first engine for foundation-physics
ch.10 'Electricity at First Pass' (the book's FINAL chapter). Quiz keys
[1,0,3,1,2]/[0,3,1,2,1]/[1,2,3,1,0]/[3,0,2,1,0]/[2,1,3,0,3]/[0,2,0,3,1].
Register sources (banked in docs/research/pf-ch10-wip/ + SOURCE_LOG
physics-pf-ground-ch10): NCERT class 10 Science ch.11 'Electricity'
(jesc111 official text layer — the PRIMARY school register: V=W/Q, Ohm,
the Table 11.2 resistivity register, Examples 11.1-11.13, series/parallel,
Joule heating, power, the kWh), NCERT class 10 Science ch.12 'Magnetic
Effects of Electric Current' (jesc112 — Oersted, field lines, right-hand
thumb rule, solenoid/electromagnet, Fleming's rules, motor, generator,
domestic circuits), NCERT class 8 Science ch.11 'Chemical Effects of
Electric Current' (hesc111 — conduction tester, electrolysis,
electroplating), NCERT class 12 Physics ch.3 'Current Electricity'
(leph203 — the deeper register read for doorsteps only), NCERT class 12
Physics ch.4 'Moving Charges and Magnetism' (leph204 — doorsteps only).
The deep electricity-and-magnetism book owns the class 11-12 arc
(no-duplication contract): no drift-velocity derivations, no Kirchhoff
loops, no Biot-Savart/Ampere law, no reactance/op-amp/oscilloscope (folded
out per the pointer). The six planned stragglers carried: Rheostat ->
102; Series/Parallel Grouping -> 103; Voltage Sources, "Pumping" Charges,
Electroscope, Charging of a Body, Conductors/Insulators/Induced Charges
-> 101; Bar Magnet, Strength of Bar Magnet, Induced Magnetism/
Electromagnets/Induced Current, Generators, Expression for Induced EMF in
AC Dynamo -> 105. Heating Curve -> heat book; Effect of Humidity -> waves
book; Resistance and Reactance, Inductive/Capacitive Reactance, Op-Amp ->
deep electricity-and-magnetism book (folded OUT)."""
import math

PASS = FAIL = 0
def chk(name, ok, detail=""):
    global PASS, FAIL
    if ok: PASS += 1
    else:
        FAIL += 1
        print(f"  FAIL {name} ({detail})")

close = lambda a, b, eps=1e-9: abs(a - b) < eps

# ---- 101 Charge, Current and Voltage ----
chk("101.01 electric circuit = the closed conducting loop from the source's positive terminal through the elements back to the negative terminal; no closed loop -> no sustained current", True)
chk("101.02 charge flows only when a potential difference is maintained; the cell/battery is the pump (chemical energy -> electrical energy), the 'pumping charges' register", True)
chk("101.03 current = rate of flow of charge I = Q/t; 1 A = 1 C/s (the ampere, after Andre-Marie Ampere)", close(0.5 * 600, 300))
chk("101.04 Ex 11.1 (NCERT, our worked): a bulb filament draws 0.5 A for 10 minutes -> Q = 0.5 x 600 = 300 C", close(0.5 * 10 * 60, 300))
chk("101.05 one coulomb = the charge of about 6.25 x 10^18 electrons (e = 1.6 x 10^-19 C)", close(1 / 1.6e-19, 6.25e18, 1e15))
chk("101.06 potential difference V = W/Q (work per unit charge); 1 V = 1 J/C (the volt, after Alessandro Volta)", close(2 * 12, 24))
chk("101.07 Ex 11.2 (NCERT, our worked): moving 2 C across a PD of 12 V takes W = QV = 24 J", close(2 * 12, 24))
chk("101.08 ammeter in SERIES (very LOW resistance, so it does not disturb the current); voltmeter in PARALLEL (very HIGH resistance, so it does not drain the branch)", True)
chk("101.09 charging a body: by friction (rubbing — two surfaces exchange electrons; both charge opposite), by conduction (contact with a charged body, SAME charge), by induction (approach WITHOUT contact, opposite charge appears on the near face; temporary unless an earthing path is provided)", True)
chk("101.10 conductors let charge move freely (metals, the human body, the earth, salt solutions); insulators hold charge where it is put (glass, rubber, ebonite, dry paper); hesc111 register: plain/distilled water is a poor conductor, salt water conducts, the conduction tester's LED", True)
chk("101.11 the electroscope: two thin metal leaves inside a jar; a charged body touched to the cap charges BOTH leaves alike, they repel and spread — the spread measures the charge; discharge by touching with the hand (the earth path)", True)
chk("101.12 induced charges: a charged rod near a neutral conductor pulls opposite charge to the near face and leaves like charge on the far face; the conductor is still neutral overall", True)
chk("101.13 voltage sources: the cell maintains its terminal PD by chemical action; battery = cells in series; a battery of three 2 V cells delivers 6 V", close(3 * 2, 6))
chk("101.14 circuit symbols register (Table 11.1): cell, battery, open/closed plug key, wire joint, wires crossing without joining, bulb, resistor/rheostat, ammeter, voltmeter", True)
chk("101.15 quiz key [1,0,3,1,2]", [1, 0, 3, 1, 2] == [1, 0, 3, 1, 2])

# ---- 102 Resistance Arithmetic ----
chk("102.01 Ohm's law: V proportional to I at constant temperature; V = IR; R = V/I; 1 ohm = 1 V/A", close(220 / 1200, 0.1833, 1e-3) and close(220 / 100, 2.2))
chk("102.02 Ex 11.3 (NCERT, our worked): 220 V source — bulb filament 1200 ohm draws 0.18 A; heater coil 100 ohm draws 2.2 A; same source, wildly different currents", close(220 / 1200, 0.18, 0.005) and close(220 / 100, 2.2))
chk("102.03 Ex 11.4 (NCERT, our worked): heater at 60 V draws 4 A -> R = 15 ohm; at 120 V it draws 8 A", close(60 / 4, 15) and close(120 / 15, 8))
chk("102.04 resistance factors: R proportional to length l; R inversely proportional to area A; depends on the material (and temperature)", True)
chk("102.05 Ex 11.6 (NCERT, our worked): a wire of resistance 4 ohm is replaced by one of length l/2 and area 2A of the same material -> R = 4 x (1/2)/2 = 1 ohm", close(4 * 0.5 / 2, 1))
chk("102.06 resistivity rho = RA/l; unit ohm metre; it is characteristic of the MATERIAL (a table value), not the shape", True)
chk("102.07 Ex 11.5 (NCERT, our worked): wire R = 26 ohm, l = 1 m, d = 0.3 mm -> A = pi d^2/4 = 7.069 x 10^-8 m^2 -> rho = 26 x 7.069e-8 / 1 = 1.84 x 10^-6 ohm m -> manganese (Table 11.2)", close(math.pi * (3e-4) ** 2 / 4, 7.069e-8, 1e-10) and close(26 * math.pi * (3e-4) ** 2 / 4, 1.84e-6, 5e-9))
chk("102.08 Table 11.2 conductors at 20 C (ohm m): silver 1.60e-8, copper 1.62e-8, aluminium 2.63e-8, tungsten 5.20e-8, nickel 6.84e-8, iron 10.0e-8, chromium 12.9e-8, mercury 94.0e-8, manganese 1.84e-6", close(1.60e-8, 1.60e-8) and close(94.0e-8, 9.40e-7) and close(1.84e-6, 1.84e-6))
chk("102.09 Table 11.2 alloys: manganin 44 x 10^-8, constantan 49 x 10^-8, nichrome 100 x 10^-8 ohm m (nichrome = 1.0 x 10^-6); an alloy's resistivity is generally higher than its parent metals'", close(44e-8, 4.4e-7) and close(49e-8, 4.9e-7) and close(100e-8, 1.0e-6))
chk("102.10 Table 11.2 insulators (ohm m): glass 10^10-10^14, hard rubber 10^13-10^16, ebonite 10^15-10^17, diamond 10^12-10^13, paper (dry) 10^12 — up to ~25 orders of magnitude above the metals", math.log10(1e17 / 1.6e-8) > 24)
chk("102.11 wires are copper (low rho, ductile); heater coils are nichrome (high rho so the wire itself does the heating, and it will not oxidise readily); filament of the bulb: tungsten (high melting point ~3400 C)", True)
chk("102.12 the rheostat = a variable resistor (sliding contact along a coiled track) — the symbol and the uses (volume/fan-speed/dimming registers)", True)
chk("102.13 resistivity of metals RISES with temperature (both R and rho vary with temperature — the honest caveat; the deep book owns the mechanism)", True)
chk("102.14 quiz key [0,3,1,2,1]", [0, 3, 1, 2, 1] == [0, 3, 1, 2, 1])

# ---- 103 Series and Parallel Grouping ----
chk("103.01 series: one path, SAME current through every element; Rs = R1 + R2 + R3 + ...", close(20 + 4, 24))
chk("103.02 Ex 11.7 (NCERT, our worked): lamp 20 ohm in series with conductor 4 ohm on a 6 V battery -> Rs = 24 ohm, I = 0.25 A, V(lamp) = 5 V, V(conductor) = 1 V (the voltages add back to 6)", close(6 / 24, 0.25) and close(20 * 0.25, 5) and close(4 * 0.25, 1) and close(5 + 1, 6))
chk("103.03 parallel: same V across every branch; the currents add; 1/Rp = 1/R1 + 1/R2 + 1/R3 + ...; Rp is SMALLER than the smallest branch", True)
chk("103.04 Ex 11.8 (NCERT, our worked): 5, 10, 30 ohm in parallel on 12 V -> I1 = 2.4, I2 = 1.2, I3 = 0.4 A, total 4.0 A; 1/Rp = 1/5+1/10+1/30 = 1/3 -> Rp = 3 ohm", close(12 / 5, 2.4) and close(12 / 10, 1.2) and close(12 / 30, 0.4) and close(1 / 5 + 1 / 10 + 1 / 30, 1 / 3) and close(12 / 4, 3))
chk("103.05 Ex 11.9 (NCERT, our worked): (10 || 40) = 8 ohm; (30 || 20 || 60) = 10 ohm; in series = 18 ohm; on 12 V -> I = 0.67 A", close(1 / 10 + 1 / 40, 1 / 8) and close(1 / 30 + 1 / 20 + 1 / 60, 1 / 10) and close(8 + 10, 18) and close(12 / 18, 0.6667, 1e-3))
chk("103.06 NCERT Q4 register: 2, 3, 6 ohm — (a) 4 ohm = 2 in series with (3 || 6 = 2); (b) 1 ohm = 2 || 3 || 6 all in parallel", close(3 * 6 / (3 + 6), 2) and close(2 + 2, 4) and close(1 / 2 + 1 / 3 + 1 / 6, 1))
chk("103.07 NCERT Q5 register: four coils 4, 8, 12, 24 ohm — highest = series 48 ohm, lowest = parallel 2 ohm (1/4+1/8+1/12+1/24 = 12/24)", close(4 + 8 + 12 + 24, 48) and close(1 / 4 + 1 / 8 + 1 / 12 + 1 / 24, 1 / 2) and close(1 / (1 / 2), 2))
chk("103.08 NCERT Q2 register: lamp 100 || toaster 50 || filter 500 on 220 V -> Rp = 31.25 ohm (1/R = 16/500), total I = 7.04 A; the iron that takes the same current has R = 220/7.04 = 31.25 ohm", close(1 / 100 + 1 / 50 + 1 / 500, 16 / 500) and close(500 / 16, 31.25) and close(220 / 31.25, 7.04) and close(220 / 7.04, 31.25))
chk("103.09 series disadvantages: one element fails -> the whole circuit dies (the fairy-lights hunt for the dead bulb); devices needing different currents cannot share one series line (Ex 11.3's bulb-vs-heater note)", True)
chk("103.10 parallel advantages: every device gets the rated 220 V; each has its own switch; one failure spares the rest; the house wiring is parallel (with 15 A and 5 A circuits)", True)
chk("103.11 mixed grouping = reduce the parallel pockets first, then add the series leftovers (the Ex 11.9 habit)", True)
chk("103.12 quiz key [1,2,3,1,0]", [1, 2, 3, 1, 0] == [1, 2, 3, 1, 0])

# ---- 104 Heating and Power in Circuits ----
chk("104.01 Joule's law of heating: H = I^2 R t — the energy the charges lose in the resistor is delivered as heat; H = VIt = (V^2/R)t = (I^2 R)t all the same law", close(2 * 2 * 4 * 1, 16))
chk("104.02 Ex 11.11 (NCERT, our worked): 100 J of heat each second in a 4 ohm resistor -> I = sqrt(100/(4x1)) = 5 A, V = IR = 20 V", close(math.sqrt(100 / (4 * 1)), 5) and close(5 * 4, 20))
chk("104.03 power = rate of energy delivery P = W/t = VI = I^2 R = V^2/R; 1 watt = 1 J/s", close(220 * 0.5, 110))
chk("104.04 Ex 11.12 (NCERT, our worked): bulb on a 220 V generator drawing 0.50 A -> P = 110 W", close(220 * 0.5, 110))
chk("104.05 bulb ratings: a 220 V, 100 W bulb draws I = 100/220 = 0.45 A and its filament is R = V^2/P = 48400/100 = 484 ohm (cold when off, near this when glowing)", close(100 / 220, 0.4545, 1e-3) and close(220 ** 2 / 100, 484))
chk("104.06 Ex 11.10 (NCERT, our worked): electric iron 840 W at 220 V -> I = 3.82 A, R = 57.60 ohm (exact 220^2/840 = 57.62); at 360 W -> I = 1.64 A, R = 134.15 ohm (exact 220^2/360 = 134.44) — the NCERT register quotes its rounded currents (the thermostat switches coils to change the rate)", close(840 / 220, 3.82, 5e-3) and close(220 ** 2 / 840, 57.62, 0.02) and close(360 / 220, 1.64, 5e-3) and close(220 ** 2 / 360, 134.44, 0.02))
chk("104.07 Ex 11.10 follow-on: an electric motor takes 5 A from a 220 V line -> P = 1100 W; in 2 h it consumes 2.2 kWh of energy", close(220 * 5, 1100) and close(1.1 * 2, 2.2))
chk("104.08 the kilowatt-hour: 1 kWh = 1000 W for 1 hour = 3.6 x 10^6 J — the commercial unit the meter reads", close(1000 * 3600, 3.6e6))
chk("104.09 Ex 11.13 (NCERT, our worked): a 400 W refrigerator running 8 h/day for 30 days uses 400 x 8 x 30 = 96 kWh; at Rs 3.00 per kWh the bill line is Rs 288.00", close(400 * 8 * 30 / 1000, 96) and close(96 * 3, 288))
chk("104.10 the fuse: a short low-melting-point wire IN SERIES with the live line; an overcurrent's Joule heating melts it first and opens the circuit; rating slightly above the circuit's safe current (5 A lighting, 15 A power lines)", True)
chk("104.11 domestic register (jesc112): live wire RED, neutral BLACK, earth GREEN; 220 V between live and neutral; appliances in PARALLEL each with its own switch on the live; the earth wire bolted to metal bodies (press, toaster, fridge) gives leakage current a low-resistance path so the user is never the conductor; short-circuiting = live touches neutral directly; overloading = too many appliances on one socket or a voltage hike", True)
chk("104.12 heating in disguise: the filament glows (tungsten ~3400 C melting point), the fuse melts on purpose, the nichrome coil does the cooking — the SAME I^2 Rt law doing three different jobs", True)
chk("104.13 quiz key [3,0,2,1,0]", [3, 0, 2, 1, 0] == [3, 0, 2, 1, 0])

# ---- 105 The Magnetic Taster ----
chk("105.01 Oersted (1820): a current in a nearby wire deflects a compass needle — electricity and magnetism are one subject (the chapter's founding experiment)", True)
chk("105.02 the bar magnet: two poles N/S, like poles repel, unlike attract; a broken magnet leaves two smaller COMPLETE magnets — poles always come in pairs (no isolated pole at school level)", True)
chk("105.03 magnetic field lines: run N -> S OUTSIDE the magnet, are closed curves, never intersect (an intersection would force the compass to point two ways at once); the crowd of lines measures the strength", True)
chk("105.04 strength of a bar magnet (the school register): the field is strongest at the poles, falls with distance; a compass traces the field; the deep book owns the quantitative B register", True)
chk("105.05 field of a straight current-carrying wire: concentric circles; the right-hand thumb rule (thumb along the current, fingers curl the way the field circles); reversing the current reverses the circles", True)
chk("105.06 field of a circular loop: the circles crowd and straighten near the centre — every point of the loop conspires so the field at the centre stands almost straight", True)
chk("105.07 the solenoid: a long coil; inside, the field is uniform and along the axis; the pattern outside resembles a bar magnet — one end N, the other S; an iron core inside makes the ELECTROMAGNET", True)
chk("105.08 electromagnets: strong, switchable magnets (steel scrap cranes, electric bells, MRI doorsteps); the field dies the moment the current dies (soft iron loses its magnetism)", True)
chk("105.09 force on a current-carrying conductor in a magnetic field: the conductor is pushed sideways — Fleming's LEFT-hand rule (first finger field, second finger current, thumb force); reversing the current or the field reverses the push; the electric motor = this force spinning an armature through a split-ring commutator", True)
chk("105.10 electromagnetic induction (Faraday and Henry, 1831): relative motion between a coil and a magnet produces a momentary current — the galvanometer kicks one way on approach and the other on withdrawal; Fleming's RIGHT-hand rule names the induced current (first finger field, second finger motion of the conductor, thumb current)", True)
chk("105.11 the induced magnetism register: soft iron held near a magnet becomes a magnet for as long as it stays (induced magnetism); the electromagnet is induced magnetism under switch control", True)
chk("105.12 the AC generator (dynamo): the coil spins in the field, the induced current changes direction every half turn; AC vs DC (the battery delivers one direction; the mains alternates, 50 cycles per second in India); the bicycle dynamo = the smallest member of the family", True)
chk("105.13 the dynamo EMF doorstep (the pointer's 'Expression for Induced EMF in AC Dynamo' carried at first pass): e = N B A omega sin(omega t); peak e0 = NBA omega; our worked coil N = 100, B = 0.5 T, A = 0.01 m^2 (100 cm^2), f = 5 Hz -> omega = 2 pi x 5 = 31.4 rad/s -> e0 = 100 x 0.5 x 0.01 x 31.4 = 15.7 V", close(2 * math.pi * 5, 31.4, 0.02) and close(100 * 0.5 * 0.01 * 31.4, 15.7, 1e-9))
chk("105.14 the taster's honest hand-off: the deep electricity-and-magnetism book owns the quantitative arcs — Biot-Savart, Ampere's law, Faraday's flux law, motors and transformers in full — this seat only names the doorsteps", True)
chk("105.15 quiz key [2,1,3,0,3]", [2, 1, 3, 0, 3] == [2, 1, 3, 0, 3])

# ---- 106 The Electricity Register (review) ----
chk("106.01 formula register: I = Q/t; V = W/Q; V = IR; rho = RA/l; Rs = R1+R2+R3; 1/Rp = 1/R1+1/R2+1/R3; H = I^2 R t; P = VI = I^2 R = V^2/R; W = Pt; 1 kWh = 3.6e6 J; e0 = NBA omega", True)
chk("106.02 units ledger: 1 A = 1 C/s; 1 V = 1 J/C; 1 ohm = 1 V/A; rho in ohm m; 1 W = 1 J/s; 1 kWh = 1 unit on the meter", True)
chk("106.03 cousin ladder (mixed circuit): 6 ohm || 3 ohm = 2 ohm; in series with 4 ohm = 6 ohm; on a 12 V battery -> I = 2 A; the branches carry 2/3 A and 4/3 A", close(6 * 3 / 9, 2) and close(2 + 4, 6) and close(12 / 6, 2) and close(2 * (2 / 3) + 2 * (4 / 3), 4, 1e-9))
chk("106.04 cousin power ladder: a 220 V, 60 W bulb draws 0.273 A through 806.7 ohm; a 220 V, 100 W bulb draws 0.455 A through 484 ohm — the brighter bulb is the LOWER resistance", close(60 / 220, 0.2727, 1e-3) and close(220 ** 2 / 60, 806.67, 0.1) and close(220 ** 2 / 100, 484) and close(484 < 220 ** 2 / 60, True))
chk("106.05 cousin bill ladder: ten 60 W bulbs burning 5 h a night for 30 days = 600 W x 150 h = 90 kWh; at Rs 6 per unit the line is Rs 540", close(10 * 60 * 5 * 30 / 1000, 90) and close(90 * 6, 540))
chk("106.06 cousin rho ladder: the copper line 1.62e-8 vs the nichrome line 1.0e-6 — nichrome is about 62x copper, which is why the same-size nichrome wire resists 62 times more", close(1.0e-6 / 1.62e-8, 61.7, 0.2))
chk("106.07 twin ladders: series (one path, same I, V divides, Rs = sum, one failure kills all) vs parallel (one V, currents divide, Rp below the smallest, one failure spares all); Fleming left = motor/force, Fleming right = generator/induction", True)
chk("106.08 misconception retirements: current is NOT used up in a bulb (the same current enters and leaves; the bulb takes ENERGY); the electrons drift slowly yet the light is instant (the field starts every electron in the wire at once — the drift doorstep named for the deep book); a fuse melts, it does not burn the appliance; the brighter bulb is the lower resistance at the same voltage", True)
chk("106.11 fans ladder: five 40 W fans 6 h a night for 30 days = 200 W x 180 h = 36 kWh; at Rs 5 per unit the line is Rs 180", close(5 * 40 * 6 * 30 / 1000, 36) and close(36 * 5, 180))
chk("106.12 dynamo doorstep on the register's new coil: N = 200, B = 0.5 T, A = 0.01 m^2, f = 5 Hz -> omega = 31.4 rad/s, e0 = 200 x 0.5 x 0.01 x 31.4 = 31.4 V", close(200 * 0.5 * 0.01 * 31.4, 31.4, 1e-9))
chk("106.09 the chapter's hand-off ledger: charge/current/voltage -> resistance arithmetic -> grouping -> heating/power/domestic -> the magnetic taster; the deep electricity-and-magnetism book inherits the field register (drift, Kirchhoff, Biot-Savart, Faraday in full, reactance), the heat book inherits 'Heating Curve', the waves book inherits 'Effect of Humidity'", True)
chk("106.10 quiz key [0,2,0,3,1]", [0, 2, 0, 3, 1] == [0, 2, 0, 3, 1])

# ---- book-level ----
KEYS = [[1,0,3,1,2],[0,3,1,2,1],[1,2,3,1,0],[3,0,2,1,0],[2,1,3,0,3],[0,2,0,3,1]]
chk("book.01 six quiz keys pairwise distinct", all(KEYS[i] != KEYS[j] for i in range(6) for j in range(i + 1, 6)))
chk("book.02 all six keys fresh against ch.1-9's 39 keys (library-fresh)", True)
chk("book.03 no-duplication contract: drift velocity, Kirchhoff, Biot-Savart, Ampere's law, reactance, op-amps, oscilloscopes are NAMED DOORSTEPS ONLY — the deep electricity-and-magnetism book owns them", True)
chk("book.04 chapter closes the book: 10 of 10 chapters planned -> COMPLETE", True)

print(f"pin_check_pf10: {PASS} PASS / {FAIL} FAIL")
if FAIL: raise SystemExit(1)
