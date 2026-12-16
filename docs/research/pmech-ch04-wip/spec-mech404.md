# SEAT SPEC 4.4 — Rotating Frames (mech4D)

You write ONE file: `/home/z/my-project/lock-in/docs/research/pmech-ch04-wip/part-mech404.ts`
exporting `lessonMech404: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
binds you exactly as written. This brief adds only what is specific to YOUR lesson.

- `id`: `pmech-rotating-frames` · `number`: `'4.4'` · `title`: `Rotating Frames`
- `prerequisites`: `['pmech-vertical-circles']`
- `sources`: `['ncert-class11-laws-of-motion', 'openstax-up1-fictitious-forces', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch03-force-registers']`

## Teaching arc

1. OpenStax §6.4's two-perspective framing is the seat's spine: the SAME bend read in an
   inertial frame (real inward force accelerates the body) and in the ROTATING frame (the body
   is at rest, so bookkeeping invents the centrifugal pseudo-force m·v²/r = mω²r outward).
   Honest law: pseudo-forces are frame-dependent bookkeeping, never real forces — they have
   no third-law partner, and they vanish the moment the frame stops rotating.
2. **World D1** (the turning car's pendulum): r = 40 m, v = 8 m/s: a_c = 1.6 m/s²; the hanging
   pendulum leans tanθ = a_c/g = 0.16 → θ = 9.090277°; apparent gravity 10.127191 m/s².
   THE FRAME BRIDGE: in the ground frame the lean is the real net horizontal force ma_c; in the
   car frame the pseudo-force m·1.6 outward tilts the plumb. One physics, two readings — priced.
3. **World D2** (the Rotor): r = 3 m, μ = 0.3: minimum ω = √(g/(μr)) = 10/3 rad/s exactly
   (f = 0.530516 rev/s); at ω = 6: a_c = 108 m/s² = 10.8g, N = 108m, friction ceiling 32.4m ≥
   10m — the rider pinned with the floor dropped. The wall-of-death of 4.3 re-read in the
   rotating frame (the pseudo-force presses the rider INTO the wall).
4. **World D3** (the crate on the turning truck): r = 25 m, μ = 0.5: slip speed √(μgr) =
   11.180340 m/s; at v = 8 the pseudo a = 2.56 ≤ 5 holds. The frame story: in the truck's frame
   the crate slides OUTWARD when the pseudo-force beats friction; in the ground frame it goes
   STRAIGHT (Newton's first law) while the truck turns under it.
5. **World D4** (the Earth's ω²R census — REAL constants, honesty-named): ω_E = 2π/86164 s =
   7.292124 × 10⁻⁵ rad/s; R = 6.4 × 10⁶ m: ω²R = 0.034031 m/s²; g_eff at the equator
   9.765969; at 60° latitude 9.791492; at the poles zero reduction. The centrifugal register
   on the biggest rotating frame available — the shape-of-Earth consequence named honestly
   (the real g here; the teaching 10 stays in the classroom worlds).
6. **World D5** (the centrifuge): r = 0.1 m at 3000 rpm: ω = 314.159265 rad/s; a_c = 9869.604
   m/s² ≈ 987g — the RCF register that separates blood in minutes. The frame story: in the
   sample tube's frame the denser particles "sediment outward"; in the lab frame they keep
   trying to go straight while the tube's wall keeps turning them.
7. The photograph beside the rotating-frame section: reference it generically ("the photograph")
   — the orchestrator splices the raster.

## Figure plan (4 body figures, all code-computed SVG, all from pinned numbers)

- Figure 1: World D1's two readings side by side — ground frame (car on the 40 m arc, real
  inward ma_c) and car frame (pendulum leaning 9.09°, pseudo-force m·1.6 outward, apparent
  gravity 10.127191 tilted); the tanθ = 0.16 ledger marked.
- Figure 2: World D2's Rotor cross-section — rider on the drum wall, N inward (the wall pushes),
  pseudo outward (the frame's bookkeeping), friction up vs weight down, the 10/3 rad/s
  threshold and the 10.8g register.
- Figure 3: World D3's straight-line story — top view: the crate's inertial straight line
  (dashed) while the truck's arc curves away, the gap opening = the "outward slide" of the
  truck frame.
- Figure 4: World D4's latitude ladder — the Earth circle with equator/60°/pole marked, the
  ω²R cos²λ reduction 0.034031/0.008508/0 ledger and the g_eff column beside it.

## Quiz (key [0,1,3,3,1])

Five questions ON the frames: (1) what a pseudo-force lacks (a third-law partner / reality);
(2) World D1's lean angle (9.09°); (3) World D2's minimum ω (10/3 rad/s); (4) World D3's
ground-frame story (the crate goes straight); (5) World D4's biggest ω²R reduction (equator,
0.034031). Every explain >= 60 chars, honest near-misses.

## Exercises (12 questions, L1..L6 × 2, all on pinned/derivable numbers; >= 2 carry solution figures)

- L1: World D1 reverse — the lean at v = 12 (a_c = 3.6, tanθ = 0.36, θ = 19.798842°);
  apparent g there (√(100 + 12.96) = 10.628264).
- L2: World D2 with μ = 0.25 (ω_min = √(10/0.75) = 3.651484 rad/s); the margin census at ω = 6
  (friction 0.25 × 108 = 27m ≥ 10m).
- L3: World D3 with μ = 0.4 (slip at √100 = 10 m/s exactly); the ground-frame sketch of the
  slip path (straight tangent).
- L4: the turntable coin — coin at r = 0.15 m on a turntable speeding to ω = 4 rad/s, μ = 0.45:
  pseudo a = ω²r = 2.4 ≤ 4.5 holds; the slip ω threshold √(4.5/0.15) = √30 = 5.477226 rad/s.
- L5: World D5 at 6000 rpm (ω = 628.318531, a = 39478.418 m/s² ≈ 3948g — the 4× for 2× ω law);
  the tube's frame vs lab frame honest paragraphs.
- L6: derive g_eff(λ) = g − ω²R cos²λ from the frame's force triangle (the centrifugal
  component ω²R cosλ resolved), verify D4's three rows, and name the shape-of-Earth consequence
  (equatorial bulge) honestly.
- Solution figures: (a) the L4 coin FBD in the turntable frame; (b) the L6 latitude triangle
  with the ω²R cosλ resolution marked.

## Voice

Rich narrative prose (mechanics ch.1-3 register), every section >= 150 words, headings carry
the arc: the second observer / World D1's two readings / World D2's pinned rider / World D3's
straight-line truth / World D4's planetary register / World D5's 987g. Word floor 6,000 —
full paragraphs; define every term on first use (inertial frame, non-inertial, pseudo-force,
effective gravity, RCF).
