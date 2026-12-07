# BRIEF seat 503 — lesson 5.3 'Thrust, Pressure and Hydrostatics' (part-pf503.ts, letter O)

Read `docs/research/pf-ch05-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.
REFERENCE EXTRACTS ON DISK (study before writing; study-never-reproduce absolute): `docs/research/pf-ch05-wip/p2-ch5-ref.txt` (Cengage P2 ch.5 Gravitation scan transcription) + `docs/research/pf-ch05-wip/p2-ch6-ref.txt` (Cengage P2 ch.6 Fluid Mechanics scan transcription; the hydrostatics/Archimedes register) + the NCERT anchors logged in SOURCE_LOG physics-pf-ground-ch05. Quote only the PINNED numbers below; the extracts are for structure, register and verification.

## Identity
- File: `docs/research/pf-ch05-wip/part-pf503.ts`; export `lessonPf503`; harness `v-pf503.ts`.
- id `pf-thrust-pressure-and-hydrostatics`, number `5.3`, title `Thrust, Pressure and Hydrostatics`.
- concepts (exact, 7): `['thrust', 'pressure', 'the pascal', 'hydrostatic pressure', 'P = rho g h', "Pascal's law", 'hydraulic press']`
- sources (exact): `['cengage-p2-gravitation', 'cengage-p2-fluid', 'ncert-class9-gravitation']` (503/504: the Cengage P2 ch.6 Fluid Mechanics module is the hydrostatics/Archimedes register's primary real-book reference)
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
