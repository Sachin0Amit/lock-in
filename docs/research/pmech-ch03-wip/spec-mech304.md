# SEAT SPEC 3.4 — Banking and Turning (mech3D)

You write ONE file: `/home/z/my-project/lock-in/docs/research/pmech-ch03-wip/part-mech304.ts`
exporting `lessonMech304: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
(file anatomy, helper family `mech3D`, word floor, dollar/caret/palette laws, quiz/exercise shapes)
binds you exactly as written. This brief adds only what is specific to YOUR lesson.

- `id`: `pmech-banking-turning` · `number`: `'3.4'` · `title`: `Banking and Turning`
- `prerequisites`: `['pmech-friction-full-dress']`
- `sources`: `['ncert-class11-laws-of-motion', 'openstax-up1-circular-motion', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch02-vector-spine']`

## Teaching arc

1. Open from 3.3: friction is armed; now the turn. A car on a flat road turns ONLY because
   friction bends it: v_skid = √(μrg). The flat-road skid register: r = 50 m, μ = 0.6 →
   v = √300 = 10√3 ≈ 17.32 m/s. The cyclist's lean: tanθ = v²/(rg) — v = 6, r = 18 → lean
   11.31°; friction supplies the centripetal force while N carries the weight.
2. **The frictionless bank**: bank the road at θ and friction retires: N's horizontal component
   alone curves the car — N sinθ = mv²/r, N cosθ = mg → v₀ = √(r·g·tanθ). World D1: r = 40 m,
   θ = 45° → v₀ = 20 m/s. Derivation from the FBD, not quoted.
3. **The banked-with-friction band**: friction now works BOTH ways (fast: down-slope friction
   helps curve; slow: up-slope friction stops the slide-down). The NCERT ladder honestly
   re-derived: v_max² = rg(μs + tanθ)/(1 − μs·tanθ), v_min² = rg(tanθ − μs)/(1 + μs·tanθ).
   World D1: μ = 0.5, λ = 26.565° — tan(θ±λ) gives v_max = √1200 = 20√3 ≈ 34.641 m/s,
   v_min = 20/√3 ≈ 11.547 m/s. The tangent-addition identity checked: tan(45° + 26.565°) = 3,
   tan(45° − 26.565°) = 1/3. The band diagram: any speed between 11.55 and 34.64 rides the bank.
4. **The boundary honesty**: v₀ = 20 m/s needs NO friction (the wear-free design speed); below
   it friction points up-slope, above it down-slope. The parked-car condition: tanθ ≤ μs —
   the 45° bank with μ = 0.5 FAILS it (1 > 0.5): a parked car would creep down. θ ≤ λ named
   as the case where v_min → 0.
5. The photograph beside a late section (the orchestrator splices it): a banked velodrome /
   hairpin-road scene as the real-world anchor — reference it in ONE sentence generically,
   no kind:'image' block from you. The honest preview line: pseudo-force readings of the same
   bank ride ch.4 (the rotating-frame register).

## Figure plan (4 body figures, all code-computed SVG, all from pinned numbers)

- Figure 1: the banked-road cross-section at a true 45° — the car, N along the normal, mg down,
  friction along the slope, the horizontal/vertical resolution ladder (N sinθ, N cosθ) drawn.
- Figure 2: the speed-band diagram for World D1 — the 45° bank with the three marked speeds
  (11.547 / 20 / 34.641), friction's direction arrows at each, the tan(θ±λ) = 1/3·3 identity.
- Figure 3: the flat-road skid triangle — the 50 m circle, v = 17.32 ringed, friction as the
  bending force; beside it the cyclist's lean triangle (tanθ = 0.2, 11.31°).
- Figure 4: the v₀ design curve — v₀ = √(r·g·tanθ) vs θ for r = 40 (sampled at 10°/20°/30°/45°:
  8.46/12.13/15.20/20), the 45° design point ringed.

## Quiz (key [0,1,2,2,3])

Five questions ON the turn: (1) what bends a flat-road car (friction only); (2) World D1's
design speed 20; (3) World D1's v_max 20√3; (4) what v_min guards against (sliding down the
bank at low speed); (5) the parked-car condition failure on the 45°/μ = 0.5 bank. Every
explain >= 60 chars, honest near-misses.

## Exercises (12 questions, L1..L6 × 2, all on pinned/derivable numbers; >= 2 carry solution figures)

- L1: v₀ register — r = 90 m, θ = 30°: v₀ = √(900·0.5774) = 22.80 m/s; the N check (N = mg/cosθ).
- L2: skid register — r = 20 m, μ = 0.8: v = √160 = 12.65 m/s; the lean angle at that speed.
- L3: the band — r = 40, θ = 30°, μ = 0.3: tanλ = 0.3, tan(θ+λ) = (0.5774+0.3)/(1−0.1732) =
  1.0555 → v_max = 20.55 m/s; tan(θ−λ) = 0.3225 → v_min = 11.34 m/s.
- L4: World D1 live — at v = 30 m/s on the 45°/μ = 0.5 bank, friction is down-slope with
  f/N from the two equations (compute N and f honestly from the pair).
- L5: the airfield bank — v = 60 m/s, r = 900 m: tanθ = 0.4 → θ = 21.80°; the N/weight ratio
  1/cosθ = 1.077.
- L6: derive v_min² = rg(tanθ − μ)/(1 + μ·tanθ) from the up-slope-friction FBD and check it
  against World D1 (11.547); then the θ ≤ λ zero-v_min case argued from the formula.
- Solution figures: (a) the L3 band cross-section with both friction states; (b) the L6
  up-slope FBD with the inequality split.

## Voice

Rich narrative prose, every section >= 150 words, headings carry the arc: the flat turn's
friction budget / the lean craft / the bank that retires friction / the band with friction both
ways / the design speed and the parked-car honesty / the photograph's banked curve. Word floor
6,000; define every term on first use (banking, design speed, skid speed, superelevation).
