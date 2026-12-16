# SEAT SPEC 4.2 — Tangential and Radial Acceleration (mech4B)

You write ONE file: `/home/z/my-project/lock-in/docs/research/pmech-ch04-wip/part-mech402.ts`
exporting `lessonMech402: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
binds you exactly as written. This brief adds only what is specific to YOUR lesson.

- `id`: `pmech-tangential-radial-acceleration` · `number`: `'4.2'` · `title`: `Tangential and Radial Acceleration`
- `prerequisites`: `['pmech-centripetal-ledger']`
- `sources`: `['ncert-class11-laws-of-motion', 'openstax-up1-circular-motion', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch03-force-registers']`

## Teaching arc

1. Uniform circles accelerate inward only; SPEEDING UP or BRAKING through a bend adds a second
   acceleration ALONG the tangent. Name the fold: the pool's 'Total Acceleration' lives HERE —
   the two orthogonal components synthesize into a = √(a_t² + a_r²) with tanφ = a_t/a_r
   (φ measured from the radius; from the velocity direction it is 90° − φ).
2. **World B1** (the speeding bend): r = 60 m, v = 12 m/s at the instant, a_t = 3 m/s²:
   a_r = 2.4; |a| = 3.841873 m/s²; φ = 51.340197° from the radius, 38.659803° from the velocity.
3. **World B2** (the braked bend): r = 45 m, v = 15 m/s, a_t = −2.5 (negative = against the
   motion): a_r = 5; |a| = 5.590170 m/s² — the sign bookkeeping honestly priced.
4. **World B3** (the spin-up puck): r = 0.6 m, v 2 → 6 m/s in 2 s: a_t = 2 m/s² constant;
   a_r grows as v²: 6.666667 at the start, 60 at the end — the 30× dominance swing; the v² law
   (3× speed → 9× radial) witnessed numerically.
5. **World B4** (the pendulum's bottom — the exact world): L = 0.9 m, v = 3 m/s at the lowest
   point: a_r = v²/L = 10 = g exactly; a_t = 0 there (gravity fully radial at the bottom);
   T = m(g + v²/L) = 20 N = 2mg for m = 1 kg — the famous doubling derived, not quoted.
6. **World B5** (the whip census): the same bottom instant but whipped a_t = 5 m/s²:
   |a| = 11.180340 m/s²; tanφ = 0.5 → φ = 26.565051° — the whip tilts the total acceleration
   forward of the radius.
7. The honest note: the radial component comes from the real forces' radial resultant
   (tension, normal, friction resolved inward); the tangential from their tangential resultant
   — one second law, resolved along the two natural axes of the circle.

## Figure plan (4 body figures, all code-computed SVG, all from pinned numbers)

- Figure 1: World B1 — the bend (top view): the car on the 60 m arc, the velocity arrow tangent,
  a_r inward 2.4, a_t forward 3, the total arrow 3.841873 between them at 51.34° from the radius.
- Figure 2: the component triangle — a_t and a_r as perpendicular legs, |a| the hypotenuse, the
  φ angle at the radius side, all three worlds' numbers tabulated beside it (B1 3/2.4, B2 −2.5/5,
  B5 5/10).
- Figure 3: World B3's dominance ladder — the puck's circle, the a_r arrow growing 6.667 → 60
  as v grows 2 → 6, the a_t arrow staying 2, the 30× banner.
- Figure 4: World B4 — the pendulum at the bottom drawn to scale (L = 0.9 m), T up 20 N, weight
  down 10 N, the net 10 N inward = mv²/L, a_t = 0 marked with the "gravity is radial here" note.

## Quiz (key [0,0,2,3,0])

Five questions ON the synthesis: (1) what a_t changes (the speed, not the direction);
(2) World B1's |a| (3.841873); (3) World B1's angle from the velocity (38.66°);
(4) World B4's tension ratio (2mg); (5) what happens to a_r when v triples (9×).
Every explain >= 60 chars, every wrong option an honest near-miss.

## Exercises (12 questions, L1..L6 × 2, all on pinned/derivable numbers; >= 2 carry solution figures)

- L1: World B1 reverse — find |a| when a_t = 2 (a_r = 2.4, |a| = 3.114482); the angle then.
- L2: World B2 with a_t = +2.5 (accelerating instead of braking — same |a| 5.590170, mirrored
  angle); World B3's a_r at v = 4 (26.666667).
- L3: the bottom census — L = 1.6 m, v = 4: a_r = 10 = g again (v = √(gL) — the doubling family);
  T = 2mg again; a whip a_t = 3 there: |a| = 10.444651.
- L4: World B3 extended — how long until a_r = a_t (v = √(a_t·r) = √1.2 = 1.095 — before the
  start; at v = 2 a_r already leads 6.667 vs 2; discuss honestly what the crossing means).
- L5: the braked stop distance around the bend — World B2's car from 15 m/s to 0 at a_t = 2.5:
  s = v²/(2a_t) = 45 m of arc (the bend's circumference 2π × 45 = 282.743 vs the 45 m stop —
  the fraction census).
- L6: derive tanφ = a_t/a_r from the orthogonal resolution and prove the angle-from-velocity
  identity (90° − φ); verify on B1 (51.340197 + 38.659803 = 90).
- Solution figures: (a) the L3 bottom FBD with the whip arrow added; (b) the L6 triangle with
  the identity marked.

## Voice

Rich narrative prose (mechanics ch.1-3 register), every section >= 150 words, headings carry
the arc: two axes for one circle / World B1's speeding bend / World B2's braked mirror /
World B3's dominance swing / World B4's exact bottom / the whip census / the synthesis law.
Word floor 6,000 — full paragraphs; define every term on first use (tangential, radial,
total acceleration, orthogonal).
