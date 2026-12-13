# SEAT SPEC 3.3 — Friction's Full Dress (mech3C)

You write ONE file: `/home/z/my-project/lock-in/docs/research/pmech-ch03-wip/part-mech303.ts`
exporting `lessonMech303: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
(file anatomy, helper family `mech3C`, word floor, dollar/caret/palette laws, quiz/exercise shapes)
binds you exactly as written. This brief adds only what is specific to YOUR lesson.

- `id`: `pmech-friction-full-dress` · `number`: `'3.3'` · `title`: `Friction’s Full Dress`
- `prerequisites`: `['pmech-pulleys-wedges']`
- `sources`: `['ncert-class11-laws-of-motion', 'openstax-up1-friction', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch02-vector-spine']`

## Teaching arc

1. Open from 3.2: friction is the contact force's component ALONG the surfaces — it opposes
   RELATIVE motion (impending or actual), not motion itself. The laws: f_s ≤ μs·N with the
   self-adjusting rise, f_k = μk·N with μk < μs, both independent of contact area (the
   empirical honesty named — these are not fundamental laws).
2. **World C1** (the ladder): 8 kg, μs = 0.5, μk = 0.4: push 30 N → f = 30 (static, self-adjust);
   push 45 N → f_k = 32, a = 1.625 m/s²; push removed → decel 4 m/s². The FULL f-vs-F graph
   drawn from these numbers: the 45° static rise, the 40 N peak, the drop to 32.
3. **The angle registers**: repose tanθ = μs → 26.57°; the constant-speed slide tanθ = μk →
   21.80° (the OpenStax witness). Incline at 30° with μk = 0.4: a = 1.536 m/s², f_k = 6.928 N
   (2 kg block) — the incline FBD with the gravity split m·g·sinθ / m·g·cosθ.
4. **World C3** (the minimum-force craft): pull at angle θ above horizontal — F_min =
   μs·m·g/√(1+μs²) = 35.777 N at θ = arctan(μs) = 26.57° for the 8 kg block. The derivation
   honest: N shrinks as sinθ grows, so the optimum trades lift against pull; witness
   N = 64, μs·N = 32 = F·cosθ at the optimum.
5. **World C4** (the braking register): v = 20 m/s — μ = 0.8 stops in 25 m, μ = 0.4 in 50 m,
   μ = 0.2 in 100 m, μ = 0.1 in 200 m: d = v²/(2μg), the inverse-law table and why ABS and
   tyre compound matter. The photograph beside a late section (the orchestrator splices it):
   real braking/tyre-patch imagery as the real-world anchor — reference it in ONE sentence
   generically ("the photograph beside this paragraph catches the tyre's friction budget
   mid-stop"), no kind:'image' block from you.

## Figure plan (4 body figures, all code-computed SVG, all from pinned numbers)

- Figure 1: the friction ladder graph — applied force 0..45 N on the x-axis, friction on the y,
  static rise (f = F) to the 40 N peak, drop to the 32 N kinetic shelf, World C1's three push
  cases marked.
- Figure 2: the incline FBD at the angle of repose — the block at 26.57°, mg split into
  sin/cos components, f and N labelled, the impending-slip balance μs = tanθ banner.
- Figure 3: the minimum-force geometry — the 8 kg block, F at 26.57°, its lift component
  (16 N) lightening N to 64, the 32 N balance at the pull's 32 N horizontal part.
- Figure 4: the braking-distance curve — d vs μ sampled from the pinned table
  (25/50/100/200 m), the v²/(2μg) law named, the four test points ringed.

## Quiz (key [0,0,3,3,2])

Five questions ON the ladder: (1) what static friction does below its maximum (self-adjusts);
(2) World C1's kinetic acceleration 1.625; (3) the angle of repose for μs = 0.5 (26.57°);
(4) World C3's F_min 35.777 N; (5) the braking distance at μ = 0.1 vs μ = 0.8 (8× longer).
Every explain >= 60 chars, honest near-misses.

## Exercises (12 questions, L1..L6 × 2, all on pinned/derivable numbers; >= 2 carry solution figures)

- L1: 5 kg block, μs = 0.4, μk = 0.3: the push ladder 15 N / 25 N (static 15; kinetic 15,
  a = 1); N = 50 N register.
- L2: World C1's third act — from 45 N push released mid-slide, time to stop from 1.625 m/s²
  boost... derive: velocity at release, then decel 4 m/s²; and the f-vs-F reading at 40.5 N.
- L3: incline slide — 4 kg at 30°, μk = 0.3: a = 10(0.5 − 0.2598) = 2.402 m/s²; f_k = 10.392 N;
  the constant-speed angle for μk = 0.3 (16.70°).
- L4: minimum force — 10 kg, μs = 0.6: F_min = 60/√1.36 ≈ 51.45 N at 30.96°; the N trade table.
- L5: braking — 30 m/s on μ = 0.7 (d = 64.29 m); the μ = 0.35 comparison (128.57 m); ABS honesty.
- L6: the two-angle craft — prove the optimum tanθ = μs by differentiating F·cosθ − μs(mg −
  F·sinθ) = 0 in F; then compute F_min for μs = 0.5, m = 8 kg (35.777 N) and the flat-push
  comparison (40 N) — the 10.6% saving.
- Solution figures: (a) the L3 incline FBD with the split components; (b) the L6 optimum
  geometry with the N-shrink diagram.

## Voice

Rich narrative prose, every section >= 150 words, headings carry the arc: the contact force's
tangential face / the self-adjusting static ladder / the peak and the drop / angles of repose
and slide / the angled pull's optimum / the braking budget. Word floor 6,000; define every term
on first use (static, kinetic, impending motion, angle of repose, coefficient).
