# SEAT SPEC 2.3 — Relative Velocity Craft (mech2C)

You write ONE file: `/home/z/my-project/lock-in/docs/research/mech-ch02-wip/part-mech203.ts`
exporting `lessonMech203: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
(file anatomy, helper family `mech2C`, word floor, dollar/caret/palette laws, quiz/exercise shapes)
binds you exactly as written. This brief adds only what is specific to YOUR lesson.

- `id`: `pmech-relative-velocity-craft` · `number`: `'2.3'` · `title`: `Relative Velocity Craft`
- `prerequisites`: `['pmech-trajectory-equation']`
- `sources`: `['ncert-class11-motion-straight-line', 'openstax-up1-relative-motion', 'jeemain-2026-kinematics-unit', 'mechanics-ch01-calculus-spine']`

## Teaching arc (velocity as a frame-dependent quantity, subtraction as the tool)

1. Open honestly: velocity was never absolute — ch.1 worked on rails where the track stood
   still. In the plane the frame question becomes real: the deck-walker's 3 m/s east is 5 m/s
   at 53.13° north of east to a shore observer (World W's 3-4-5 triangle). Define frame of
   reference, then the subtraction law v_AB = v_A − v_B (velocity of A as seen by B).
2. The 1-D seed (keph102 §2.5 register) generalised: on a line the subtraction was signed
   arithmetic — closing speeds 20 − 15 = 5 m/s overtaking, 20 + 15 = 35 m/s head-on
   (both witnessed in World W); in the plane it is VECTOR subtraction, and the triangle/
   parallelogram craft takes over.
3. The subtraction witness walked carefully: A moving (5, 0), B moving (3, 4) — what does A
   see? v_AB = (2, −4), magnitude √20 ≈ 4.47 m/s at 63.43° south of east (atan2(−4, 2) =
   −63.43°). Draw the triangle: v_A = v_B + v_AB — the nose-to-tail addition read backwards.
4. The ground/air/water trio: ground frame vs moving frame; the wind register named
   (an aircraft's airspeed vs ground speed — the same craft the river seat next rides);
   the deck-walker ladder: velocity relative to ship + ship velocity relative to shore.
5. Position and acceleration share the law: r_AB = r_A − r_B differentiates to v_AB;
   a_AB = a_A − a_B — the honest limit: gravity makes all free bodies share the same
   acceleration, so a projectile seen by a freely-falling co-observer moves STRAIGHT
   (the no-relative-acceleration register, one honest paragraph, no overclaim).
6. Close on craft: when is v_AB perpendicular to v_B... keep honest and simple — the
   closest-approach idea named (the abeam moment) with a straight-line witness: two walkers
   on parallel roads 30 m apart, A 3 m/s, B 4 m/s same direction — the gap never shrinks
   below 30 m in the along-road direction but the line-of-sight angle rotates; keep the
   numeric pins to what the engine holds (the subtraction witnesses + closing speeds).

## Figure plan (3 body figures, all code-computed SVG)

- Figure 1: the subtraction triangle — v_B = (3, 4) and v_A = (5, 0) drawn as arrows from a
  common tail, then the v_AB = (2, −4) arrow completing v_A = v_B + v_AB nose-to-tail, magnitude
  √20 and angle 63.43° labelled honestly, the parallelogram ghost shown faint.
- Figure 2: the deck-walker composition — ship arrow 4 m/s north, walker arrow 3 m/s east on
  the deck, the resultant 5 m/s at 53.13° north of east drawn from the shore frame, the 3-4-5
  triangle ringed with its right angle marked.
- Figure 3: closing speeds on parallel tracks — two trains (20 and 15 m/s) same direction with
  the gap shrinking at 5 m/s, then the head-on mirror with 35 m/s; a small time-lapse strip
  (t = 0, 2, 4 s positions) honest at those speeds.

## Quiz (key [0,0,3,2,1])

Five questions ON the craft: (1) the subtraction law direction (v_AB = v_A − v_B); (2) the
deck-walker ground speed (5 m/s); (3) the closing speed head-on (35 m/s); (4) the witness
magnitude √20 ≈ 4.47 m/s; (5) what free-fall co-observers see of each other (no relative
acceleration — straight-line drift). Explains >= 60 chars, distractors honest (e.g. 3+4 = 7
for the deck-walker — the scalar-addition trap named in the explain).

## Exercises (12 questions, L1..L6 × 2, all on pinned/derivable numbers; >= 2 carry solution figures)

- L1: 1-D closing speeds — two cars 30 and 20 m/s same direction (10 m/s) and head-on (50 m/s).
- L2: the deck-walker 3-4-5 read backwards: ground velocity components and angle.
- L3: subtraction witness variant: A = (0, 5), B = (4, 3) → v_AB = (−4, 2), √20, at 153.43°
  (atan2(2, −4)); magnitude check.
- L4: rain in the 1-D car: rain vertical 10 m/s, car 10 m/s horizontal — apparent speed
  √200 = 14.14 m/s at 45° (the doorway preview of seat 2.4, pinned honestly).
- L5: aircraft register: airspeed 200 m/s north, wind 40 m/s east — ground speed √41600 ≈ 203.96
  m/s at 11.31° east of north (honest atan(40/200)).
- L6: two ships: A steams 12 m/s east, B steams 9 m/s south; v_AB = (12, 9) — wait, v_AB =
  v_A − v_B = (12 − 0, 0 − (−9)) = (12, 9), magnitude 15 m/s at 36.87° north of east — the
  9-12-15 triangle; pin and draw.
- Solution figures: (a) the L5 wind-triangle (airspeed + wind = ground speed, 11.31° drift
  angle, honest scale); (b) the L6 9-12-15 subtraction triangle with both ships' courses drawn.

## Voice

Rich narrative prose, every section >= 150 words, headings carry the arc: the frame question /
the subtraction law / reading the triangle / the deck and the shore / the trio of frames /
acceleration's honest limit / the craft gathered. Word floor 6,000. Define frame of reference,
relative velocity, resultant, nose-to-tail on first use. Every number from the pin register.
