# SEAT SPEC 3.R — The Force Registers (mech3R)

You write ONE file: `/home/z/my-project/lock-in/docs/research/pmech-ch03-wip/part-mech30R.ts`
exporting `lessonMech30R: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
(file anatomy, helper family `mech3R`, word floor, dollar/caret/palette laws, quiz/exercise shapes)
binds you exactly as written. This brief adds only what is specific to YOUR lesson.

- `id`: `pmech-the-force-register` · `number`: `'3.R'` · `title`: `The Force Registers`
- `prerequisites`: `['pmech-multi-surface-friction']`
- `sources`: `['ncert-class11-laws-of-motion', 'openstax-up1-newtons-laws-applications', 'libretexts-friction', 'mechanics-ch02-vector-spine']`

## Teaching arc (the 2.R pattern: the chapter re-read as registers)

1. Open as the unit review: the chapter's whole craft laid out as TABLES of registers — the
   constraint ladder, the pulley/wedge ladder, the friction ladder, the banking ladder, the
   contact ladder, the multi-surface ladder — every row re-witnessed against the pinned worlds,
   every formula DERIVED once more in one line.
2. Table 1 — the constraint ladder: string law (x + y = L → |a| pair), World A1's a = 6/T = 24,
   World A2's 0.625/11.25, Lami's quotient 34.64 with the three angles.
3. Table 2 — the machine ladder: Atwood a/T formulas + World B1 (2.5/37.5); movable-pulley MA
   + World B2 (40 ideal / 44 live / 2× rope law); wedge balance + World B3 (F = 20√3, 10 = 10);
   the composite World B4 (3.307/20.078).
4. Table 3 — the friction ladder: f_s ≤ μsN / f_k = μkN / World C1's 40-peak-32-shelf /
   repose 26.57° and slide 21.80° / F_min 35.777 at 26.57° / braking 25·50·100·200 m.
5. Table 4 — the banking ladder: v₀ = √(rg·tanθ) + World D1's 20; v_max/v_min = 20√3 and
   20/√3 with tan(θ±λ) = 3 and 1/3; skid √(μrg) = 17.32; lean tanθ = v²/rg = 0.2; parked-car
   tanθ ≤ μ (fails 1 > 0.5).
6. Table 5 — the contact + multi-surface ladder: N = m₂F/M = 36 (three worlds); the differential
   rule; World F1's ceilings 8/12.5, threshold 32.5, split 3 vs 9.667; wall doubling 40 → 20;
   the yank ceiling 4.
7. **The killed-misreads section** (the 2.R pattern): friction opposes RELATIVE motion, not
   motion (the yank and the train-box witnesses); N ≠ mg on inclines and banks; T uniform only
   for a massless string over a frictionless pulley; the contact force distributes by mass
   fraction regardless of friction or incline; Lami needs THREE CONCURRENT forces in equilibrium
   (not four, not non-concurrent); the parked-car condition is tanθ ≤ μs, not tanθ ≥ μs; banking
   v_min is a real bound when θ > λ (zero only when θ ≤ λ).
8. The carry-forward: ch.4 takes circular motion into the rotating frame where the banked turn
   reappears as a pseudo-force balance; ch.5 takes work-energy as the shortcut past these FBDs.

## Figure plan (3 body figures, all code-computed SVG, all from pinned numbers)

- Figure 1: the chapter map — the seven seats as a register web (constraints → machines →
  friction → banking → systems), each node carrying its pinned world's headline number.
- Figure 2: the friction-vs-banking decision board — flat / frictionless bank / banked-with-
  friction / parked, the four speed registers as a ladder (11.547 · 17.32 · 20 · 34.641).
- Figure 3: the killed-misreads board — six claim/verdict rows as a drawn table-graphic with
  the honest witness icons.

## Quiz (key [0,2,3,3,0])

Five questions ON the registers: (1) World A1's T route pairing; (2) the mass-fraction law's
independence claim; (3) World D1's three-speed ladder order; (4) the misread friction opposes
motion — killed by which witness (the yank); (5) the carry-forward register ch.4 opens.
Every explain >= 60 chars, honest near-misses.

## Exercises (12 questions, L1..L6 × 2 — the review ladder re-witnessing ALL worlds)

- L1: World A1 + B1 mixed recompute (6/24 and 2.5/37.5 from the formulas in one line each).
- L2: the Lami lamp with α = 70°, β = 20°, W = 40 (T_left = 40·cos20°/sin90° = 37.58,
  T_right = 40·cos70° = 13.68); components check.
- L3: World C1's full push ladder (15/30/45/60 N honest states); the 40.5 N boundary.
- L4: World D1's band at μ = 0.25 (tanλ = 0.25: v_max = √(400·(1.25/0.75)) = 25.82,
  v_min = √(400·(0.75/1.25)) = 15.49); the band narrows as μ falls — argued.
- L5: World E1 + F1 composite recompute; the mass-fraction law vs the stack threshold in one
  paragraph (both are distribution laws — one for pushes, one for ceilings).
- L6: the synthesis problem — World B4's rig re-solved with μ = 0.3 (a = (30 − 10 − 5.196)/5 =
  2.961, T = 3·7.039 = 21.12); then the same rig read in the accelerating frame honestly argued
  (the ch.4 preview).
- Solution figures: (a) the L2 triangle; (b) the L6 composite FBD pair.

## Voice

Rich narrative prose, every section >= 150 words — the tables carry the numbers but the prose
carries the WHY (the 2.R register: "the table is the skeleton; the paragraphs are the muscle").
Headings carry the arc: the chapter as registers / each ladder / the killed misreads / the
carry-forward. Word floor 6,000; >= 7 teaching tables welcome (the 2.R precedent).
