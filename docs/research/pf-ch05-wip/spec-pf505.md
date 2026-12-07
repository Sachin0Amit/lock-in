# BRIEF seat 505 — lesson 5.5 'g's Variations and the Satellite Register' (part-pf505.ts, letter Q)

Read `docs/research/pf-ch05-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.
REFERENCE EXTRACTS ON DISK (study before writing; study-never-reproduce absolute): `docs/research/pf-ch05-wip/p2-ch5-ref.txt` (Cengage P2 ch.5 Gravitation scan transcription) + `docs/research/pf-ch05-wip/p2-ch6-ref.txt` (Cengage P2 ch.6 Fluid Mechanics scan transcription; the hydrostatics/Archimedes register) + the NCERT anchors logged in SOURCE_LOG physics-pf-ground-ch05. Quote only the PINNED numbers below; the extracts are for structure, register and verification.

## Identity
- File: `docs/research/pf-ch05-wip/part-pf505.ts`; export `lessonPf505`; harness `v-pf505.ts`.
- id `pf-g-variation-and-satellites`, number `5.5`, title `g's Variations and the Satellite Register` — the apostrophe is Unicode U+2019; in TS write 'g\u2019s Variations and the Satellite Register' (the harness P04 pins this exact string).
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
