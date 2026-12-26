# TM_CH04_MASTER_PLAN.md — ENG RUN 44 verify-first bank
# theory-of-machines ch.4 'Cams and Followers' — the whole-chapter swarm
# ground. 3 seats (the registry's planned ch.4 carries THREE lessons, read
# verbatim from book.ts). BANKED BEFORE ANY PROSE (the bank-first law).
# Engine: scripts/pin_check_tm4.py — every witness number computed from
# the raw VALVE-CAM register at double precision (no rounded intermediates;
# ANALYTIC piecewise derivatives, no numeric-difference garbage), printed
# at the 7-decimal rounding, 113/113 ALL GREEN incl. the two-road pressure-
# angle pins (analytic tan-alpha == geometric normal-axis angle) and the
# tangency/dwell-arc profile checks.
# Keys probed FREE by scripts/probe_tm4_keys.py vs the FRESH LIVE census
# (docs/research/tm-ch04-wip/quiz_census.json, dumped 2026-12-26T02:24Z,
# 1136 lessons, 794 distinct keys) + the tm bank (ch.1's four + ch.2's
# three + ch.3's four keys seated; zero collisions). Reference ground:
# docs/research/tm-ch04-wip/refs/REFERENCE_EXTRACT.md (the real book
# Khurmi & Gupta ch.20 'Cams' read from the downloaded working copy +
# METU OCW ME301 ch.8 8-4a 'Determination of Cam Size' live-fetched +
# the open-web pressure-angle/undercutting formula pages) — logged in
# SOURCE_LOG.md, key eng-tm-ch04-ground.

## THE REGISTRY ROSTER (book.ts planned ch.4 object, verbatim)
1. 'Displacement Diagrams and Their Prices'   (tom401)
2. 'Constructing the Cam Profile'             (tom402)
3. 'Pressure Angle and Undercutting'          (tom403)
No unit-review line — the chapter plan calls none; the whole-chapter cadence
closes the registry's plan (the ch.1/ch.2/ch.3 precedent logged).

## THE CHAPTER ARC (one sentence per seat)
4.1 (tom401) earns the displacement diagram as a CONTRACT — the four
     standard motion laws (uniform velocity, SHM, uniform acceleration-
     retardation, cycloidal) priced on the SAME 120-degree rise leg, the
     v_max/a_max ledger with its honest surprises (on this leg uarm's
     a_max 10942.6878 sits BELOW SHM's 13500 while its v_max 572.9578
     sits ABOVE SHM's 450; cycloidal pays the highest a_max 17188.7339
     for zero end-jerk; uniform velocity is never used raw — its
     infinite acceleration jumps at the leg ends named), the
     displacement/velocity stations every 15 degrees, and the carried
     VALVE-CAM program assembled from the priced laws (SHM rise 120°,
     dwell 30°, uarm return 120°, dwell 90°);
4.2 (tom402) earns the profile construction — the inversion idea (fix
     the cam, rotate the follower), the pitch curve r(φ) = prime + s(φ)
     at every 15-degree station, the working profile as the roller-
     envelope offset (inward by the roller radius along the pitch
     normal), the dwell-arc-is-base-circle identity, the tangency
     witness (pitch point to profile point = roller radius EXACT), the
     knife-edge/flat-face variants named, and the whole construction
     drawn to scale from the engine's coordinates;
4.3 (tom403) earns the pressure angle and the undercutting bar — the
     inline law tan α = |ds/dφ|/r verified two roads (analytic ==
     geometric from the constructed normals), the α census per law on
     the register (SHM peaks mid-leg 17.8188889°, uarm peaks mid-leg
     22.2571049°, uniform velocity worst at the leg start 14.5975786°,
     cycloidal 22.2571049° — same peak slope as uarm, smoother path),
     the 30° practice limit, the base-circle sizing lever (required
     prime 49.6196006 mm for the uarm leg → base ≥ 34.6196006 mm; the
     stressed small-cam variant prime 45 seats 32.4816366° and
     VIOLATES), the offset lever priced honestly (e = 15 mm drops the
     rise α_max to 6.3488562° but lifts the return to 32.7281997°),
     and the undercutting condition ρ_pitch < r_roller with the pitch
     curvature ρ census (our program's ρ_min 51.1669797 mm at 210° vs
     roller 15 — safe with a 36.1669797 mm margin) and the STRESSED
     variant that actually undercuts (prime 35, lift 45, 90° SHM leg:
     ρ(0) = −22.2727273, the ρ denominator crosses zero at x = 0.1956065
     of the rise, 19.7 percent of the leg undercuts; the fix scan seats
     the minimum safe prime at 90.5 mm).

## THE REGISTER (OURS — the new VALVE-CAM register, carrying the book's
## continuity ω; every number engine-computed in pin_check_tm4.py)
THE VALVE-CAM REGISTER (new): radial plate cam at the carried engine
     speed ω = 20 rad s⁻¹ (N = 190.9859317 rpm — engine-pinned via
     20×60/2π); CENTRAL translating roller follower: roller radius
     r_r = 15 mm; working-profile base circle r_b = 40 mm → prime circle
     (pitch-curve minimum radius) r_p0 = 55 mm; stroke S = 30 mm (the
     pitch radius sweeps 55 → 85 mm). Program: rise 0→120° SHM; dwell
     120→150°; return 150→270° uniform acceleration-retardation; dwell
     270→360°.
THE RISE-LEG PRICE REGISTER (seat 4.1's comparison): the SAME leg
     (S = 30 mm, β = 120° = 2.0943951 rad, ω = 20 rad s⁻¹) priced under
     all four laws before the program fixes SHM rise + uarm return.

## WITNESS LEDGER (every number engine-pinned; pin_check_tm4.py 113/113)
C1a THE LEG PRICES (4.1): β = 2.0943951 rad; uniform velocity
   v = ωS/β = 286.4788976 mm s⁻¹ (a = 0 mid-leg, infinite jumps at the
   ends — never used raw); SHM v_max = πωS/(2β) = 450 EXACT at mid-leg,
   a_max = π²ω²S/(2β²) = 13500 EXACT at the leg ends (π cancels on this
   register — the engine shows the cancellation); uarm v_max = 2ωS/β =
   572.9577951, a_max = 4ω²S/β² = 10942.6878334 (half the leg each way);
   cycloidal v_max = 572.9577951 (same peak slope as uarm), a_max =
   2πω²S/β² = 17188.7338539, a = 0 at both leg ends (the zero-jerk
   property).
C1b THE SHM STATIONS (4.1): s at 15/30/45/60/75/90/105/120° =
   1.1418070 / 4.3933983 / 9.2597485 / 15.0 / 20.7402515 / 25.6066017 /
   28.8581930 / 30.0 mm; v at 30/60/90° = 318.1980515 / 450 / 318.1980515.
C1c THE UARM STATIONS (4.1): s at 15/30/45/60/75/90/105/120° =
   0.9375 / 3.75 / 8.4375 / 15.0 / 21.5625 / 26.25 / 29.0625 / 30.0 mm;
   v at 30/60/90° = 286.4788976 / 572.9577951 / 286.4788976 (the linear
   ramp ds = 4Sx/β, verified).
C1d THE CYCLOIDAL STATIONS (4.1): s at 15/30/45/60/75/90/105° =
   0.3738138 / 2.7253517 / 7.8738138 / 15.0 / 22.1261862 / 27.2746483 /
   29.6261862 mm; v at 30/60° = 286.4788976 / 572.9577951.
C2a THE PROGRAM PITCH RADII (4.2): r = 55 + s(φ) at every 15°:
   55.0 / 56.1418070(15°) / 59.3933983(30°) / 64.2597485(45°) / 70.0(60°)
   / 75.7402515(75°) / 80.6066017(90°) / 83.8581930(105°) / 85.0(120°) /
   85.0(135° dwell) / 85.0(150°) / 84.0625(165°) / 81.25(180°) /
   76.5625(195°) / 70.0(210°) / 63.4375(225°) / 58.75(240°) /
   55.9375(255°) / 55.0(270°) / 55.0(285°) / 55.0(300°) / 55.0(315°) /
   55.0(330°) / 55.0(345°); max 85 EXACT, min 55 EXACT.
C2b THE PROFILE OFFSET READS (4.2): the working profile = pitch point
   pulled INWARD by r_r = 15 along the pitch normal; profile radius at
   15° = 41.3776986, at 30° = 45.0716604; the dwell arcs seat on the
   base circle: profile radius at 0° / 285° / 330° = 40.0 (tol 2e-4 —
   the dwell-arc-is-base-circle identity); tangency residuals at 30/90/
   180/240° = 0.0 EXACT (the roller centre to profile point distance =
   15 by construction, machine-checked); min profile radius over the
   program = 40.0, max = 70.0 (= r_b + S — the profile never exceeds
   prime minus roller); the knife-edge variant's profile IS the pitch
   curve (min radius 55).
C3a THE INLINE PRESSURE-ANGLE CENSUS (4.3): tan α = |ds/dφ|/r, verified
   TWO ROADS (analytic vs geometric-from-constructed-normals, machine-
   close): SHM rise at 30/60/90° = 14.9959402 / 17.8188889 / 11.1653624°
   (α_max 17.8188889° at mid-leg where the slope 22.5 mm rad⁻¹ peaks on
   the radius 70); uarm return at 151/180/210/240° = 0.3218562 /
   9.9982065 / 22.2571049 / 13.7020608° (α_max 22.2571049° at mid-leg,
   the slope peak 28.6478898 mm rad⁻¹ on the radius 70); uniform
   velocity worst at the leg start: atan(14.3239449/55) = 14.5975786°;
   cycloidal α_max = atan(28.6478898/70) = 22.2571049° (same peak slope
   as uarm); the whole-program geometric scan max = 22.2571049°.
C3b THE 30° LIMIT + THE BASE-CIRCLE LEVER (4.3): required prime radius
   for the uarm leg at α ≤ 30°: 28.6478898/tan 30° = 49.6196006 mm →
   base ≥ 49.6196006 − 15 = 34.6196006 mm (our 40 mm passes); the
   stressed variant prime 45: atan(28.6478898/45) = 32.4816366° —
   VIOLATES the 30° bar (the honest sizing lesson).
C3c THE OFFSET LEVER (4.3): e = 15 mm on the rise-helpful side; the
   axis distance at zero lift d₀ = √(55² − 15²) = 52.9150262 mm;
   tan α_rise = (ds/dφ − e)/(d₀ + s): rise α at 60° = 6.3017597°, rise
   α_max = 6.3488562° (DOWN from 17.8188889°); geometric cross-check
   machine-close (6.3007481 at 60°); the honest cost: the return pays —
   tan α_return = (|ds/dφ| + e)/(d₀ + s): return α at 195° = 26.0998472°,
   return α_max = 32.7281997° (UP from 22.2571049°) — the offset trades
   rise relief for return pain, machine-pinned.
C3d THE CURVATURE CENSUS (4.3): ρ_pitch = (r² + r′²)^(3/2)/(r² + 2r′² −
   r·r″) with ANALYTIC piecewise derivatives: ρ at 0° = 142.3529412
   (r′=0, r″=33.75 EXACT), at 60° = 67.2315360 (r″=0 mid-leg), at 120° =
   60.8421053; the program ρ_min = 51.1669797 mm at 210° (the uarm mid-
   leg, where |r′| peaks on the descending radius) — vs the roller 15:
   SAFE with a 36.1669797 mm margin; the undercutting condition named:
   ρ_pitch < r_r means the roller cannot ride the pitch curve without
   gouging the profile.
C3e THE STRESSED VARIANT (4.3): prime 35 (base 20), lift 45, 90° SHM
   leg: r″(0) = π²S/(2β²) = 90 EXACT mm rad⁻²; ρ(0) = r²/(r − r″) =
   1225/(−55) = −22.2727273 mm — NEGATIVE (cusp); the ρ denominator
   crosses zero at x = 0.1956065 of the rise (the pitch curve's
   inflection); 19.70075 percent of the leg undercuts (ρ_pitch < 15 or
   denominator ≤ 0); the fix scan seats the minimum safe prime radius
   at 90.5 mm (the ρ_min ≥ 15 bar) — the design lever quantified.

## KEY CONTRACT (probed FREE — scripts/probe_tm4_keys.py)
Three keys tom401..tom403 probed vs the FRESH LIVE 794-distinct census +
the tm bank (11 seated keys): pairwise spreads 4/5/5 (≥ 3), ≥ 4 distinct
digits per key, zero collisions vs the LIVE census AND the tm bank; the
recorded achievable optimum min-spread vs LIVE is 1 (the LIVE-grown bank
law, the RUN 31 record).
The seated contract rides docs/research/tm-ch04-wip/seated_keys.json:
tom401 [4,0,1,4,3]; tom402 [4,3,4,0,2]; tom403 [0,4,2,1,4]. (The engine
and the verifier read it; the verifier re-checks the seating against the
LIVE registry.)

## FIGURE PLAN (per seat: ≥ 6 body figures + ≥ 2 solution figures)
4.1 the cam-follower anatomy (the radial cam, the roller, the lift, the
   four contact families named), the four-law displacement comparison
   (the same 120° leg, four s(φ) curves to one frame with the stations
   dotted), the SHM construction circle (the projecting-point geometry
   that GENERATED the cosine), the velocity-price bars (v_max per law:
   286.48 / 450 / 572.96 / 572.96), the acceleration-price bars (a_max
   per law: ∞ / 13500 / 10942.69 / 17188.73 with the uniform-velocity
   jump honestly flagged), the full-program displacement diagram (rise
   120° SHM, dwell 30°, return 120° uarm, dwell 90° — the carried
   program's s(φ) at 15° stations); solution figures: the law-choice
   recipe strip (which law serves which duty) + the station-table deck
   (the 15° census readable).
4.2 the inversion idea (the cam fixed, the follower axis swinging, three
   roller poses drawn), the pitch curve to scale (r(φ) at the 24
   stations, the prime circle and the 85 mm max ring named), the roller
   envelope (three roller circles tangent inside the profile, the
   inward-normal offset drawn at one station), the full working profile
   to scale (base 40, the dwell arcs seated on it, the nose at 70), the
   profile-vs-pitch gap strip (the 15 mm roller band drawn between the
   two curves), the construction recipe (the five moves); solution
   figures: the five-move recipe deck + the knife-edge/roller/flat-face
   comparison strip.
4.3 the pressure-angle anatomy (the normal, the axis, α drawn at one
   pose), the α-vs-cam-angle census (SHM rise and uarm return on one
   frame, the mid-leg peaks 17.8188889° and 22.2571049° named), the
   base-circle lever (α_max vs prime radius: the 49.62 mm requirement
   and the 32.48° violation of the small cam on one curve), the offset
   trade strip (rise α_max 6.35° vs return α_max 32.73° — the honest
   cost drawn), the curvature census (ρ(φ) over the program with ρ_min
   51.17 at 210° and the roller-15 bar), the stressed-variant failure
   figure (the cusp ρ(0) = −22.27, the denominator zero at x = 0.1956,
   the undercut region shaded); solution figures: the α-check recipe +
   the undercut-margin deck (safe/stressed/fix on one strip).
All figures code-computed SVG on the DLD slate (amendment 12a's
always-instrument for diagrams); badges/pills per amendment 16 (dark
digits ≥ 10.5 on light discs, computed pill widths, halo plates); caret
law (Unicode superscripts, carets only inside $...$); study-never-
reproduce absolute — every construction and machine drawing is OUR OWN
schematic drawn from OUR registers, no book figure reproduced, rasters
NOT planned this chapter (all figures are SVG-expressible diagrams).

## SEAT → SPEC → PART FILE MAP
spec-tom401.md → docs/research/tm-ch04-wip/part-tom401.ts → lessonTom401
  id 'tom-cam-displacement-diagrams'
spec-tom402.md → docs/research/tm-ch04-wip/part-tom402.ts → lessonTom402
  id 'tom-cam-profile-construction'
spec-tom403.md → docs/research/tm-ch04-wip/part-tom403.ts → lessonTom403
  id 'tom-pressure-angle-undercutting'
(ids verified unused across the live registry; kebab-case, stable.)
Prereq chain: tom401 ← tom-inertia-forces-dalembert (ch.3's closer);
tom402 ← tom401; tom403 ← tom402.
Sources keys (minted): 'khurmi-gupta-theory-of-machines-ch20-cams',
'metu-ocw-me301-cam-size', 'gate-2026-me-syllabus' (carried).
