# SEAT SPEC 4.3 — Vertical Circles (mech4C)

You write ONE file: `/home/z/my-project/lock-in/docs/research/pmech-ch04-wip/part-mech403.ts`
exporting `lessonMech403: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
binds you exactly as written. This brief adds only what is specific to YOUR lesson. This seat
carries THREE folded pool titles — the whole vertical-circle condition census.

- `id`: `pmech-vertical-circles` · `number`: `'4.3'` · `title`: `Vertical Circles`
- `prerequisites`: `['pmech-tangential-radial-acceleration']`
- `sources`: `['ncert-class11-laws-of-motion', 'openstax-up1-circular-motion', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch03-force-registers']`

## Teaching arc

1. Turn the ledger vertical: gravity now rides IN the circle, so the radial provider changes
   around the loop — tension at the bottom must BOTH hold the weight AND turn the velocity;
   at the top the weight HELPS. Name the folds: the pool's 'Condition for Oscillation: The
   Speed Becomes Zero Before Tension', 'Condition for Leaving the Circle: Tension Becomes Zero
   Before Speed', and 'Condition for Looping the Loop in Some Other Cases' ALL live HERE as
   one census — the v_b² ledger read against 2gr and 5gr.
2. **World C1** (the bucket): r = 0.5 m: v_top_min = √(gr) = 2.236068 m/s (T_top = 0 — the
   weight alone turns the velocity); the loop-verge bottom speed √(5gr) = 5 m/s exactly;
   T_bottom = 6mg (60 N for 1 kg) — the famous 6× read honestly (mg + mv_b²/r).
3. **World C2** (the wall of death): r = 4 m, μ = 0.4: the wall's normal IS the inward ledger
   (N = mv²/r); friction (ceiling μN) holds the weight: v_min = √(gr/μ) = 10 m/s exactly;
   at v = 12: N = 36m, friction ceiling 14.4m ≥ 10m with margin. The rotor's cousin named for 4.4.
4. **World C3** (the three-regime census, string bob r = 0.9 m — the seat's heart):
   with φ the string's angle from the DOWNWARD vertical, height h = r(1 − cosφ), the radial
   equation T = mv²/r + mg cosφ (T = 0 is slack), and energy v² = v_b² − 2gr(1 − cosφ):
   - OSCILLATES (speed dies before tension): v_b = 4 m/s (v_b² = 16 < 2gr = 18): stops at
     cosφ_stop = 1 − 16/18 = 1/9, φ_stop = 83.620630°, tension at the stop 1.111111 N > 0 —
     taut, stalled, ready to swing back.
   - LEAVES THE CIRCLE (tension dies before speed): v_b = 6 m/s (18 < 36 < 45): T = 0 where
     cosφ = (2 − v_b²/gr)/3 = −2/3, φ_leave = 131.810315°, leave speed v² = 6 (2.449490 m/s)
     on BOTH routes (radial and energy) — then projectile flight.
   - LOOPS THE LOOP: v_b = 7 m/s (49 ≥ 5gr = 45): v_top² = 13 ≥ 9, T_top = 4.444444 N > 0.
5. **World C4** (the rigid rod — the "other cases" of the third fold): the rod can PUSH, so
   slack is impossible: the loop threshold drops to v_b = √(4gr) = 6 m/s — the SAME launch 6
   that left the string LOOPS on the rod; at the top v_top = 0 and the rod carries T = −mg
   (compression, the spoke holds the bob up); a bead threaded on the wire can never leave.
6. **World C5** (the pilot's loop): r = 200 m: verge top √(gr) = 44.721360 m/s (161.0 km/h,
   seat force zero — weightlessness priced); the same loop's verge bottom √(5gr) = 100 m/s
   exactly with seat push 6mg.
7. The photograph beside the vertical-loop section: reference it generically ("the photograph")
   — the orchestrator splices the raster.

## Figure plan (4 body figures, all code-computed SVG, all from pinned numbers)

- Figure 1: World C1 — the bucket's full loop drawn to scale: top and bottom positions with
  both FBDs (top: T + mg inward, both down; bottom: T up, mg down, T − mg = mv²/r), the
  2.236068 / 5 / 60 N register marked.
- Figure 2: World C3's regime ladder — the circle with the three launch speeds on one diagram:
  the 4 m/s swing stopping at φ = 83.62° (cos = 1/9), the 6 m/s departure at φ = 131.81°
  (cos = −2/3) with the projectile leg dashed, the 7 m/s full loop; the 2gr/5gr boundaries bannered.
- Figure 3: World C2 — the wall of death cross-section: rider on the drum wall, N inward,
  friction up, weight down, the 10 m/s threshold ledger.
- Figure 4: World C4 — the string vs rod census side by side: the same r = 0.9 circle twice,
  the string's 6 m/s departure leg vs the rod's 6 m/s full loop with the compression arrow
  at the top; the √(2gr)/√(4gr)/√(5gr) boundary table beside it.

## Quiz (key [0,1,0,1,2])

Five questions ON the census: (1) World C1's top minimum (√(gr) ≈ 2.24); (2) World C1's bottom
tension at the verge (6mg); (3) the regime of a v_b² = 16 launch on r = 0.9 (oscillates —
v_b² < 2gr); (4) World C4's rod threshold (√(4gr) = 6); (5) what zero seat force at the loop's
top means (weight alone provides mv²/r). Every explain >= 60 chars, honest near-misses.

## Exercises (12 questions, L1..L6 × 2, all on pinned/derivable numbers; >= 2 carry solution figures)

- L1: World C1 reverse — T_top when v_top = 4 (32 − 10 = 22 N per kg... compute: m(16/0.5 − 10)
  = 22 N for 1 kg); the tension ratio T_bottom/T_top at fixed v both positions.
- L2: World C2 with μ = 0.5 (v_min = √80 = 8.944272); the margin at v = 10 there (friction
  16m ≥ 10m).
- L3: the regime census on r = 1.6 m (gr = 16, 2gr = 32, 5gr = 80): classify v_b = 5 (25 < 32,
  oscillates — stops at cosφ = 1 − 25/32 = 7/32), v_b = 7 (49 ∈ (32, 80), leaves at
  cosφ = (2 − 49/16)/3 = −1/48, v² = 16/48 = 1/3), v_b = 9 (81 ≥ 80, loops, v_top² = 17).
- L4: World C3's departing bob — projectile from the 131.81° point: the leave speed 2.449490
  at 60° below... compute the initial velocity components honestly (the position
  (r sinφ, −r cosφ)-frame) and where it strikes the circle's vertical diameter line — keep the
  geometry honest and bounded (the radial line the bob leaves along).
- L5: World C5's pilot — the apparent weight at the bottom at v = 90 m/s (m(10 + 8100/200) =
  50.5mg for the 5× ledger); the g-force census.
- L6: derive the regime boundaries FROM the radial equation + energy (the two algebra routes
  to cosφ_stop and cosφ_leave), and prove the rod's √(4gr) from v_top = 0 energy.
- Solution figures: (a) the L3 regime ladder for r = 1.6; (b) the L6 boundary derivation
  diagram with the two algebra routes marked.

## Voice

Rich narrative prose (mechanics ch.1-3 register), every section >= 150 words, headings carry
the arc: gravity joins the circle / World C1's bucket / World C2's wall / the three-regime
census (the folds named) / World C4's rod and bead / World C5's pilot. Word floor 6,000 —
full paragraphs; define every term on first use (verge, slack, regime, compression).
