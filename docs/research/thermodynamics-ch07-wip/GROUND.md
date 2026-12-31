# GROUND — thermodynamics ch.7 'Exergy and Irreversibility' (EXAM-GAP LANE RUN 63, 2027-01-01)

The two-independent-references law satisfied: (1) a REAL BOOK banked (Cengel & Boles 10e,
the full 18-chapter TOC read 2026-11-16, book.ts header — ch.8 'Exergy: A Measure of Work
Potential' is this chapter's shape: dead state, nonflow and flow exergy, useful vs
surroundings work, exergy transfer by heat/work/mass, exergy destruction and the
decrease-of-exergy principle, exergy balance, reversible work and irreversibility,
second-law efficiency); (2) a LIVE internet read this fire (the faculty-hosted Cengel
exergy chapter PDF, KFUPM course text `faculty.kfupm.edu.sa/ME/haithamb/CH07.PDF`,
downloaded + text-extracted this fire — see SOURCE_LOG `thermo-ch07-ground`; its
register pinned verbatim below); (3) the official exam register RE-VERIFIED this fire
(GATE 2026 ME syllabus PDF, gate2026.iitg.ac.in — the Thermodynamics line verbatim with
'availability and irreversibility'; organiser IIT Guwahati). The AP EAPCET 2026
official-syllabus PDF was attempted twice this fire (WebFetch timeout x2, direct fetch
blocked) — the quarterly re-verify rider rides honestly to the next window.
Study-never-reproduce absolute: every roster, figure, quiz item and exercise below is
OUR OWN arithmetic; the KFUPM register sentences are pinned as STATEMENT anchors, our
prose paraphrases.

## The live register (KFUPM Cengel ch.7 'Exergy — A Measure of Work Potential') — statement anchors
- "This property is exergy, which is also called the availability or available energy."
- "A system is said to be in the dead state when it is in thermodynamic equilibrium with
  the environment" (the dead-state pins: T0, P0, zero velocity, zero elevation, no
  effects); "a system has zero availability [exergy] at the dead state".
- "The work potential of the energy contained in a system at a specified state is simply
  the maximum useful work that can be obtained from the system."
- The surroundings-work split: "the surroundings work is the work done by or against the
  surroundings during a process"; only the remainder "is called the useful work".
- Exergy destroyed: "the exergy destroyed is proportional to the entropy generated" —
  the Gouy-Stodola line X_dest = T0 S_gen; "exergy destroyed is a positive quantity for
  any actual process".
- The decrease-of-exergy principle and the exergy balance (closed system + control
  volume) sections; exergy transfer by heat, work and mass.
- SECOND-LAW EFFICIENCY η_II: first-law efficiencies "make no reference to the best
  possible performance and thus it may be misleading"; the two-engines register (same
  η_th, different source temperatures — the hotter source's engine should do better)
  grounds η_II = η_th/η_rev.

## GATE 2026 ME — official organiser PDF (gate2026.iitg.ac.in, re-verified this fire)
- Section 3 Thermodynamics verbatim: "…second law of thermodynamics; thermodynamic
  property charts and tables, availability and irreversibility; thermodynamic relations."
  — 'availability and irreversibility' is ch.7's direct register (ch.6 closed the
  entropy half at RUN 49).

## The chapter's numeric skeleton (all computed in code, double precision — pin_check_thermo7.py asserts every one, 111/111 GREEN pre-prose)
Dead state throughout: T0 = 300 K, P0 = 100 kPa. Air constants R = 0.287 kJ/(kg·K),
cp = 1.005, cv = 0.718 (the book's banked census).
### 7.1 Exergy: the Work Potential
- Surroundings work: a piston-cylinder gas expands 0.3 → 0.5 m³ against P0 = 100 kPa:
  W_surr = 100 × 0.2 = 20 kJ; piston work 60 kJ → W_useful = 40 kJ.
- Exergy of heat X = Q(1 − T0/T), anergy = Q·T0/T, always X + anergy = Q:
  900 kJ at 600 K → 450 + 450; at 400 K → 225 + 675; at 350 K → 128.6 + 771.4.
- Small read: 600 J at 450 K → 200 J of exergy.
- Dead-state dependence: 900 kJ at 600 K with T0 = 260 K → 510 kJ; T0 = 330 K → 405 kJ
  (winter air carries more work potential); at 400 K with T0 = 260 → 315 kJ.
- The rigid tank: air 2 kg at 500 kPa, 400 K: u − u0 = 0.718 × 100 = 71.8;
  v = 0.2296, v0 = 0.861, P0(v − v0) = 100 × (−0.6314) = −63.14;
  s − s0 = 1.005 ln(4/3) − 0.287 ln 5 = 0.2891 − 0.4619 = −0.1728;
  −T0(s − s0) = +51.84; φ = 71.8 − 63.14 + 51.84 = 60.5 kJ/kg; the 2 kg tank: 121.0 kJ.
- Flow exergy of the same air as a stream: ψ = (h − h0) − T0(s − s0) = 100.5 + 51.84
  = 152.3 kJ/kg; the bridge ψ − φ = v(P − P0) = 0.2296 × 400 = 91.84.
- Historical: Rant coined 'exergy' (and 'anergy') in 1956; Gouy (1889) and Stodola
  (1910) priced the lost work.
### 7.2 Exergy Destroyed and Entropy Generated
- The ch.6 engine made irreversible (QH = 900 kJ at 600 K, W = 360 kJ at η = 0.4, QL =
  540 kJ at 300 K): exergy in 450, exergy of the dead-state rejection 0 →
  X_dest = 450 − 360 − 0 = 90 kJ; Gouy-Stodola: S_gen = 0.3 kJ/K (the ch.6 pin) ×
  300 K = 90 kJ — both routes agree; W_rev = 360 + 90 = 450 kJ.
- Direct contact 1200 kJ from 600 K to 400 K: exergy in 600, out 300 → X_dest = 300 kJ;
  GS: S_gen = 1.0 × 300 = 300 kJ.
- Adiabatic throttle of air 500 → 100 kPa (ideal gas, T constant): S_gen = R ln 5 =
  0.4619 kJ/(kg·K) → x_dest = 300 × 0.4619 = 138.6 kJ/kg; the flow exergy falls exactly
  138.6 with zero benefit.
- 2000 J direct from 500 K to 300 K: exergy in 800 J, out 0 → destroyed 800 J; GS:
  300 × 2.6667 J/K = 800 J.
- Free expansion doubling (air): S_gen = R ln 2 = 0.1989 → x_dest = 59.7 kJ/kg.
- Gearbox steady 10 kW in / 9.5 kW out: X_dest = 0.5 kW; S_gen rate = 0.5/300 =
  1.667 W/K.
- Heat exchanger: hot stream loses 120 kW exergy, cold gains 85 → X_dest = 35 kW.
- Mixer: 45 kW destroyed × 2000 h/year = 90,000 kWh = 90 MWh of work potential burned.
- Universe ledger: ΔX_univ = −X_dest (exergy consumed, never created).
### 7.3 Second-Law Efficiency
- Engine: η_th = 0.4 against the 600/300 K ceiling 0.5 → η_II = 0.8; the exergy route
  W/X_in = 360/450 = 0.8 — the same number twice.
- Refrigerator: cold space 275 K, T0 = 300 K: COP_rev = 275/25 = 11.0; actual COP 2.75;
  η_II = 0.25. Cooling load 100 kW: W = 36.4 kW, W_rev = 9.1 kW, X_dest = 27.3 kW,
  S_gen rate = 0.0909 kW/K; the cold's exergy recovered = 100 × (300/275 − 1) = 9.09 kW.
- Heat pump: room 320 K, T0 = 300 K: COP_rev = 320/20 = 16.0; actual 4.0; η_II = 0.25.
  Load 40 kW: W = 10 kW, W_rev = 2.5 kW, X_dest = 7.5 kW.
- Resistance heater: first-law η = 1.0 but the reversible heat pump would deliver 16 kW
  per kW → η_II = 1/16 = 0.0625.
- The adiabatic turbine (air 1200 K, 1000 kPa → 800 K, 100 kPa):
  s1 − s0 = 1.005 ln 4 − 0.287 ln 10 = 1.3932 − 0.6608 = 0.7324;
  ψ1 = 1.005 × 900 − 300 × 0.7324 = 904.5 − 219.7 = 684.8 kJ/kg;
  s2 − s0 = 1.005 ln(8/3) = 0.9857; ψ2 = 502.5 − 295.7 = 206.8 kJ/kg;
  Δψ = 478.0; w_a = 402.0; X_dest = 478.0 − 402.0 = 76.0 kJ/kg;
  GS cross-check: S_gen = s2 − s1 = 0.2533 × 300 = 76.0 ✓;
  T2s = 1200/1.9307 = 621.5 K (the ch.6 pin 10^0.2857 = 1.9307); w_s = 581.4 kJ/kg;
  η_II = w_a/w_s = 402/581.4 = 0.691 — and for the adiabatic turbine the isentropic
  efficiency IS the second-law efficiency (the same 0.691 twice);
  the stream's exergy fall is recovered 402/478 = 0.841 and destroyed 76/478 = 0.159.
- Compressor (the ch.6 compressor's η_C = 0.8 doubles as its η_II).
- Census table: engine 0.8; refrigerator 0.25; heat pump 0.25; turbine 0.691; heater 0.0625.

## Quiz keys (pairwise distinct across the WHOLE book + free vs the LIVE census)
- Seated this fire vs the live census (1,212 lessons / 860 distinct, dumped
  2026-12-31T19:37Z) + the thermo bank (19 keys), pairwise spreads 3/5/5, ≥ 4 distinct
  digits: 7.1 [0,4,4,2,1]; 7.2 [0,3,4,0,2]; 7.3 [4,2,2,1,0].
- Existing book census (19 lessons): 1.1 [0,2,4,1,3]; 1.2 [3,4,0,1,2]; 1.3 [4,3,2,0,1];
  2.1 [0,0,1,3,4]; 2.2 [1,1,0,2,3]; 3.1 [3,0,4,1,4]; 3.2 [2,4,0,1,2]; 4.1 [3,2,0,4,0];
  4.2 [4,0,3,1,0]; 4.3 [2,4,1,3,1]; 4.4 [3,1,4,2,4]; 5.1 [1,3,4,3,0]; 5.2 [1,0,2,4,2];
  5.3 [1,4,3,0,4]; 6.1 [2,0,1,4,3]; 6.2 [4,1,0,2,3]; 6.3 [0,3,1,4,2]; 6.4 [3,0,2,1,4];
  6.5 [2,3,0,1,4].

## Lesson identities (ids globally unique, kebab-case, `therm-` prefix; grep-verified free)
- 7.1 `therm-exergy-work-potential` — prerequisites [therm-carnot-ceiling,
  therm-entropy-earned-from-inequality]; sources [thermo-ch07-ground]
- 7.2 `therm-exergy-destroyed-entropy-generated` — prerequisites
  [therm-entropy-generation-priced, therm-exergy-work-potential]; sources [thermo-ch07-ground]
- 7.3 `therm-second-law-efficiency` — prerequisites
  [therm-exergy-destroyed-entropy-generated, therm-isentropic-processes-efficiency];
  sources [thermo-ch07-ground]
