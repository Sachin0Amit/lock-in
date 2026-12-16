# SEAT SPEC 4.5 — Coriolis in the Large (mech4E)

You write ONE file: `/home/z/my-project/lock-in/docs/research/pmech-ch04-wip/part-mech405.ts`
exporting `lessonMech405: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
binds you exactly as written. This brief adds only what is specific to YOUR lesson. This seat
folds the pool's 'The Coriolis Effect' duplicate into the large-scale register.

- `id`: `pmech-coriolis-in-the-large` · `number`: `'4.5'` · `title`: `Coriolis in the Large`
- `prerequisites`: `['pmech-rotating-frames']`
- `sources`: `['ncert-class11-laws-of-motion', 'openstax-up1-fictitious-forces', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch03-force-registers']`

## Teaching arc

1. The rotating Earth carries moving bodies through a frame that turns UNDER them — the extra
   bookkeeping term is the Coriolis force, a_Cor = 2ωv (per unit mass, perpendicular to the
   velocity, rightward in the northern hemisphere, leftward in the southern). Name the fold:
   'The Coriolis Effect' from the pool IS this register (duplicate TOC line, folded here).
2. **World E1** (the wind's slow bend): ω_E = 7.292124 × 10⁻⁵ rad/s, v = 10 m/s:
   a_Cor = 2ωv = 1.458425 × 10⁻³ m/s² — just 1.488 × 10⁻⁴ of g; but over ONE hour the
   cumulative sideways drift s = ½at² = 9450.6 m ≈ 9.45 km. The lesson: a tiny acceleration,
   granted time, writes weather.
3. **World E2** (the merry-go-round throw — the EXACT transform): disc ω = 2 rad/s, ball
   thrown radially outward at u = 3 m/s: ground frame straight; rotating frame exact
   x' = ut·cos(ωt), y' = −ut·sin(ωt): at t = 1 s (x', y') = (−1.248445, −2.727892); the
   small-ωt law y' ≈ −ωut² reads −6 at t = 1 — WRONG there (ωt = 2 not small), honest at
   t = 0.1 (y' = −0.059601 ≈ −0.06 ✓). The honesty: name the formula's window, then compute
   exactly. OpenStax §6.4's merry-go-round framing re-created with OUR numbers.
4. **World E3** (Foucault): precession Ω = 15·sinλ °/h: pole 15; Delhi λ = 28.6°:
   7.180380 °/h (full turn 50.135 h ≈ 2.09 days); equator 0. The pendulum's plane stays
   fixed in the inertial frame while the floor turns under it — the local proof that the
   ground rotates.
5. **World E4** (the cyclone register): NH deflection to the RIGHT of motion → inflow toward
   a low-pressure center spins counterclockwise; SH left → clockwise. E1's number carried:
   the bend is 1.488 × 10⁻⁴ of g — the spiral forms over DAYS of accumulated turning; without
   the Coriolis term air would fill the low directly (the no-cyclones-at-the-equator fact).
6. **World E5** (the train census priced honestly): v = 30 m/s: a_Cor = 4.375274 × 10⁻³ m/s²
   = 4.464 × 10⁻⁴ of g — measurable in years of rail-wear censuses, invisible in one trip;
   construction asymmetries dominate any single journey (the honesty register; the sink-drain
   myth killed here too).
7. Carry-forward: the same 2ωv term returns in geophysics (trade winds, the Ekman spiral) and
   in the Foucault register — the chapter's largest frames close the chapter's smallest ledger.

## Figure plan (3 body figures, all code-computed SVG, all from pinned numbers)

- Figure 1: World E2's exact path — the disc (ω = 2 marked), the ball's ground-frame straight
  line to (3, 0), the rotating-frame endpoint (−1.248445, −2.727892) with the disc's rotated
  axes drawn, the small-ωt parabola ghost dashed and its −6 misread marked honestly.
- Figure 2: World E1's cumulative bend — the wind arrow with the rightward Coriolis nudges
  stacking hour by hour, the 9.45 km/h²·t²/2 drift ladder, the 1.488 × 10⁻⁴-of-g banner.
- Figure 3: World E3/E4's hemisphere panel — the Earth with Delhi's Foucault rate 7.180380 °/h
  and full-turn 50.135 h marked, the NH cyclone's counterclockwise inflow and SH clockwise
  mirror sketched beside it.

## Quiz (key [0,2,1,2,2])

Five questions ON the large frames: (1) what a_Cor equals (2ωv); (2) World E1's drift in 1 h
(≈ 9.45 km); (3) World E3's Delhi rate (7.18 °/h); (4) the NH cyclone's spin
(counterclockwise); (5) why the exact E2 answer beats the small-ωt law at t = 1 (ωt = 2 is
not small). Every explain >= 60 chars, honest near-misses.

## Exercises (12 questions, L1..L6 × 2, all on pinned/derivable numbers; >= 2 carry solution figures)

- L1: World E1 reverse — the drift for v = 20 m/s wind in 30 min (a = 2.916850 × 10⁻³,
  s = 0.5 × 2.916850e-3 × 900² = 1182.3 m); the fraction-of-g census.
- L2: World E2 at t = 0.5 s exactly (x' = 1.5cos1 = 0.810549, y' = −1.5sin1 = −1.262736);
  the small-ωt law there (−1.5 vs −1.262736 — already 19% off; the window honesty).
- L3: World E3 census — the rate at λ = 45° (10.606602 °/h, full turn 33.94 h) and at
  London λ = 51.5° (11.737583 °/h, 30.67 h); the pole/equator witnesses.
- L4: the projectile honesty — a ball thrown north at 25 m/s at Delhi latitude: a_Cor =
  3.646062 × 10⁻³ m/s² rightward; over 2 s flight the sideways shift ½at² = 7.29 mm —
  priced against the myth-busting honest note.
- L5: World E5's wear census — the sideways force on a 10⁵ kg train (437.5 N) vs the track's
  typical lateral loads; why double-track wear asymmetry is a years-long census.
- L6: derive a_Cor = 2ωv from the rotating-frame kinematics at SMALL ωt (the y' ≈ −ωut²
  differentiation route), and verify its window on E2's two witnesses (t = 0.1 exact match,
  t = 1 broken).
- Solution figures: (a) the L2 exact-coordinate diagram; (b) the L6 small-angle ladder with
  the window marked.

## Voice

Rich narrative prose (mechanics ch.1-3 register), every section >= 150 words, headings carry
the arc: the frame that turns under you / World E1's patient acceleration / World E2's exact
transform / World E3's slow pivot / World E4's spiraling weather / World E5's honest census.
Word floor 6,000 — full paragraphs; define every term on first use (Coriolis, precession,
deflection, inertial circle).
