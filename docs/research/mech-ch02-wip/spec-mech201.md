# SEAT SPEC 2.1 — The Projectile Composite (mech2A)

You write ONE file: `/home/z/my-project/lock-in/docs/research/mech-ch02-wip/part-mech201.ts`
exporting `lessonMech201: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
(file anatomy, helper family `mech2A`, word floor, dollar/caret/palette laws, quiz/exercise shapes)
binds you exactly as written. This brief adds only what is specific to YOUR lesson.

- `id`: `pmech-projectile-composite` · `number`: `'2.1'` · `title`: `The Projectile Composite`
- `prerequisites`: `['pmech-deriving-the-equations']`
- `sources`: `['ncert-class11-motion-in-a-plane', 'openstax-up1-motion-two-dimensions', 'jeemain-2026-kinematics-unit', 'mechanics-ch01-calculus-spine']`

## Teaching arc (the composite idea carried by World P and World H)

1. Open from ch.1: one dimension is behind; the plane asks one question — what survives when
   motion happens in two directions at once? Galileo's answer: the two motions DO NOT TALK.
   The composite principle: horizontal and vertical motions run independently, sharing only time.
2. The independence principle stated honestly: gravity points straight down, so it can only
   touch the vertical component; no horizontal force means constant u_x (with the honest
   air-resistance disclaimer of the whole idealised register).
3. **World P** (the recurring worked world of the chapter): u = 20 m/s at 30° above horizontal,
   g = 10 m/s² — resolve u_x = 10√3 ≈ 17.32 m/s, u_y = 10 m/s; then the whole ladder:
   t_max = 1 s, H = 5 m, T = 2 s, R = 20√3 ≈ 34.64 m, impact at speed 20 m/s and −30°.
   Give the ladder its honesty note: g = 10 keeps the arithmetic transparent; the real 9.8
   rescales every g-quotient (name it, do not hide it).
4. **The horizontal launch folded in (World H)**: the special case u_y = 0 — cliff h = 45 m,
   u = 12 m/s: T = √(2h/g) = 3 s, x = 36 m, impact speed √1044 ≈ 32.31 m/s at 68.20° below
   horizontal; trajectory y = −x²/28.8. Name the fold: 'Horizontal Projectile' from the chapter
   pool lives HERE as the special launch, not as its own seat.
5. **The parameter ladder folded in**: time of flight T = 2u sinθ/g, max height
   H = u²sin²θ/(2g), range R = u²sin2θ/g — each derived FROM the composite (not quoted),
   each checked against World P. Name the fold: 'Calculation of Various Parameters in
   Projectile Motion' lives HERE as the ladder. R_max = u²/g at 45°; the 45° result stated
   and witnessed in World C (R(30°) = R(60°) = 20√3).
6. Mid-flight sampling: at t = 0.5 s the body sits at (8.66, 3.75) moving at √325 ≈ 18.03 m/s —
   the velocity VECTOR shrinks toward the apex and regrows symmetrically; the x-component never
   blinks. This is the composite made visible.
7. The photograph beside a late section (the orchestrator splices it): long-exposure water-arc
   imagery as the real-world anchor — reference it in ONE sentence of prose generically
   ("the photograph beside this paragraph catches the same parabola in mid-air") — no kind:'image'
   block from you.

## Figure plan (4 body figures, all code-computed SVG, all from pinned numbers)

- Figure 1: the composite split — one projectile, two stacked registers: horizontal strip
  (u_x arrows equal length at t = 0, 1, 2) above vertical strip (u_y arrows shrinking 10 → 5 → 0
  → −5 → −10), time ticks aligned; caption names the independence principle.
- Figure 2: the World P trajectory — parabola plotted point-by-point from x = 0 to 34.64
  (y = 0.5774x − x²/60; sample every 2 m honestly), apex marked (17.32, 5), landing marked
  (34.64, 0), velocity vectors drawn at t = 0, 0.5, 1, 1.5, 2 at their true angles
  (30°, 16.99°... compute: atan2(u_y − gt, u_x)), the x-components all equal length.
- Figure 3: World H cliff diagram — 45 m cliff drawn to scale, launch arrow 12 m/s horizontal,
  landing point 36 m out, impact vector at 68.20° below horizontal with its 12/30 components,
  the parabolic arc y = −x²/28.8 sampled honestly.
- Figure 4: the R(θ) curve for u = 20 — R = 40 sin2θ sampled every 5°, peak 40 m at 45° marked,
  the 30°/60° pair ringed at 34.64 m each (World C's equal-range witness).

## Quiz (key [0,0,0,1,3] — the five answers in order are options 0,0,0,1,3)

Five questions ON the composite: (1) which component does gravity touch; (2) World P t_max;
(3) World P range 20√3; (4) World H flight time 3 s; (5) which angle maximises R on flat ground.
Every explain >= 60 chars, every wrong option a tempting honest near-miss (e.g. 40 m — the R_max
of the SAME speed — as a distractor for the 30° range).

## Exercises (12 questions, L1..L6 × 2, all on pinned/derivable numbers; >= 2 carry solution figures)

- L1: resolve 20 m/s at 60° (u_x = 10, u_y = 10√3 ≈ 17.32); World P T from the ladder.
- L2: World H x when h = 20 m, u = 10 (T = 2 s, x = 20 m); World P H check.
- L3: R for u = 15 at 45° (22.5 m at g = 10); complementary witness R(30°) = R(60°) for u = 15.
- L4: impact state of World P at t = 1.5 (position (25.98, 1.25), v = (17.32, −5), speed √325);
  World H impact angle.
- L5: a ball kicked 25 m/s at 37° — T, H, R honest at g = 10 (sin37° = 3/5, cos37° = 4/5:
  T = 3 s, H = 11.25 m, R = 60 m — the 3-4-5 kick); compare R against R_max = 62.5 m.
- L6: two launches of the same speed at complementary angles — prove equal ranges from the
  sin2θ identity, then compute the shared R for u = 10 (8.66 m) and the H-pair (1.25 m vs 11.25 m).
- Solution figures: (a) the 3-4-5 kick velocity triangle + parabola with T/H/R marked (L5);
  (b) the complementary-angle overlay for L6 (two parabolas sharing the same R, different apexes).

## Voice

Rich narrative prose (mechanics ch.1 register), every section >= 150 words, headings carry the
arc: the plane as new territory / the independence principle / World P's ladder / the horizontal
launch / the parameter formulas earned / sampling mid-flight / the photograph's parabola. Word
floor 6,000 — write full paragraphs, not bullets; define every term on first use (component,
resolution, time of flight, apex).
