# SM_CH02_MASTER_PLAN — strength-of-materials ch.2 'Strain and the Elastic Constants' (ENG RUN 22)

Banked 2026-12-18 BEFORE any prose (the bank-first law, RUN 20's TENTH-recycle
upgrade). The registry (src/data/library/books/engineering/strength-of-materials/book.ts)
plans FOUR lessons for ch.2 — no unit-review line — so the whole-chapter swarm
is four seats. Lesson-id prefix `som-` (registry's own; ch.1 ids live).
Exports lessonSom201..204. Quiz keys probed FREE vs the LIVE 636-key all-books
census (dump_quiz_census.ts -> sm-ch02-wip/quiz_census.json, 2026-12-17T20:13Z):
2.1 [3,3,3,2,1], 2.2 [1,0,4,4,1], 2.3 [1,1,1,3,4], 2.4 [1,3,1,1,3] — pairwise
spread >= 3, spread-own >= 4, spread-all = 2 recorded (the RUN 20/21 law).

## The arc the chapter carries (Beer ch.2 register, live-read from the LC
catdir TOC this run; NPTEL IITKGP 'Analysis of Strain I-VIII' lecs 7-14; MIT
2.001 re-consulted; GATE 2026 ME 'testing of materials with universal testing
machine; testing of hardness and impact strength')

The book continues exactly where ch.1 handed off: the witness rod (A = 200 mm²,
F = 40 kN, E = 200 GPa, L = 2 m -> sigma = 200 MPa) is RE-READ as strain:
eps = 0.001000, delta = 2.000 mm, 1000 microstrain. THE CHAPTER'S OWN REGISTER
(our tabulated ductile-steel curve, NOT any book's data; every seat draws it):
E = 200 GPa; proportional limit (0.0011, 220.0000); yield 250.0000 with the
plateau eps 0.00125 -> 0.015; hardening table (0.015,250) (0.020,330)
(0.050,380) (0.100,395) (0.180,400) — sigma_u 400.0000 at eps_u 0.18;
fracture (0.250, 320) engineering cup-cone; elongation 25.0%; R.A. 45.0%.

## Seat 2.1 — som201 'The Stress-Strain Diagram, Read Honestly'
id 'som-stress-strain-diagram', number '2.1', export lessonSom201.
quiz key [3,3,3,2,1]. Exercise census 3/3/2/2/2/1 (L1..L6).
prerequisites: ['som-oblique-plane-stress'] (ch.1 completion).
sources: ['beer-mechanics-of-materials', 'mit-2001-multiaxial-stress', 'nptel-iitkgp-som'].

Witnesses (all numbers ride pin_check_sm2.py 100 GREEN, quoted at the pinned
rounding exactly):
- W1 the handoff rod re-read as STRAIN: eps 0.001000, delta 2.000 mm, 1000 µε.
- W2 the specimen: d0 = 10 mm -> A0 = 78.5398 mm², L0 = 50 mm; F_y = 19634.9541 N
  = 19.6350 kN (sigma_y 250), F_u = 31415.9265 N = 31.4159 kN (sigma_u 400);
  plateau-end delta 0.75 mm, ultimate delta 9.0 mm, fracture delta 12.5 mm.
- W3 the register's census: prop limit (0.0011, 220.0000); yield 250.0000;
  sigma(0.02) 330, sigma(0.05) 380, sigma(0.10) 395, sigma_u 400 at 0.18;
  fracture (0.25, 320); elongation 25.0%; A_f = 43.2 -> R.A. 45.0%.
- W4 the 0.2% offset construction: offset line sigma = 200000(eps − 0.002);
  crosses the curve at eps = 0.003250 for sigma_y 250.
- W5 the true bridge (valid to eps_u 0.18 — uniform deformation ONLY):
  sigma_true = sigma_eng(1 + eps_eng), eps_true = ln(1 + eps_eng):
  at 0.02 -> (336.6000, 0.0198026); 0.05 -> (399.0000, 0.0487902);
  0.10 -> (434.5000, 0.0953102); 0.18 -> (472.0000, 0.1655144).
  Past necking the (1+eps) average LIES (the neck's local state).
- W6 the brittle pole: gray cast iron E = 100 GPa, fractures 150.0000 MPa at
  eps 0.001500, no yield, R.A. ~ 0; compression 600.0000 (4× the tension read).
- Figure plan (6 body + 2 solution; family somD, palette c201, font f201 —
  stems disjoint from somA/somB/somC/somE/somF/somG): F1 the specimen before/
  after (d0 10, L0 50, the delta readouts); F2 the full register diagram
  (computed polyline: elastic->plateau->hardening->necking drop, the p/y/u/f
  census annotated); F3 the 0.2% offset construction (curve + parallel offset
  line + the 0.003250 intersection); F4 true vs engineering in the hardening
  zone (both computed from the register); F5 the cup-cone fracture face +
  necking waist; F6 the brittle pole panel (cast iron vs ductile, same axes).
  S1 solution figure: E2's specimen census readout (d0 12.5 variant);
  S2 solution figure: E4's true-stress bridge at eps 0.10 (the (1+eps)
  multiplier drawn to scale).
- Exercises (13): L1 x3, L2 x3, L3 x2, L4 x2, L5 x2, L6 x1. Pinned variants:
  E1 the strain bridge (L = 2.5 m, delta 1.25 mm -> eps 0.0005; sigma 100.0000
  on E 200 GPa; F 25.0000 kN on A 250 mm²); E2 the specimen census variant
  (d0 12.5 -> A0 122.7185 mm², L0 50: F_y 29452.4382 N, F_u 46633.0241 N,
  elongation 22% -> delta_f 11.0 mm, R.A. 40% -> A_f 73.6311 mm²);
  E3 the offset construction on aluminum (E 70 GPa: eps = 0.002 + 250/70000
  = 0.0055714); E4 the true bridge at eps 0.10 (434.5000, 0.0953102);
  E5 the R.A. inversion (A0 78.5398, A_f 46.0 -> 41.4310%);
  E6 the essay: why the true curve is the honest one past necking.

## Seat 2.2 — som202 'Hooke, Poisson and the Shear Relation'
id 'som-hooke-poisson-shear-relation', number '2.2', export lessonSom202.
quiz key [1,0,4,4,1]. Exercise census 3/3/2/2/2/1.
prerequisites: ['som-stress-strain-diagram'].
sources: ['beer-mechanics-of-materials', 'mit-2001-multiaxial-stress', 'nptel-iitkgp-som'].

Witnesses:
- W1 Hooke's law on the handoff rod: 200 MPa -> eps 0.001000 (E 200000 MPa).
- W2 the modulus census (our register): steel 200 GPa, copper 110 GPa,
  aluminum 70 GPa, timber 10 GPa parallel-to-grain.
- W3 Poisson: rod d = 20 mm, eps_axial = 0.000800, nu = 0.30 ->
  eps_lat = −0.000240; delta_d = −0.004800 mm = −4.800 µm.
- W4 dilatation: e = eps_axial(1 − 2nu) = 0.0008 × 0.40 = 0.000320;
  the nu = 0.5 limit gives e = 0 (rubber; cork ~ 0 named).
- W5 shearing strain: tau = 50 MPa on steel G = 76923.0769 MPa ->
  gamma = 0.000650 rad = 0.0372°.
- W6 the relation: G = E/(2(1 + nu)) = 200000/2.6 = 76923.0769 MPa;
  the check 2(1.3) × 76923.0769 = 200000.0000 exact.
- Figure plan (6 body + 2 solution; family somE, palette c202, font f202):
  F1 Hooke's line to the register's prop limit (slope readout E);
  F2 the modulus census bars (200/110/70/10 GPa);
  F3 the Poisson rod (axial stretch + lateral contraction, −4.8 µm
  exaggerated); F4 the shear element square -> parallelogram (gamma
  0.00065 rad exaggerated ×20000); F5 the E-ν-G relation triangle;
  F6 the dilatation census curve e = eps(1−2nu), zero at nu = 0.5.
  S1 solution figure: E1's aluminum rod Poisson readout (d 15 mm);
  S2 solution figure: E2's G-derivation on aluminum (26315.7895 MPa).
- Exercises (13, same census). Pinned variants: E1 aluminum rod (eps 0.0006,
  nu 0.33 -> eps_lat −0.000198; d 15 -> delta_d −0.002970 mm);
  E2 aluminum G (70000/(2 × 1.33) = 26315.7895 MPa; tau 40 -> gamma
  0.0015200 rad); E3 steel shaft tau 60 -> gamma 0.0007800 rad;
  E4 dilatation variant (nu 0.29, eps 0.0009 -> e = 0.0003780);
  E5 the cork/rubber reasoning essay (why nu = 0.5 means incompressible);
  E6 the measured pair (eps_x 0.000750, eps_lat −0.000225 -> nu 0.3000;
  G 76923.0769; tau for gamma 0.0005 -> 38.4615 MPa).

## Seat 2.3 — som203 'The Testing Laboratory: UTM, Hardness, Impact'
id 'som-testing-laboratory-utm-hardness-impact', number '2.3', export lessonSom203.
quiz key [1,1,1,3,4]. Exercise census 3/3/2/2/2/1.
prerequisites: ['som-hooke-poisson-shear-relation'].
sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'mit-2001-multiaxial-stress'].

Witnesses:
- W1 the UTM anatomy + the tensile protocol: the same specimen census
  (d0 10, A0 78.5398, L0 50; yield F 19.6350 kN, ultimate 31.4159 kN) — the
  machine records F vs delta, the ANALYST converts to sigma vs eps.
- W2 the extensometer leg vs the total leg: the elastic delta on the 50 mm
  gauge = 0.055 mm (crosshead-scale instruments cannot seat the elastic
  slope); the plateau delta 0.75 mm is machine-scale. Two instruments, one
  honest diagram.
- W3 Brinell: P = 3000 kgf, D = 10 mm ball, indent d = 4.00 mm ->
  HBW = 2P/(pi·D·(D − sqrt(D² − d²))) = 228.7618.
- W4 the hardness->strength heuristic (ours): sigma_u_MPa = 3.45 × HBW;
  HBW 200 -> 690.0 MPa; the register steel (sigma_u 400) predicts
  HBW = 400/3.45 = 115.9420.
- W5 Rockwell: depth-based (HRB 1/16" ball 100 kgf major, HRC diamond cone
  150 kgf major), no optical read, fastest; the overlap census anchor
  HRC ~ 20 sits near HBW ~ 225 (our register pairing, stated as pairs).
- W6 Charpy: m = 20 kg, g = 9.81, h0 = 1.5 m -> E0 = 294.3000 J;
  h1 = 0.4 m -> E1 = 78.4800 J; absorbed = 215.8200 J.
  DBTT census (our register): upper shelf 200 J, lower shelf 10 J, the
  transition band between; BCC steels transition, FCC aluminum/copper do not.
- Figure plan (6 body + 2 solution; family somF, palette c203, font f203):
  F1 the UTM anatomy (frame, grips, specimen, load cell, crosshead,
  extensometer); F2 the machine->material diagram conversion (F-delta axes
  vs sigma-eps axes); F3 the Brinell geometry (ball D 10, indent d 4, the
  curved-cap contact area); F4 the three hardness scales census panels
  (Brinell/Rockwell/Vickers); F5 the Charpy pendulum (h0 -> h1, the
  absorbed-energy dial); F6 the DBTT curve (energy vs temperature, the two
  shelves + the transition band).
  S1 solution figure: E1's Brinell variant readout; S2 solution figure:
  E2's Charpy variant energy ladder.
- Exercises (13, same census). Pinned variants: E1 Brinell variant
  (P 500 kgf, D 2.5, d 1.05 -> HBW 550.6341); E2 Charpy variant
  (m 25 kg, h0 1.2, h1 0.5 -> E0 294.3000, E1 122.6250, absorbed 171.6750 J);
  E3 the heuristic miss (HBW 180 -> predicted 621.0000; measured 640 ->
  miss 2.9688%); E4 the extensometer reasoning (the 0.055 mm elastic delta);
  E5 the DBTT essay (why ships cracked in winter waters);
  E6 the three-test complementarity essay (tensile = the full diagram;
  hardness = local, fast, near-non-destructive; impact = rate + notch).

## Seat 2.4 — som204 'Deformation of Solids: Elastic and Plastic'
id 'som-deformation-elastic-plastic', number '2.4', export lessonSom204.
quiz key [1,3,1,1,3]. Exercise census 3/3/2/2/2/1.
prerequisites: ['som-testing-laboratory-utm-hardness-impact'].
sources: ['beer-mechanics-of-materials', 'mit-2001-multiaxial-stress', 'nptel-iitkgp-som'].

Witnesses:
- W1 the load-unload cycle: load to eps 0.0200 -> sigma 330.0000 (register);
  unload: elastic recovery 330/200000 = 0.0016500; permanent set = 0.0183500
  (the shares sum to the load strain); on the 50 mm gauge: elastic 0.0825 mm,
  plastic 0.9175 mm.
- W3 reloading: the path climbs the unload line — the new proportional limit
  is the unload stress 330.0000 (a raise of 80.0000 over the old yield 250);
  strain hardening DEFINED, not asserted.
- W4 fatigue: the endurance limit Se = 0.5 × 400 = 200.0000 MPa (our steel
  register); amplitude ±150 survives the knee; ±220 fails at finite life;
  aluminum carries NO knee (every amplitude eventually fails) — named honestly.
- W6 the elastic design posture: working 150 vs yield 250 -> FOS 1.6667;
  vs ultimate 400 -> FOS 2.6667.
- Named, not computed (the honest ledger): residual stresses (Beer 2.20),
  plastic deformation of ductile members (2.19), Bauschinger — ch.3+ territory.
- Figure plan (6 body + 2 solution; family somG, palette c204, font f204):
  F1 the load-unload cycle on the register diagram (load to (0.0200, 330),
  the parallel unload line to 0.0181); F2 the elastic/plastic share bar
  (0.0016500 + 0.0183500); F3 the reloading path (the raised proportional
  limit 330); F4 the fatigue S-N census (the steel knee at Se 200; aluminum
  no knee); F5 the FOS census (150 on 250 / 400); F6 the elastic-vs-plastic
  decision map (design postures).
  S1 solution figure: E1's unload variant readout; S2 solution figure:
  E3's fatigue amplitude census diagram.
- Exercises (13, same census). Pinned variants: E1 the unload variant
  (to eps 0.0500 -> sigma 380.0000; recovery 0.0019000, set 0.0481000,
  delta_plastic 2.4050 mm); E2 the re-yield census (new proportional limit
  380.0000; raise 130.0000 = +52%); E3 the fatigue amplitude census
  (±180 survives Se 200; ±210 fails; the aluminum no-knee note);
  E4 the formed-strip springback (bend to eps 0.0500, sigma 380.0000;
  recovery 0.0019000; springback share 3.8000%; residual 0.0481000);
  E5 the aluminum essay; E6 the essay on why unloading rides a parallel
  linear path (evidence + the assumption named).

## Assembly + gates (the RUN 20/21 recipe, exact)
- Parts banked as docs/research/sm-ch02-wip/part-som20{1,2,3,4}.ts, staged
  s1-s4 saves per seat; assemble_sm2.py -> ch-02.ts (byte-pass-through, WIP
  import strip, seat banners, chapter2 export on the registry's own summary),
  book.ts chapter2 swap (import + slot 2, chapter status complete,
  plannedLessons folded to [], STATUS refreshed to the 2/9 census).
- scripts/verify-sm-ch02.ts on the verify-sm-ch01.ts pattern: the pin engine
  subprocess, per-seat censuses + key seating ([3,3,3,2,1]/[1,0,4,4,1]/
  [1,1,1,3,4]/[1,3,1,1,3]), disjointness vs the live all-books census +
  the banked som/mech keys, figure floors 6+2, word floors 6,000, prereq
  resolution against ALL live ids, id uniqueness, the caret law, the DLD
  palette census, assembly integration census.
- Scoped tsc (tsconfig.sm-ch02.json on the tsconfig.sm-ch01.json pattern);
  scoped eslint; lib:pack; build; prod-standalone routes 200 x5; the e2e
  battery per lesson (desktop 1280 / mobile 390 / dark, quiz 5/5 LIVE on the
  pinned keys — e2e-sm2.sh on the e2e-sm1.sh pattern); the amendment-16 SVG
  audit to 0 findings.
- Ledger close: WORKLOG run-22 block, PROGRESS engRun22, DETAILED_LOG,
  SOURCE_LOG eng-sm-ch02-ground + consumption note, WORK_INVENTORY
  regenerated, pointer -> ENG RUN 23 (ch.3 'Axial Members' whole-chapter
  swarm — 3 planned lessons per the registry), commit + one-time-URL push +
  ls-remote verify.

## ENGINE-TRUTH CORRECTION (2026-12-18, pre-prose, the RUN 21 law)
The W3/E1 Brinell pin targets 228.7618 / 550.6341 were spec drift against the
pin engine's own double-precision computation (2.4e-5 / 1.8e-4 relative) —
admitted only by the generous banked tolerances. Fixed to engine truth
228.7671 / 550.7336 BEFORE any prose rode them (scripts/pin_check_sm2.py,
re-run ALL GREEN). The prose quotes 228.7671 and 550.7336.
