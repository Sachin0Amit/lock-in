# SEAT SPEC 3.2 — Pulleys and Wedges (mech3B)

You write ONE file: `/home/z/my-project/lock-in/docs/research/pmech-ch03-wip/part-mech302.ts`
exporting `lessonMech302: Lesson`. Read `SPEC_CORE.md` beside this brief FIRST — every law there
(file anatomy, helper family `mech3B`, word floor, dollar/caret/palette laws, quiz/exercise shapes)
binds you exactly as written. This brief adds only what is specific to YOUR lesson.

- `id`: `pmech-pulleys-wedges` · `number`: `'3.2'` · `title`: `Pulleys and Wedges`
- `prerequisites`: `['pmech-constraint-relations']`
- `sources`: `['ncert-class11-laws-of-motion', 'openstax-up1-newtons-laws-applications', 'jeemain-2026-laws-of-motion-unit', 'mechanics-ch02-vector-spine']`

## Teaching arc

1. Open from 3.1: the constraint laws are in hand; now the two machines that dominate the
   competitive register — the pulley family (Atwood, movable, compound) and the wedge family
   (the sliding block, the held block). Each gets its FBD protocol and its pinned world.
2. **World B1** (the Atwood machine): 3 kg and 5 kg over one pulley — a = 20/8 = 2.5 m/s²,
   T = 37.5 N. Derive a = (m₂−m₁)g/(m₁+m₂) and T = 2m₁m₂g/(m₁+m₂) FROM the two FBDs, not quoted.
   The honest note: the same T on both sides (massless string, frictionless pulley) — the
   assumption named, its failure mode named (massive ropes, real bearings).
3. **World B2** (the movable pulley): load 60 N + pulley weight 20 N carried by TWO rope
   segments — ideal effort 40 N; the mechanical-advantage law (force halves, rope length doubles);
   the rope-length constraint read as a_cache = 2·a_load; at F = 44 N the load lifts at
   a_load = 1 m/s² while the free end runs at 2 m/s².
4. **World B3** (the wedge balance): 2 kg block on a smooth 30° wedge of total mass 6 kg, pushed
   by horizontal F so the block stays put on the slope: F = 6·10·tan30° = 20√3 ≈ 34.64 N,
   a = 5.7735 m/s²; the block-frame check: pseudo-force component m·a·cos30° = 10 N exactly
   cancels m·g·sin30° = 10 N (the wedge-frame reading previewed honestly for ch.4).
5. **World B4** (the capstone composite): 2 kg on a 30° incline with μ = 0.2, string over the
   top pulley to a hanging 3 kg: f = 3.464 N, a = 3.307 m/s², T = 20.078 N — both routes agree.
   The full ladder: FBDs, constraint, friction law, Newton routes, cross-check.

## Figure plan (4 body figures, all code-computed SVG, all from pinned numbers)

- Figure 1: the Atwood machine — pulley, both masses, both FBDs, a = 2.5 / T = 37.5 marked.
- Figure 2: the movable-pulley register — the two rope segments, the 40 N ideal effort, the
  rope-length doubling (load 1 m ↔ free end 2 m), the 44 N live case.
- Figure 3: World B3's wedge — the true-30° slope, F horizontal, the balance components
  (10 = 10) drawn as resolved arrows, N = 23.09 N marked.
- Figure 4: World B4's composite — incline, pulley, friction arrow 3.464 N, the two FBDs and
  the cross-checked a/T ladder.

## Quiz (key [0,0,2,2,3])

Five questions ON the machines: (1) Atwood a-formula source (the FBD pair, not memory);
(2) World B1's T; (3) the movable pulley's rope-length law; (4) World B2's ideal effort 40 N;
(5) World B3's F 20√3. Every explain >= 60 chars, honest near-miss distractors
(e.g. 30 N — the load alone — for the 40 N ideal effort).

## Exercises (12 questions, L1..L6 × 2, all on pinned/derivable numbers; >= 2 carry solution figures)

- L1: Atwood 2 kg / 3 kg (a = 2, T = 24); the equal-T check both routes.
- L2: Atwood equal masses (a = 0, T = mg — the balance case); World B2 effort at pulley 10 N.
- L3: movable pulley live — F = 50 N on load+pulley 80 N (a_load = (100−80)/8 = 2.5,
  a_free = 5); MA-2 register.
- L4: World B3 variant — θ = 45°, total 5 kg (F = 5·10·tan45° = 50 N, a = 10 m/s²).
- L5: World B4 with μ = 0 (a = (30−10)/5 = 4, T = 3·6 = 18); the friction's toll named
  (3.307 vs 4.0).
- L6: the compound machine — one fixed + one movable pulley with the 60 N load, 20 N pulley,
  and 20% friction loss in the fixed pulley: honest effort 40 N → 48 N effective, MA 80/48
  ≈ 1.667; derive from the FBD ladder.
- Solution figures: (a) the L4 wedge FBD at 45°; (b) the L6 compound-pulley rope map.

## Voice

Rich narrative prose, every section >= 150 words, headings carry the arc: the pulley as a
constraint machine / the Atwood pair / movable pulleys and the doubling law / the wedge that
holds its block / the composite that uses every register at once. Word floor 6,000; define
every term on first use (Atwood machine, mechanical advantage, pseudo-force, compound).
