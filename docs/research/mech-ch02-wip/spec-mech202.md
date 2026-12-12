# SEAT SPEC 2.2 — The Trajectory Equation (mech2B)

You write ONE file: `/home/z/my-project/lock-in/docs/research/mech-ch02-wip/part-mech202.ts`
exporting `lessonMech202: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
(file anatomy, helper family `mech2B`, word floor, dollar/caret/palette laws, quiz/exercise shapes)
binds you exactly as written. This brief adds only what is specific to YOUR lesson.

- `id`: `pmech-trajectory-equation` · `number`: `'2.2'` · `title`: `The Trajectory Equation`
- `prerequisites`: `['pmech-projectile-composite']`
- `sources`: `['ncert-class11-motion-in-a-plane', 'openstax-up1-motion-two-dimensions', 'libretexts-projectile-motion', 'mechanics-ch01-calculus-spine']`

## Teaching arc (the parabola read as a curve, with the curvature fold)

1. Open from 2.1: the composite gives x(t) and y(t) separately — the trajectory equation is what
   you get when you ELIMINATE t: from x = u_x t and y = u_y t − gt²/2, t = x/u_x, so
   y = (u_y/u_x)x − (g/2u_x²)x² = x tanθ − gx²/(2u²cos²θ). Derive it, do not quote it.
2. **World P read as a curve**: y = 0.5774x − x²/60 — a = tan30° ≈ 0.5774, the quadratic
   coefficient gx²/(2u²cos²θ) = x²/60; check y = 0 at x = R = 34.64 m and y = H = 5 at
   x = R/2 = 17.32 m (the apex sits halfway in x — the symmetry stated and witnessed).
3. Reading the parabola's anatomy: vertex at (R/2, H), the axis vertical, symmetric branches;
   the tangent at the apex horizontal (slope zero exactly where the vy vanishes — connect the
   curve's calculus to the motion's physics: dy/dx = v_y/v_x, the slope of the path is the
   direction of the velocity — derive this, it is the deepest sentence of the lesson).
4. **The Radius of Curvature fold (World T)**: the osculating circle named gently — at any point
   the parabola has a best-fitting circle; its radius ρ(t) = v(t)³/(u_x·g). At the apex
   v = u_x so ρ_apex = u_x²/g = 300/10 = 30 m (also read directly as the parabola parameter
   k = u²cos²θ/g = 30); at launch ρ = u²/(g cosθ) ≈ 46.19 m. Name the fold: 'Radius of
   Curvature' from the chapter pool lives HERE. The honest register: curvature is the rate at
   which the path turns; at the apex the path is momentarily straightening-est in direction
   yet the circle radius is SMALLEST there for this world — read the formula, do not guess.
5. The descent/ascent symmetry: y(R − x) = y(x); the body takes t_max up and t_max down;
   impact angle mirrors launch angle (World P: +30° up, −30° down at the same speed 20 m/s).
6. Worked curve readings: where is the body when y = 3.75 m (t = 0.5 up / 1.5 down — the two
   x readings 8.66 and 25.98); the time-symmetry strip; speed at apex = u_x = 17.32 m/s.

## Figure plan (4 body figures, all code-computed SVG, all from pinned numbers)

- Figure 1: World P's parabola with the elimination ladder annotated — x(t) strip feeding the
  curve, y(t) strip feeding the same curve, the t arrow dissolving into the single y(x) parabola
  (a conceptual diagram: two function boxes merging into one curve, honest axis ticks).
- Figure 2: the parabola's anatomy — vertex (17.32, 5), axis of symmetry drawn vertical dashed,
  the two symmetric branches, launch/impact angles mirrored (30°/−30°), R and H dimensioned
  honestly on the axes.
- Figure 3: the osculating circles — the World P parabola again with the best-fitting circle
  drawn at the apex (ρ = 30 m, circle centre 30 m below the apex — plot the circle honestly:
  centre (17.32, −25), radius 30, arc near the apex) and the flatter circle at the launch point
  (ρ = 46.19 m), tangent lines at both points matching the curve.
- Figure 4: slope-is-direction — the parabola with three tangents drawn at t = 0.5, 1.0, 1.5,
  each tangent's slope labelled as v_y/v_x at that instant (0.577, 0, −0.577 at honest values:
  t=0.5 slope = 5/17.32 = 0.2887? compute honestly: v_y(0.5) = 5 → slope 5/17.32 = 0.2887;
  apex slope 0; t=1.5 slope −0.2887 — use THESE), the velocity arrows riding the curve.

## Quiz (key [0,0,2,1,0])

Five questions ON the curve: (1) the shape the trajectory equation always draws (parabola);
(2) World P's apex x-coordinate (R/2 = 17.32 m); (3) the slope of the path at the apex (zero);
(4) ρ_apex for World P (30 m); (5) which quantity the slope dy/dx equals (v_y/v_x).
Explains >= 60 chars, distractors honest (e.g. circle vs parabola; 30 m vs 46.19 m for ρ).

## Exercises (12 questions, L1..L6 × 2, all on pinned/derivable numbers; >= 2 carry solution figures)

- L1: derive the trajectory equation for u = 15 at 45° (y = x − x²/22.5; g = 10);
  state its vertex.
- L2: World P: find x where y = 3 m on the way UP (solve 0.5774x − x²/60 = 3 honestly —
  x ≈ 6.05 m; the descent root ≈ 28.59 m; both witnessed); check apex sum = R.
- L3: World H read as a curve: y = −x²/28.8 — where does it cross y = −20 m (x = 24 m, t = 2 s)?
- L4: ρ_apex for u = 15 at 45° (u_x²/g = 112.5/10 = 11.25 m); ρ_launch for World P (46.19 m).
- L5: the 3-4-5 kick from 2.1 (u = 25 at 37°): write its trajectory equation
  (tan37° = 3/4 → y = 0.75x − x²/90 with 2u²cos²θ/g = 2·625·0.64/10 = 80 — CAREFUL:
  y = 0.75x − 10x²/(2·625·0.64) = 0.75x − x²/80; vertex (30, 11.25)) — pin honestly.
- L6: two parabolas of the same R: u = 20 at 30° and at 60° — write both equations
  (30°: y = 0.5774x − x²/60; 60°: y = 1.7321x − x²/20), find their shared roots (0 and 34.64)
  and both apexes (17.32/5 and 17.32/15).
- Solution figures: (a) the L5 vertex anatomy of the kick parabola (apex (30, 11.25), R = 60);
  (b) the L6 two-parabola overlay sharing the landing point with both apexes marked.

## Voice

Rich narrative prose, every section >= 150 words, headings carry the arc: eliminating time /
the equation earned / reading World P's curve / the anatomy of a parabola / slope as direction /
the osculating circle / symmetry's two roots. Word floor 6,000. Define curvature, osculating
circle, vertex, root on first use. Every number from the pin register.
