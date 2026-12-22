# SM_CH09_MASTER_PLAN.md — ENG RUN 33 verify-first bank
# strength-of-materials ch.9 'Columns, Buckling and Energy Methods' — 4 seats,
# no unit-review line in the registry. THIS CHAPTER CLOSES THE BOOK (the som
# STATUS flips to 'complete' at the close chain, RUN 34 per the 35-minute law).
# BANKED BEFORE ANY PROSE (the bank-first law). Engine: scripts/pin_check_sm9.py
# — 43/43 ALL GREEN (2026-12-22). Keys probed FREE by scripts/probe_sm9_keys.py
# vs the FRESH LIVE 749-key census (docs/research/sm-ch09-wip/quiz_census.json,
# dumped 2026-12-22T08:21:16Z, 1075 lessons) + the 29-key som bank (chs 1-8);
# the probe's recorded optimum min-spread vs the bank = 2 (the bank-grown law,
# the RUN 31 record).

## THE CHAPTER ARC (one sentence per seat)
9.1 (som901) earns the instability itself — the rigid-bar stability lesson,
     the Euler ODE EI v″ + P v = 0 from the carried curvature identity, the
     sine-mode solution, and the END-CONDITION CENSUS on the carried WS2
     column at L 4 m (both axes): pinned-pinned Le = L, fixed-free Le = 2L,
     fixed-pinned Le = 0.7L (the exact tan(nL) = nL root named alongside),
     fixed-fixed Le = 0.5L; 9.2 (som902) prices WHERE Euler is allowed —
     radius of gyration, slenderness, the two transition reads (yield-
     intersect 88.8577, practical cap 125.6637), the Johnson parabola on the
     intermediate regime, the 6,000 kN crushing cap, and the secant formula's
     honest one-read at e = 20 mm; 9.3 (som903) earns Castigliano's second
     theorem δ = ∂U/∂P and lands THREE ch.8 anchors by a FIFTH independent
     road — U = 20P²/(3EI) EXACT, δ_load 2.5 mm, δ_mid 2.875 mm by the
     dummy-load artifice, θ_A 1.5e-3 rad by the dummy couple; 9.4 (som904)
     closes the book's energy story — axial/bending/shear strain energies
     (the shear read honestly negligible at 0.312%), the modulus of
     resilience 0.15625 MPa and the 15 kJ yield bank of the carried bar, and
     the impact ladder (δst 8.3333e-3 mm, IF 110.5490758, σmax 46.0621149
     MPa, the energy identity verified, sudden IF = 2 and the exact
     IF = 12 at h = 0.5 mm).

## THE CARRIED REGISTERS (from ch.1-8, quoted consistently)
E 200 GPa; nu 0.30; G 76923.0769 MPa; sigma_y 250 MPa; tau_y 144.3376 MPa.
THE CARRIED SPECIMEN (chs 5-8): simply supported L 6 m, two 6 kN loads at
x 2 and x 4 (R_A = R_B = 6 kN), M plateau 12 kN·m on [2, 4]; the WS2
rectangle (b 120 x h 200, A 24,000 mm^2, I_z 80.0e6 mm^4 strong / I_y
28.8e6 mm^4 weak, EI_z 16,000 kN·m^2 / EI_y 5,760 kN·m^2); the ch.8 anchors
this chapter re-derives: EI v(2) = -40 (delta 2.5 mm), EI v(3) = -46
(delta 2.875 mm), EI v'(0) = -24 (|theta_A| 1.5e-3 rad).
THE COLUMN READS: the WS2 rectangle AS A COLUMN, L = 4 m, both axes censused
(the LibreTexts 15.1.3 buckling-direction duty: buckling takes the weak axis
unless braced; the strong-axis census is the pointer-directed braced case).

## WITNESS LEDGER (every number engine-pinned at the 7-decimal rounding)
C1 THE END-CONDITION CENSUS (9.1), strong axis EI_z 16,000 kN·m^2, L 4 m:
   pinned-pinned Le 4 m: Pcr 9,869.6044011 kN, sigma_cr 411.2335167 MPa;
   fixed-free Le 8 m: Pcr 2,467.4011003 kN, sigma_cr 102.8083792 MPa;
   fixed-pinned Le 2.8 m: Pcr 20,142.0497981 kN, sigma_cr 839.2520749 MPa;
   fixed-fixed Le 2 m: Pcr 39,478.4176044 kN, sigma_cr 1644.9340668 MPa.
   TWO ROADS: the closed form vs the finite-difference eigenvalue
   (tridiag(2,-1,-1) smallest eigenvalue 4 sin^2(pi/2(n+1))): FD lands
   9,869.6038938 kN (rel 6e-9). THE EXACT ROOT: tan(nL) = nL -> nL =
   4.4934095, Le = 0.699156L = 2.7966226 m, Pcr_exact 20,190.7285564 kN
   (the 0.7L table read 0.24% conservative). MODE LADDER: Pcr_2 = 4 x
   9,869.6044011 = 39,478.4176044, Pcr_3 = 9 x = 88,826.4396098 kN.
   THE HONEST BRIDGE: the strong-axis pinned sigma_cr 411.2335 MPa exceeds
   sigma_y 250 — Euler over-predicts once the elastic read crosses the
   plastic cap (the 9.2 story).
C2 THE WEAK-AXIS CENSUS (9.1/9.2), EI_y 5,760 kN·m^2:
   pinned-pinned: Pcr 3,553.0575844 kN, sigma_cr 148.0440660 MPa (< 250,
   Euler VALID);
   fixed-free: 888.2643961 kN, 37.0110165 MPa; fixed-pinned: 7,251.1379273
   kN, 302.1307470 MPa; fixed-fixed: 14,212.2303376 kN, 592.1762641 MPa.
   THE EI RATIO IDENTITY: EI_z/EI_y = 2.7777778 = (200/120)^2 = (h/b)^2
   EXACT — the shape law of rectangular buckling.
C3 THE SLENDERNESS CENSUS (9.2): r_z = sqrt(80.0e6/24,000) = 57.7350269 mm;
   r_y = sqrt(28.8e6/24,000) = 34.6410162 mm; lambda_z = 4,000/57.7350269 =
   69.2820323; lambda_y = 4,000/34.6410162 = 115.4700538; the yield-intersect
   slenderness pi*sqrt(E/sigma_y) = 88.8576588 (Euler stress = yield);
   the practical cap pi*sqrt(2E/sigma_y) = 125.6637061 (Euler valid above
   it — the Purdue 0.5 sigma_y experimental convention, honestly labeled as
   such); Euler stress reads: 411.2335153 MPa at lambda_z (INVALID > 250),
   148.0440660 MPa at lambda_y (valid); Johnson parabolic reads
   sigma = sigma_y[1 - lambda/(2 lambda_c)]: 181.0838881 MPa at lambda_z,
   135.1398135 MPa at lambda_y; the Johnson/Euler continuity at lambda_c
   (both = 125 MPa = 0.5 sigma_y EXACT); the crushing cap sigma_y·A =
   6,000 kN EXACT; the Euler-validity length levers: weak axis
   lambda_c·r_y = 4.3531185 m, strong axis lambda_c·r_z = 7.2551975 m (the
   carried 4 m weak-axis column sits JUST below the strict cap — both
   conventions quoted, both reads honest).
C4 THE SECANT ONE-READ (9.2): e = 20 mm on the weak axis, c = 60 mm,
   ec/r^2 = 1.0 EXACT; at P = 1,000 kN: theta = (L/2)sqrt(P/EI) =
   0.8333333 rad, sec(theta) = 1.4871829, sigma_max = (1000/24)(1 + 1·sec)
   = 103.6326214 MPa; THE SINGULARITY IDENTITY: theta(Pcr) = pi/2 EXACT —
   the secant formula's own limit lands on Euler's load; TWO ROADS: the RK4
   shooting integration of EI v'' = -P(v + e) lands M_max 29,743.6582632
   N·m and sigma_max 103.6326214 MPa — identical to the closed form at
   2e-3 tolerance.
C5 THE CASTIGLIANO LADDER (9.3): U = integral M^2/(2EI) dx on the carried
   specimen = 20P^2/(3EI) EXACT (two roads: symbolic vs midpoint numerics);
   at P = 6 kN: U = 0.015 kN·m = 15 J EXACT; delta_load = dU/dP = 20P/(3EI)
   = 2.5 mm at BOTH load points (ch.8's EI v(2) = -40 anchor); the
   dummy-load artifice at the UNLOADED midspan: delta_mid = 23P/(3EI) =
   2.875 mm (ch.8's EI v(3) = -46 anchor; the numeric-integral road
   identical); the dummy-COUPLE slope: theta_A = dU/dM0 = 4P/EI = 1.5e-3
   rad (ch.8's EI v'(0) = -24 anchor; the unit-couple integral road
   identical) — THREE anchors, ONE fifth road; the axial trivial road:
   delta = PL/(AE) = 0.8333333 mm at P = 1,000 kN on the WS2 bar.
C6 THE ENERGY FAMILY (9.4): axial U = P^2L/(2AE) at sigma = 100 MPa
   (P = 2,400 kN) = 2.4 kJ on the carried bar; the modulus of resilience
   u_r = sigma_y^2/(2E) = 0.15625 N/mm^2 EXACT; the yield-strain-energy
   bank of the WS2 bar u_r·V = 15 kJ EXACT (V = 9.6e7 mm^3); bending U
   consistent with C5 (15 J at 6 kN); shear U_s = f_s·integral V^2/(2GA)
   dx with f_s = 6/5: 4.68e-5 kN·m = 0.0468 J = 0.312% of bending (the
   honest 'negligible in slender beams' read); torsion named symbolically
   (U_t = T^2L/(2GJ), the ch.4 register's G).
C7 THE IMPACT LADDER (9.4): W = 10 kN dropped h = 50 mm on the WS2 axial
   bar: delta_st = WL/(AE) = 0.0083333 mm; sigma_st = 0.4166667 MPa;
   U_st = W·delta_st/2 = 41.6666667 N·mm (two roads: W^2L/(2AE) identical);
   IF = 1 + sqrt(1 + 2h/delta_st) = 110.5490758 (2h/delta_st = 12,000
   EXACT); sigma_max = IF·sigma_st = 46.0621149 MPa; delta_max =
   0.9212423 mm; THE ENERGY IDENTITY: W(h + delta_max) = sigma_max^2·V/(2E)
   = 509,212.42298 N·mm both roads; the h-lever: IF(h = 0) = 2 EXACT
   (sudden), IF(h = 0.5 mm) = sqrt(121) + 1 = 12 EXACT (the quasi-sudden
   clean read).
C8 THE QUIZ KEYS (seated): som901 [1,0,4,1,3], som902 [3,2,0,0,1],
   som903 [3,4,1,0,0], som904 [0,3,1,4,4] — pairwise spread >= 3, >= 4
   distinct digits each, zero LIVE collisions vs 749 distinct keys, min
   spread vs the 29-key som bank = 2 (recorded optimum), whole-book keys
   distinct + library-fresh.

## SEAT SPECS (the swarm: one agent per seat, disjoint helper families)
The four specs live as separate files beside this plan: spec-som901.md,
spec-som902.md, spec-som903.md, spec-som904.md — each fully self-contained
(the spec is all a subagent ever sees). Families: somP (c901/f901), somQ
(c902/f902), somR (c903/f903), somS (c904/f904). Figure floors 6 body + 2
solution per seat; word floor 6,000 counted; exercises L1..L6 spread 3/3/2/
2/1/1 x4 with solutions carrying figures; quiz 5 items on the seated keys.

## THE WAVE + CLOSE CHAIN
RUN 33 (this fire): the ground banked (this plan + the four specs + the
engine + the probe + the census + the seated keys) -> commit + push ->
the four-seat wave per the degraded-gateway ladder (wave -> fast-tier solo
relaunches -> ORCHESTRATOR-WRITES), STAGED SEATS written to disk as each
completes (part-som901.ts .. part-som904.ts). RUN 34 (the close chain per
the 35-minute law): the SVG audit harness to zero, assemble_sm9.py ->
ch-09.ts byte-pass-through + book.ts ch.9 swap (planned->complete,
plannedLessons [], STATUS refreshed to the 9/9 census — the som STATUS
flips to 'complete', the BOOK CLOSES), verify-sm-ch09.ts (pin subprocess
43, per-seat censuses, keys vs the LIVE census + the 33-key bank,
figure floors 6+2 x4 = 32, prereq chain som-indeterminate-superposition ->
som-euler-column-end-condition-census -> som-slenderness-buckling-versus-
crushing; som-castiglianos-theorem; som-strain-energy-and-impact-loading,
id uniqueness, caret law 0, DLD palette, assembly V-blocks), scoped tsc,
scoped eslint, lib:pack, build, prod routes, e2e-sm9.sh, ledgers +
WORK_INVENTORY + pointer. NEXT-CHAPTER-ON-CLEAN-CLOSE: theory-of-machines
opens (the registry's THIRD engineering book) if >= 45 min remain after a
clean ch.9 close.
