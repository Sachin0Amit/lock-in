# SM_CH03_MASTER_PLAN — strength-of-materials ch.3 'Axial Members' (ENG RUN 23)

Banked 2026-12-18 BEFORE any prose (the bank-first law). The registry
(src/data/library/books/engineering/strength-of-materials/book.ts) plans
THREE lessons for ch.3 — no unit-review line — so the whole-chapter swarm
is three seats. Lesson-id prefix `som-` (registry's own; ch.1/ch.2 ids live).
Exports lessonSom301..303. Quiz keys probed FREE vs the LIVE 661-key
all-books census (dump_quiz_census_sm3.ts -> sm-ch03-wip/quiz_census.json,
985 lessons, dumpedAt 2026-12-18T08:28Z): 3.1 [0,0,1,2,0], 3.2 [2,1,0,0,2],
3.3 [4,2,2,1,1] — spread >= 4 vs the som bank (7 keys), pairwise >= 3.
THE TRAP LAW'S RECORD: the first three candidates [2,4,1,3,0]/[4,2,0,3,1]/
[3,1,4,0,2] ALL collided with the live census (dld-rom-pla / qchem-dual-
register / dld-rtl) and were discarded pre-bank.

## The arc the chapter carries (Beer ch.2 register §§2.8-2.18, live-read
RUN 22 from the LC catdir TOC + re-confirmed by web search this run;
NPTEL IITKGP 105105108 lecs 7-14 'Analysis of Strain I-VIII' + 15-17
'Thin Walled Vessels' course page read LIVE 2026-12-18; MIT 2.001
re-consulted; GATE 2026 ME 'thermal stresses' line)

The book continues exactly where ch.2 handed off: the specimen register
(d0 10, A0 78.5398 mm², L0 50 mm, E 200 GPa, nu 0.30, G 76923.0769, yield
250, sigma_u 400) and the witness rod (A = 200 mm², L = 2 m, F = 40 kN ->
sigma 200 MPa, delta 2.000 mm) carry forward. CHAPTER REGISTER (ours):
alpha census steel 12.0e-6/degC, aluminum 23.0e-6, copper 17.0e-6, brass
19.0e-6; aluminum register E 70000, sigma_y 150; concentration chart
register (our chart reads, quoted approx): hole K(d/w 0.25) = 2.62, fillet
K(D/d 1.6667, r/d 0.25) = 1.55, fillet K(D/d 1.5, r/d 0.125) = 1.80.

## Seat 3.1 — som301 'Indeterminate Assemblies by Compatibility'
id 'som-indeterminate-assemblies-compatibility', number '3.1', export
lessonSom301. Quiz key [0,0,1,2,0]. Exercise census 3/3/2/2/2/1 (L1..L6).
prerequisites: ['som-deformation-elastic-plastic'] (ch.2 completion).
sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som',
'mit-2001-multiaxial-stress'].

Witnesses (all numbers ride pin_check_sm3.py 178 GREEN at the pinned
rounding exactly):
- W1 THE TWO-WALL STEPPED BAR (the central witness): wall A — steel AB
  (A1 300 mm², L1 400 mm, E1 200000) — junction B (flange, P = 30 kN
  pointing LEFT toward A) — aluminum BC (A2 500 mm², L2 600 mm, E2 70000)
  — wall C. Equilibrium R_A + R_C = P; compatibility delta_AB + delta_BC
  = 0; flexibilities f1 6.6666667e-6, f2 1.7142857e-5 mm/N ->
  R_A 21600 N, N_AB +21.6 kN (tension), N_BC −8.4 kN (compression),
  R_C 8400 N; sigma AB 72.0, sigma BC −16.8 MPa; delta AB +0.144 mm,
  delta BC −0.144 mm, sum ZERO; the flange force jump = 30 kN.
- W2 THE PARALLEL SHARE: steel rod A_s 250 + aluminum tube A_a 400, both
  L 500 mm, rigid plates carry P = 44 kN: k_s 5e7, k_a 2.8e7, ratio
  1.7857143 -> P_s 28205.1282 N, P_a 15794.8718 N, delta 0.2820513 mm
  (both members), sigma_s 112.8205, sigma_a 39.4872 MPa.
- W3 the stiffness-fraction law: P_i = P·k_i/Σk; steel 0.6410256,
  aluminum 0.3589744.
- W4 THE MISFIT ASSEMBLY: steel bolt A 100 + aluminum sleeve A 600, both
  L 300, a 0.15 mm gap taken up by the nut: f_b 1.5e-5, f_sl 7.1428571e-6
  -> F 6774.1935 N; bolt 67.7419 tension, sleeve 11.2903 compression;
  delta_b 0.1016129 + delta_s 0.0483871 = 0.1500000 exactly.
- W5 the degree-of-redundancy census: two-wall 1°, parallel pair 1°,
  three-bar flange 2° — one compatibility equation per degree.
- W6 RELEASE-AND-SUPERPOSE on W1: release wall C -> primary delta_0 0.2
  mm; flexibility f_total 2.3809524e-5 mm/N -> X = 8400 N = R_C.
- Figure plan (6 body + 2 solution; family somH, palette c301, font f301
  — stems disjoint from somA..somG): F1 the two-wall stepped bar + the
  N-diagram (21.6 / −8.4); F2 the method state machine (equilibrium ->
  force-deformation -> compatibility); F3 the parallel pair + share bars
  (64.1% / 35.9%); F4 the stiffness-fraction map; F5 the misfit assembly
  (gap 0.15, bolt stretched, sleeve squeezed); F6 the release-and-
  superpose picture. S1: E1's two-wall variant delta ladder
  (+0.0612245/−0.0612245); S2: E2's parallel share variant (16/20 kN,
  delta 0.16).
- Exercises (13): L1 x3, L2 x3, L3 x2, L4 x2, L5 x2, L6 x1. Pinned
  variants: E1 two-wall both-steel (A1 250 L1 300, A2 400 L2 500, P 20 kN):
  R_A 10204.0816, R_C 9795.9184, sigma 40.8163/−24.4898, deltas
  ±0.0612245; E2 parallel steel A 200 + brass A 500 (E 100000), L 400,
  P 36 kN: 16000/20000 N, delta 0.16, sigma 80/40; E3 the W1 N-diagram
  read (jump 30 kN); E4 steel core A 150 + copper tube A 350 (E 110000),
  L 600, P 50 kN: 21897.8102/28102.1898 N, delta 0.4379562, sigma
  145.9854/80.2920; E5 misfit variant (gap 0.20, bolt A 120, sleeve
  A 480, L 240): F 11666.6667, sigma 97.2222/24.3056, deltas
  0.1166667/0.0833333; E7 (L3) the stiffness-fraction percentages
  64.1026/35.8974; E8 (L3) same-material stepped bar (A1 300 L1 400,
  A2 600 L2 800, steel, P 30 kN): R_A 15000, sigma 50/−25, deltas ±0.1;
  E9 (L4) three-bar symmetric (outer steel A 200 x2, center aluminum
  A 400, L 300, P 60 kN): P_o 22222.2222, P_m 15555.5556, delta
  0.1666667, sigma 111.1111/38.8889; E10 (L4) release-and-superpose
  re-derivation of W1 (X 8400); E11 (L5) the statics-cannot essay;
  E12 (L5) the prestrain essay on W4's numbers; E13 (L6) the general
  recipe essay (verify on W1 + E1).

## Seat 3.2 — som302 'Thermal Stresses and Their Bookkeeping'
id 'som-thermal-stresses-bookkeeping', number '3.2', export lessonSom302.
Quiz key [2,1,0,0,2]. Exercise census 3/3/2/2/2/1.
prerequisites: ['som-indeterminate-assemblies-compatibility'].
sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som',
'mit-2001-multiaxial-stress'].

Witnesses:
- W0 the alpha census (ours): steel 12.0e-6, aluminum 23.0e-6, copper
  17.0e-6, brass 19.0e-6 per degC.
- W1 the free-expansion census: the witness rod (steel, L 2 m, dT 40):
  delta_T 0.96 mm, strain 4.8e-4 — FREE means ZERO stress.
- W2 the fully-constrained bar: sigma = E·alpha·dT = 96.0 MPa
  compression; wall force 19200 N (both ways: sigma·A and EA·delta/L);
  the steel slope 2.4 MPa/degC.
- W3 THE RAIL/GAP PROBLEM: rail L 18 m, gap 8 mm, dT +45: free 9.72 mm >
  gap -> stroke 1.72 mm -> sigma 19.1111 MPa compression; the
  zero-stress gap is 9.72 mm.
- W4 THE COMPOSITE PAIR between rigid walls (steel rod A 300 + aluminum
  tube A 450, both L 350, dT +30): wants 0.126/0.2415 mm; f 5.8333333e-6
  + 1.1111111e-5; common force 21688.5246 N (ENGINE TRUTH — the pre-prose
  hand target 21692.3077 was a hand-division drift, corrected per the RUN
  21 law); sigma 72.2951 / 48.1967 compression; compatibility zero.
- W5 the bookkeeping ledger: delta_T + delta_P = 0 (constrained), or
  = gap (gapped) — the two-term ledger with sign discipline.
- W6 the cooled-bar pole: dT −40 fully constrained steel = 96.0 TENSION
  (walls hold it from shrinking); aluminum cooled 50: 80.5 MPa.
- Figure plan (6 body + 2 solution; family somI, c302, f302): F1 free vs
  constrained thought experiment; F2 the E·alpha·dT line (slope 2.4);
  F3 the rail gap map; F4 the composite pair (common F); F5 the alpha
  census bars; F6 the ledger flow. S1: E2's copper constrained readout;
  S2: E10's two-segment ladder (0.3 -> −0.1875/−0.1125).
- Exercises (13, same census). Pinned variants: E1 copper free (L 1.5 m,
  dT 60): 1.53 mm; E2 the same bar constrained: 112.2 MPa (E_cu 110000,
  slope 1.87); E3 rail variant gap 6, L 12 m, dT 40: free 5.76 < 6 ->
  ZERO stress; E4 gap-just-closed (gap 5, dT 50): stroke 2.2, sigma
  36.6667; E5 composite variant (steel tube A 500 + aluminum core A 200,
  L 400, dT 35): wants 0.168/0.322, f 4e-6 + 2.8571429e-5, common force
  15043.8596 (engine truth), sigma 30.0877 / 75.2193; E6 cooling tension
  (steel 2 m, dT −45): 108.0 MPa, wall 21600 N; E7 (L3) the yield-
  temperature race: steel 104.1667 degC vs aluminum 93.1677 degC ->
  aluminum yields first; E8 (L3) W4's force + stresses re-read; E9 (L4)
  the bimetallic mismatch (steel + brass strips, L 80, dT 30): 0.0288 vs
  0.0456, mismatch 0.0168 mm drives the bend; E10 (L4) temperature in ONE
  segment (steel seg1 L 500 dT 50, seg2 L 300, A 300 both): seg1 free
  0.3 mm, F 22500 N, sigma 75.0 both, deltas +0.1125/−0.1125; E11 (L5)
  the gaps-and-joints essay; E12 (L5) the bookkeeping-discipline essay;
  E13 (L6) the gap design (sigma_allow 50 at dT 60, rail 18 m): free
  12.96, allowed stroke 4.5, minimum gap 8.46 mm + the cold-side check.

## Seat 3.3 — som303 'Saint-Venant, Stress Concentrations, Multiaxial Loading'
id 'som-saint-venant-concentrations-multiaxial', number '3.3', export
lessonSom303. Quiz key [4,2,2,1,1]. Exercise census 3/3/2/2/2/1.
prerequisites: ['som-thermal-stresses-bookkeeping'].
sources: ['beer-mechanics-of-materials', 'mit-2001-multiaxial-stress',
'nptel-iitkgp-som'].

Witnesses:
- W0 the P/A read: P 10 kN on the specimen A0 78.5398 -> sigma 127.3240.
- W1 SAINT-VENANT'S PRINCIPLE: the perturbation dies within ~ the largest
  cross-section dimension; the witness bar d0 10 mm -> beyond ~10-25 mm
  the P/A read is honest (our 2.5-diameter rule; the L0 50 gauge sits
  5 diameters in).
- W2 THE HOLE: flat bar w 40, t 5, d 10, P 12 kN: gross 200 mm² ->
  60 MPa; net 150 mm² -> 80 MPa; K(d/w 0.25) = 2.62 (our chart read) ->
  sigma_max = 209.6 MPa (exact product of the pinned read).
- W3 THE FILLET: step w 40 -> 24, t 5, r 6: D/d 1.6666667, r/d 0.25 ->
  K 1.55 (chart); sigma_0 = 12000/(24·5) = 100 -> sigma_max 155.0.
- W4 GENERALIZED HOOKE on the register steel (nu 0.30): state
  (100, 0, −50) MPa -> eps_x 0.000575, eps_y −0.000075, eps_z −0.0004.
- W5 DILATATION + BULK MODULUS: e = 1e-4 = (1−2nu)·50/200000; k =
  E/(3(1−2nu)) = 166666.6667 MPa; hydrostatic 100 all-axes -> e = 6e-4
  via e = 3(1−2nu)·sigma_h/E (engine-truth corrected: the pre-prose
  formula had (1−nu) for (1−2nu)).
- W6 THE THIN-WALLED TUBE priced (the multiaxial application): mean d
  100, t 2.5, p 2 MPa: hoop 40, longitudinal 20, radial ~0; eps_h 1.7e-4
  -> delta_d 0.017 mm; eps_l 4e-5 -> delta L(200) 0.008 mm.
- Figure plan (6 body + 2 solution; family somJ, c303, f303): F1 the
  Saint-Venant spread zones; F2 the hole plate + the sigma profile across
  the net section; F3 the fillet step + flow lines; F4 the triaxial
  element (three components, three responses); F5 the dilatation/k map
  (the nu -> 0.5 asymptote); F6 the thin-tube wall element (hoop + long).
  S1: E3's hole-variant ladder; S2: E8's tube variant (32/16, delta_d
  0.01088).
- Exercises (13, same census). Pinned variants: E1 net-area read (w 50,
  t 6, d 12, P 18 kN): A_net 228, sigma 78.9474; E2 the Saint-Venant
  gauge-length reasoning (50 mm = 5 diameters honest; 10 mm risky);
  E3 hole variant (w 36, t 4, d 9, P 8.1 kN): sigma_0 75, sigma_max
  196.5; E4 fillet variant (D/d 1.5, r/d 0.125 -> K 1.80, d 20, t 6,
  P 10.8 kN): sigma_0 90, sigma_max 162; E5 generalized-Hooke variant
  (120, −40, 0): eps 0.00066/−0.00038/−0.00012, e 1.6e-4; E6 dilatation
  re-read of E5; E7 (L3) the k register (steel 166666.6667; the nu = 0.5
  asymptote); E8 (L3) tube variant (d 80, t 2, p 1.6): hoop 32, long 16,
  eps_h 1.36e-4, delta_d 0.01088; E9 (L4) open-ended tube (no caps):
  eps_h 2e-4, delta_d 0.02, difference 0.003 mm; E10 (L4) the
  concentration audit: FOS on sigma_max 1.1928 vs on net 3.125 — why
  ductility softens the K-penalty for static loads; E11 (L5) the
  Saint-Venant practice essay; E12 (L5) the incompressibility essay
  (nu = 0.5 -> e = 0, k -> infinity); E13 (L6) the hydrostatic-line
  derivation verified at 6e-4.

## Assembly + gates (the RUN 21/22 recipe, exact)
- Parts banked as docs/research/sm-ch03-wip/part-som30{1,2,3}.ts, staged
  s1-s3 saves per seat; assemble_sm3.py -> ch-03.ts (byte-pass-through,
  WIP import strip, seat banners, chapter3 export on the registry's own
  summary), book.ts chapter3 swap (import + slot 3, chapter status
  complete, plannedLessons folded to [], STATUS refreshed to the 3/9
  census, lessons seated 3.1 -> 3.2 -> 3.3).
- scripts/verify-sm-ch03.ts on the verify-sm-ch02.ts pattern: the pin
  engine subprocess, per-seat censuses + key seating ([0,0,1,2,0]/
  [2,1,0,0,2]/[4,2,2,1,1]), disjointness vs the live all-books census +
  the banked som keys, figure floors 6+2, word floors 6,000, prereq
  resolution against ALL live ids, id uniqueness, the caret law, the DLD
  palette census, assembly integration census.
- Scoped tsc (tsconfig.sm-ch03.json on the sm-ch02 pattern); scoped
  eslint on the lane's files; lib:pack; build (kill the renamed
  next-server zombie BEFORE build — the 137 wall); prod-standalone routes
  200; e2e-sm3.sh per lesson (the e2e-sm2.sh pattern, keys above); the
  amendment-16 SVG audit to 0 (the audit-sm-ch02-svg.sh wrapper pattern).
- Ledger close: WORKLOG run-23 block (both logs), PROGRESS engRun23,
  DETAILED_LOG run-23 block, SOURCE_LOG eng-sm-ch03-ground + consumption
  note, WORK_INVENTORY regenerated, pointer -> ENG RUN 24 (ch.4 'Torsion
  of Circular Shafts' whole-chapter swarm — 4 planned lessons per the
  registry), commit + one-time-URL push + ls-remote verify. No token
  anywhere.
- SWARM DISCIPLINE: the wave -> solo-relaunch (smaller spec, fast tier)
  -> ORCHESTRATOR-WRITES after any empty death (the 27-death record);
  staged saves s1-s3; bank each landed seat commit+push IMMEDIATELY; the
  RECYCLE law: every landed artifact is committed+pushed before the next
  seat starts, so a rollback erases nothing banked.
