# SEAT 1.4 — 'Variable-Acceleration Problems' — part-mech104.ts

- export `lessonMech104`, id `pmech-variable-acceleration`, number '1.4', title 'Variable-Acceleration Problems'
- helpers family `mech1D`
- quiz key [0,1,0,3,3]; prerequisites ['pmech-deriving-the-equations']
- sources: ['ncert-class11-motion-straight-line', 'halliday-resnick-motion-kinematics', 'jeemain-2026-kinematics-unit', 'boat-drag-register']
- CONCEPTS: when SUVAT stops applying; a(v) worlds — separation of variables; a(x) worlds — the v dv trick; a(t) worlds — direct integration; reaction-time braking as a two-phase problem.
- OBJECTIVES: name the three variable-a registers (a(t), a(v), a(x)) and when each applies; the boat-drag world a = −0.5v: v(t) = 20e^(−0.5t), v(2) = 20/e ≈ 7.36 m/s, s(2) = 40(1−1/e) ≈ 25.28 m, total 40 m; the spring world a(x) = −2x from rest at x = 3: v² = 18 − 2x², v(0) = √18 ≈ 4.24 m/s, stop at x = 3; the sled world a(t) = 3t² from rest: v = t³, s = t⁴/4, v(2) = 8, s(2) = 4; the reaction-stop: 12.5 m thinking + 62.5 m braking = 75 m at 25 m/s.
- FIGURES (>= 3): 1. the three-register decision map (a(t)/a(v)/a(x) three cards with their moves: integrate / separate / v dv); 2. the boat v-t decay curve (20 → 7.36 at t = 2, asymptote 0, the 25.28 m area shaded, total 40 m marked); 3. the reaction-stop strip (two-phase bar: 12.5 + 62.5 = 75 m); 4. the spring v(x) quarter-circle-ish curve v = √(18−2x²) honest plot (x 0→3).
- EXERCISES 12: classify-then-solve on the four worlds; e-decay reads; v dv practice; two-phase stopping; ≥ 2 solution figures (boat area re-walk; two-phase strip).
