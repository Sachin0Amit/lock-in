# SEAT SPEC 5.2 — Potential Landscapes (mech5B)

You write ONE file: `/home/z/my-project/lock-in/docs/research/pmech-ch05-wip/part-mech502.ts`
exporting `lessonMech502: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
binds you exactly as written. This brief adds only what is specific to YOUR lesson.

- `id`: `pmech-potential-landscapes` · `number`: `'5.2'` · `title`: `Potential Landscapes`
- `prerequisites`: `['pmech-work-energy-theorem']`
- `sources`: `['ncert-class11-work-energy-power', 'openstax-up1-potential-diagrams', 'jeemain-2026-work-energy-unit', 'mechanics-ch01-kinematics-graphs']`

## Teaching arc

1. The landscape idea: when the NET work of a force depends only on POSITION, the bookkeeping
   can be folded into a stored-energy function U(x) — potential energy, defined here on first
   use as the account a position keeps (the full conservative-force machinery is seat 5.3's;
   this seat READS the terrain, 5.3 PROVES which forces have one). The E-line: total
   mechanical energy E = K + U constant (for now, no friction) means K = E − U — the particle
   can only be where U(x) ≤ E: the terrain decides the allowed regions.
2. The downhill rule F = −dU/dx: force is the negative slope; minima restore both ways
   (stable equilibrium), maxima flee both ways (unstable), flats let go (neutral — named).
   Turning points: where the E-line touches the curve (K = 0, v = 0, the bounce-around
   places). Barrier: a maximum between two minima; E below the barrier traps, E above
   frees.
3. **World B1** (the double well — the chapter's flagship landscape, OUR quartic):
   U(x) = 0.5x⁴ − 2x² (J, m): F = 4x − 2x³; equilibria x = 0 (barrier, U = 0, U'' = −4,
   unstable) and x = ±√2 (twin wells, U = −2 J each, U'' = 8, stable); E = −0.5 J: trapped
   in one well, turnings 0.517638 and 1.931852 m, K_max = 1.5 J at the bottom, v_max =
   1.224745 m/s (m = 2 kg); E = +0.5 J: crossing terrain to ±2.058171 m; E = 0: the
   separatrix with turnings ±2 m and the knife-edge top; E = −2 J: parked at ±√2. The
   slope readings: F(0.5) = +1.75 N, F(1.5) = −0.75 N — restoring both ways.
4. **World B2** (the parabolic bowl — the spring's U preview): U = ½kx², k = 300 N/m,
   E = 6 J, m = 1.5 kg: turnings ±0.2 m exactly, F at the turning ∓60 N, v_max at the
   centre 2.828427 m/s — the single-well ladder (one minimum, trapped always).
5. **World B3** (the gravity ramp — the open landscape): U(y) = mgy, m = 0.8 kg, E = 40 J:
   turning height 5 m exactly, ground speed 10 m/s exactly, NO stable minimum — the escape
   register (contrast B1's trap).
6. The stability census (stable/unstable/neutral via U'' sign, with the three kinds named
   and drawn); the honest note that the additive constant in U is free (the zero-height
   choice) but SHAPES are not.
7. The forward references: 5.3 proves WHICH forces carry U (gravity, spring — yes;
   friction — no); 5.4 rides these landscapes to the shortcut; 5.7 draws the F-x twin of
   this seat's U-x terrain.

## Figure plan (4 body figures, all code-computed SVG, all from pinned numbers)

- Figure 1: World B1's full landscape plotted to scale — the U(x) curve from x = −2.4 to
  +2.4 with the pinned values marked (the barrier 0 at the centre, the twin −2 J wells at
  ±1.414), the E = −0.5 line with its four turnings (±0.517638 inner, ±1.931852 outer),
  the trapped-in-the-right-well shading, the K = E − U arrow at one sample point.
- Figure 2: the E-lines panel — the same curve with THREE horizontal lines (E = −0.5
  trapped, E = 0 separatrix with turnings ±2, E = +0.5 crossing to ±2.058171) and the
  allowed regions shaded; the barrier-top knife edge marked.
- Figure 3: the downhill-rule panel — F = −dU/dx arrows on the slope (F(0.5) = +1.75 N
  into the right well, F(1.5) = −0.75 N restoring), the three equilibrium portraits
  (minimum/maximum/flat) with their U'' signs and stability names.
- Figure 4: Worlds B2 and B3 side by side — the parabolic bowl (turnings ±0.2 m, the
  v_max = 2.828427 m/s at the centre) beside the open gravity ramp (turning height 5 m,
  the escape arrow); the trapped-vs-open contrast banner.

## Quiz (key [0,0,3,0,1])

Five questions ON the terrain: (1) what F = −dU/dx gives at a minimum (restoring both
ways / stable); (2) World B1's well depths (−2 J); (3) what a turning point is (K = 0);
(4) World B1 with E = −0.5 — trapped or crossing (trapped, barrier 0 > −0.5);
(5) World B2's v_max (2.828427 m/s).
