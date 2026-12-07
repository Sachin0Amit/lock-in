# BRIEF seat 504 — lesson 5.4 'Archimedes and Apparent Weight' (part-pf504.ts, letter P)

Read `docs/research/pf-ch05-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.
REFERENCE EXTRACTS ON DISK (study before writing; study-never-reproduce absolute): `docs/research/pf-ch05-wip/p2-ch5-ref.txt` (Cengage P2 ch.5 Gravitation scan transcription) + `docs/research/pf-ch05-wip/p2-ch6-ref.txt` (Cengage P2 ch.6 Fluid Mechanics scan transcription; the hydrostatics/Archimedes register) + the NCERT anchors logged in SOURCE_LOG physics-pf-ground-ch05. Quote only the PINNED numbers below; the extracts are for structure, register and verification.

## Identity
- File: `docs/research/pf-ch05-wip/part-pf504.ts`; export `lessonPf504`; harness `v-pf504.ts`.
- id `pf-archimedes-and-apparent-weight`, number `5.4`, title `Archimedes and Apparent Weight`.
- concepts (exact, 7): `['buoyant force', "Archimedes' principle", 'apparent weight', 'relative density', 'float and sink law', 'displaced fluid', 'floating equilibrium']`
- sources (exact): `['cengage-p2-gravitation', 'cengage-p2-fluid', 'ncert-class9-gravitation']` (503/504: the Cengage P2 ch.6 Fluid Mechanics module is the hydrostatics/Archimedes register's primary real-book reference)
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
