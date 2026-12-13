# SEAT SPEC 3.1 — Constraint Relations (mech3A)

You write ONE file: `/home/z/my-project/lock-in/docs/research/pmech-ch03-wip/part-mech301.ts`
exporting `lessonMech301: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
(file anatomy, helper family `mech3A`, word floor, dollar/caret/palette laws, quiz/exercise shapes)
binds you exactly as written. This brief adds only what is specific to YOUR lesson.

- `id`: `pmech-constraint-relations` · `number`: `'3.1'` · `title`: `Constraint Relations`
- `prerequisites`: `['pmech-the-projectile-register']`
- `sources`: `['ncert-class11-laws-of-motion', 'openstax-up1-newtons-laws-applications', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch02-vector-spine']`

## Teaching arc

1. Open from ch.2: kinematics described motion; forces now CAUSE it. Newton's second law is the
   engine, but the competitive papers price a craft first: reading CONSTRAINTS — strings, pulleys,
   contact surfaces — into the right number of independent coordinates before any FBD is drawn.
2. The string-length law: a taut inextensible string has fixed length, so motion components ALONG
   the string must sum to zero change — x + y = L means one coordinate. Witness World A1's paired
   displacements (3 m ↔ 3 m) and the equal accelerations.
3. **World A1** (table-edge): 4 kg on a smooth table, string over a frictionless pulley at the
   edge to a hanging 6 kg — a = 6 m/s², T = 24 N, both routes checked (the hanging block gives
   T = m₂(g − a), the table block T = m₁a). The two FBDs drawn honestly.
4. **World A2** (incline-pulley): 2 kg on a smooth 30° incline over a top pulley to a hanging
   1.2 kg — a = 0.625 m/s², T = 11.25 N; then the boundary: hanging exactly 1.0 kg balances
   (a = 0) — the tipping point where the incline's m·g·sin30° = 10 N meets the weight.
5. **The equilibrium craft and Lami's Theorem (the fold-in)**: a particle in equilibrium has zero
   resultant; for THREE CONCURRENT forces the triangle closes and the sine rule of that triangle
   IS Lami's: F₁/sinα = F₂/sinβ = F₃/sinγ where α is the angle between the OTHER two. Witness the
   lamp world: W = 20√3 ≈ 34.64 N from wires at 60°/30° — T_left = 30 N, T_right = 10√3 ≈ 17.32 N,
   and all three Lami quotients equal 34.64. Derive it from the component equations, then read it
   as the closed triangle's sine rule. Name the fold: 'Lami's Theorem' from the pool lives HERE.
6. Constraint census: strings (tension, uniform for a massless string), pulleys (direction
   changers), wedge surfaces (perpendicular normals, motion along the plane), floors. The honest
   g = 10 note here (the real 9.8 rescales every g-quotient).

## Figure plan (4 body figures, all code-computed SVG, all from pinned numbers)

- Figure 1: World A1 — the table-edge rig drawn to proportion, both FBDs beside it (tension
  arrows, weight arrows, normal), a = 6 and T = 24 marked.
- Figure 2: World A2 — the incline rig at a true 30° slope, both FBDs, the 10 N gravity component
  resolved along and perpendicular to the plane.
- Figure 3: Lami's triangle — the three force vectors head-to-tail closing a triangle, the angles
  120°/150°/90° marked, each quotient 34.64 written beside its side.
- Figure 4: the string-length constraint ladder — pulley, the two string segments x and y, the
  paired 3 m displacements, x + y = L banner.

## Quiz (key [0,0,0,2,1])

Five questions ON the craft: (1) what the string-length law fixes; (2) World A1's acceleration;
(3) World A1's tension; (4) World A2's boundary hanging mass (1.0 kg); (5) what Lami's theorem
demands of the forces (three, concurrent, equilibrium). Every explain >= 60 chars, every wrong
option an honest near-miss.

## Exercises (12 questions, L1..L6 × 2, all on pinned/derivable numbers; >= 2 carry solution figures)

- L1: World A1 reverse — find T given a = 6; the paired displacement when block 2 drops 4 m.
- L2: a 3 kg table block + 5 kg hanging (a = 6.25, T = 18.75); World A2 tension check.
- L3: the incline-pulley with hanging 1.5 kg (a = (15−10)/3.5 ≈ 1.429); the exact balance mass.
- L4: World A1 with table friction μ = 0.2 (f = 8 N: a = (60−8)/10 = 5.2, T = m₁a + f = 28.8 — the seat agent honestly corrected the brief pin: 20.8 is the net force m₁a, the tension both routes agree on is 28.8).
- L5: Lami's lamp variant — W = 40 N at 45°/45° (T = T = 20√2 ≈ 28.28); verify by components.
- L6: three-wire chandelier craft — derive T_left = W·cosβ/sin(α+β) from components and check
  the 60°/30° lamp (30 N / 17.32 N) through the general formula; prove Lami from the sine rule.
- Solution figures: (a) the L4 FBD pair with friction added; (b) the L6 triangle with the
  general-formula angles marked.

## Voice

Rich narrative prose (mechanics ch.1/ch.2 register), every section >= 150 words, headings carry
the arc: forces as causes / the string-length law / World A1's two FBDs / World A2's tipping point
/ equilibrium and Lami's fold / the constraint census. Word floor 6,000 — full paragraphs, not
bullets; define every term on first use (constraint, tension, concurrent, equilibrium).
