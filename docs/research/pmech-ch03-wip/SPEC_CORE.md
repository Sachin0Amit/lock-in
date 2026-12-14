# SPEC_CORE — MECHANICS ch.3 'Newton's Laws in Full' (PHYSICS RUN 17)

Self-contained contract for every seat. You write ONE file:
`/home/z/my-project/lock-in/docs/research/pmech-ch03-wip/part-mech3NN.ts`.
The orchestrator owns harnesses, assembly, verification, book swap, gates, rasters.

## The trim (banked at the open per the pointer — 8-title pool → 7 seats)

1. 3.1 Constraint Relations — `pmech-constraint-relations` (folds IN
   'Lami's Theorem' as the three-force equilibrium register — the pointer's
   named fold)
2. 3.2 Pulleys and Wedges — `pmech-pulleys-wedges`
3. 3.3 Friction's Full Dress — `pmech-friction-full-dress` (the angle of
   repose rides the friction ladder)
4. 3.4 Banking and Turning — `pmech-banking-turning`
5. 3.5 Two Blocks in Contact Moving on an Inclined Plane — `pmech-two-blocks-incline`
6. 3.6 Friction Acting on Multiple Surfaces — `pmech-multi-surface-friction`
7. 3.R The Force Registers — `pmech-the-force-register` (unit review)

'Constraints on a Rod Having Combined Translational and Rotational Motion'
folds OUT to the rotational-dynamics chapter (ch.7) where it honestly lives —
the trim says so (already banked in book.ts).

## File anatomy (exact)

```ts
import type { Lesson } from '../../../src/data/library/types'

const <FAM>C = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const <FAM>F = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const <FAM>Svg = (w, h, label, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${...body}</svg>`
const <FAM>Txt = (x, y, s, size=13, color, anchor='middle', weight='600') => `<text${color==='#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x=... font-family=... fill=... >${s}</text>`
const <FAM>Line / <FAM>Box / <FAM>Circle / <FAM>Arrow (arrow = line + head dot)

export const lessonMech3NN: Lesson = { id, number, title, concepts, objectives, prerequisites, sources, blocks: [...] }
```

- Seat helper families (prefix EVERY const with your family letters — the assembler
  asserts zero duplicate consts across the seven parts):
  - 3.1 → `mech3A` · 3.2 → `mech3B` · 3.3 → `mech3C` · 3.4 → `mech3D` ·
    3.5 → `mech3E` · 3.6 → `mech3F` · 3.R → `mech3R`
  (palette const `mech3AC`, font `mech3AF`, fns `mech3ASvg/Txt/Line/Box/Circle/Arrow` for 3.1, etc.)
- Type the helper fns concretely (strings: string | string[]) like ch.1/ch.2 —
  the file must pass `tsc --noEmit`.
- Raster rule for seats 3.3 and 3.4: ONE image block each is ALREADY provided by the
  orchestrator — do NOT write `kind: 'image'` blocks yourself; the orchestrator splices them in
  (you may reference "the photograph beside this section" in prose — say "the photograph" generically,
  the orchestrator's caption will name it).

## Lesson object law

- `id` (seat brief gives it), `number` ('3.1'...'3.R'), `title` exact per brief.
- `concepts`: 5–8 short chips. `objectives`: 4–6 sentences with pinned numbers inside.
- `prerequisites`: seat brief gives the exact id. `sources`: seat brief's exact array.
- `blocks`: narrative prose. Kinds: `heading` (text), `para` (text), `list` (ordered?, items),
  `figure` (caption + svg), `table` (caption, head, rows), `quiz`, `exercises`.

## The laws (absolute — the harness scans all of them)

1. **Word floor >= 6,000** per lesson (countLessonWords over all block text).
2. **Dollar law**: every `$` in prose pairs into `$...$` KaTeX spans (odd count = fail);
   ZERO `$` inside any svg string. Formula-heavy display math goes in `$...$`.
3. **Caret law (amendment 15)**: NO `^` anywhere in plain text (SVG labels, captions,
   quiz, tables, objectives). Powers are Unicode superscripts (m s⁻², 10⁻³, v², u²,
   tan²θ, R²). Never write `m/s2` (use m/s²). Angles in SVG labels: write "30°" or
   "theta = 30°". Exponents Unicode cannot express go inside `$...$` KaTeX only.
4. **Palette law**: ONLY the 11 slate hexes above. No other `#rrggbb` anywhere.
5. **No placeholders**: TODO/FIXME/XXX/undefined/NaN/【 anywhere = fail.
6. **Figures**: >= 3 body `figure` blocks (3.1–3.4: >= 4) — precise code-computed
   SVG in the design system, referenced by the surrounding prose ("Figure 1 ..."),
   each with teaching caption; every svg has `role="img"` + `aria-label`.
   Force arrows drawn at honest angles from the pinned worlds; inclines drawn to
   scale (30° looks like 30°); free-body diagrams show EVERY force on the body
   with labels; banking cross-sections show the true slope.
7. **Quiz**: one `quiz` block, 5 items, each 4 options, answer per brief's key,
   every explain >= 60 chars. Keys are banked library-wide — DO NOT deviate.
8. **Exercises**: one `exercises` block, `sets` at levels L1..L6 (six sets), 12 questions
   total (2 per set), each question: `q`, `solution` >= 3 steps (strings), `answer` string.
   >= 2 questions across the sets carry `figures` (solution SVGs, same palette + role=img
   + no-$ + no-caret laws; caption accurate; figure referenced by the solution steps).
9. **Voice**: match foundation-physics and mechanics ch.1/ch.2 — rich narrative prose,
   honest registers, terms defined on first use, no bullet-only sections, every number
   from the pin register below. g = 10 m/s² in this chapter's worlds (an honesty note in
   3.1 names the choice and the real 9.8 value).
10. **No raw book text**: NCERT keph104 and OpenStax inform structure; every sentence is
    ours. Study-never-reproduce: no NCERT example is copied — the cyclist/box numbers used
    in THIS chapter are the pinned Worlds below, never the book's own example values.

## Chapter ladder (seat 3.1 lists it in its opening `list` block)

1. Constraint Relations — `pmech-constraint-relations`
2. Pulleys and Wedges — `pmech-pulleys-wedges`
3. Friction's Full Dress — `pmech-friction-full-dress`
4. Banking and Turning — `pmech-banking-turning`
5. Two Blocks in Contact Moving on an Inclined Plane — `pmech-two-blocks-incline`
6. Friction Acting on Multiple Surfaces — `pmech-multi-surface-friction`
7. The Force Registers — `pmech-the-force-register`

## CORRECTION (RUN 18, the orchestrator — read before using the F1 register)

The World F1 register below (a = 0.5 at F = 15; slip threshold F = 32.5 via the floor's STATIC
ceiling 12.5) is the RUN 17 banked pin — and it is PHYSICALLY WRONG: while the stack moves, the
sliding floor pays its KINETIC rate (10 N), never the static ceiling (the banked F = 45 split
state itself used kinetic 10). The shipped chapter uses the HONEST kinetic-floor model:
breakaway 12.5 N static (the gate) / 10 N kinetic while sliding (the toll) / slip threshold
F = M·g·(μs_AB + μk_floor) = 30 N; at F = 15 the ride is a = 1.0 with A needing 2 N of 8.
The yank register likewise: knife-edge F = 20 (together at a = 4.0, margin zero), split at
F = 24 with a_B = 5 against a_A = 4. The seat harness ENGINE sections here assert the old
model and stay untouched (banked artifacts; their checks are file-independent and green);
pin_check_mech3.py is banked at 68cdc8c8 — do NOT re-run or re-pin. 3.6's register table in
part-mech306.ts is the shipped ground truth. The 32.5 misread survives ONLY as a teaching
distractor (quiz + figures), never as an answer.

## Pinned number register (pin_check_mech3.py 78/78 ALL GREEN — engine-checked)

- **World A1 (3.1, table-edge)**: m1 = 4 kg smooth table, m2 = 6 kg hanging:
  a = 60/10 = 6 m/s²; T = 24 N (both routes: m1·a = 24; m2·g − m2·a = 24);
  string-length law x + y = L → |a1| = |a2|; paired displacement 3 m ↔ 3 m.
- **World A2 (3.1, incline-pulley)**: 2 kg on smooth 30° incline, 1.2 kg hanging:
  a = (12 − 10)/3.2 = 0.625 m/s²; T = 11.25 N (hanging route m2(g−a); incline route
  T − 10 = 1.25); boundary: hanging 1.0 kg balances exactly (a = 0, m·g·sin30° = 10 N).
- **Lami's register (3.1 fold-in)**: lamp W = 20√3 ≈ 34.64 N, wires at 60° (left) /
  30° (right): T_left = (√3/2)W = 30 N, T_right = W/2 = 10√3 ≈ 17.32 N;
  Lami's law witnessed: T1/sin120° = T2/sin150° = W/sin90° (all = 34.64);
  horizontal balance T_left·cos60° = T_right·cos30°; vertical: sum of sines = W.
- **World B1 (3.2, Atwood)**: 3 kg / 5 kg: a = 20/8 = 2.5 m/s²; T = 37.5 N
  (T − 30 = 7.5; 50 − T = 12.5).
- **World B2 (3.2, movable pulley)**: load 60 N + pulley 20 N: ideal effort 40 N;
  at F = 44 N: a_load = (88 − 80)/8 = 1 m/s²; rope law a_free = 2·a_load = 2 m/s².
- **World B3 (3.2, wedge balance)**: 2 kg block on smooth 30° wedge, total 6 kg:
  F = 6·10·tan30° = 20√3 ≈ 34.64 N; a = g·tan30° = 10/√3 ≈ 5.7735 m/s²;
  balance: m·a·cos30° = m·g·sin30° (10 = 10); N = m·g·cos30° + m·a·sin30° = 23.09 N.
- **World B4 (3.2 capstone, incline-pulley with friction)**: 2 kg on 30° incline
  μ = 0.2, hanging 3 kg: f = 3.464 N; a = (30 − 10 − 3.464)/5 = 3.307 m/s²;
  T = 20.078 N (incline route T − 10 − 3.464 = 6.614 = 2·3.307 ✓).
- **World C1 (3.3, the ladder)**: 8 kg, μs = 0.5, μk = 0.4: N = 80 N;
  f_s,max = 40 N; push 30 N → static f = 30 N, stays; push 45 N → slips:
  f_k = 32 N, a = 13/8 = 1.625 m/s²; push removed → decel 4 m/s².
- **Angle registers (3.3)**: repose tanθ = μs → 26.57°; constant-speed angle
  tanθ = μk → 21.80°; incline at 30° μk = 0.4: a = 10(0.5 − 0.3464) = 1.536 m/s²,
  f_k (2 kg) = 6.928 N.
- **World C3 (3.3, minimum force)**: F_min = μs·m·g/√(1+μs²) = 40/√1.25 = 35.777 N
  at θ = arctan(μs) = 26.57°; witness N = 80 − 16 = 64, μs·N = 32 = F·cosθ.
- **World C4 (3.3, braking)**: v = 20 m/s: μ = 0.8 → a = 8, d = 25 m;
  μ = 0.4 → 50 m; μ = 0.2 → 100 m; μ = 0.1 → 200 m (d = v²/(2μg), the 1/μ law).
- **World D1 (3.4, the 45° bank)**: r = 40 m, μ = 0.5, λ = 26.565°:
  v₀ = √(r·g·tanθ) = 20 m/s; tan(θ+λ) = 3 → v_max = √1200 = 20√3 ≈ 34.641 m/s;
  tan(θ−λ) = 1/3 → v_min = √(400/3) = 20/√3 ≈ 11.547 m/s;
  parked-car condition: tan45° = 1 > μ = 0.5 → cannot park frictionless-braked.
- **World D2 (3.4, skid + lean)**: flat r = 50 m μ = 0.6: v_skid = √300 = 10√3 ≈ 17.321 m/s;
  cyclist v = 6, r = 18: tanθ = 36/180 = 0.2 → lean 11.31°.
- **World E1 (3.5, frictionless)**: 2 kg upper + 3 kg lower on 30° incline, F = 60 N
  up-slope: a = (60 − 25)/5 = 7 m/s²; N = 36 N both routes (lower: 15 + 21;
  upper: 60 − 10 − 14); mass-fraction law N = m₂F/M = 36; flat-ground witness
  (θ = 0): a = 12, N = 36 — the SAME contact force.
- **World E2 (3.5, μ = 0.25 both)**: f1 = 4.330 N, f2 = 6.495 N;
  a = (60 − 25 − 4.330 − 6.495)/5 = 4.835 m/s²; N = 3(4.835 + 5 + 2.165) = 36 N again
  (the law survives friction exactly: N = m₂F/M).
- **World E3 (3.5, released)**: no push, frictionless: a = g·sin30° = 5 m/s² each,
  contact N = 0 (they fall together — contact needs a push or a differential).
- **World E4 (3.5, differential friction)**: upper μ1 = 0.1, lower μ2 = 0.5, released:
  free-a upper 4.134 > lower 0.670 → upper presses lower; a_pair = (25 − 1.732 −
  12.990)/5 = 2.0555 m/s²; N = 4.157 N (both routes agree to 1e-6).
- **World F1 (3.6, the stack)**: A = 2 kg on B = 3 kg on floor; μs(A,B) = 0.4,
  μk(A,B) = 0.3, μs(floor) = 0.25, μk(floor) = 0.2: f_AB_max = 8 N, f_floor_max = 12.5 N;
  F = 15 N on B → a = 0.5 m/s², A needs 1 N ≤ 8 (together);
  slip threshold F = 32.5 N (a = μs·g = 4);
  F = 45 N: A slips — f_AB,k = 6 N → a_A = 3 m/s²; a_B = (45 − 6 − 10)/3 = 9.667 m/s²
  (floor kinetic 0.2 → 10 N); relative slip 6.667 m/s².
- **World F2 (3.6, wall presses)**: 2 kg, μ = 0.5: one wall F = 40 N;
  two parallel walls F = 20 N (the doubling law 2μF = mg).
- **World F3 (3.6, the yank)**: A = 1 kg on B = 4 kg, frictionless floor, μ = 0.4:
  A's friction-fed ceiling a = 4 m/s²; F = 10 on B → together at a = 2.0 m/s²,
  f = 2.0 N ≤ 4; F = 20 → a_B = 5 > 4 → A slips: a_A = 4, f = 4 N, a_B = 5 m/s².
- **Quiz keys (banked-disjoint, pairwise distinct — pmech3_key_census.ts green,
  pool run 2026-12-14: 852 written lessons, 538 banked keys, these seven verified FREE)**:

  3.1 [0,0,0,2,1] · 3.2 [0,0,2,2,3] · 3.3 [0,0,3,3,2] · 3.4 [0,1,2,2,3] ·
  3.5 [0,2,0,1,0] · 3.6 [0,2,2,1,2] · 3.R [0,2,3,3,0]

## References on disk (use them — never author from memory)

- `docs/research/pmech-ch03-wip/keph104.txt` — NCERT class 11 'Laws of Motion'
  (the rationalized edition's ch.4): §4.8 equilibrium of a particle, §4.9 common
  forces (the friction ladder: f_s ≤ μs N, f_k = μk N, μk < μs), §4.10 circular
  motion (the banked-road derivation: N cosθ = mg + f sinθ, N sinθ + f cosθ =
  mv²/R, v_max = √(Rg(μs+tanθ)/(1−μs·tanθ)), v₀ = √(Rg·tanθ), the parked-car
  condition tanθ ≤ μs), §4.11 solving problems in mechanics (the free-body
  protocol) — the REAL-BOOK reference.
- OpenStax University Physics Volume 1 §6.2 'Friction' (openstax.org, CC BY,
  fetched this run) — the university-pole register: the friction laws, the
  constant-velocity incline witness μk = tanθ, the crate ladder (friction
  matches applied force until the maximum, then kinetic takes over).
- The JEE Main 2026 physics syllabus laws-of-motion unit (logged in SOURCE_LOG
  at the shelf's planning pass) — the competitive register: constraint
  relations, pulley systems, friction, banking are priced exam topics.
- Halliday, Resnick & Walker (contents banked in PHYSICS_TOC_SURVEY.md at the
  shelf's planning pass) — the force register and the applications arc.
- mechanics ch.1/ch.2 (the sibling chapters, shipped) — the kinematics spine
  this chapter rides; reference `pmech-*` ids as prerequisites exactly as the
  briefs say.
