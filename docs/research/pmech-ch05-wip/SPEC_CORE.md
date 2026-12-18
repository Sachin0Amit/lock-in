# SPEC_CORE — MECHANICS ch.5 'Work and Energy in Full' (PHYSICS RUN 22, 2026-12-19)

Self-contained contract for every seat. You write ONE file:
`/home/z/my-project/lock-in/docs/research/pmech-ch05-wip/part-mech5NN.ts`.
The orchestrator owns harnesses, rasters, assembly, verification, book swap, gates, push.

## The plan (banked at the open per the pointer — the pool's 7 titles are the chapter plan, NO folds, NO unit review)

book.ts ch.5 plannedLessons carries exactly seven titles, verified at the open; the
reference-scan pass (NCERT keph105 rationalized ed. ch.5 on disk + OpenStax UP1
§7.1, §8.1-8.4 fetched + the JEE work-energy unit + sibling chapters) prices each
as one honest seat — no pool title duplicates another register, no fold evidence.
Seven seats, no 5.R:

1. 5.1 The Work-Energy Theorem — `pmech-work-energy-theorem`
2. 5.2 Potential Landscapes — `pmech-potential-landscapes`
3. 5.3 Conservative Forces — `pmech-conservative-forces`
4. 5.4 The Energy Shortcut — `pmech-energy-shortcut`
5. 5.5 Power: The Rate of Doing Work — `pmech-power-rate-of-work`
6. 5.6 The Helmholtz Theorem — `pmech-helmholtz-theorem`
7. 5.7 Graphical Interpretation of Work Done — `pmech-graphical-work`

## File anatomy (exact)

```ts
import type { Lesson } from '../../../src/data/library/types'

const <FAM>C = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const <FAM>F = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const <FAM>Svg = (w, h, label, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const <FAM>Txt / Line / Box / Circle / Arrow — the ch.4 helper shapes (see part-mech401.ts)
```

- Seat helper families (prefix EVERY const with your family letters — the assembler
  asserts zero duplicate consts across the seven parts):
  - 5.1 → `mech5A` · 5.2 → `mech5B` · 5.3 → `mech5C` · 5.4 → `mech5D` ·
    5.5 → `mech5E` · 5.6 → `mech5F` · 5.7 → `mech5G`
  (palette const `mech5AC`, font `mech5AF`, fns `mech5ASvg/Txt/Line/Box/Circle/Arrow` for 5.1, etc.)
- Type the helper fns concretely (strings: string | string[]) like ch.4 —
  the file must pass `tsc --noEmit`.
- Raster rule for seats 5.1 and 5.6: ONE image block each is ALREADY provided by the
  orchestrator — do NOT write `kind: 'image'` blocks yourself; the orchestrator splices
  them in (you may reference "the photograph beside this section" in prose — say
  "the photograph" generically, the orchestrator's caption will name it). Seats
  5.2-5.5 and 5.7 are all-SVG by the three-instrument law (graphs, landscapes,
  bar ledgers and area readings are precisely the SVG instrument).

## Lesson object law

- `id` (seat brief gives it), `number` ('5.1'...'5.7'), `title` exact per brief.
- `concepts`: 5-8 short chips. `objectives`: 4-6 sentences with pinned numbers inside.
- `prerequisites`: seat brief gives the exact id array. `sources`: seat brief's exact array.
- `blocks`: narrative prose. Kinds: `heading` (text), `para` (text), `list` (ordered?, items),
  `figure` (caption + svg), `table` (caption, head, rows), `quiz`, `exercises`.

## The laws (absolute — the harness scans all of them)

1. **Word floor >= 6,000** per lesson (countLessonWords over all block text); aim
   6,300-7,000 so the chapter lands >= 45,000 across seven seats.
2. **Dollar law**: every `$` in prose pairs into `$...$` KaTeX spans (odd count = fail);
   ZERO `$` inside any svg string. Formula-heavy display math goes in `$...$`.
3. **Caret law (amendment 15)**: NO `^` anywhere in plain text (SVG labels, captions,
   quiz, tables, objectives). Powers are Unicode superscripts (m s⁻², 10⁻³, v², ½mv²,
   kx², 10⁵, x⁴). Never write `m/s2` (use m/s²). Angles in SVG labels: write "30°".
   Exponents Unicode cannot express go inside `$...$` KaTeX only.
4. **Palette law**: ONLY the 11 slate hexes above. No other `#rrggbb` anywhere.
5. **No placeholders**: TODO/FIXME/XXX/undefined/NaN/【 anywhere = fail.
6. **Figures**: body `figure` blocks per seat brief (5.1-5.4: >= 4; 5.5-5.7: >= 3) —
   precise code-computed SVG in the design system, referenced by the surrounding
   prose ("Figure 1 ..."), each with teaching caption; every svg has `role="img"` +
   `aria-label`. Graphs drawn to scale (the U(x) double well plotted from its pinned
   values; F-x areas true to their pinned joules); vector arrows at honest angles;
   energy-bar ledgers with bars proportional to the pinned joules. NO `^` in any SVG
   text (use Unicode superscripts: v², kx², 10⁻³). Amendment-16 numbering law: every
   step number/list number reads at page scale — circled badges >= 10.5 units, dark
   ink on a light disc, the semantic colour on the RING; chip labels >= 9.5 units
   with pill width computed from the label; no white-on-white self-halo.
7. **Quiz**: one `quiz` block, 5 items, each 4 options, answer per brief's key,
   every explain >= 60 chars. Keys are banked library-wide — DO NOT deviate.
8. **Exercises**: one `exercises` block, `sets` at levels L1..L6 (six sets), 12 questions
   total (2 per set), each question: `q`, `solution` >= 3 steps (strings), `answer` string.
   >= 2 questions across the sets carry `figures` (solution SVGs, same palette + role=img
   + no-$ + no-caret laws; caption accurate; figure referenced by the solution steps).
9. **Voice**: match mechanics ch.1-ch.4 — rich narrative prose, honest registers,
   terms defined on first use, no bullet-only sections, every number from the pin
   register below. g = 10 m/s² in this chapter's classroom worlds (the honesty note
   in 5.1 names the choice and the real 9.8; World A4's real-g route, 5.5's REAL-g
   honesty route and World H5's solar census use the REAL constants, named as such).
10. **No raw book text**: NCERT keph105 §5.1-5.11 and the OpenStax UP1 sections inform
    structure; every sentence is ours. Study-never-reproduce: no NCERT/OpenStax example
    is copied — the numbers used in THIS chapter are the pinned Worlds below, never
    the book's own example values (NCERT's 1 g raindrop, OpenStax's 75 N mower at
    35°, the 15 kg falling panel and the quartic U = 2(x⁴ − x²) coaster are NOT our
    worlds — ours are World A4's 2 kg stone, A1's 50 N at 30° pull, H3's bounce
    census and B1's U = 0.5x⁴ − 2x² landscape, pinned below).

## Chapter ladder (seat 5.1 lists it in its opening `list` block)

1. The Work-Energy Theorem — `pmech-work-energy-theorem`
2. Potential Landscapes — `pmech-potential-landscapes`
3. Conservative Forces — `pmech-conservative-forces`
4. The Energy Shortcut — `pmech-energy-shortcut`
5. Power: The Rate of Doing Work — `pmech-power-rate-of-work`
6. The Helmholtz Theorem — `pmech-helmholtz-theorem`
7. Graphical Interpretation of Work Done — `pmech-graphical-work`

## Pinned number register (pin_check_mech5.py — 171/171 ALL GREEN, engine-truth; g = 10 in classroom worlds; PROSE QUOTES THE 6-dp ENGINE PRINTS BELOW, never re-rounded)

- **5.1 The Work-Energy Theorem (mech5A)**:
  - World A1 (the angled pull): m = 20 kg, F = 50 N at 30° above horizontal,
    d = 8 m, smooth floor, from rest: W = Fd cos30° = 400 × 0.866025 =
    **346.410162 J**; W_N = W_g = W_normal = 0 (no vertical displacement); the
    horizontal component 50 cos30° = **43.301270 N**; kinematic route a = 2.165064 m/s²,
    v² = 2ad = **34.641016**; energy route v = √(2W/m) = **5.885661 m/s** — the two
    routes agree (the theorem's cross-check craft).
  - World A2 (the braking car, negative work): m = 1000 kg, v = 20 m/s → rest over
    d = 25 m: K_i = ½ × 1000 × 400 = **200,000 J**; W_net = **−200,000 J**; brake
    force = **8000 N** opposing; a = **−8 m/s²** (v² = 2 × 8 × 25 = 400 ✓). The
    NEGATIVE-work register: the road takes the ledger's debit side.
  - World A3 (the spring push, exact three): k = 200 N/m, x0 = 0.15 m, m = 0.5 kg,
    smooth: W = ∫₀^0.15 200x dx = 100x² |₀^0.15 = **2.25 J**; v = √(2W/m) =
    **3 m/s exactly** — the variable-force integral with an exact close.
  - World A4 (the falling stone, gravity as the constant force): m = 2 kg, h = 45 m,
    classroom g = 10: W_grav = mgh = **900 J**; v = √(2gh) = **30 m/s exactly** =
    √(2W/m) — the same 30 kinematics gave in ch.1; the REAL-g honesty route:
    √(2 × 9.8 × 45) = **29.698485 m/s**, named as such.
  - Exercise variants: V1 m = 15 kg, F = 60 N, d = 12 m smooth from rest: W = 720 J,
    a = 4 m/s², v = √96 = **9.797959 m/s**. V2 F = 40 N at 60°, d = 5 m: W =
    40 × 5 × 0.5 = **100 J**; m = 8 kg: v = √(200/8) = **5 m/s exact**. V3 car
    m = 1200 kg at 15 m/s stopped in 30 m: K_i = **135,000 J**, f = **4500 N**,
    a = **−3.75 m/s²**. V4 the resistive-drop census (OUR numbers, not NCERT's):
    drop m = 0.1 kg from h = 20 m hits at v = 18 m/s: W_grav = **20 J**, K_f =
    **16.2 J**, W_resist = **−3.8 J**. V5 constant-speed lift: m = 12 kg raised
    3 m at steady 2 m/s: W_net = **0** (ΔK = 0), W_lift = **+360 J**, W_grav =
    **−360 J**. V6 spring k = 320 N/m compressed 0.18 m, m = 0.9 kg: W =
    ½ × 320 × 0.0324 = **5.184 J**, v = √(2 × 5.184/0.9) = **3.394113 m/s**.
- **5.2 Potential Landscapes (mech5B)** — the chapter's landscape seat; U(x) read
  as terrain, F = −dU/dx as the downhill rule, turning points where E meets U:
  - World B1 (the double well, OUR quartic — never OpenStax's U = 2(x⁴ − x²)):
    U(x) = **0.5x⁴ − 2x²** (joules, x in metres): F(x) = −dU/dx = **4x − 2x³**;
    equilibria where F = 0: x = 0, x = ±√2; **U(0) = 0 (the barrier, U''(0) = −4
    < 0, unstable)**; **U(±√2) = −2 J each (the twin wells, U''(±√2) = 8 > 0,
    stable)**.
  - B1's energy lines: **E = −0.5 J** (below the barrier 0): trapped in ONE well;
    turning points x² = 2 ± √3 → inner **0.517638 m**, outer **1.931852 m**
    (U = −0.5 at both, engine-checked); K_max = E − U_min = **1.5 J** at the well
    bottom; m = 2 kg → v_max = √(2 × 1.5/2) = **1.224745 m/s**. **E = +0.5 J**
    (above the barrier): free crossing, outer turning √(2 + √5) = **2.058171 m**,
    the barrier U(0) = 0 < 0.5 is open terrain. **E = 0** (the separatrix):
    turning points x = ±2 exactly (U(2) = 0) with the barrier point x = 0 as the
    slow-top knife edge. **E = −2 J**: parked at ±√2 exactly (the well bottoms).
  - B1's slope readings: at x = 0.5, F = 4(0.5) − 2(0.125) = **+1.75 N** (downhill
    into the right well); at x = 1.5, F = **−0.75 N** (restoring back) — the
    both-ways-restoring texture a well minimum promises.
  - World B2 (the parabolic bowl — the spring's U): U = ½kx², k = 300 N/m, E = 6 J,
    m = 1.5 kg: turning points x = ±√(2E/k) = ±**0.2 m exactly**; F at the turning
    = −kx = **∓60 N**; v_max at the centre = √(2E/m) = √8 = **2.828427 m/s**;
    U(turning) = ½ × 300 × 0.04 = 6 J = E ✓.
  - World B3 (the gravity ramp — the open landscape): U(y) = mgy, m = 0.8 kg,
    E = 40 J: turning height y = E/(mg) = **5 m exactly**; v at ground =
    √(2E/m) = **10 m/s exactly**; NO stable minimum — the landscape opens upward,
    the escape register (contrast with B1's trapped wells).
  - Exercise variants: V1 the steeper bowl U = 3x² (F = −6x), E = 12 J: turning
    x = ±√(2 × 12/6) = **±2 m exact**. V2 OUR second quartic U = 0.25x⁴ − 3x²:
    wells at x = ±√6 with U = **−9 J**, barrier x = 0; E = −8.5 J turnings:
    x² = 6 ± √2 → inner **2.141447 m**, outer **2.722905 m** (U = −8.5 at both).
    V3 the E-line reading: at x = 1, U(1) = −1.5 (B1's landscape); for E = −1:
    K = E − U = **0.5 J**, m = 1 kg → v = **1 m/s exact**.
- **5.3 Conservative Forces (mech5C)** — path independence, the closed-loop zero,
  U = −W, the 2-D integral test:
  - World C1 (the two-path lift): book m = 1.2 kg raised Δy = 1.5 m: W_grav =
    −mgΔy = **−18 J** by the vertical lift AND −18 J along the 3-4-5 ramp (rise
    1.5, run 2.0, hyp 2.5 — the horizontal legs contribute zero, gravity never
    bills the sideways metres). The friction contrast: μ = 0.35 on the ramp only:
    N = mg cosθ = 1.2 × 10 × 0.8 = **9.6 N**, f = **3.36 N**, W_f,ramp =
    −3.36 × 2.5 = **−8.4 J** vs W_f,vertical = **0** (no contact) — gravity
    path-independent, friction path-dependent, in ONE world.
  - World C2 (the closed-loop zero): up 1.5 m then back down: −18 + 18 =
    **0 exactly**; the spring loop k = 250 N/m out to x = 0.1 m and back:
    −½ × 250 × 0.01 = **−1.25 J** out, **+1.25 J** back, loop **0 exactly**.
  - World C3 (the integral test, 2-D, with numbers): conservative F = (2xy, x²)
    from (0,0) to (1,2): path P (x-leg then y-leg) W = ∫₀¹ 2x·0 dx + ∫₀² 1² dy =
    **2 J**; path Q (y-leg then x-leg at y = 2) W = ∫₀¹ 2x·2 dx = **2 J** —
    path-independent ✓; the exact-differential test dF_x/dy = 2x = dF_y/dx ✓;
    U = −x²y gives U(B) − U(A) = **−2 J** = −W ✓. The nonconservative twin
    F = (2xy, 3x²): path P = **6 J** (the y-leg at x = 1 bills 3 × 2), path Q =
    **2 J** (the y-leg at x = 0 bills nothing) — **6 ≠ 2, a 4 J loop loss**,
    dF_x/dy = 2x ≠ dF_y/dx = 6x.
  - World C4 (the spring U ladder): k = 500 N/m: U(0.12) = ½ × 500 × 0.0144 =
    **3.6 J exact**; F = −kx = **−60 N**; U(0.24) = **14.4 J = 4× the 0.12 value**
    (the square law); the incremental stretch 0.12 → 0.24 costs **10.8 J**.
  - The U = −W definition census: ΔU_grav = mgΔy; ΔU_spring = ½kΔ(x²); only
    CHANGES of U matter — the shelf-height zero is free (the additive constant).
  - Exercise variants: V1 1-D F = 8x from 0 to 3 m: W = 4x² |₀³ = **36 J**,
    U(x) = −4x², ΔU = **−36 J**. V2 the 3-4-5 ramp with m = 2 kg, rise 1.2 m
    (hyp 2.0, run 1.6): W_grav = **−24 J**; μ = 0.3: N = 16 N, f = **4.8 N**,
    W_f = −4.8 × 2.0 = **−9.6 J**. V3 the spring loop k = 400, x = 0.15:
    −½ × 400 × 0.0225 = **−4.5 J** out, **+4.5 J** back, loop **0**.
- **5.4 The Energy Shortcut (mech5D)** — conservation of mechanical energy and
  the W_nc = ΔE friction register:
  - World D1 (the slide, 3-4-5 with the friction tax): m = 25 kg, h = 6 m, hyp
    L = 10 m (sinθ = 0.6, cosθ = 0.8): frictionless v = √(2gh) = √120 =
    **10.954451 m/s**; with μ = 0.12: W_f = −μ mg cosθ L = −0.12 × 250 × 0.8 × 10 =
    **−240 J** (the friction tax, 16% of the 1500 J gravity credit); v =
    √(2(1500 − 240)/25) = √100.8 = **10.039920 m/s**; mgh = **1500 J**.
  - World D2 (the pendulum): L = 1.6 m released at θ = 40°: h_drop = L(1 − cos40°)
    = **0.374329 m**; v_bottom = √(2gh) = **2.736161 m/s** (classroom g; the
    OpenStax 8.7 shape with OUR numbers).
  - World D3 (the spring shooter — the full conversion chain): k = 400 N/m,
    x = 0.12 m, ball m = 0.03 kg launched vertically: U_spring = ½ × 400 × 0.0144
    = **2.88 J exact**; v_launch = √(2 × 2.88/0.03) = √192 = **13.856406 m/s**;
    rise h = U/(mg) = **9.6 m exact**; v at the top = 0 (spring U → K → gravity U,
    one ledger).
  - World D4 (the pushed crate — the zero-ΔK ledger): m = 15 kg pushed 4 m at
    constant v on μ = 0.4 floor: f = 0.4 × 150 = **60 N = F** (equilibrium);
    W_push = **+240 J**, W_f = **−240 J**, W_net = **0 = ΔK** ✓ — the 240 J
    all thermal: the shortcut still closes when K never changes.
  - World D5 (the dropped-spring compression — the exact quadratic): m = 2 kg
    dropped from h = 4.8 m above a spring k = 5000 N/m: mg(h + x) = ½kx² →
    2500x² − 20x − 96 = 0 → discriminant 20² + 4 × 2500 × 96 = **960,400**,
    √disc = **980** → x = (20 + 980)/5000 = **0.2 m exactly** (the discarded root
    −0.192 m unphysical); v at contact = √(2gh) = √96 = **9.797959 m/s**;
    U_spring(max) = ½ × 5000 × 0.04 = **100 J = mg(h + x)** ✓.
  - Exercise variants: V1 the toboggan (m = 40 kg, h = 5 m, 5-12-13 slope of
    length 13, μ = 0.1): W_g = **2000 J**, W_f = −0.1 × 400 × (12/13) × 13 =
    **−480 J**, v = √(2 × 1520/40) = √76 = **8.717798 m/s**. V2 pendulum
    L = 2.5 m, θ = 60°: h = **1.25 m exact**, v = **5 m/s exact**. V3 spring gun
    horizontal: k = 800, x = 0.06, m = 0.05: U = **1.44 J**, v = √(2 × 1.44/0.05)
    = **7.589461 m/s**. V4 the skater: m = 50 kg coasting at 4 m/s on flat μ = 0.08:
    stop distance d = v²/(2μg) = 16/1.6 = **10 m exact**.
- **5.5 Power: The Rate of Doing Work (mech5E)**:
  - World E1 (the staircase): m = 60 kg, h = 4 m, t = 8 s: W = **2400 J**,
    P_avg = **300 W exact**; the REAL-g honesty route: 60 × 9.8 × 4/8 =
    **294.0 W**, named; the calorie census: 2400/4186 = **0.573340 kcal**.
  - World E2 (the truck at constant v): resistive total 3000 N at v = 15 m/s:
    P = Fv = **45,000 W = 45 kW**; in horsepower (1 hp = 745.7 W):
    **60.344108 hp**.
  - World E3 (the crane spin-up — average vs steady): m = 500 kg from rest to
    v = 0.8 m/s in t = 2 s at constant a = **0.4 m/s²**, rise s = **0.8 m**:
    ΔK = ½ × 500 × 0.64 = **160 J**; ΔU = 500 × 10 × 0.8 = **4000 J**;
    P_avg over the spin-up = 4160/2 = **2080 W**; the steady-state climb that
    follows bills P = mgv = **4000 W** — the spin-up average is honest and SMALLER.
  - The P = F·v instantaneous law and the efficiency register (muscle 20-25%,
    named honestly; the metabolic census behind E1's 300 W mechanical).
  - Exercise variants: V1 m = 80 kg, 3 m in 5 s: P = **480 W**. V2 the pump:
    200 kg of water raised 10 m per minute: P = **333.333333 W**. V3 the car:
    m = 900 kg, 0 → 20 m/s in 8 s: ΔK = **180,000 J**, P_avg = **22,500 W**;
    at v = 20 m/s still accelerating at 2.5 m/s²: P_inst = mav = **45,000 W**.
- **5.6 The Helmholtz Theorem (mech5F)** — the general conservation register
  (Hermann von Helmholtz, 1847): energy neither created nor destroyed, only
  transformed; the name-note (the SAME surname also labels the vector-calculus
  decomposition theorem — that one lives in the electromagnetic-theory book;
  THIS seat is the 1847 conservation of Kraft); Joule's paddle and the
  mechanical equivalent; dissipation as transformation:
  - World H1 (Joule's paddle, the mechanical equivalent): the book's register
    **1 cal = 4.186 J** (the IT calorie NCERT prices; the thermochemical calorie
    4.184 J named as the sibling definition); 1 kg of water +1 °C costs **4186 J**;
    the falling-weight census: m = 50 kg raised-weight ledger mgh = 4186 J →
    h = **8.372 m**; Joule's own 4.15 vs the modern 4.186: a **~0.9% gap** — the
    honest historical spread, named.
  - World H2 (the stopped pendulum): bob m = 1.2 kg, L = 1.6 m, released at
    θ = 30°: E_mech = mgL(1 − cos30°) = **2.572312 J**; h_drop = **0.214359 m**;
    the oscillations die and the FULL 2.572312 J lands as thermal — the energy
    did not vanish, it changed books (the air-drag and pivot-friction ledger).
  - World H3 (the bounce census): ball m = 0.5 kg dropped from h = 5 m:
    E_in = **25 J**; rebounds to h' = 4 m: E_out = **20 J**; **5 J dissipated per
    bounce (20%)**; restitution e = √(4/5) = **0.894427**; the height ladder
    4.0 → 3.2 → 2.56 → 2.048 m (the ×0.8 geometric law); total distance to rest
    = h(1 + 2e²/(1 − e²)) = 5 × 9 = **45 m exactly**.
  - World H4 (the efficiency ladder — honest named ranges, no fake precision):
    human muscle 20-25% of metabolic energy to mechanical work; petrol engines
    25-35% (named range); the rest thermal — the first-law ledger.
  - World H5 (the real global register — REAL constants, named): the Sun's
    luminosity L = **3.846 × 10²⁶ W**; Earth intercepts πR²S with the solar
    constant S = 1361 W/m², R = 6.4 × 10⁶ m: **1.751330 × 10¹⁷ W** — the ratio
    **4.5537 × 10⁻¹⁰** of the Sun's book; photosynthesis banks 1-2% of that
    (named range) and the food chain carries it to the 300 W staircase climb of
    5.5 — ONE ledger across 1.5 × 10¹¹ metres.
  - Exercise variants: V1 1.5 kg of water + 6000 J: ΔT = 6000/(1.5 × 4186) =
    **0.955614 °C**. V2 the bounce from 8 m rebounding to 5.12 m: e = **0.8**,
    the 8 → 5.12 gap = 2.88 m of height dissipated. V3 the 100 W bulb over
    10 min: **60,000 J = 14.334448 kcal**.
- **5.7 Graphical Interpretation of Work Done (mech5G)** — the F-x area register:
  - World G1 (the constant-force rectangle): F = 12 N over x = 0 → 5 m:
    W = **60 J** — the rectangle's area.
  - World G2 (the ramp and the trapezium): F rises 0 → 20 N over 6 m: W =
    ½ × 20 × 6 = **60 J** (the triangle); the offset ramp 4 → 20 N: W =
    ½(4 + 20) × 6 = **72 J** (the trapezium); the integration cross-check
    F = 4 + (16/6)x: 24 + 48 = **72 J** ✓.
  - World G3 (the piecewise census with NEGATIVE area): [0, 2] m at 10 N:
    **20 J**; [2, 5] m ramping 10 → 4 N: trapezium ½(10 + 4) × 3 = **21 J**;
    [5, 7] m at −6 N: **−12 J** (the force turned opposing — the area bills
    negative); total **29 J**.
  - World G4 (the spring triangle — area = half the rectangle): k = 250 N/m to
    x = 0.2 m: F_max = **50 N**; W = ½ × 50 × 0.2 = **5 J** = ½kx² ✓ — the
    triangular area is half its bounding rectangle (10 J).
  - World G5 (the ΔK route): 0.5 kg block through G3's profile from rest:
    ΔK = W = 29 J → v = √(2 × 29/0.5) = **10.770329 m/s** — the graph's area
    IS the theorem of 5.1.
  - Exercise variants: V1 F = 3x² over [0, 2]: W = x³ |₀² = **8 J** (the parabola's
    area, integration cross-check). V2 trapezium 8 → 24 N over 5 m: **80 J**.
    V3 the sign-change census: +15 N over [0, 4] m then −15 N over [4, 6] m:
    60 − 30 = **30 J** (the block overshoots, the second segment takes the debit).
    V4 m = 2 kg from rest through W = 30 J: v = √30 = **5.477226 m/s**.
- **Chapter cross-checks (the ledger family)**: 5.1's A3 spring W = 5.3's C4
  U formula (both ½kx²); 5.4's D3 rise = U/(mg) with 5.1's spring formula;
  5.7's G4 area = 5.3's spring U (both 5 J families at their own k and x);
  5.2's B1 v_max route = 5.4's shortcut route (E − U_min → v); 5.6's H2 pendulum
  E = 5.4's D2 formula family mgL(1 − cosθ). One formula family, four seats —
  the chapter's spine.
- **Quiz keys (banked-disjoint, verified free against the LIVE 664-key bank at
  the RUN 22 open via scripts/pmech5_key_census.ts: 988 written lessons,
  664 banked keys, spread >= 3 distinct digits each, pairwise distinct)**:
  5.1 [0,0,0,3,1] · 5.2 [0,0,3,0,1] · 5.3 [0,1,1,0,3] · 5.4 [0,2,0,2,3] ·
  5.5 [0,2,2,3,2] · 5.6 [0,3,0,2,0] · 5.7 [0,3,1,3,3]  (spare 03233)

## References on disk (use them — never author from memory)

- `docs/research/pmech-ch05-wip/keph105.txt` — NCERT class 11 'Work, Energy and
  Power' (rationalized ed. ch.5, THE real-book reference; keph105.pdf the source):
  §5.2-5.3 the notions of work and the constant-force theorem v² − u² = 2as
  multiplied by m/2; §5.4 kinetic energy; §5.5 work by a variable force (the F-x
  area reading, Fig. 5.4); §5.6 the work-energy theorem for a variable force
  (dK/dt = Fv → dK = Fdx → ∫dK = ∫Fdx); §5.7 the concept of potential energy
  (U = −W for gravity and the spring); §5.8 the conservation of mechanical energy;
  §5.9 the potential energy of a spring; §5.10 power (P_avg = W/t, P = F·v);
  §5.11 collisions (NEXT chapter's register — reference, never re-derive).
- OpenStax UP1 (internet, CC BY, fetched at the RUN 22 open, logged in
  SOURCE_LOG.md): §7.1 Work (dW = F·dr, the crate-at-an-angle register, positive/
  negative/zero census, W_f = −f_k·|l| for friction, W_grav = −mg(y_B − y_A));
  §8.1 Potential Energy of a System (ΔU = −W, U(y) = mgy + const, U(x) = ½kx² +
  const, the F = −ax² example SHAPE — our World C4/V1 are our own); §8.2
  Conservative and Non-Conservative Forces (path independence Eq. 8.8, the closed
  loop Eq. 8.9, the 2-D exact-differential test dF_x/dy = dF_y/dx Eq. 8.10,
  F_l = −dU/dl Eq. 8.11); §8.3 Conservation of Energy (W_nc = Δ(K + U) Eq. 8.12,
  the pendulum/air-resistance example shapes); §8.4 Potential Energy Diagrams and
  Stability (F = −dU/dx, stable/unstable equilibria, turning points, the quartic
  coaster SHAPE — our B1/V2 landscapes are our own).
- The JEE Main 2026 physics syllabus work-energy-and-power unit (logged in
  SOURCE_LOG at the shelf's planning pass) — the competitive register: work-energy
  theorem, potential energy, conservation, power and the vertical-circle energy
  ceiling all priced exam topics.
- Halliday, Resnick & Walker (contents banked in PHYSICS_TOC_SURVEY.md) — the
  energy chapter arc and the Helmholtz history register.
- mechanics ch.1-ch.4 (the sibling chapters, shipped) — reference `pmech-*` ids
  as prerequisites exactly as the briefs say. ch.3's spring force F = −kx
  (pmech-the-force-register) is the Hooke register this chapter converts to
  energy; ch.4's vertical circles (pmech-vertical-circles) own the force reading
  of the loop — this chapter owns the ENERGY reading; cross-reference, never
  re-derive.
