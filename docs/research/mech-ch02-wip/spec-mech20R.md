# SEAT SPEC 2.R — The Projectile Registers (mech2R)

You write ONE file: `/home/z/my-project/lock-in/docs/research/mech-ch02-wip/part-mech20R.ts`
exporting `lessonMech20R: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
(file anatomy, helper family `mech2R`, word floor, dollar/caret/palette laws, quiz/exercise shapes)
binds you exactly as written. This brief adds only what is specific to YOUR lesson.

- `id`: `pmech-the-projectile-register` · `number`: `'2.R'` · `title`: `The Projectile Registers`
- `prerequisites`: `['pmech-minimum-velocity-target']`
- `sources`: `['ncert-class11-motion-in-a-plane', 'openstax-up1-motion-two-dimensions', 'libretexts-projectile-motion', 'mechanics-ch01-calculus-spine']`

## Teaching arc (the unit review — every number re-derived, every register gathered)

1. Open as ch.1's 1.R did: the chapter's desk gathered — the composite principle, the
   trajectory equation, the relative-velocity subtraction, the two archetypes, the envelope
   law — with the chapter ladder named in the opening `list` block (six rungs, ids exact).
2. **The five-formula wall as tables** (7 tables total — the ch.1 register-table law):
   (a) the parameter ladder T/H/R with each formula, its World P value and its honest
   derivation source; (b) the World P flight table t = 0..2 s by 0.5 (x, y, v_x, v_y, speed
   — 5 rows, every entry engine-checked); (c) the World H horizontal-launch table
   (h, T, x, impact speed, impact angle for h = 20/45/80 m at u = 12 — compute honestly:
   T = 2/3/4 s, x = 24/36/48, speed √244 ≈ 15.62 / √1044 ≈ 32.31 / √1944 ≈ 44.10,
   angles 63.44°/68.20°/71.60°); (d) the equal-range register R(θ) = R(90°−θ) for
   θ = 10..80 by 10 at u = 20 (each pair 6.95/13.05? compute honestly: R(10°) = R(80°) =
   400·sin20°/10 = 13.68 m; R(20°) = R(70°) = 25.71 m; R(30°) = R(60°) = 34.64 m;
   R(40°) = R(50°) = 39.18 m; R(45°) = 40); (e) the river register (World R both cases
   side by side: aim, crossing speed, time, drift); (f) the rain register (World M three
   walkers: standing/walking/running, apparent angle, apparent speed); (g) the envelope
   register (World S: u = 29/30/35 against the reach test with the honest verdict column).
3. The re-derivation walk: five short derivation paragraphs, each numbered like ch.1's
   register — the ladder from the composite; the parabola from elimination; the
   slope-equals-direction identity; the bisector from the double root; the R_max at 45°
   from sin2θ's maximum. Each walk ends at its engine-checked number.
4. The killed misreads section (honest exam-craft, ch.1's audit precedent): (a) "the
   horizontal velocity decays" — no, u_x is constant (World P's x-strip witness);
   (b) "the range formula works off a cliff" — no, R = u²sin2θ/g needs the landing height
   to equal the launch height (World H's 36 m ≠ any sin2θ reading); (c) "the fastest
   crossing aims upstream" — no, shortest time spends ALL the boat speed on the crossing
   (12 s vs 20 s); (d) "heavier projectiles fall differently" — g is mass-blind (the
   honest air-resistance disclaimer restated).
5. The exam-shapes paragraph: the JEE/Main register honestly priced — the parameter ladder
   questions (L1-L2 shapes), the graph/trajectory readings (L3-L4), the river-rain word
   problems (L4-L5), the envelope/minimum problems (L5-L6), and the assertion-reason
   style (named, not fabricated — no fake exam paper quoted).
6. Close: the carry-forward paragraph — the next chapter (Newton's laws) inherits bodies
   that MOVE in planes; the projectile's constant-acceleration register is about to meet
   forces; the fluid-dynamics chapter inherits the 'Horizontal Range of the Escaping
   Liquid' title this chapter's trim folded out.

## Figure plan (3 body figures, all code-computed SVG)

- Figure 1: the chapter map — one wide SVG: five stations (composite → trajectory →
  relative → river-rain → envelope) as labelled boxes on a path with the pinned world
  numbers at each station (20 m/s at 30°; apex (17.32, 5); v_AB subtraction; 12 s vs 20 s;
  u_min = 30 m/s), arrows carrying the carry-forward, every badge >= 10.5 units dark-on-light.
- Figure 2: the master R(θ) curve (u = 20) re-drawn with the equal-range PAIRS marked as
  ringed points at 10/80, 20/70, 30/60, 40/50 degrees (the table-d plot made visible),
  the 45° peak flagged.
- Figure 3: the envelope master picture — the u = 30 World S parabola with the target ON
  the curve, the u = 29 curve falling short (shaded unreachable band), the u = 35 double
  arcs through the same target, all three honestly sampled from their equations.

## Quiz (key [0,2,1,1,1])

Five review questions: (1) which seat's law says the two motions don't talk; (2) the shared
range of the 30°/60° pair at u = 20 (20√3 ≈ 34.64 m); (3) the World R shortest-path time
(20 s); (4) which register owns the bisector angle (the minimum-speed launch); (5) the
trajectory's shape always (parabola). Explains >= 60 chars, distractors honest.

## Exercises (12 questions, L1..L6 × 2, mixed re-derivations across the whole chapter; >= 2 carry solution figures)

- L1: World P ladder re-walk (T, H, R at u = 20, 30°); u_x named exactly.
- L2: the 3-4-5 kick (25 m/s at 37°) full ladder; R_max comparison.
- L3: World H at h = 80, u = 12 — T, x, impact speed and angle (pinned 4 s, 48 m, √1944 ≈
  44.10 m/s, 71.60°).
- L4: the river with current 3, boat 5, width 45: both registers (shortest time 9 s drift
  27 m; shortest path sin α = 3/5 → crossing 4 m/s → T = 11.25 s).
- L5: the rain at 12 m/s vertical, walker 5 m/s — tilt and apparent speed (22.62°, 13 m/s);
  the run speed that verticalises a 30°-tilted rain of speed 10 (5 m/s) re-derived.
- L6: the envelope for a target at (40, 30): sight line 50, u_min = √(10·80) = √800 ≈ 28.28
  m/s; bisector tan = (30 + 50)/40 = 2 → θ = 63.43°; verify the trajectory passes (40, 30).
- Solution figures: (a) the L4 river double-register diagram (both aim angles, both landing
  points); (b) the L6 envelope picture for (40, 30) with the bisector drawn.

## Voice

Rich narrative prose, every section >= 150 words, headings carry the arc: the desk gathered /
the five-formula wall / the flight tables / the re-derivation walks / the killed misreads /
the exam shapes / the carry-forward. Word floor 6,000 — the 7 tables carry data, the prose
carries meaning; never let a table stand without its reading paragraph. Every number from
the pin register (plus the honest h = 20/80, R(θ)-table, (60, 80), (40, 30) computations
derived in-prose and consistent with the engine's laws).
