# SEAT SPEC 5.3 — Conservative Forces (mech5C)

You write ONE file: `/home/z/my-project/lock-in/docs/research/pmech-ch05-wip/part-mech503.ts`
exporting `lessonMech503: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
binds you exactly as written. This brief adds only what is specific to YOUR lesson.

- `id`: `pmech-conservative-forces` · `number`: `'5.3'` · `title`: `Conservative Forces`
- `prerequisites`: `['pmech-potential-landscapes']`
- `sources`: `['ncert-class11-work-energy-power', 'openstax-up1-conservative-forces', 'jeemain-2026-work-energy-unit', 'mechanics-ch03-force-registers']`

## Teaching arc

1. The promise: seat 5.2 READ potential landscapes; this seat PROVES which forces have one.
   Conservative force, defined on first use two equivalent ways: (i) the work between two
   points is the same along ANY path (path independence); (ii) the work around any closed
   loop is zero. U = −W definition (the stored account is minus the work the force does);
   ΔU = U_B − U_A = −W_AB; only CHANGES matter — the additive constant is free.
2. **World C1** (the two-path lift — the flagship contrast): book m = 1.2 kg raised
   Δy = 1.5 m: W_grav = −18 J by the vertical lift AND −18 J along the 3-4-5 ramp (rise 1.5,
   run 2.0, hyp 2.5 — gravity never bills the sideways metres); the SAME force's friction
   twin: μ = 0.35 on the ramp bills N = 9.6 N, f = 3.36 N, W_f = −8.4 J vs ZERO on the
   vertical lift — gravity path-independent, friction path-dependent, in ONE world, ONE table.
3. **World C2** (the closed-loop zero): the up-and-back lift −18 + 18 = 0 exactly; the
   spring loop k = 250 N/m out to x = 0.1 m and back: −1.25 J out, +1.25 J back, loop 0
   exactly — the loop test demonstrated on the two canonical conservative forces.
4. **World C3** (the integral test — the 2-D machinery with NUMBERS): conservative
   F = (2xy, x²) from (0,0) to (1,2): path P = 2 J, path Q = 2 J (path-independent ✓),
   the exact-differential test dF_x/dy = 2x = dF_y/dx ✓, U = −x²y with U(B) − U(A) = −2 J
   = −W ✓; the nonconservative twin F = (2xy, 3x²): path P = 6 J, path Q = 2 J — 6 ≠ 2,
   a 4 J loop loss, dF_x/dy = 2x ≠ dF_y/dx = 6x. The test judged BOTH ways and agreed.
5. **World C4** (the spring U ladder): k = 500 N/m: U(0.12) = 3.6 J exact, F = −60 N there,
   U(0.24) = 14.4 J = 4× (the square law), the incremental stretch 0.12 → 0.24 costs 10.8 J
   — the same ½kx² family 5.1's World A3 opened; the ΔU census: gravity mgΔy, spring
   ½kΔ(x²).
6. The honest note: friction's heat is real energy, just not POSITION-BOOKKEEPABLE — it
   goes to the thermal ledger 5.4 prices and 5.6 generalizes; and the far-field gravity
   register U = −GMm/r is the gravitation chapter's — name it, do not derive it.

## Figure plan (4 body figures, all code-computed SVG, all from pinned numbers)

- Figure 1: World C1's two paths drawn to scale — the desk and shelf 1.5 m apart, the
  vertical lift route and the 3-4-5 ramp route (rise 1.5, run 2.0, hyp 2.5), both reading
  W_grav = −18 J; the friction mini-panel beside it (0 J vertical vs −8.4 J ramp).
- Figure 2: the closed-loop census — the up-and-back arrow pair (−18 then +18, net 0)
  and the spring's out-and-back (−1.25 then +1.25, net 0) as two loop diagrams with
  the zero banners.
- Figure 3: World C3's two-path grid — the (0,0) → (1,2) plane with path P (right then
  up) and path Q (up then right), the 2 J / 2 J agreement for the conservative pair and
  the 6 J / 2 J disagreement for the twin; the dF_x/dy vs dF_y/dx test box.
- Figure 4: World C4's spring ladder — the spring at 0, 0.12 and 0.24 m with U bars
  0 / 3.6 / 14.4 J (the square-law growth visible), the −60 N force arrow at 0.12 m,
  the 10.8 J incremental bracket.

## Quiz (key [0,1,1,0,3])

Five questions ON the proof: (1) the two definitions of conservative (path independence /
closed-loop zero); (2) World C1's W_grav on the ramp (−18 J, same as vertical);
(3) World C3's verdict on the twin force (nonconservative, 6 ≠ 2); (4) World C2's spring
loop total (zero); (5) World C4's U at 0.24 m (14.4 J, 4× the 0.12 value).
