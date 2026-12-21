# SM_CH08_MASTER_PLAN.md — ENG RUN 31 verify-first bank
# strength-of-materials ch.8 'Deflection of Beams' — 4 seats, no unit-review line
# BANKED BEFORE ANY PROSE (the bank-first law). Engine: scripts/pin_check_sm8.py —
# 144/144 ALL GREEN (2026-12-22). Keys probed FREE by scripts/probe_sm8_keys.py vs the
# FRESH LIVE 730-key census (docs/research/sm-ch08-wip/quiz_census.json, dumped
# 2026-12-21T20:19:33Z, 1054 lessons) + the 25-key som bank.

## THE CHAPTER ARC (one sentence per seat)
8.1 (som801) earns the elastic curve — the ODE EI v″ = M(x) from the curvature
identity, then the double-integration ladder on the CARRIED four-point beam:
six constants from six conditions, the deflection/slope/curvature ledgers at
every station; 8.2 (som802) collapses the three-region algebra into ONE
Macaulay expression with the bracket law — two constants for any load
history, slope continuity at the load steps; 8.3 (som803) reads the same
numbers GEOMETRICALLY — the moment-area theorems turn the M/EI diagram's
areas and first moments into slope changes and tangential deviations, and
the midspan deflection lands on -2.875 mm by a THIRD road; 8.4 (som804) makes
the specimen INDETERMINATE — the propped cantilever solved by superposition
(R_B = 4 kN EXACT from the compatibility ledger), its own elastic curve
integrated from the fixed end, stiffer than the SS beam and honest about why.

## THE CARRIED REGISTERS (from ch.1-7, quoted consistently)
E 200 GPa; nu 0.30; G 76923.0769 MPa; sigma_y 250 MPa; tau_y 144.3376 MPa.
THE CARRIED SPECIMEN (chs. 5-7): simply supported L 6 m, two 6 kN loads at
x 2 and x 4 (R_A = R_B = 6 kN), M plateau 12 kN·m on [2, 4] with V = 0 there;
the WS2 rectangle (b 120 x h 200, I_z 80.0e6 mm^4); EI = 16,000 kN·m^2 EXACT;
the WS9 I-beam (200x100x12/8, I 24869717.3333 mm^4) named in 8.1's close as
the stiffness contrast.

## WITNESS LEDGER (every number engine-pinned at the 7-decimal rounding)
DF1 THE DOUBLE-INTEGRATION LADDER (8.1): EI v″ = M(x) integrated region by
     region; constants C1 -24, C2 0, C3 -36, C4 8, C5 -84, C6 72 (kN·m^3
     trail, engine SOLVES the 5x5 continuity system); EI v(0..6) = 0, -23,
     -40, -46, -40, -23, 0 kN·m^3; delta(1..5) = 1.4375, 2.5, 2.875, 2.5,
     1.4375 mm (down +); the NUMERICAL ROAD (trapezoid double walk, h 5e-4)
     lands every station to 3e-2 and C1 = -24 by the shooting identity —
     two roads, one truth.
DF2 THE SLOPE AND CURVATURE LADDER (8.1): EI v'(0) -24, v'(2) -12, v'(3) 0,
     v'(4) +12, v'(6) +24 kN·m^3; theta = -1.5e-3, -7.5e-4, 0, +7.5e-4,
     +1.5e-3 rad; antisymmetry theta(0) = -theta(6) pinned; curvature v″ =
     M/EI: 3.75e-4 at x 1 and 5, 7.5e-4 at x 3 rad/m — curvature is the
     M/EI diagram, the slope its running integral, the deflection its
     running integral again.
DF3 THE MACAULAY CLOSED FORM (8.2): EI v = x^3 - <x-2>^3 - <x-4>^3 - 24x
     (C2 = 0 from v(0), C1 = -24 from v(6) = 216 - 64 - 8 + 6C1 = 0) — TWO
     constants for a THREE-region beam; EI v(1) -23, v(3) -46, v(5) -23
     identical to DF1 to 1e-12; slope continuity at x 2 and 4 (EI v' = -12
     and +12 on both sides — no kinks where no applied couple).
DF4 THE BRACKET SEMANTICS (8.2): <x-a>^n = 0 below a, (x-a)^n above — pinned
     at x = 2+1e-4 for n 1/2/3; the integrate-from-the-origin law (constants
     shared); no degree-2 M jump (no applied couple in the specimen).
DF5 THE FIRST MOMENT-AREA THEOREM (8.3): theta_B - theta_A = M/EI area:
     A1 12 + A2 24 + A3 12 = 48 kN·m^2 -> 48/16,000 = 3.0e-3 rad EXACTLY
     theta(6) - theta(0) (two roads); the plateau's flat-M/V = 0 shape law.
DF6 THE SECOND MOMENT-AREA THEOREM (8.3): t_B/A = first moment about B =
     144 kN·m^3 (16 + 72 + 56 by the centroid walk 4/3, 3, 4 2/3) = 9 mm;
     theta_A = -9/6 = -1.5e-3 rad (two roads, exact); t_C/A = 26 kN·m^3 =
     1.625 mm; v(3) = theta_A·3 + t_C/A = -2.875 mm — THREE roads (double
     integration, Macaulay, moment-area) one truth.
DF7 THE SUPERPOSITION SUM (8.4): the SS two-load case rebuilt from the
     ONE-LOAD table: load at 2 alone (R_A 4, C1 -40/3): EI v(2) -64/3,
     EI v(3) -23; load at 4 alone (R_A 2, C1 -32/3): EI v(2) -56/3,
     EI v(3) -23; sums -40 and -46 — the FOURTH road agrees.
DF8 THE PROPPED-CANTILEVER COMPATIBILITY (8.4): fixed A, roller B, both
     loads kept; primary tip deflections 64 + 224 = 288 kN·m^3
     (P a^2(3L-a)/6EI), unit release 72 (L^3/3EI); R_B = 288/72 = 4 kN
     EXACT; R_A 8 kN; wall hogging M_A 12 kN·m; M(x) = 8x - 12 - 6<x-2>
     - 6<x-4>: M(0) -12, M(2) 4, M(3) 6, M(4) 8, M(5) 4, M(6) 0 (the roller
     end free — the integration's own check); contraflexure x = 1.5 m EXACT.
DF9 THE INDETERMINATE ELASTIC CURVE (8.4): v'(0) = 0 and v(0) = 0 pin C1 =
     C2 = 0; compatibility EI v(6) = 288 - 216 - 64 - 8 = 0 — the
     integration ITSELF verifies DF8's R_B; ladder EI v(1) -14/3, v(2)
     -40/3, v(3) -19, v(4) -56/3, v(5) -34/3 kN·m^3 — delta mm 0.2916667,
     0.8333333, 1.1875, 1.1666667, 0.7083333; max at x* = sqrt(12) =
     3.4641016 m, EI v(x*) -19.7128129, delta_max 1.2320508 mm — STIFFER
     than the SS midspan 2.875 mm (the wall moment steals curvature);
     numerical road lands 3/4/6 stations to 3e-2.
DF10 THE SERVICEABILITY AND STIFFNESS LEVERS (8.1 close): L/500 = 12 mm
     roof, utilization 0.2395833 (23.9583%); depth lever h 200 -> 240
     (I' 138.24e6 mm^4): delta x 0.5787037 -> 1.6637731 mm — stiffness
     rides I and I rides h^3; material lever aluminium E 69 GPa: delta x
     2.8985507 -> 8.3333333 mm; table anchors on THIS EI: SS center load
     P L^3/48EI = 1.6875 mm, cantilever tips 4.0 / 14.0 mm, unit release
     4.5 mm, SS end-slope M0 L/3EI = 1.5e-3 rad.

## SEAT SPECS (the swarm: one agent per seat, disjoint helper families)
som801 8.1 'The Elastic Curve and Double Integration' — family somZ,
     palette c801, font f801. Figures: F1 the specimen + the elastic-curve
     anatomy (curvature/slope/deflection ladder), F2 the ODE earn (curvature
     identity -> EI v″ = M), F3 the region-wise integration map (the three
     spans, the six constants, the continuity ladder), F4 the deflection
     ledger (the elastic curve drawn TO SCALE: max 2.875 mm at midspan),
     F5 the slope ledger (theta stations, antisymmetry), F6 the
     serviceability deck (L/500 roof, the depth and E levers). Solutions:
     S1 the quarter-point deflection read off the region form, S2 the
     numerical-road cross-check sketch. Quiz key [4,0,1,3,0].
som802 8.2 'Macaulay's Method' — family somA, palette c802, font f802.
     Figures: F1 the bracket anatomy (the three regions one expression), F2
     the two-constant economy (v(0), v(6) suffice), F3 the slope-continuity
     deck at x 2 and 4, F4 the Macaulay vs region-constants identity
     (to 1e-12), F5 the bracket table (n 1/2/3 semantics), F6 the worked
     exam-arc read (deflection anywhere on demand). Solutions: S1 the
     load-point deflection by Macaulay, S2 the couple-exclusion sketch (no
     applied couple -> no degree-2 jump). Quiz key [3,0,3,1,2].
som803 8.3 'The Moment-Area Theorems' — family somB, palette c803, font
     f803. Figures: F1 the M/EI diagram (the two triangles + plateau, areas
     12/24/12), F2 the first theorem (slope change = area), F3 the second
     theorem (t_B/A by the centroid walk 16/72/56), F4 the tangent
     geometry (theta_A = -t_B/A/L), F5 the midspan reconstruction
     (t_C/A = 26 -> v(3) = -2.875 mm, the three-roads deck), F6 the
     moment-area vs integration identity. Solutions: S1 the t_B/A walk,
     S2 the quarter-slope by areas. Quiz key [3,1,4,2,3].
som804 8.4 'Indeterminate Beams by Superposition' — family somC, palette
     c804, font f804. Figures: F1 the propped specimen (fixed A, roller B,
     both loads), F2 the primary structure released (the two cantilever
     tip deflections 64/224), F3 the compatibility ledger (288 = 72 R_B ->
     R_B 4), F4 the propped M diagram (hogging 12 at the wall, sagging 8
     at x 4, contraflexure 1.5), F5 the propped elastic curve (max 1.2320508
     mm at 3.4641016 m), F6 the SS-vs-propped stiffness verdict deck.
     Solutions: S1 the R_B compatibility read, S2 the fixed-end moment
     ladder. Quiz key [2,0,3,2,1].

## THE CLOSE CHAIN (on the sm7 pattern)
sm8_svg_harness.ts static + agent-browser bbox pass to ZERO on all 32
figures; assemble_sm8.py (registry ch.8 read dynamically — slug
'deflection-of-beams' carried verbatim, TERMINATED seat banners, WIP import
strip) -> ch-08.ts byte-pass-through; book.ts ch.8 swap (import chapter8,
slot 8, status complete, plannedLessons [], STATUS refreshed to the 8/9
census — ch.9 planned, 35 lessons remaining); verify-sm-ch08.ts (pin
subprocess 144, per-seat censuses, keys vs the LIVE census + the 25-key
bank, figure floors 6+2 x4 = 32, prereq chain som-thin-cylinders-pressure ->
som801..som804, id uniqueness, caret law 0, DLD palette, assembly V43-V48);
scoped tsc (tsconfig.sm-ch08.json); lib:pack; build; prod routes; e2e-sm8.sh
(the 25-button walker on the e2e-sm7.page.js pattern); ledgers +
WORK_INVENTORY + pointer. NEXT-CHAPTER-ON-CLEAN-CLOSE: ch.9 closes the book
(the som STATUS flips to 'complete') if >= 45 min remain after a clean ch.8
close — expected to DEFER to the next fire on the time budget.
