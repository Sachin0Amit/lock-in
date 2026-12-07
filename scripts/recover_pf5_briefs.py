#!/usr/bin/env python3
"""recover_pf5_briefs.py — rewrite the six ch.5 seat briefs (verbatim from the
run plan; the recycle wiped them before they were committed)."""
import os
WIP = "/home/z/my-project/lock-in/docs/research/pf-ch05-wip"
os.makedirs(WIP, exist_ok=True)

BRIEFS = {}

BRIEFS["spec-pf501.md"] = """# BRIEF seat 501 — lesson 5.1 'The Universal Law' (part-pf501.ts, letter M)

Read `docs/research/pf-ch05-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.

## Identity
- File: `docs/research/pf-ch05-wip/part-pf501.ts`; export `lessonPf501`; harness `v-pf501.ts`.
- id `pf-the-universal-law`, number `5.1`, title `The Universal Law`.
- concepts (exact, 7): `['gravitation', 'universal law of gravitation', 'gravitational constant G', 'inverse-square law', 'superposition', 'gravitational mass', 'gravity versus gravitation']`
- sources (exact): `['cengage-p2-gravitation', 'ncert-class9-gravitation']`
- prerequisites: `['pf-f-ma-and-action-reaction']`

## Arc (sections in order)
1. **Opening (2 paras):** ch.4 asked what force does; now the first force every body feels — the one Newton chased in 1665. Link to `pf-f-ma-and-action-reaction`. The falling apple and the circling Moon as ONE phenomenon — Newton's bridge.
2. **The law, verbatim:** every particle attracts every other with force along the joining line, proportional to the product of masses, inverse-square in the distance: F = Gm1m2/r2. Equation block + each symbol named + G = 6.67 x 10^-11 N m2/kg2 (Cavendish 1798 weighing-the-Earth historical callout).
3. **How weak, how vast:** two 1 kg masses 1 m apart: 6.67 x 10^-11 N (invisible); two 100 kg crates at 2 m: 1.67 x 10^-7 N; Earth-Moon: 2.01 x 10^20 N (G x 6 x 10^24 x 7.4 x 10^22 / (3.84 x 10^8)^2); Earth pulls a 50 kg person with 490 N (= mg — the law reproduces weight).
4. **The inverse-square law:** distance x3 -> force /9; x2 -> /4; halved -> x4. The sphere-spread intuition (one honest line).
5. **Superposition:** forces add vectorially; 30 N + 40 N perpendicular -> 50 N worked check. Superposition is what lets the whole-Earth pull be computed at all.
6. **Gravity vs gravitation (callout):** gravitation = the universal attraction; gravity = Earth's particular case. Gravitational mass = inertial mass (the equivalence; deep books own why).
7. **Worked examples (2-3, Cengage connective style):** (a) Earth-Moon digit by digit; (b) the 30-40-50 superposition; (c) the two-crates register.
8. **Close (1 para):** what the pull BUYS at the surface — g itself — is next: `pf-mass-weight-and-g`.

## Quiz key [1,0,2,3,1] — item plan
1. (key 1) Doubling BOTH masses and halving the distance -> force x8.
2. (key 0) G = 6.67 x 10^-11 N m2/kg2.
3. (key 2) Two 1 kg at 1 m: 6.67 x 10^-11 N.
4. (key 3) Gravitational = inertial mass (equivalence).
5. (key 1) 30 N and 40 N at right angles -> 50 N.

## Exercises (12, L1..L6 x 2)
L1: law statement checks; symbol census. L2: simple F evaluations (1 kg/1 m; 100 kg/2 m); inverse-square reads. L3: Earth-Moon 2.01 x 10^20 N; Earth-person 490 N. L4: distance scaling (x2, x3, halved); superposition Pythagoras (30-40-50). L5: why weight proportional to mass (the cancellation a = GM/R^2); three-mass superposition on a line (signed addition, pinned numbers). L6: the Cavendish reflection (measuring G = weighing the Earth: M = gR^2/G = 6 x 10^24 kg — pin this arithmetic); the two-traps warn (mass product, not sum; r is centre-to-centre).

## Figure plan (body >= 2; solution figures where they aid)
- BODY 1 (the law's geometry): two masses m1, m2 separated by r, equal-opposite arrows along the joining line, formula chip.
- BODY 2 (the inverse-square ladder): one source with three distance rings (r, 2r, 3r) and force chips F, F/4, F/9.
- SOLUTION figures: the Earth-Moon ledger for the L3 item; the perpendicular superposition for the L4 item.

## Pinned numbers (pre-verified 63/63; quote exactly)
G = 6.67 x 10^-11 N m2/kg2; 1 kg/1 m -> 6.67 x 10^-11 N; 100 kg/2 m -> 1.67 x 10^-7 N; Earth-Moon 2.01 x 10^20 N (M_E = 6 x 10^24 kg, M_m = 7.4 x 10^22 kg, d = 3.84 x 10^8 m); 50 kg -> 490 N; x3 -> /9; 30 + 40 perpendicular -> 50 N; Cavendish 1798; M_E = gR^2/G = 6 x 10^24 kg.
"""

BRIEFS["spec-pf502.md"] = """# BRIEF seat 502 — lesson 5.2 'Mass, Weight and g' (part-pf502.ts, letter N)

Read `docs/research/pf-ch05-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.

## Identity
- File: `docs/research/pf-ch05-wip/part-pf502.ts`; export `lessonPf502`; harness `v-pf502.ts`.
- id `pf-mass-weight-and-g`, number `5.2`, title `Mass, Weight and g`.
- concepts (exact, 7): `['acceleration due to gravity', 'g from G', 'mass versus weight', 'kilogram-force', 'free fall', 'spring balance', 'beam balance']`
- sources (exact): `['cengage-p2-gravitation', 'ncert-class9-gravitation']`
- prerequisites: `['pf-the-universal-law']`

## Arc (sections in order)
1. **Opening (2 paras):** the universal law (5.1) explains the pull; this lesson cashes it at the surface: g. Link to `pf-the-universal-law`.
2. **Deriving g from the law (derivation block):** F = GmM/R^2 = ma -> g = GM/R^2 — the falling mass cancels (heavier does NOT fall faster; Aristotle-vs-Galileo settle). Compute: g = 6.67e-11 x 6e24 / (6.4e6)^2 = 9.77 ~ 9.8 m/s2. Real g varies 9.78-9.83 (5.5 owns the why).
3. **Mass vs weight (table):** mass = quantity of matter, scalar, kg, constant, beam balance; weight = gravitational pull, vector, N, place-dependent, spring balance. 1 kgf = 9.8 N. 5 kg -> 49 N; 60 kg -> 588 N.
4. **The moon register:** g_moon ~ 1.67 ~ g/6 — the 60 kg person: 588 N Earth, ~100 N moon; mass unchanged. The suitcase image.
5. **Free fall and the weightless taster:** all objects fall at g; free fall = weight you cannot feel (cross-ref `pf-the-free-body-ledger`); full weightlessness belongs to 5.5.
6. **Worked examples:** (a) g from G digit by digit; (b) 60 kg on Earth and moon; (c) 5 kg at g = 1.67 -> 8.35 N.
7. **Close (1 para):** weight presses on area; how hard per unit area is pressure — `pf-thrust-pressure-and-hydrostatics`.

## Quiz key [2,3,0,1,2] — item plan
1. (key 2) Doubling the planet's mass doubles g (g = GM/R^2).
2. (key 3) Mass constant everywhere; weight varies.
3. (key 0) 5 kg weighs 49 N on Earth.
4. (key 1) 1 kgf = 9.8 N.
5. (key 2) 60 kg person on the moon ~ 100 N.

## Exercises (12, L1..L6 x 2)
L1: mass/weight statements; unit checks. L2: W = mg (5 kg -> 49 N; 60 kg -> 588 N; 5 kg at 1.67 -> 8.35 N). L3: g = GM/R^2 (9.77); moon comparisons (588 -> ~100 N). L4: kgf conversions; spring-vs-beam balance reasoning. L5: a planet with twice Earth's mass, same radius: g = 19.6 m/s2; 60 kg -> 1176 N there; the fall-together law. L6: the cancellation derivation retold; the two-balance puzzle (beam reads same on moon; spring reads less).

## Figure plan (body >= 2; solution figures where they aid)
- BODY 1 (mass vs weight panel): the 60 kg figure on Earth (588 N) and moon (~100 N) with beam balance (same) and spring balance (different).
- BODY 2 (g = GM/R^2 geometry): Earth circle with M and R, falling mass m with the two arrows, the cancellation ledger.
- SOLUTION figures: the moon-comparison bars (5.88:1 ratio) for the L3 item; the twin-drop equal-g panel for L5/L6.

## Pinned numbers (pre-verified; quote exactly)
g = GM/R^2 = 9.77 ~ 9.8 (G = 6.67e-11, M = 6e24 kg, R = 6.4e6 m); 5 kg -> 49 N; 60 kg -> 588 N; g_moon ~ 1.67 ~ g/6; 60 kg moon ~ 100 N; 5 kg at 1.67 -> 8.35 N; 1 kgf = 9.8 N; 2x-mass planet -> g = 19.6 m/s2, 60 kg -> 1176 N.
"""

BRIEFS["spec-pf503.md"] = """# BRIEF seat 503 — lesson 5.3 'Thrust, Pressure and Hydrostatics' (part-pf503.ts, letter O)

Read `docs/research/pf-ch05-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.

## Identity
- File: `docs/research/pf-ch05-wip/part-pf503.ts`; export `lessonPf503`; harness `v-pf503.ts`.
- id `pf-thrust-pressure-and-hydrostatics`, number `5.3`, title `Thrust, Pressure and Hydrostatics`.
- concepts (exact, 7): `['thrust', 'pressure', 'the pascal', 'hydrostatic pressure', 'P = rho g h', "Pascal's law", 'hydraulic press']`
- sources (exact): `['cengage-p2-gravitation', 'ncert-class9-gravitation']`
- prerequisites: `['pf-mass-weight-and-g']`

## Arc (sections in order)
1. **Opening (2 paras):** weight (5.2) is a force; when it presses on an AREA the story is pressure. Link to `pf-mass-weight-and-g`.
2. **Thrust and pressure:** thrust = perpendicular force on a surface; P = F/A; 1 Pa = 1 N/m2. Everyday register: wide feet on snow, sharp nails, camel pads.
3. **The brick worked example (anchor):** 2.5 kg brick (g = 9.8) weighs 24.5 N; 20x10 cm face (0.02 m2) -> 1225 Pa; 20x5 cm (0.01 m2) -> 2450 Pa; 10x5 cm (0.005 m2) -> 4900 Pa — four-fold change, AREA decides.
4. **Hydrostatic pressure:** P = rho g h — 1 m -> 9800 Pa; 5 m -> 49000 Pa; 10 m -> 98000 Pa ~ 10^5 Pa. Depth-only dependence; Pascal's principle (transmits undiminished).
5. **The dam register (worked):** dam 10 m deep, 20 m wide: average pressure at half depth -> F = 1000 x 9.8 x 5 x 200 = 9.8 x 10^6 N — why dams are thicker at the bottom (pressure triangle).
6. **The hydraulic press (worked):** pistons 10:1 area ratio; 50 N in -> 500 N out (force multiplication; the brake-and-lift register).
7. **Close (1 para):** fluids press up as well — buoyancy next: `pf-archimedes-and-apparent-weight`.

## Quiz key [0,1,3,2,0] — item plan
1. (key 0) Pressure = thrust/area; Pa = N/m2.
2. (key 1) The brick's smallest face: 4900 Pa.
3. (key 3) Hydrostatic pressure depends only on depth.
4. (key 2) Hydraulic press 10:1 multiplies force x10 (50 -> 500 N).
5. (key 0) At 10 m depth in water: 98000 Pa.

## Exercises (12, L1..L6 x 2)
L1: definitions; unit checks. L2: brick faces (1225/2450/4900 Pa); rho g h at 1 m (9800). L3: dam 9.8e6 N; gauge at 5 m (49000). L4: hydraulic (50 -> 500 N); the half-depth average-pressure reasoning. L5: three-faced brick comparisons (pinned faces only); connected-vessel equal-depth reasoning. L6: the nail/snowshoe design register (100x area -> 1/100 pressure); the dam-thickness engineering note.

## Figure plan (body >= 2; solution figures where they aid)
- BODY 1 (the brick's three faces): brick with three labelled faces and pressure chips 1225/2450/4900 Pa.
- BODY 2 (the dam pressure triangle): wall with arrows growing linearly, H/2 = 5 m centroid marker, the 9.8e6 N ledger.
- SOLUTION figures: the two-piston hydraulic diagram (L4); the depth-gauge ladder 1/5/10 m (L2/L3).

## Pinned numbers (pre-verified; quote exactly)
2.5 kg -> W = 24.5 N; faces 0.02/0.01/0.005 m2 -> 1225/2450/4900 Pa; 1 Pa = 1 N/m2; rho_w = 1000 kg/m3; 1 m -> 9800 Pa; 5 m -> 49000 Pa; 10 m -> 98000 Pa; dam 10x20 m -> 9.8e6 N; hydraulic 10:1 -> 50 N becomes 500 N; 100x area -> 1/100 pressure. g = 9.8.
"""

BRIEFS["spec-pf504.md"] = """# BRIEF seat 504 — lesson 5.4 'Archimedes and Apparent Weight' (part-pf504.ts, letter P)

Read `docs/research/pf-ch05-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.

## Identity
- File: `docs/research/pf-ch05-wip/part-pf504.ts`; export `lessonPf504`; harness `v-pf504.ts`.
- id `pf-archimedes-and-apparent-weight`, number `5.4`, title `Archimedes and Apparent Weight`.
- concepts (exact, 7): `['buoyant force', "Archimedes' principle", 'apparent weight', 'relative density', 'float and sink law', 'displaced fluid', 'floating equilibrium']`
- sources (exact): `['cengage-p2-gravitation', 'ncert-class9-gravitation']`
- prerequisites: `['pf-thrust-pressure-and-hydrostatics']`

## Arc (sections in order)
1. **Opening (2 paras):** fluids press sideways and down (5.3) — but the BOTTOM of a submerged body is pressed harder than its top: the pressure difference IS the upthrust. Link to `pf-thrust-pressure-and-hydrostatics`. Archimedes verbatim: upward force equal to the WEIGHT of the fluid displaced.
2. **The buoyancy ledger:** F_B = rho V g — a 2 kg block of density 8000 kg/m3 (V = 2.5 x 10^-4 m3) in water: F_B = 2.45 N; weight 19.6 N; W_app = 17.15 N. The spring-balance-in-water register.
3. **The spring-balance classic (worked):** 5 kg mass, material RD 2.5 (rho 2500): V = 2 x 10^-3 m3; F_B = 19.6 N; W = 49 N; balance reads 29.4 N.
4. **Float and sink:** rho comparison — ice 917 on water 1000: 91.7% submerged (iceberg); equal -> neutral (fish); greater -> sinks (the 8000 block). Floating equilibrium: weight = buoyancy (the ship displaces its own weight of fluid; 100 kg boat -> 0.1 m3 displaced).
5. **Relative density:** RD = rho/rho_w, no unit; gold 19.3 -> 19300 kg/m3; aluminium 67 kg/0.025 m3 = 2680 -> RD 2.68. Hydrometer/lactometer one-liner.
6. **The crown taster (historical callout):** same mass, less density -> more displaced water; the legend's status told honestly.
7. **Close (1 para):** apparent weight also changes with place and motion — the g-variation and satellite register next: `pf-g-variation-and-satellites`.

## Quiz key [3,0,1,2,3] — item plan
1. (key 3) Buoyant force = weight of displaced fluid.
2. (key 0) The 5 kg RD-2.5 mass in water: balance reads 29.4 N.
3. (key 1) Iceberg: 91.7% submerged.
4. (key 2) A body floats when its density is less than the fluid's.
5. (key 3) Relative density has no unit.

## Exercises (12, L1..L6 x 2)
L1: Archimedes statement; F_B census. L2: F_B = rho V g (2.45 N); RD lookups (gold). L3: spring-balance classic (49 -> 29.4 N); the 2 kg block (19.6 -> 17.15 N). L4: float/sink by density (ice 0.917, aluminium 2.68, gold 19.3, block 8.0 — RD values); iceberg fraction. L5: floating boat displaces its own weight (100 kg -> 0.1 m3); crown comparison. L6: the two-fluid register (same block, denser fluid, ratio reasoning); the hydrometer design note.

## Figure plan (body >= 2; solution figures where they aid)
- BODY 1 (the buoyancy ledger): submerged block, up-arrow F_B = 2.45 N, down-arrow W = 19.6 N, W_app = 17.15 N chip; bigger pressure arrows at the bottom.
- BODY 2 (float/sink triptych): ice floating (91.7% down), neutral (fish), dense block sinking — density chips 917/1000/8000.
- SOLUTION figures: spring-balance pair (49 N air / 29.4 N water); iceberg cross-section.

## Pinned numbers (pre-verified; quote exactly)
F_B = rho V g; 2 kg block rho 8000 (V = 2.5e-4 m3): F_B 2.45 N, W 19.6 N, W_app 17.15 N; 5 kg RD 2.5: V 2e-3 m3, F_B 19.6 N, W 49 N, W_app 29.4 N; ice 917/1000 -> 91.7%; gold 19.3 -> 19300 kg/m3; aluminium 2680 -> RD 2.68; 100 kg boat -> 0.1 m3 displaced; rho_w = 1000 kg/m3; g = 9.8.
"""

BRIEFS["spec-pf505.md"] = """# BRIEF seat 505 — lesson 5.5 'g's Variations and the Satellite Register' (part-pf505.ts, letter Q)

Read `docs/research/pf-ch05-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.

## Identity
- File: `docs/research/pf-ch05-wip/part-pf505.ts`; export `lessonPf505`; harness `v-pf505.ts`.
- id `pf-g-variation-and-satellites`, number `5.5`, title `g's Variations and the Satellite Register` — the apostrophe is Unicode U+2019; in TS write 'g\\u2019s Variations and the Satellite Register' (the harness P04 pins this exact string).
- concepts (exact, 7): `['variation of g with height', 'variation of g with depth', 'shape of the Earth', 'orbital velocity', 'geostationary satellite', 'weightlessness in orbit', 'escape speed']`
- sources (exact): `['cengage-p2-gravitation', 'ncert-class9-gravitation']`
- prerequisites: `['pf-archimedes-and-apparent-weight']`

## Arc (sections in order)
1. **Opening (2 paras):** 9.8 is a surface average, not a constant. Link to `pf-archimedes-and-apparent-weight`.
2. **g with height (derivation):** g_h = GM/(R+h)^2 = gR^2/(R+h)^2 — at h = R: 2.45; at h = 2R: 1.089. Small-h approx g(1 - 2h/R): at 32 km -> 9.7.
3. **g with depth:** g_d = g(1 - d/R): R/2 -> 4.9; centre -> 0. Mine vs tower.
4. **Shape of the Earth:** equatorial bulge -> g_pole 9.83 > g_equator 9.78; rotation taster: omega = 7.27e-5 rad/s, omega^2 R = 0.034 m/s2.
5. **The satellite register:** v = sqrt(GM/r): near surface 7.92 km/s; at h = R: 5.6 km/s = 7.92/sqrt(2). Period near surface: T = 2*pi*sqrt(R/g) = 5077 s ~ 84.6 min. Geostationary: T = 24 h -> r = 4.23e7 m, h ~ 35900 ~ 36000 km. Weightlessness = free fall together (ISS h = 400 km: g = 8.7, 89% of surface; cross-ref `pf-the-free-body-ledger`).
6. **Escape speed:** v_e = sqrt(2gR) = 11.2 km/s = sqrt(2) x 7.92 — the sqrt(2) ladder; derivation kept honest (the deep books own the energy treatment).
7. **Close (1 para):** the chapter collected: `pf-the-gravitation-register`.

## Quiz key [1,2,3,0,1] — item plan
1. (key 1) At h = R: g drops to g/4 (2.45).
2. (key 2) At Earth's centre: g = 0.
3. (key 3) g_pole > g_equator because of the bulge.
4. (key 0) Near-surface orbital velocity ~ 7.92 km/s.
5. (key 1) Astronauts float because station and all fall together (free fall).

## Exercises (12, L1..L6 x 2)
L1: direction checks (higher/weaker, deeper/weaker). L2: g_h at h = R and 2R (2.45/1.089); small-h 32 km (9.7). L3: g_d at R/2 (4.9) and centre (0); v = 7.92 km/s. L4: geostationary h ~ 36000 km (T = 24 h); near-surface period 84.6 min. L5: escape 11.2 = sqrt(2) x 7.92; ISS g = 8.7 (89%). L6: pole-vs-equator weighing (9.83/9.78 + 0.034 rotation note); the h = R satellite (5.6 km/s).

## Figure plan (body >= 2; solution figures where they aid)
- BODY 1 (the g-ladder): Earth with surface 9.8, h = R (2.45), h = 2R (1.089), depth R/2 (4.9), centre (0).
- BODY 2 (the satellite register): near-surface orbit chip (7.92 km/s, 84.6 min), geostationary ring (36000 km, 24 h), escape arrow (11.2 = sqrt(2) x 7.92).
- SOLUTION figures: free-fall-in-orbit panel (8.7 chip); bulged-Earth cross-section (9.83/9.78).

## Pinned numbers (pre-verified; quote exactly)
g_h: h = R -> 2.45; h = 2R -> 1.089; 32 km -> 9.7; g_d: R/2 -> 4.9; centre 0; g_pole 9.83 > g_eq 9.78; omega = 7.27e-5, omega^2 R = 0.034; v = 7.92 km/s; T = 5077 s ~ 84.6 min; geostationary r = 4.23e7 m, h ~ 35900 ~ 36000 km; ISS 400 km -> g = 8.7 (89%); v_e = 11.2 km/s = sqrt(2) x 7.92; h = R -> v = 5.6 km/s. G = 6.67e-11, M = 6e24, R = 6.4e6, g = 9.8.
"""

BRIEFS["spec-pf506.md"] = """# BRIEF seat 506 — lesson 5.6 'The Gravitation Register' (part-pf506.ts, letter R)

Read `docs/research/pf-ch05-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc. This seat is the CHAPTER REVIEW — collects and re-works; no new laws.

## Identity
- File: `docs/research/pf-ch05-wip/part-pf506.ts`; export `lessonPf506`; harness `v-pf506.ts`.
- id `pf-the-gravitation-register`, number `5.6`, title `The Gravitation Register`.
- concepts (exact, 7): `['gravitation', 'g', 'pressure', 'buoyancy', 'relative density', 'orbital motion', 'escape speed']`
- sources (exact): `['cengage-p2-gravitation', 'ncert-class9-gravitation', 'ncert-keph108-gravitation-deep']`
- prerequisites: `['pf-the-universal-law', 'pf-mass-weight-and-g', 'pf-thrust-pressure-and-hydrostatics', 'pf-archimedes-and-apparent-weight', 'pf-g-variation-and-satellites']`

## Arc (sections in order)
1. **Opening (2 paras):** five lessons built the sky-and-water register. Links by exact id to all five siblings.
2. **The formula wall (table, >= 14 rows):** F = Gm1m2/r2; g = GM/R^2; W = mg; 1 kgf = 9.8 N; P = F/A; P = rho g h; dam F = rho g (H/2) A; F_B = rho V g; W_app = W - F_B; float law; RD = rho/rho_w; g_h = gR^2/(R+h)^2; g_d = g(1 - d/R); v_o = sqrt(GM/r); T = 2*pi*sqrt(R^3/GM); v_e = sqrt(2gR) = 11.2 km/s. KaTeX statements.
3. **The classic five (worked, one per seat):**
   (a) satellite at h = R: g/4, v = sqrt(gR/2) = 5.6 km/s = 7.92/sqrt(2);
   (b) moon weights: 60 kg -> 588 N Earth, ~100 N moon (g ~ 1.67);
   (c) the dam: 9.8e6 N on 10 m x 20 m;
   (d) spring balance: 49 -> 29.4 N (RD 2.5);
   (e) half-depth mine: 4.9 m/s2; centre 0.
4. **The escape ladder (callout):** Earth 11.2, moon 2.38 km/s; Kepler III taster: geostationary r = 4.23e7 vs moon r = 3.84e8 -> T ratio ~ 27.3 days.
5. **Misconception sweep (>= 6):** heavier falls faster (no); weightlessness = no gravity (no — 89% at ISS); g = 9.8 everywhere (9.78-9.83 + height/depth); buoyancy needs floating (no — 2.45 N on a sinking block); pressure only downward (no); mass = weight (no).
6. **Close (2 paras):** first pass closes; the deep books own the rest (mechanics: Kepler worked, potential, energy); next chapter 'Work, Energy and Power'.
7. **Terms (6-8):** gravitation, gravitational constant, free fall, thrust, buoyant force, relative density, geostationary orbit, escape speed.

## Quiz key [2,1,0,3,2] — item plan (one per seat, in order)
1. (key 2) Seat 5.1: Earth-Moon attraction ~ 2.01 x 10^20 N.
2. (key 1) Seat 5.2: 60 kg -> 588 N Earth, ~100 N moon.
3. (key 0) Seat 5.3: dam force 9.8e6 N.
4. (key 3) Seat 5.4: submerged RD-2.5 mass reads 29.4 N.
5. (key 2) Seat 5.5: escape 11.2 = sqrt(2) x 7.92.

## Exercises (12, L1..L6 x 2) — REVIEW sets spanning all five seats
L1: formula-wall lookups; unit checks. L2: h = R satellite (2.45, 5.6 km/s); moon pair (588/100). L3: dam (9.8e6 N); spring balance (49 -> 29.4). L4: half-depth mine (4.9); escape ladder (11.2/2.38). L5: brick faces (1225/2450/4900 Pa); iceberg (91.7%). L6: two synthesis items (the dam-gauge design register; the Kepler III check, T ratio 27.3 days).

## Figure plan (body >= 2; solution figures where they aid)
- BODY 1 (the chapter map): five nodes (5.1 -> 5.6), each node's one-line law, hand-off arrows, the register's node highlighted.
- BODY 2 (the classic-five strip): five mini-panels (satellite, moon pair, dam, spring balance, mine) with key numbers.
- SOLUTION figures: the h = R orbit geometry (L2); the escape-ladder bars 11.2/2.38 (L4).

## Pinned numbers (pre-verified; quote exactly)
h = R satellite: 2.45, 5.6 km/s = 7.92/sqrt(2); moon 588/100 N (g ~ 1.67); dam 9.8e6 N; spring 49 -> 29.4 N; mine 4.9; escape 11.2/2.38; Kepler III r 4.23e7 vs 3.84e8 -> 27.3 days; brick 1225/2450/4900 Pa; iceberg 91.7%; Earth-Moon 2.01e20 N; g = 9.8, G = 6.67e-11, M = 6e24, R = 6.4e6.
"""

for name, content in BRIEFS.items():
    open(os.path.join(WIP, name), "w", encoding="utf-8").write(content)
    print("wrote", name)
