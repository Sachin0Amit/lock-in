# THERMODYNAMICS ch.4 'CONTROL VOLUMES' — MASTER PLAN (EXAM-GAP LANE RUN 25)

The ALL-SUBJECTS rotation slot 7's fourth visit. Committed BEFORE any prose
(the RUN 13 lost-plan lesson). Orbestrator-writes per the standing gateway-wall
precedent (runs 5/6/7/14/22/23/24: the one-message swarm's 100% empty rate).

## Ground (two independent references minimum, banked in SOURCE_LOG run-25 block)
1. **GATE 2026 ME Section 3** (gate2026.iitg.ac.in ME_2026_Syllabus.pdf, banked
   run 7 in book.ts + EXAM_REGISTRY): the Thermodynamics line names
   "calculation of work and heat in various processes" and the Applications
   line names "compressors" — ch.4's control-volume census is that ground.
2. **Cengel & Boles, Thermodynamics: An Engineering Approach 10e** — the FULL
   18-chapter TOC banked (book.ts header): chs 5 (Control Volumes) and 6
   (Compressors) of the Cengel arc are this chapter's register; study-never-
   reproduce absolute. The classical printed rows (A-4 superheated 1 MPa/300°C
   = 3051.6, the A-5 saturation rows) re-carry the ch.1-3 shared table bank.
3. **The computing ground:** IAPWS-IF97 via the official `iapws` implementation
   (run-21 precedent) + CoolProp REFPROP-grade R-134a rows (new this run); the
   4th-digit spread against the classical rows named openly in the lessons.

## The four seats (book.ts plannedLessons, unchanged)

| # | id | title | engine | floor | quiz key (one-repeat, library-fresh) |
|---|----|-------|--------|-------|--------------------------------------|
| 4.1 | therm-steady-flow-device-census | The Steady-Flow Device Census | v-therm4A.ts | 6300 | [3,2,0,4,0] |
| 4.2 | therm-throttles-mixing-chambers | Throttles and Mixing Chambers | v-therm4B.ts | 6300 | [4,0,3,1,0] |
| 4.3 | therm-unsteady-filling-emptying | Unsteady Flows: Filling and Emptying | v-therm4C.ts | 6300 | [2,4,1,3,1] |
| 4.4 | therm-compressors-intercooling | Compressors and Intercooling | v-therm4D.ts | 6300 | [3,1,4,2,4] |

Prerequisites: 4.1 <- therm-closed-system-energy-balance (+ therm-processes-and-cycles);
4.2/4.3/4.4 <- therm-steady-flow-device-census (+ 4.3 also therm-closed-system-energy-balance).
All resolve to WRITTEN lessons.

## Pinned registers (computed pre-prose; every line re-asserted in pin_check_thermo4.py and re-derived in the seat engines)

**4.1 the device census**
- Turbine: steam in 1 MPa, 300 degC (classical h1 = 3051.6 kJ/kg; IF97 3051.7,
  spread 0.1); out 100 kPa at x2 = 0.92 -> h2 = 417.44 + 0.92 x 2257.5 =
  2494.34; w_out = 557.26 kJ/kg; at mdot = 4 kg/s -> Wdot = 2229.04 kW =
  2.229 MW; v2 = 1.5586 m3/kg -> 6.2343 m3/s at exit.
- Diffuser: air 100 kPa, 20 degC, V1 = 250 m/s -> V2 ~ 0: dh = V^2/2 =
  31.25 kJ/kg; dT = 31.09 K -> T2 = 51.1 degC (the classic 51).
- Heat exchanger: 0.5 kg/s water 95 -> 45 degC dumps Qdot = 104.5 kW
  (cp 4.18) into 1.5 kg/s water entering 20 degC -> exits 36.67 degC.
- The census board: nozzle/diffuser (Wdot 0, Qdot ~ 0, dke owns), turbine/
  compressor/pump/fan (work devices, adiabatic honest), heat exchanger
  (Qdot between streams, zero external), mixing chamber (one out, many in),
  throttle (h1 = h2). Steady-flow energy balance: Qdot - Wdot =
  mdot(dh + dke + dpe).

**4.2 throttles and mixing chambers**
- R-134a throttle 800 kPa sat liquid -> 200 kPa (CoolProp): hf@800kPa =
  243.65, Tsat = 31.33 C; @200 kPa hf = 186.60, hg = 392.62, Tsat =
  -10.08 C -> x = 0.2769, T drop 41.41 K; vg@200kPa = 0.3569 m3/kg.
- Water flash throttle 1 MPa, 140 degC -> 200 kPa (IF97 h_in = 589.13):
  x = (589.13 - 504.71)/2201.9 = 0.03833; T 140 -> 120.23 (-19.77 K).
- Ideal-gas honesty: h = h(T) -> throttling air is isothermal (Joule's
  1845 paddle-wheel register named); real fluids cool via the Joule-
  Thomson effect (mu_JT = (dT/dP)_h named, inversion named).
- Mixing chamber: 5 kg/s at 40 C + 3 kg/s at 80 C adiabatic -> 55 C.
- Open feedwater heater (the exam's mixing chamber): 4 kg/s liquid water
  hf@50C = 209.34 + steam m2 at 200 kPa sat vapour hg = 2706.7 -> exit
  sat liquid at 200 kPa hf = 504.71: m2 = 4(504.71-209.34)/(2706.7-504.71)
  = 0.5366 kg/s (verify: 4x209.34 + 0.5366x2706.7 = 837.36 + 1452.61 =
  2289.97 vs (4.5366)x504.71 = 2289.83, rounding-honest).

**4.3 unsteady flows**
- Filling an evacuated tank, air from a 300 K line: u2 = h_line ->
  cv T2 = cp T_line -> T2 = g T_line = 420 K (146.9 degC), g = 1.4.
- Filling with steam: line 1 MPa 300 degC, u2 = h_line = 3051.7 (IF97) ->
  final superheated at T2 = 456.6 degC (+156.6 K; u_g@1MPa = 2582.8 named
  honest); the flow-work porter pv = 3051.7 - 2793.7 = 258.0 kJ/kg named.
- Charging a tank that starts at 100 kPa, 300 K, V = 1 m3 from a 1 MPa,
  300 K line to P2 = 1 MPa: m1 = 1.1614 kg, m2 = 8.6293 kg, T2 = 403.8 K.
- Emptying (blowdown) 300 -> 150 kPa from 300 K: r = m2/m1 = 0.6094,
  T2/T1 = r^(g-1) -> T2 = 246.1 K (-53.9 K); the escaping gas is at the
  tank's instantaneous T (h_out = cp T_tank, u = cv T, the cv/cp = 1/1.4
  lever named).

**4.4 compressors and intercooling**
- Single stage, air, 100 kPa 300 K -> 800 kPa (r = 8): T2s = 300 x 8^(2/7)
  = 543.43 K; w_s = 1.005 x 243.43 = 244.65 kJ/kg.
- Isothermal benchmark: R T ln r = 0.287 x 300 x ln 8 = 179.04 kJ/kg
  (the P-v area honesty: the two bands price the difference).
- Two-stage with perfect intercooling, optimal pi_i = sqrt(8) = 2.8284:
  pi^a = 1.345900, w = 2 x 1.005 x 300 x 0.345900 = 208.58 kJ/kg;
  saving 36.07 kJ/kg = 14.74%; stage exit T = 403.77 K; intercooler duty
  = 1.005 x 103.77 = 104.29 kJ/kg; non-optimal pi_i = 4 gives 212.56
  (worse by 3.98) — the optimum earns its sqrt.
- eta_C = 0.80: w_a = 244.65/0.80 = 305.81 kJ/kg; T2a = 604.29 K.
- Pump contrast: water 100 -> 1000 kPa w = v dP = 0.9 kJ/kg vs the air
  compressor's 179.04 isothermal — the v-decides honesty.

## Figures (all code-computed SVG, the DLD slate, seat-prefixed helpers)
- 4.1: the CV map (in/out/through), the device census board (7 cards),
  the turbine energy ledger, the diffuser deceleration strip. Solutions:
  the HX two-stream balance, the census allocator, the Wdot board.
- 4.2: the throttle h-line, the R-134a flash ledger, the mixing Y-junction,
  the FWH strip. Solutions: the T-drop ruler, the mixing lever, the JT card.
- 4.3: the charging rig with the balance ledger, the u-vs-h porter diagram,
  the T2 = g T_line ruler, the blowdown power-law curve. Solutions: the
  charging census board, the discharge strip.
- 4.4: the P-v three-path band (isothermal/isentropic/actual), the two-stage
  rig, the W-vs-pi curve with the sqrt minimum, the saving census. Solutions:
  the duty strip, the eta ladder.

## Exercise census (per lesson): 15 questions, L1..L6 = 2/3/3/3/2/2,
steps-array solutions in the Cengage chain; >= 3 solution figures embedded.

## No-duplication contracts
- Closed-system work/energy (ch.2) NOT re-taught — cross-referenced; the
  chapter's balance is the CONTROL-VOLUME form only.
- Entropy/isentropic justification is ch.6's — here "isentropic" is named
  as the frictionless-adiabatic ideal with the (gamma-1)/gamma exponent
  carried, not derived.
- Refrigeration cycles are ch.9's — the throttle teaches h1 = h2 and the
  JT effect only.
- Psychrometry/air-conditioning hands to the Applications line later.

## Assembly + gates
assemble_thermo4.py (the assemble_thermo3.py pattern: preamble/helpers kept,
dup-const gate, byte pass-through bodies, book.ts swap, TOUCH after).
verify-thermo-ch04.ts (the verify-thermo-ch03.ts pattern: engines re-run,
shipped==parts deep, Z census, the 11-key whole-book census, library-fresh
keys vs the live bank, exercise census 2/3/3/3/2/2, figure floors, prereqs,
id uniqueness, the DLD slate, KaTeX hygiene, U+2212, caption law).
Scoped tsconfig.thermo-ch04.json. e2e-thermo4.sh + e2e-therm-41..44.page.js
(prod-standalone; KaTeX floors calibrated live). audit-svg-overlaps per
lesson (thermo- prefix case already in the script).
