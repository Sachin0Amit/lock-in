# SEAT SPEC 2.5 — Minimum Velocity and Angle to Hit a Given Point (mech2E)

You write ONE file: `/home/z/my-project/lock-in/docs/research/mech-ch02-wip/part-mech205.ts`
exporting `lessonMech205: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
(file anatomy, helper family `mech2E`, word floor, dollar/caret/palette laws, quiz/exercise shapes)
binds you exactly as written. This brief adds only what is specific to YOUR lesson.

- `id`: `pmech-minimum-velocity-target` · `number`: `'2.5'` · `title`: `Minimum Velocity and Angle to Hit a Given Point`
- `prerequisites`: `['pmech-trajectory-equation']`
- `sources`: `['ncert-class11-motion-in-a-plane', 'openstax-up1-motion-two-dimensions', 'jeemain-2026-kinematics-unit', 'mechanics-ch01-calculus-spine']`

## Teaching arc (the reverse problem: the target is given, the launch is asked)

1. Open from 2.2: the trajectory equation answers "given the launch, where does it land?"
   This seat runs it BACKWARDS: the target point (d, h) is fixed — what is the LEAST speed
   that can still reach it, and at what angle? The question the goalkeeper, the water-cannon
   and the mountain artillery register all ask.
2. **World S**: target at (30, 40) m, g = 10. The reach condition: a launch with speed u
   reaches (x, y) iff the trajectory equation admits a real θ — the honest algebra:
   y = x tanθ − gx²(1 + tan²θ)/(2u²) is a quadratic in tanθ; real roots require the
   discriminant ≥ 0, which rearranges to u² ≥ g(y + √(x² + y²)). Derive the discriminant
   step by step (this is the lesson's algebraic spine) and state the envelope law.
3. The minimum: u_min = √(g(y + √(x²+y²))) = √(10(40 + 50)) = 30 m/s for World S — the
   3-4-5 sight line (√(30²+40²) = 50) making the arithmetic sing.
4. The angle: at the minimum the two trajectory roots COINCIDE (double root) — tan θ =
   (y + √(x²+y²))/x = 90/30 = 3 → θ = 71.57°; and the beautiful geometric read: θ bisects
   the angle between the sight line (atan(4/3) = 53.13° above horizontal) and the vertical
   (90°) — witnessed by the unit-vector sum (3,4)/5 + (0,1) = (0.6, 1.8) → tan = 3 exactly.
5. The flight read: at u = 30, tan θ = 3: cos²θ = 1/10, u_x = 30/√10 ≈ 9.49 m/s,
   u_y = 90/√10 ≈ 28.46 m/s; the trajectory passes (30, 40) exactly (y(30) = 90 − 50 = 40 ✓);
   apex H = u_y²/20 = 40.5 m — a hair ABOVE the target (the target is hit on the DESCENT,
   witnessed: x/u_x > t_apex); T = 2u_y/g ≈ 5.69 s.
6. The envelope as a picture: for u = 29 the reach fails (29² = 841 < 900 — the envelope
   test witnessed); for u = 35 two angles work (solve the discriminant honestly: the two
   tanθ roots — compute them in the prose via the quadratic formula); the "safety parabola"
   family named as the boundary of the reachable sky.

## Figure plan (4 body figures, all code-computed SVG)

- Figure 1: the target geometry — launcher at origin, target at (30, 40) drawn to scale,
  the sight line 50 m drawn and labelled with its 53.13°, the bisector launch direction
  71.57° drawn as the dashed angle-splitter between sight line and vertical (the vertical
  drawn at the origin).
- Figure 2: the trajectory that kisses the target — the u = 30, tanθ = 3 parabola plotted
  point-by-point from the honest equation (sample x every 3 m: y = 3x − 10x²·10/1800...
  pin the working: y = 3x − x²/18 — check y(30) = 90 − 50 = 40 ✓), apex (27, 40.5) marked,
  the target dot ON the descent branch, T and u_x/u_y labelled.
- Figure 3: the envelope family — three parabolas from the origin: u = 30 (through the
  target), u = 35 (two-angle family: the higher arc over it), u = 29 (falling short —
  the region beyond its reach shaded as "unreachable sky" honestly at the plotted curve),
  the target dot sitting exactly on the u = 30 curve.
- Figure 4: the two-angle world for u = 35 at World S's target — both solution trajectories
  drawn (compute the two tanθ roots honestly: g x²/(2u²)(1+t²) − x t + y = 0 →
  (10·900/2450)(1 + t²) − 30 t + 40 = 0 → 3.6735(1+t²) − 30t + 40 = 0 →
  3.6735t² − 30t + 43.6735 = 0 → t = (30 ± √(900 − 641.63))/7.347 = (30 ± 16.073)/7.347 →
  t₁ ≈ 6.27, t₂ ≈ 1.90 — CHECK in the prose with the engine's numbers; label low flat shot
  vs high lobbed shot).

## Quiz (key [0,1,3,3,0])

Five questions ON the reverse problem: (1) the envelope law u² ≥ g(y + √(x²+y²)) shape;
(2) World S's u_min (30 m/s); (3) the minimum-launch angle as bisector (71.57°); (4) where
the target sits relative to the apex (on the descent); (5) what coincidence of the two
trajectory roots means (the double root — minimum speed). Explains >= 60 chars, distractors
honest (e.g. 50 m/s — the sight-line speed read as the launch speed; 53.13° — the sight-line
angle read as the launch angle).

## Exercises (12 questions, L1..L6 × 2, all on pinned/derivable numbers; >= 2 carry solution figures)

- L1: the reach test: can u = 20 reach (15, 10)? Envelope test: 400 vs 10(10 + √325) ≈
  10(10 + 18.03) = 280.3 — YES with margin; compute the two tanθ roots honestly.
- L2: u_min for a target at (30, 40) re-derived at g = 9.8 (u_min = √(9.8·90) = √882 ≈ 29.70
  m/s — the honesty note about g's choice).
- L3: the flat-ground special case: target on the ground at (R, 0) — the law gives
  u_min = √(g·R) → for R = 40: u_min = 20 m/s at 45° — connect to R_max = u²/g.
- L4: World S flight numbers at u = 30: T, u_x, u_y, apex height (pinned: 5.69 s, 9.49,
  28.46, 40.5 m) and the descent witness.
- L5: another 3-4-5 target: (60, 80) — sight line 100, u_min = √(10·180) = √1800 ≈ 42.43
  m/s; the angle bisector again (tan = (80 + 100)/60 = 3 → same 71.57°); the scaling law
  u_min ∝ √(scale) named.
- L6: the two-angle world for u = 35 at (30, 40): verify both roots (tanθ ≈ 6.27 and 1.90)
  land the trajectory on the target; compute the two flight times honestly.
- Solution figures: (a) the L3 flat-ground envelope with the 45° launch drawn honestly;
  (b) the L5 scaled World S (double scale, same angle) with both sight lines drawn.

## Voice

Rich narrative prose, every section >= 150 words, headings carry the arc: the reverse question /
the reach condition as algebra / the envelope law earned / World S's minimum / the bisector's
beauty / reading the kiss on the descent / the unreachable sky / the two-angle world. Word
floor 6,000. Define envelope, discriminant, double root on first use. Every number from the
pin register — the L6 roots come from the figure plan's worked algebra (t₁ ≈ 6.27, t₂ ≈ 1.90).
