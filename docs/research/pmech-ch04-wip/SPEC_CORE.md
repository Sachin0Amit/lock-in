# SPEC_CORE — MECHANICS ch.4 'Circular Motion and Non-Inertial Frames' (PHYSICS RUN 20, 2026-12-17)

Self-contained contract for every seat. You write ONE file:
`/home/z/my-project/lock-in/docs/research/pmech-ch04-wip/part-mech4NN.ts`.
The orchestrator owns harnesses, rasters, assembly, verification, book swap, gates, push.

## The trim (banked at the open per the pointer — 11-title pool → 6 seats)

1. 4.1 The Centripetal Ledger — `pmech-centripetal-ledger` (folds IN
   'Important Terminology Related to Circular Motion' — NCERT §4.10 covers the
   terminology inline inside the circular-motion register; no real reference or
   exam syllabus lists it as a standalone unit; grep of the reference corpus
   hits only the Drive TOC line)
2. 4.2 Tangential and Radial Acceleration — `pmech-tangential-radial-acceleration`
   (folds IN 'Total Acceleration' — the total-acceleration register IS the
   tangential+radial synthesis: |a| = √(a_t² + a_r²), one lesson, one triangle)
3. 4.3 Vertical Circles — `pmech-vertical-circles` (folds IN all THREE condition
   titles: 'Condition for Oscillation: The Speed Becomes Zero Before Tension',
   'Condition for Leaving the Circle: Tension Becomes Zero Before Speed',
   'Condition for Looping the Loop in Some Other Cases' — the three conditions
   are ONE census, the v_b² ledger vs 2gr and 5gr with the rod/track cases; every
   real reference (HCV ch.7, OpenStax 6.3, the JEE vertical-circular unit) prices
   them as one unit)
4. 4.4 Rotating Frames — `pmech-rotating-frames` (as planned)
5. 4.5 Coriolis in the Large — `pmech-coriolis-in-the-large` (folds IN
   'The Coriolis Effect' — a Drive-TOC duplicate of this title; the phrase pair
   appears as two lines only in the planned pool, nowhere else in the corpus)
6. 4.R The Rotation Registers — `pmech-the-rotation-register` (unit review)

Every fold title's string leaves book.ts's ch.4 plannedLessons at the close (the
verifier's Z census asserts plannedLessons gone and the pool retired).

## File anatomy (exact)

```ts
import type { Lesson } from '../../../src/data/library/types'

const <FAM>C = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const <FAM>F = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const <FAM>Svg = (w, h, label, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${...body}</svg>`
const <FAM>Txt / Line / Box / Circle / Arrow — the ch.3 helper shapes (see part-mech301.ts)

export const lessonMech4NN: Lesson = { id, number, title, concepts, objectives, prerequisites, sources, blocks: [...] }
```

- Seat helper families (prefix EVERY const with your family letters — the assembler
  asserts zero duplicate consts across the six parts):
  - 4.1 → `mech4A` · 4.2 → `mech4B` · 4.3 → `mech4C` · 4.4 → `mech4D` ·
    4.5 → `mech4E` · 4.R → `mech4R`
  (palette const `mech4AC`, font `mech4AF`, fns `mech4ASvg/Txt/Line/Box/Circle/Arrow` for 4.1, etc.)
- Type the helper fns concretely (strings: string | string[]) like ch.1/ch.2/ch.3 —
  the file must pass `tsc --noEmit`.
- Raster rule for seats 4.3 and 4.4: ONE image block each is ALREADY provided by the
  orchestrator — do NOT write `kind: 'image'` blocks yourself; the orchestrator splices
  them in (you may reference "the photograph beside this section" in prose — say
  "the photograph" generically, the orchestrator's caption will name it).

## Lesson object law

- `id` (seat brief gives it), `number` ('4.1'...'4.R'), `title` exact per brief.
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
   rω², tan²θ). Never write `m/s2` (use m/s²). Angles in SVG labels: write "30°" or
   "theta = 30°". Exponents Unicode cannot express go inside `$...$` KaTeX only.
4. **Palette law**: ONLY the 11 slate hexes above. No other `#rrggbb` anywhere.
5. **No placeholders**: TODO/FIXME/XXX/undefined/NaN/【 anywhere = fail.
6. **Figures**: >= 3 body `figure` blocks (4.1–4.4: >= 4) — precise code-computed
   SVG in the design system, referenced by the surrounding prose ("Figure 1 ..."),
   each with teaching caption; every svg has `role="img"` + `aria-label`.
   Circles drawn to scale (r = 0.5 m and r = 4 m look their ratio); velocity arrows
   tangent, centripetal arrows toward the center, at honest angles from the pinned
   worlds; the conical pendulum drawn at its true 30° half-angle; vector triangles
   closed. NO `^` in any SVG text (use Unicode superscripts: v², rω², 10⁻⁵).
7. **Quiz**: one `quiz` block, 5 items, each 4 options, answer per brief's key,
   every explain >= 60 chars. Keys are banked library-wide — DO NOT deviate.
8. **Exercises**: one `exercises` block, `sets` at levels L1..L6 (six sets), 12 questions
   total (2 per set), each question: `q`, `solution` >= 3 steps (strings), `answer` string.
   >= 2 questions across the sets carry `figures` (solution SVGs, same palette + role=img
   + no-$ + no-caret laws; caption accurate; figure referenced by the solution steps).
9. **Voice**: match mechanics ch.1/ch.2/ch.3 — rich narrative prose, honest registers,
   terms defined on first use, no bullet-only sections, every number from the pin
   register below. g = 10 m/s² in this chapter's classroom worlds (an honesty note in
   4.1 names the choice and the real 9.8; World A4's Moon census and World D4's Earth
   census use the REAL g and the REAL constants, named as such).
10. **No raw book text**: NCERT keph104 §4.10 and OpenStax UP1 §6.3-6.4 inform
    structure; every sentence is ours. Study-never-reproduce: no NCERT/OpenStax example
    is copied — the cyclist/puck/rotor numbers used in THIS chapter are the pinned
    Worlds below, never the book's own example values (NCERT's cyclist at 18 km/h on
    r = 3 m and OpenStax's 900 kg car on r = 500 m are NOT our worlds).

## Chapter ladder (seat 4.1 lists it in its opening `list` block)

1. The Centripetal Ledger — `pmech-centripetal-ledger`
2. Tangential and Radial Acceleration — `pmech-tangential-radial-acceleration`
3. Vertical Circles — `pmech-vertical-circles`
4. Rotating Frames — `pmech-rotating-frames`
5. Coriolis in the Large — `pmech-coriolis-in-the-large`
6. The Rotation Registers — `pmech-the-rotation-register`

## Pinned number register (pin_check_mech4.py — engine-checked; g = 10 in classroom worlds)

- **World A1 (4.1, the pinned puck)**: m = 0.5 kg on a smooth table, string through a
  central hole, r = 0.8 m, v = 4 m/s: a_c = v²/r = 16/0.8 = **20 m/s²**; T = m a_c =
  **10 N**; ω = v/r = **5 rad/s**; period T_p = 2π/ω = **1.256637 s**; f = 0.795775 Hz;
  cross-routes: a_c = ω²r = 25 × 0.8 = 20 ✓; a_c = 4π²r/T_p² = 20 ✓; v = 2πr/T_p = 4 ✓.
- **World A2 (4.1, the level-road turn)**: m = 1000 kg, r = 80 m, μ = 0.5:
  v_max = √(μgr) = √400 = **20 m/s (72 km/h)**; at v = 12: F_c = mv²/r = **1800 N**;
  μ_min = F_c/(mg) = 1800/10000 = **0.18**.
- **World A3 (4.1, the conical pendulum)**: L = 2.5 m, θ = 30°, m = 1.0 kg:
  r = L sinθ = **1.25 m**; h = L cosθ = **2.165064 m**; ω = √(g/(L cosθ)) =
  **2.149137 rad/s**; v = ωr = **2.686421 m/s**; v² = rg·tanθ = 1.25 × 10 × 0.577350 =
  **7.216878 m²/s²** ✓ both routes; period = 2π/ω = **2.923581 s** =
  2π√(L cosθ/g) ✓; tension T_s = mg/cosθ = **11.547005 N**; ledger: T_s sinθ =
  5.773503 N = m v²/r ✓ and T_s cosθ = 10 N = mg ✓.
- **World A4 (4.1, the Moon ledger — REAL constants, honesty-named)**:
  r = 3.84 × 10⁸ m, period 27.3 d = 2.35872 × 10⁶ s: ω = 2π/T = **2.66167 × 10⁻⁶ rad/s**;
  a_c = ω²r = **2.72042 × 10⁻³ m/s²**; ratio to the real g = 9.8: **2.776 × 10⁻⁴ (≈ 1/3602)** —
  the Moon RIDES a real centripetal ledger; it is not "weightless because no gravity".
- **World B1 (4.2, the speeding bend)**: r = 60 m, v = 12 m/s, a_t = 3 m/s²:
  a_r = v²/r = **2.4 m/s²**; |a| = √(9 + 5.76) = **3.841873 m/s²**;
  tanφ = a_t/a_r = 1.25 → φ from the radius = **51.340197°** (from the velocity
  direction: 38.659803°).
- **World B2 (4.2, the braked bend)**: r = 45 m, v = 15 m/s, a_t = −2.5 m/s²:
  a_r = 225/45 = **5 m/s²**; |a| = √(6.25 + 25) = **5.590170 m/s²**.
- **World B3 (4.2, the spin-up puck)**: r = 0.6 m, v 2 → 6 m/s in 2 s: a_t = **2 m/s²**;
  at v = 2: a_r = 4/0.6 = **6.666667 m/s²**; at v = 6: a_r = 36/0.6 = **60 m/s²** —
  the radial grows as v²: the dominance ratio 30× at the end.
- **World B4 (4.2, the pendulum's bottom)**: L = 0.9 m, v = 3 m/s at the lowest point:
  a_r = v²/L = 9/0.9 = **10 m/s² = g exactly**; a_t = **0** there (gravity fully radial);
  T = m(g + v²/L) = **20m N = 2mg** (for m = 1 kg: 20 N) — the famous doubling.
- **World B5 (4.2, the whip census)**: same bottom instant but whipped a_t = 5 m/s²:
  |a| = √(100 + 25) = **11.180340 m/s²**; tanφ = 0.5 → φ = **26.565051°** from the radius.
- **World C1 (4.3, the bucket)**: r = 0.5 m: v_top_min = √(gr) = √5 = **2.236068 m/s**;
  the loop-verge bottom speed v_b = √(5gr) = **5 m/s exactly**; T_bottom = m(g + v_b²/r)
  = m(10 + 50) = **60m N = 6mg** (m = 1 kg: 60 N); at the verge T_top = 0;
  at v_top = 3: T_top = m(v²/r − g) = 8 N.
- **World C2 (4.3, the wall of death)**: r = 4 m, μ = 0.4: N = mv²/r; hold requires
  μN ≥ mg → v_min = √(gr/μ) = √(40/0.4) = √100 = **10 m/s exactly**; ω = 2.5 rad/s;
  period = 2.513274 s; at v = 12: N = 36m, friction 14.4m ≥ 10m ✓ with margin.
- **World C3 (4.3, the three-regime census, string bob r = 0.9 m, gr = 9, 2gr = 18, 5gr = 45)**:
  - OSCILLATES (speed dies before tension): v_b = 4 m/s (v_b² = 16 < 18 = 2gr):
    stops at cosφ_stop = 1 − 16/18 = **1/9** → φ_stop = **83.620630°**; tension at the
    stop T = mg·cosφ = **1.111111 N > 0** — the string still taut, the speed gone.
  - LEAVES THE CIRCLE (tension dies before speed): v_b = 6 m/s (18 < 36 < 45):
    leaves where T = 0: cosφ_leave = (2 − v_b²/gr)/3 = **−2/3** → φ_leave = **131.810315°**;
    leave speed v² = −gr·cosφ = **6 m²/s²** (v = 2.449490 m/s); energy route agrees:
    v² = 36 − 2·9·(1 + 2/3) = 36 − 30 = 6 ✓.
  - LOOPS THE LOOP: v_b = 7 m/s (49 ≥ 45): v_top² = 49 − 36 = 13 ≥ 9 ✓;
    T_top = m(13/0.9 − 10) = **4.444444 N > 0** per kg.
- **World C4 (4.3, the rigid rod — the "other cases")**: same r = 0.9: the rod's loop
  threshold v_b = √(4gr) = √36 = **6 m/s exactly** — the SAME launch speed 6 that left
  the string LOOPS on the rod; at the top v_top = 0 and the rod PUSHES: T_top = −mg =
  **−10 N per kg** (compression, the spoke holds the bob up); a bead threaded ON the
  wire can never leave at any speed.
- **World C5 (4.3, the pilot's loop)**: r = 200 m: verge top speed √(gr) = √2000 =
  **44.721360 m/s (161.0 km/h)**, seat force zero at the top; the same loop's verge
  bottom speed √(5gr) = √10000 = **100 m/s exactly**, seat push 6mg.
- **World D1 (4.4, the turning car's pendulum)**: r = 40 m, v = 8 m/s: a_c = 64/40 =
  **1.6 m/s²**; the hanging pendulum leans tanθ = a_c/g = 0.16 → θ = **9.090277°**;
  apparent gravity √(100 + 2.56) = **10.127447 m/s²**; the inertial-frame witness:
  the SAME lean is the real net horizontal force ma_c — one physics, two frame readings.
- **World D2 (4.4, the Rotor)**: r = 3 m, μ = 0.3: minimum ω = √(g/(μr)) = √(10/0.9)
  = √(100/9) = **10/3 = 3.333333 rad/s exactly** (f = 0.530516 rev/s); at ω = 6:
  a_c = 36 × 3 = **108 m/s² = 10.8g**; N = 108m N; friction ceiling 32.4m ≥ 10m ✓ —
  the rider stays pinned with the floor dropped; period at ω = 6: 1.047198 s.
- **World D3 (4.4, the crate on the turning truck)**: r = 25 m, μ = 0.5: slip speed
  v = √(μgr) = √125 = **11.180340 m/s**; at v = 8: pseudo a = 64/25 = 2.56 m/s²,
  friction needed 2.56m ≤ 5m ✓ holds with margin.
- **World D4 (4.4, the Earth's ω²R census — REAL constants, honesty-named)**:
  ω_E = 2π/86164 s = **7.292124 × 10⁻⁵ rad/s**; R = 6.4 × 10⁶ m: ω²R = **0.034031 m/s²**;
  equator g_eff = 9.8 − 0.034031 = **9.765969 m/s²**; at 60° latitude × cos²60 = 0.25:
  9.8 − 0.008508 = **9.791492 m/s²**; at the poles: zero reduction — the shape-of-Earth register.
- **World D5 (4.4, the centrifuge)**: r = 0.1 m at 3000 rpm: ω = 3000 × 2π/60 =
  **314.159265 rad/s**; a_c = ω²r = **9869.604 m/s² ≈ 987g** (the RCF register).
- **World E1 (4.5, the wind's slow bend)**: ω_E = 7.292124 × 10⁻⁵, v = 10 m/s:
  a_Cor = 2ωv = **1.458425 × 10⁻³ m/s²** (1.488 × 10⁻⁴ of g); over 1 h:
  s = ½at² = **9450.6 m ≈ 9.45 km** of cumulative sideways drift.
- **World E2 (4.5, the merry-go-round throw — EXACT transform)**: disc ω = 2 rad/s,
  ball thrown radially outward at u = 3 m/s from the center: ground frame straight
  (3, 0) at t = 1 s; rotating frame EXACT: x' = 3cos2 = **−1.248445 m**,
  y' = −3sin2 = **−2.727892 m**; the small-ωt witness at t = 0.1: x' = 0.294020,
  y' = −0.059601 ≈ −ωut² = −0.06 ✓ — the approximation honest EARLY, broken at ωt = 2
  (the lesson: name the formula's window, then compute exactly).
- **World E3 (4.5, Foucault)**: precession Ω = 15·sinλ °/h: pole **15°/h**;
  Delhi λ = 28.6°: sin = 0.478692 → **7.180380 °/h** (full turn 360/7.180380 =
  **50.136637 h ≈ 2.09 days**); equator **0**.
- **World E4 (4.5, the cyclone register)**: NH: deflection to the RIGHT of motion →
  counterclockwise inflow; SH: LEFT → clockwise. E1's number carried: the bend is
  1.488 × 10⁻⁴ of g — the spiral forms over days of accumulated turning, not minutes.
- **World E5 (4.5, the train census priced honestly)**: v = 30 m/s: a_Cor =
  2ωv = **4.375274 × 10⁻³ m/s²** = 4.46e-4 of g — measurable in years of rail wear,
  invisible in one trip (the honesty register; construction asymmetries dominate).
- **4.R re-witnesses**: A1 20/10, A3 2.923581 s, B1 3.841873 @ 51.34°, C1 5 & 60m,
  C3's 1/9 stop and −2/3 leave and 13/0.9 top, D2's 10/3 ω, D4's 0.034031, E1's 9.45 km,
  E3's 7.180380 °/h; killed misreads: (1) "centripetal force is a new force" — killed:
  it is the LEDGER NAME for the radial resultant of real forces; (2) "v_min at the top
  of a string loop is √(2gr)" — killed: √(gr) is the top minimum, 2gr is the
  OSCILLATION boundary in v_b²; (3) "centrifugal force is real in inertial frames" —
  killed: frame-dependent bookkeeping; (4) "Coriolis decides sink drains" — killed:
  1.5 × 10⁻³ m/s² loses to residual currents; (5) "the Moon is weightless because
  there is no gravity up there" — killed: it RIDES the 2.72 × 10⁻³ m/s² ledger.
- **Quiz keys (banked-disjoint, pairwise distinct — pmech4_key_census.ts green,
  pool run 2026-12-17: 949 written lessons, 625 banked keys, these verified FREE,
  spread >= 3 distinct digits)**:

  4.1 [0,0,0,2,3] · 4.2 [0,0,2,3,0] · 4.3 [0,1,0,1,2] · 4.4 [0,1,3,3,1] ·
  4.5 [0,2,1,2,2] · 4.R [0,2,3,2,0]  (spare 03100)

## References on disk (use them — never author from memory)

- `docs/research/pmech-ch03-wip/keph104.txt` — NCERT class 11 'Laws of Motion'
  (rationalized ed. ch.4): §4.10 CIRCULAR MOTION (line ~1494) — the centripetal
  force register, the level-road friction ceiling v_max = √(μ_s Rg), the banked-road
  derivation N cosθ = mg + f sinθ / N sinθ + f cosθ = mv²/R — the REAL-BOOK
  reference. Banked roads themselves were priced in ch.3's seat 3.4 (pmech-banking-turning)
  — this chapter references, never repeats them.
- OpenStax University Physics Volume 1 §6.3 'Centripetal Force' + §6.4 'Fictitious
  Forces and Non-inertial Frames: The Coriolis Force' (openstax.org, CC BY, fetched
  this run) — the university-pole register: the two-perspective framing of fictitious
  forces, the merry-go-round ball path, the hemisphere deflection census.
- The JEE Main 2026 physics syllabus laws-of-motion unit (logged in SOURCE_LOG at the
  shelf's planning pass) — the competitive register: circular motion, vertical circles
  and non-inertial frames are priced exam topics.
- Halliday, Resnick & Walker (contents banked in PHYSICS_TOC_SURVEY.md at the shelf's
  planning pass) — the rotating-frame and Coriolis arc.
- mechanics ch.1/ch.2/ch.3 (the sibling chapters, shipped) — the kinematics + force
  spine this chapter rides; reference `pmech-*` ids as prerequisites exactly as the
  briefs say. ch.3's 3.4 'Banking and Turning' (id pmech-banking-turning) already
  carried banked roads and skid ceilings — cross-reference it, do not re-derive it.
