# THERMODYNAMICS CH.2 'The First Law for Closed Systems' — MASTER PLAN
# EXAM-GAP LANE RUN 16 (job 555249, 2026-12-13 05:20 +08 fire). Rotation slot 7.
# ch.1 'The Energy Worldview' closed COMPLETE in run 7 (3 lessons).
# The book plan (book.ts STATE-time): TWO planned lessons, no unit review:
#   2.1 'Work and Heat as Path Functions'  (therm-work-heat-path-functions)
#   2.2 'The Closed-System Energy Balance' (therm-closed-system-energy-balance)

## Ground (reference-scan-first, amendment 9 — logged in SOURCE_LOG run-16 block)
- gate2026-me-syllabus (run 7 verbatim bank): "zeroth and first laws of thermodynamics,
  calculation of work and heat in various processes" — EXACTLY ch.2's scope.
- fe-mechanical-specs (run 7 verbatim bank): item 11 topics B/C (energy transfers; laws;
  processes).
- cengel-a2-air-heat-capacities (NEW): Table A-2 ideal-gas specific heats at 300 K,
  corroborated from three independent web copies (FIU EML3450 course copy; Ohio University
  property-table page; a verbatim Cengel A-2 table copy):
  air R = 0.2870, cp = 1.005, cv = 0.718 kJ/kg·K, k = 1.400. M(air) = 28.97 kg/kmol;
  R_u = 8.314 kJ/kmol·K (the SI-brochure-2019 bank, run 7); R_air = 8.314/28.97 = 0.287.
- joule-1849-mechanical-equivalent (NEW): Joule presented 'On the Mechanical Equivalent of
  Heat' to the Royal Society in 1849 (Phil. Trans. 140 (1850) pp. 61-82); his most-correct
  figure 772.692 ft·lbf per Btu (the paddle-wheel, two falling masses stirring water);
  the modern equivalence 1055.06/1.355818 = 778.169 ft·lbf/Btu — Joule within 0.7%;
  the modern thermochemical calorie exactly 4.184 J (IT calorie 4.1868 J, NIST SP 811).
- no-duplication contract: physical-chemistry ch.1 (chemistry RUN 13) owns the REACTION
  side (Hess, formation enthalpies); physics heat-and-thermodynamics (planned) owns the
  pure-physics register; THIS book owns the state-and-cycle engineering register
  (boundary work, process work, the closed-system balance, air specific heats, cycles).

## The two seats (one agent per lesson; engine v-files first; staged saves)
- SEAT A 2.1 therm-work-heat-path-functions    key [0,0,1,3,4]  (fresh vs 498-tuple census)
- SEAT B 2.2 therm-closed-system-energy-balance key [1,1,0,2,3]  (fresh; spread 5 vs A)

## Pinned censuses (EVERY number re-computed by pin_check_thermo2.py BEFORE prose)
A-isothermal: P1 = 150 kPa, V1 = 0.06 -> V2 = 0.18 m^3: W = 150*0.06*ln3 = 9.8875 kJ
A-pathcensus: (400 kPa, 0.02 m^3) -> (100 kPa, 0.06 m^3):
  A isotherm W = 8*ln3 = 8.7889; B const-P-first W = 16.0; C const-P-last W = 4.0 (kJ)
A-polytrope: 100 kPa, 0.08 -> 0.02 m^3, n = 1.3: P2 = 100*4^1.3 = 606.29 kPa;
  W = (P2V2 - P1V1)/(1-n) = -13.7525 kJ; T2/T1 = 4^0.3 = 1.5157 -> T2 = 454.72 K @ T1 300 K
A-useful: 500 kPa piston, dV = 0.01, P_atm 100: Wb = 5.0; W_useful = 4.0; atm takes 1.0 (kJ)
A-joule: 5.0 kg x 2.00 m on 400 g water: W = 98.1 J; dT = 98.1/(0.4*4184) = 0.0586 K;
  1 cal = 4.184 J; Joule 772.692 vs modern 778.169 ft·lbf/Btu (0.7% low)
B-ke: 1200 kg @ 90 km/h = 25 m/s: KE = 375 kJ. B-pe: 800 kg x 40 m: PE = 313.92 kJ (g 9.81)
B-trio: 2 kg air 300->400 K const-P: Q = 201.0; W = mRdT = 57.4; dU = 143.6 = mcvdT (EXACT)
B-cool: 1.5 kg air 500->300 K const-V: W = 0; Q = dU = 1.5*0.718*(-200) = -215.4 kJ
B-relations: cp - cv = 1.005 - 0.718 = 0.287 = R; k = 1.005/0.718 = 1.3997 ~= 1.400;
  R = 8.314/28.97 = 0.2870
B-cycle: (100,1.00) -> const-V (200,1.00) W=0 -> const-P (200,0.50) W=-100 -> line (100,1.00)
  W = 150*0.5 = 75: W_net = -25 kJ; triangle area = 25 kJ; Q_net = -25 kJ; dU_cycle = 0
B-stir: 0.5 kg air, 25 kJ stirring, Q = 0, Wb = 0: dT = 25000/(0.5*718) = 69.64 K
B-brake: 375 kJ KE -> 3 kg air const-V: dT = 375/(3*0.718) = 174.1 K
B-adiabatic: 0.8 kg air, Wb = 45 kJ out, Q = 0: dT = -45000/(0.8*718) = -78.34 K
B-lift: 800 kg x 40 m via 85%-efficient motor: E_in = 313.92/0.85 = 369.32 kJ

## Budget law: finish/gate/log what closes; never thin, never half-gate.
