# SEAT SPEC 5.1 — The Work-Energy Theorem (mech5A)

You write ONE file: `/home/z/my-project/lock-in/docs/research/pmech-ch05-wip/part-mech501.ts`
exporting `lessonMech501: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
binds you exactly as written. This brief adds only what is specific to YOUR lesson.

- `id`: `pmech-work-energy-theorem` · `number`: `'5.1'` · `title`: `The Work-Energy Theorem`
- `prerequisites`: `['pmech-the-force-register']`
- `sources`: `['ncert-class11-work-energy-power', 'openstax-up1-work-kinetic-energy', 'jeemain-2026-work-energy-unit', 'mechanics-ch03-force-registers']`

## Teaching arc

1. The chapter door: ch.3's force engine (read forces, add vectors, divide by mass) answers
   the INSTANT; the work-energy theorem answers the INTERVAL. Define K = ½mv² on first use
   (kinetic energy, the motion's energy), define work W = F·d·cosθ for a constant force with
   the θ-between-force-and-displacement census: positive (θ < 90°), zero (θ = 90°: normal,
   gravity on level ground, the perpendicular register), negative (θ > 90°: braking friction).
   Units: 1 joule = 1 N·m (the joule named; the foot-pound named as the imperial sibling).
2. **World A1** (the angled pull — the flagship): m = 20 kg crate, F = 50 N at 30° above
   horizontal, d = 8 m, smooth floor, from rest: W = 400 × cos30° = 346.410162 J; the ledger
   census W_N = W_g = 0; the horizontal component 43.301270 N; BOTH routes close on
   v = 5.885661 m/s (kinematic a = 2.165064, v² = 2ad = 34.641016; energy √(2W/m)) — the
   agreement IS the theorem, demonstrated not asserted.
3. **World A2** (the braking car — the negative-work register): 1000 kg at 20 m/s stopped in
   25 m: K_i = 200,000 J, W_net = −200,000 J, brake force 8000 N, a = −8 m/s²; the road
   takes the debit side and the ledger closes to zero.
4. **World A3** (the spring push — the variable force arrives, exact three): k = 200 N/m
   compressed 0.15 m, m = 0.5 kg: W = ∫200x dx = 2.25 J, v = 3 m/s EXACTLY — the integral
   previewed (5.7 owns the graphical reading; name the forward reference).
5. **World A4** (the falling stone): 2 kg from 45 m, classroom g = 10: W_grav = 900 J,
   v = 30 m/s exactly — the SAME 30 ch.1's kinematics gave (v² = u² + 2gh); the REAL-g
   route 29.698485 m/s named as the honesty capstone.
6. The chapter ladder (the 7-seat list from SPEC_CORE) in an opening ordered list; the
   honest-model note (g = 10 classroom, real 9.8 named; real constants in the named worlds).
7. The photograph note: you may reference "the photograph beside this section" once —
   the orchestrator's raster shows a worker pulling a crate with a rope at an angle;
   the labels live beside it, not inside it.

## Figure plan (4 body figures, all code-computed SVG, all from pinned numbers)

- Figure 1: World A1 drawn to proportion — the crate on the floor, the rope at its true 30°,
  the F = 50 N arrow resolved into 43.301 N horizontal + 25 N vertical (the vertical does
  no work), the d = 8 m displacement arrow, the W = 346.410162 J ledger panel.
- Figure 2: the work-sign census — three mini-panels: F aligned (positive, cosθ > 0),
  F perpendicular (zero: the normal and gravity on level ground), F opposed (negative:
  braking friction at 180°); each panel with its cosθ read-out.
- Figure 3: World A2's braking ledger — the car, the −8000 N friction arrow, the
  K bar shrinking 200,000 J → 0 over 25 m, the W_net = −200,000 J banner.
- Figure 4: the two-routes agreement panel — World A1's kinematic route (a → v² = 2ad)
  beside the energy route (W → √(2W/m)) converging on v = 5.885661 m/s; World A4's
  30 m/s cross-check as the second witness.

## Quiz (key [0,0,0,3,1])

Five questions ON the theorem: (1) what work the normal force does on level ground (zero);
(2) World A1's W (346.410162 J); (3) World A2's W_net sign and size (−200,000 J);
(4) World A3's launch speed (3 m/s); (5) World A4's speed via the theorem (30 m/s).
Explain >= 60 chars each, options 4 per item, no caret powers anywhere.
