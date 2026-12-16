# SEAT SPEC 4.1 — The Centripetal Ledger (mech4A)

You write ONE file: `/home/z/my-project/lock-in/docs/research/pmech-ch04-wip/part-mech401.ts`
exporting `lessonMech401: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
(file anatomy, helper family `mech4A`, word floor, dollar/caret/palette laws, quiz/exercise shapes)
binds you exactly as written. This brief adds only what is specific to YOUR lesson.

- `id`: `pmech-centripetal-ledger` · `number`: `'4.1'` · `title`: `The Centripetal Ledger`
- `prerequisites`: `['pmech-the-force-register']`
- `sources`: `['ncert-class11-laws-of-motion', 'openstax-up1-circular-motion', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch03-force-registers']`

## Teaching arc

1. Open from ch.3: forces now account for motion in straight lines AND bends. Circular motion at
   uniform speed is ACCELERATING motion — the velocity vector turns even when its magnitude does
   not — so the second law demands a net inward force at every instant. Name the fold: the pool's
   'Important Terminology Related to Circular Motion' lives HERE (angular position θ in radians,
   angular velocity ω, period T_p, frequency f, arc s = rθ, ω = v/r, a_c = v²/r = ω²r = 4π²r/T_p²).
2. **World A1** (the pinned puck): m = 0.5 kg on a smooth table, string through a central hole,
   r = 0.8 m, v = 4 m/s: a_c = 20 m/s², T = 10 N; ω = 5 rad/s; period 1.256637 s; f = 0.795775 Hz;
   the ledger checked on THREE routes (v²/r, ω²r, 4π²r/T_p²). The string's tension IS the
   centripetal force — the ledger's name for the radial RESULTANT, never a fifth force.
3. **World A2** (the level-road turn): m = 1000 kg, r = 80 m, μ = 0.5: v_max = √(μgr) = 20 m/s
   (72 km/h); at v = 12: F_c = 1800 N and μ_min = 0.18. Friction is the inward provider on a flat
   road; NCERT §4.10's ceiling v_max = √(μ_s Rg) re-derived honestly. Cross-reference ch.3's seat
   3.4 (pmech-banking-turning) for banked roads — referenced, not repeated.
4. **World A3** (the conical pendulum — the chapter summary's named application): L = 2.5 m,
   θ = 30°, m = 1.0 kg: r = 1.25 m, h = 2.165064 m; ω = √(g/(L cosθ)) = 2.149137 rad/s;
   v = 2.686421 m/s; v² = rg·tanθ = 7.216878 on both routes; period 2.923581 s =
   2π√(L cosθ/g); tension 11.547005 N with the full ledger read: T sinθ = 5.773503 = mv²/r
   and T cosθ = 10 = mg. Draw the true 30° half-angle.
5. **World A4** (the Moon ledger — the honesty capstone, REAL constants): r = 3.84 × 10⁸ m,
   period 27.3 d: ω = 2.66167 × 10⁻⁶ rad/s, a_c = 2.72042 × 10⁻³ m/s², ratio to the REAL 9.8:
   2.776 × 10⁻⁴ (≈ 1/3602). The Moon is falling around the Sun-and-Earth ledger — kill the
   "weightless because no gravity" misread HERE (it returns in 4.R).
6. The chapter ladder list block (SPEC_CORE's six seats) closes the opening.

## Figure plan (4 body figures, all code-computed SVG, all from pinned numbers)

- Figure 1: World A1 — the puck rig to proportion (table, center hole, string, the circle's
  radius marked r = 0.8 m), velocity arrow tangent, tension arrow inward, a_c = 20 and T = 10 N
  marked; beside it the ledger table read three routes.
- Figure 2: World A2 — the level-road turn (top view): the car on the 80 m arc, friction arrow
  inward, v_max = 20 m/s and the μ_min = 0.18 register.
- Figure 3: World A3 — the conical pendulum at its true 30°: string, bob, the radius 1.25 m and
  height 2.165 m marked, the force triangle (T sinθ inward = 5.7735, T cosθ up = 10) closed beside it.
- Figure 4: the ledger conversion wheel — v, ω, T_p, f with the four conversion arrows
  (ω = v/r, T_p = 2π/ω, f = 1/T_p, s = rθ) and World A1's numbers riding each arrow.

## Quiz (key [0,0,0,2,3])

Five questions ON the ledger: (1) what a uniform-speed circle still carries (acceleration, inward);
(2) World A1's a_c (20); (3) World A1's tension (10 N); (4) World A2's v_max (20 m/s);
(5) what provides the conical pendulum's inward force (the string's radial component T sinθ).
Every explain >= 60 chars, every wrong option an honest near-miss.

## Exercises (12 questions, L1..L6 × 2, all on pinned/derivable numbers; >= 2 carry solution figures)

- L1: World A1 reverse — find T when v = 3 m/s (a_c = 11.25, T = 5.625 N); the period at ω = 5.
- L2: World A1's puck at r = 0.4 m, same v (a_c = 40, T = 20 — halving r doubles a_c);
  World A2's μ_min at v = 15 (a_c = 2.8125, μ ≥ 0.28125).
- L3: a 0.2 kg stone on a 0.75 m string at 2 rev/s (ω = 4π, a_c = 4π² × 0.75 ≈ 29.6088 × 0.75 =
  22.2066 × 0.75? — compute honestly: a_c = ω²r = (4π)² × 0.75 = 157.91367 × 0.75 = 118.435 m/s²;
  T = 23.687 N); World A3's period if L doubles (h doubles: T = 2π√(5/10) = 2π/√2 ≈ 4.443 s).
- L4: World A2 with μ = 0.4 (v_max = √320 = 17.8885); the 60 km/h = 16.667 m/s speed against it.
- L5: conical pendulum census — θ = 45°, L = 1.8 m: r = 1.272792, ω = √(10/(1.8 × 0.707107)) =
  √7.856742 = 2.802989 rad/s, T_p = 2.242 s; tension = mg/cos45° = 14.142 N.
- L6: derive ω² = g/(L cosθ) from the two ledger lines and prove T_p = 2π√(L cosθ/g);
  verify against World A3 (2.923581 s) and the θ = 45° witness (2.242 s).
- Solution figures: (a) the L2 FBD pair with a_c doubled at half radius; (b) the L6 force
  triangle with the two ledger lines marked.

## Voice

Rich narrative prose (mechanics ch.1-3 register), every section >= 150 words, headings carry
the arc: the bend as acceleration / the terminology register (the fold named) / World A1's
three routes / World A2's friction ceiling / World A3's tilted ledger / World A4's Moon census.
Word floor 6,000 — full paragraphs, not bullets; define every term on first use (angular
velocity, radian, centripetal, ledger).
