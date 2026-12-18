# SEAT SPEC 5.7 — Graphical Interpretation of Work Done (mech5G)

You write ONE file: `/home/z/my-project/lock-in/docs/research/pmech-ch05-wip/part-mech507.ts`
exporting `lessonMech507: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
binds you exactly as written. This brief adds only what is specific to YOUR lesson.

- `id`: `pmech-graphical-work` · `number`: `'5.7'` · `title`: `Graphical Interpretation of Work Done`
- `prerequisites`: `['pmech-work-energy-theorem']`
- `sources`: `['ncert-class11-work-energy-power', 'openstax-up1-work-kinetic-energy', 'jeemain-2026-work-energy-unit', 'mechanics-ch01-kinematics-graphs']`

## Teaching arc

1. The graphical door: 5.1 defined W = ∫F dx for a variable force — this seat READS that
   integral as AREA: the work between two positions is the signed area under the F-x curve;
   NCERT's Fig. 5.4 register made graphical (the woman-vs-friction plot shape — OUR numbers
   only); area above the axis bills positive, below bills negative; ch.1's slope-area twin
   (v-t area = distance, pmech-graphs-slope-area) named as the graphical sibling.
2. **World G1** (the constant-force rectangle): F = 12 N over 0 → 5 m: W = 60 J — the
   rectangle's area, the trivial census every exam opens with.
3. **World G2** (the ramp and the trapezium): F rising 0 → 20 N over 6 m: the triangle's
   60 J; the offset ramp 4 → 20 N: the trapezium's 72 J; the integration cross-check
   F = 4 + (16/6)x → 24 + 48 = 72 J ✓ — geometry and calculus agreeing (the area reading
   PROVEN, not asserted).
4. **World G3** (the piecewise census with NEGATIVE area): [0,2] m at 10 N = 20 J; [2,5] m
   ramping 10 → 4 N = trapezium 21 J; [5,7] m at −6 N = −12 J (the force turned opposing —
   the area bills negative and the block slows); total 29 J — the exam's favorite shape.
5. **World G4** (the spring triangle — area = half the rectangle): k = 250 N/m to x = 0.2 m:
   F_max = 50 N; W = ½ × 50 × 0.2 = 5 J = ½kx² ✓; the triangular area is half its bounding
   rectangle (10 J) — WHY the spring formula carries the ½ (the area argument re-derives
   5.1's World A3 and 5.3's C4 formula family).
6. **World G5** (the ΔK route — the graph feeding the theorem): 0.5 kg block through G3's
   profile from rest: ΔK = 29 J → v = 10.770329 m/s — the area IS 5.1's theorem, one
   reading two seats apart.
7. The craft notes: reading F-x vs U-x (5.2's terrain was the INTEGRAL's landscape — F is
   U's slope; the area under F-x from x_a to x_b = −ΔU for conservative forces); sketching
   F-x from a word problem (the braking car's flat negative rectangle, the spring's ramp);
   the trapezium-count discipline for piecewise linear curves.

## Figure plan (3 body figures, all code-computed SVG, all from pinned numbers)

- Figure 1: World G3's full piecewise graph drawn to scale — the F-x plane, the three
  segments (10 N flat, the 10 → 4 ramp, the −6 N flat below the axis), each area shaded
  and labelled (20 J, 21 J, −12 J), the 29 J total banner; the negative-area hatching
  distinct.
- Figure 2: World G2's geometry-vs-calculus panel — the triangle (60 J) and trapezium
  (72 J) beside the integration line-by-line (24 + 48 = 72); the mid-strip rectangle
  idea drawn (the average-force rectangle ½(F_a + F_b) × Δx).
- Figure 3: World G4's spring triangle — the F-x ramp to 50 N at 0.2 m, the triangular
  area 5 J shaded inside the 10 J bounding rectangle, the ½kx² formula banner; the
  G5 ΔK route box (29 J → 10.770329 m/s).

## Quiz (key [0,3,1,3,3])

Five questions ON the area: (1) what the area under F-x equals (the work done between
the two positions); (2) World G3's total (29 J); (3) why area below the axis bills
negative (the force opposes the displacement); (4) World G4's spring work (5 J = ½kx²);
(5) World G5's final speed (10.770329 m/s).
