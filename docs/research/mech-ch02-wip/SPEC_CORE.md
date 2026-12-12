# SPEC_CORE — MECHANICS ch.2 'Kinematics in Two Dimensions' (PHYSICS RUN 16)

Self-contained contract for every seat. You write ONE file:
`/home/z/my-project/lock-in/docs/research/mech-ch02-wip/part-mech2NN.ts`.
The orchestrator owns harnesses, assembly, verification, book swap, gates, rasters.

## The trim (banked at the open per the pointer — 9-title pool → 6 seats)

1. 2.1 The Projectile Composite — `pmech-projectile-composite` (folds IN
   'Horizontal Projectile' as the special launch, and 'Calculation of Various
   Parameters in Projectile Motion' as the parameter ladder)
2. 2.2 The Trajectory Equation — `pmech-trajectory-equation` (folds IN
   'Radius of Curvature' — the osculating-circle reading of the parabola)
3. 2.3 Relative Velocity Craft — `pmech-relative-velocity-craft`
4. 2.4 River-Boat and Rain-Man Registers — `pmech-river-boat-rain-man`
5. 2.5 Minimum Velocity and Angle to Hit a Given Point — `pmech-minimum-velocity-target`
6. 2.R The Projectile Registers — `pmech-the-projectile-register` (unit review)

'Horizontal Range of the Escaping Liquid' folds OUT to the fluid-dynamics
chapter (ch.10, the Torricelli seat) where it honestly lives — the trim says so.

## File anatomy (exact)

```ts
import type { Lesson } from '../../../src/data/library/types'

const <FAM>C = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const <FAM>F = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const <FAM>Svg = (w, h, label, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${...body}</svg>`
const <FAM>Txt = (x, y, s, size=13, color, anchor='middle', weight='600') => `<text${color==='#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x=... font-family=... fill=... >${s}</text>`
const <FAM>Line / <FAM>Box / <FAM>Circle / <FAM>Arrow (arrow = line + head dot)

export const lessonMech2NN: Lesson = { id, number, title, concepts, objectives, prerequisites, sources, blocks: [...] }
```

- Seat helper families (prefix EVERY const with your family letters — the assembler
  asserts zero duplicate consts across the six parts):
  - 2.1 → `mech2A` · 2.2 → `mech2B` · 2.3 → `mech2C` · 2.4 → `mech2D` · 2.5 → `mech2E` · 2.R → `mech2R`
  (palette const `mech2AC`, font `mech2AF`, fns `mech2ASvg/Txt/Line/Box/Circle/Arrow` for 2.1, etc.)
- Type the helper fns concretely (strings: string | string[]) like ch.1 — the file must pass `tsc --noEmit`.
- Raster rule for seats 2.1 and 2.4: ONE image block each is ALREADY provided by the
  orchestrator — do NOT write `kind: 'image'` blocks yourself; the orchestrator splices them in
  (you may reference "the photograph beside this section" in prose — say "the photograph" generically,
  the orchestrator's caption will name it).

## Lesson object law

- `id` (seat brief gives it), `number` ('2.1'...'2.R'), `title` exact per brief.
- `concepts`: 5–8 short chips. `objectives`: 4–6 sentences with pinned numbers inside.
- `prerequisites`: seat brief gives the exact id. `sources`: seat brief's exact array.
- `blocks`: narrative prose. Kinds: `heading` (text), `para` (text), `list` (ordered?, items),
  `figure` (caption + svg), `table` (caption, head, rows), `quiz`, `exercises`.

## The laws (absolute — the harness scans all of them)

1. **Word floor >= 6,000** per lesson (countLessonWords over all block text).
2. **Dollar law**: every `$` in prose pairs into `$...$` KaTeX spans (odd count = fail);
   ZERO `$` inside any svg string. Formula-heavy display math goes in `$...$`.
3. **Caret law (amendment 15)**: NO `^` anywhere in plain text (SVG labels, captions,
   quiz, tables, objectives). Powers are Unicode superscripts (t², m s⁻², 10⁻³, v², u²).
   Never write `m/s2` (use m/s²). Angles in SVG labels: write "30°" or "theta = 30°".
4. **Palette law**: ONLY the 11 slate hexes above. No other `#rrggbb` anywhere.
5. **No placeholders**: TODO/FIXME/XXX/undefined/NaN/【 anywhere = fail.
6. **Figures**: >= 3 body `figure` blocks (2.2, 2.4, 2.5: >= 4) — precise code-computed
   SVG in the design system, referenced by the surrounding prose ("Figure 1 ..."),
   each with teaching caption; every svg has `role="img"` + `aria-label`.
   Graph axes drawn as real SVG lines with tick labels; physically honest shapes
   (parabolas plotted point-by-point from the pinned world, velocity arrows at
   honest angles, river banks horizontal, rain streaks parallel).
7. **Quiz**: one `quiz` block, 5 items, each 4 options, answer per brief's key,
   every explain >= 60 chars. Keys are banked library-wide — DO NOT deviate.
8. **Exercises**: one `exercises` block, `sets` at levels L1..L6 (six sets), 12 questions
   total (2 per set), each question: `q`, `solution` >= 3 steps (strings), `answer` string.
   >= 2 questions across the sets carry `figures` (solution SVGs, same palette + role=img
   + no-$ + no-caret laws; caption accurate; figure referenced by the solution steps).
9. **Voice**: match foundation-physics and mechanics ch.1 — rich narrative prose, honest
   registers, terms defined on first use, no bullet-only sections, every number from the
   pin register below. g = 10 m/s² in this chapter's worlds (an honesty note in 2.1 names
   the choice and the real 9.8 value; the NCERT cross-check world uses 9.8 as pinned).
10. **No raw book text**: NCERT keph103 and OpenStax inform structure; every sentence is
    ours. Study-never-reproduce: no NCERT example is copied — the cliff/cricket numbers
    used in THIS chapter are the pinned Worlds below, never the book's own example values
    (the one exception: 2.1 may NAME the book's 490 m cliff register in one prose sentence
    as a reading pointer, with our own World H carrying the worked numbers).

## Chapter ladder (seat 2.1 lists it in its opening `list` block)

1. The Projectile Composite — `pmech-projectile-composite`
2. The Trajectory Equation — `pmech-trajectory-equation`
3. Relative Velocity Craft — `pmech-relative-velocity-craft`
4. River-Boat and Rain-Man Registers — `pmech-river-boat-rain-man`
5. Minimum Velocity and Angle to Hit a Given Point — `pmech-minimum-velocity-target`
6. The Projectile Registers — `pmech-the-projectile-register`

## Pinned number register (pin_check_mech2.py 80/80 ALL GREEN — engine-checked)

- **World P (seats 2.1/2.2/2.R)**: u = 20 m/s at 30°, g = 10 m/s²:
  u_x = 10√3 ≈ 17.32 m/s, u_y = 10 m/s; t_max = 1 s; H = 5 m; T = 2 s;
  R = 20√3 ≈ 34.64 m (= u²sin60°/g ✓); at t = 0.5: x = 5√3 ≈ 8.66 m, y = 3.75 m,
  v_y = 5 m/s, speed = √325 ≈ 18.03 m/s; impact: v_y = −10 m/s, speed 20 m/s at −30°;
  trajectory y = x tan30° − g x²/(2u²cos²30°) = 0.5774x − x²/60 (y = 0 at x = 34.64 ✓).
- **World H (seat 2.1, horizontal launch)**: cliff h = 45 m, u = 12 m/s horizontal, g = 10:
  T = 3 s; x = 36 m; v_y = 30 m/s down; speed = √1044 ≈ 32.31 m/s at 68.20° below horizontal;
  trajectory y = −x²/28.8 (check x = 36 → y = −45 ✓).
  NCERT cross-check (real book register, g = 9.8): cliff 490 m, u = 15 m/s →
  t = 10 s, v_y = 98 m/s down, speed √9829 ≈ 99.14 m/s (the book rounds to 99).
- **World C (seats 2.1/2.R, complementary angles)**: u = 20 m/s: R(30°) = R(60°) = 20√3 ≈ 34.64 m
  (Galileo's equal-range law witnessed); R_max = R(45°) = u²/g = 40 m;
  H(30°) = 5 m, H(60°) = 15 m; the 45° ± α symmetry: sin(90°+2α) = sin(90°−2α) = cos 2α.
- **World T (seat 2.2, curvature)**: on World P's parabola: vertex (10√3, 5) = (17.32, 5);
  curvature radius ρ(t) = v(t)³/(u_x·g); at apex v = u_x → ρ_apex = u_x²/g = 30 m;
  at launch v = u → ρ_launch = u²/(g cos30°) ≈ 46.19 m; k = u²cos²θ/g = 30 m
  (the parabola's own parameter); speed at apex = u_x = 17.32 m/s.
- **World W (seat 2.3, relative craft)**: deck-walker 3 m/s east + 4 m/s north ship
  → ground velocity 5 m/s at 53.13° north of east (the 3-4-5 triangle);
  subtraction witness A(5,0) − B(3,4) = (2,−4), |·| = √20 ≈ 4.47 m/s at −63.43°;
  closing speeds: overtake 20 − 15 = 5 m/s, head-on 20 + 15 = 35 m/s.
- **World R (seat 2.4, river)**: current 4 m/s east, boat 5 m/s in still water, width 60 m:
  shortest time — aim straight across: T = 12 s, drift 48 m downstream, ground speed √41 ≈ 6.40 m/s
  at 38.66° east of north; shortest path — aim 53.13° upstream (sin α = 4/5): crossing speed 3 m/s,
  T = 20 s, zero drift; T_path (20 s) > T_shortest (12 s).
- **World M (seat 2.4, rain)**: rain 10 m/s vertical down, man walks 4 m/s east:
  apparent rain speed √116 ≈ 10.77 m/s at 21.80° from vertical (tilt umbrella 21.80° forward);
  variant: rain 10 m/s at 30° from vertical (velocity 5 east, 8.66 down): man runs 5 m/s east
  → rain appears vertical at 8.66 m/s; man at 3 m/s → apparent tilt 13.00° from vertical.
- **World S (seat 2.5, minimum speed)**: target at (d, h) = (30, 40) m, g = 10:
  sight line √(30²+40²) = 50 m; u_min = √(g(h + √(h²+d²))) = √(10·90) = 30 m/s;
  tan θ = (h + √(h²+d²))/d = 90/30 = 3 → θ = 71.57° = the angle bisector of the sight line
  (atan(4/3) = 53.13°) and the vertical (90°) — witnessed by the unit-vector sum (3,4)/5 + (0,1)
  giving tan = 3; the u = 30 trajectory passes (30, 40) exactly (y = 3x − x²·(g/2u²cos²θ) with
  cos²θ = 1/10 → y(30) = 90 − 50 = 40 ✓); the hit lands on the DESCENT (x/u_x > t_apex);
  u = 29 fails the envelope test (29² = 841 < 900); apex height 40.5 m > 40 m.
- **Register pins (2.R)**: H(90°) = u²/2g = 20 m (u = 20); T(90°) = 4 s; R_max = u²/g = 40 m;
  flat-ground horizontal launch range = u√(2h/g) (World H: 12·3 = 36 m);
  tan30° = 1/√3; sin60° = √3/2 = sin120°.

## Quiz keys (banked-disjoint, pairwise distinct — mech2_key_census.ts green, pool run 2026-12-13: 811 written lessons, 498 banked keys, these six verified FREE)

2.1 [0,0,0,1,3] · 2.2 [0,0,2,1,0] · 2.3 [0,0,3,2,1] · 2.4 [0,1,1,3,0] · 2.5 [0,1,3,3,0] · 2.R [0,2,1,1,1]

## References on disk (use them — never author from memory)

- `docs/research/mech-ch02-wip/keph103.txt` (copy of the banked file) — NCERT class 11
  'Motion in a Plane' §3.9 projectile motion (trajectory equation, t_m/T_f/h_m/R register,
  the 45° maximum, Example 3.6's complementary-angle proof structure, Example 3.7's cliff
  register used as the cross-check world above) — the REAL-BOOK reference.
- `docs/research/mech-ch01-wip/keph102.txt` — NCERT class 11 §2.5 relative velocity in
  one dimension (the 1-D seed seat 2.3 generalises to the plane).
- OpenStax University Physics Volume 1, §4.3 Projectile Motion + §4.5 Relative Motion in
  One and Two Dimensions (openstax.org, CC BY) — the university-pole register (internet).
- LibreTexts, '3.3: Projectile Motion' (phys.libretexts.org) — the 45°/complementary-angle
  law corroboration (internet).
- The JEE Main 2026 physics syllabus kinematics unit (logged in SOURCE_LOG at the shelf's
  planning pass) — the competitive register.
- mechanics ch.1 (the sibling chapter, shipped) — the calculus spine this chapter rides;
  reference `pmech-*` ids as prerequisites exactly as the briefs say.
