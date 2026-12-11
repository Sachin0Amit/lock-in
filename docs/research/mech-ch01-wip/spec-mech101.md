# SEAT 1.1 — 'The Derivative Definitions' — part-mech101.ts

- export `lessonMech101`, id `pmech-derivative-definitions`, number '1.1', title 'The Derivative Definitions'
- helpers family `mech1A` (consts mech1AC/mech1AF/mech1ASvg/mech1ATxt/mech1ALine/mech1ABox/mech1ACircle/mech1AArrow)
- quiz key [0,0,0,1,2]; prerequisites ['pf-classic-one-dimensional-problems']
- sources: ['ncert-class11-motion-straight-line', 'halliday-resnick-motion-kinematics', 'jeemain-2026-kinematics-unit', 'foundation-physics-ch03-preview']
- CONCEPTS: position as a function of time; the derivative as an instantaneous rate; velocity v = dx/dt; acceleration a = dv/dt; displacement versus distance; average versus instantaneous; the sign discipline.
- OBJECTIVES (weave pins in): define x(t) and read position off it; compute v = dx/dt from the limit of secants (h = 0.1 gives 12.92, h = 0.01 gives 12.09, the derivative of x(t) = 2t^3 − 3t^2 + 5 at t = 2 is 12 m/s); carry the derivative once more for a = dv/dt = 18 m/s² at t = 2; separate displacement (27 m) from distance (29 m) on [0, 3] s; average velocity 9 m/s versus average speed 29/3 ≈ 9.67 m/s; the sign discipline (+ direction chosen once, v < 0 means moving the chosen negative way, a < 0 means slowing only when v > 0).
- BODY (headings as narrative): 'The Position Function' (x(t), the 1-D axis, sign choice once — folds 'Position of a Point' + 'Four Quadrants and Sign Conventions' into the sign discipline); 'Velocity: the First Derivative' (secant witnesses 12.92 → 12.09 → 12 m/s at t = 2 on the A-world curve; units m/s); 'Acceleration: the Second Derivative' (v(t) = 6t² − 6t → a(t) = 12t − 6; a(0) = −6 vs a(1) = 6 sign flip at the turning instant t = 1 s where v = 0); 'Displacement, Distance and the Averages' (the dip to x = 4 at t = 1, then forward to x = 32: displacement 27 m vs distance 29 m; average velocity 9 m/s vs average speed ≈ 9.67 m/s).
- FIGURES (>= 3, each referenced by prose):
  1. 'The position axis and the chosen positive direction' — axis with origin, x(t) dots at t = 0..3 s (5, 4, 9, 32) — the sign convention strip.
  2. 'The A-world position curve' — SVG plot of x(t) = 2t³ − 3t² + 5 on [0, 3] (compute points: t=0 5, 0.5 4.75, 1 4, 1.5 6.25, 2 9, 2.5 13.25, 3 32 — honest smooth curve through them, tangent line at t = 2 with slope 12 marked).
  3. 'Secant to tangent' — the curve with two secants (h = 0.1 and h = 0.01) converging on the tangent at t = 2 (labels 12.92, 12.09, 12).
  4. 'The velocity and acceleration curves' — v(t) and a(t) on one time axis, zeros marked at t = 1, sign shading.
- EXERCISES 12 (2 per L1..L6): read x(t) values; secant → derivative estimates; sign judgements (a negative while v positive = slowing); displacement vs distance mini-worlds; average vs instantaneous; a(t) from v(t) = 6t² − 6t checks; ≥ 2 solution figures (e.g. a distance-vs-displacement bar strip; a tangent-slope sketch).
- LADDER LIST: the chapter's six seats with ids (see SPEC_CORE), introduced as 'the chapter climbs...'.
