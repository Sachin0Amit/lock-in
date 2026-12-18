# SEAT SPEC 5.4 — The Energy Shortcut (mech5D)

You write ONE file: `/home/z/my-project/lock-in/docs/research/pmech-ch05-wip/part-mech504.ts`
exporting `lessonMech504: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
binds you exactly as written. This brief adds only what is specific to YOUR lesson.

- `id`: `pmech-energy-shortcut` · `number`: `'5.4'` · `title`: `The Energy Shortcut`
- `prerequisites`: `['pmech-conservative-forces']`
- `sources`: `['ncert-class11-work-energy-power', 'openstax-up1-conservation-energy', 'jeemain-2026-work-energy-unit', 'mechanics-ch02-projectile-registers']`

## Teaching arc

1. The shortcut: when ONLY conservative forces work, K + U is constant along the whole
   motion — E = K + U fixed; "K + U_A = K + U_B" between any two instants; the one-line
   answers it gives where Newton's law needs differential equations. The friction
   amendment: W_nc = Δ(K + U) = ΔE — nonconservative work is the ledger's ONLY change;
   the friction tax formula W_f = −μ mg cosθ L for a slope.
2. **World D1** (the slide — the flagship with the tax): m = 25 kg, 3-4-5 slope, h = 6 m,
   L = 10 m: frictionless v = √(2gh) = 10.954451 m/s; with μ = 0.12: W_f = −240 J, the
   16% tax of the 1500 J credit, v = 10.039920 m/s — the SAME world answered twice, the
   shortcut honest about what friction took.
3. **World D2** (the pendulum): L = 1.6 m released at 40°: h_drop = 0.374329 m,
   v_bottom = 2.736161 m/s — tension never works (always perpendicular), so the shortcut
   is exact; the force route of ch.4's register (pmech-vertical-circles) re-witnessed the
   ENERGY way.
4. **World D3** (the spring shooter — the full conversion chain): k = 400 N/m, x = 0.12 m,
   ball m = 0.03 kg fired vertically: U_spring = 2.88 J → v_launch = 13.856406 m/s →
   rise 9.6 m exact → v_top = 0; three ledgers (spring, kinetic, gravity) reconciled in
   one line each.
5. **World D4** (the pushed crate — the zero-ΔK ledger): 15 kg pushed 4 m at constant v,
   μ = 0.4: f = 60 N = F; W_push = +240 J, W_f = −240 J, W_net = 0 = ΔK — the 240 J all
   thermal; the shortcut still closes when K never moves (the honesty of W_nc = ΔE).
6. **World D5** (the dropped-spring compression — the exact quadratic): 2 kg dropped from
   4.8 m above a k = 5000 N/m spring: mg(h + x) = ½kx² → 2500x² − 20x − 96 = 0,
   discriminant 960,400, √ = 980, x = 0.2 m EXACTLY (discarded root −0.192 m named
   unphysical); v at contact 9.797959 m/s; U_spring(max) = 100 J = mg(h + x) ✓.
7. The discipline note: the shortcut is a LAW, not a trick — it follows from 5.3's
   path independence; it fails nowhere, but it PRICES nonconservative work honestly
   instead of pretending it away; the forward references to 5.6 (where does the taxed
   energy GO — the universal ledger).

## Figure plan (4 body figures, all code-computed SVG, all from pinned numbers)

- Figure 1: World D1's slide drawn to scale — the 3-4-5 triangle (6 m rise, 10 m hyp),
  the child's weight arrow resolved along/normal to the slope, the friction arrow −μN,
  the two energy bars (frictionless 1500 J → v = 10.954451; taxed 1260 J → v = 10.039920),
  the 240 J thermal sliver marked.
- Figure 2: World D2's pendulum — the 1.6 m string at its true 40°, the h_drop = 0.374329 m
  bracket, the K = U_crossover bars (U falling as K rises), v_bottom = 2.736161 m/s at
  the lowest point with the perpendicular-tension note.
- Figure 3: World D3's conversion chain — the compressed spring (2.88 J) → the launch
  (v = 13.856406 m/s) → the rise (9.6 m, v = 0), three bar-chart stages each summing to
  the same 2.88 J total.
- Figure 4: World D5's drop-and-compress rig — the 4.8 m fall, the contact speed
  9.797959 m/s, the 0.2 m compression at the bottom, the mg(h + x) = ½kx² = 100 J
  equality banner; the quadratic's two roots named with the −0.192 root crossed out.

## Quiz (key [0,2,0,2,3])

Five questions ON the shortcut: (1) when E = K + U is constant (only conservative forces
work); (2) World D1's taxed speed (10.039920 m/s); (3) World D2's v_bottom (2.736161 m/s);
(4) World D3's rise (9.6 m); (5) World D5's max compression (0.2 m).
