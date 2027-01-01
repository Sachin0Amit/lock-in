# SPEC_CORE — MECHANICS ch.7 'Rotational Dynamics' (PHYSICS RUN 26, 2027-01-02)

Self-contained contract for every seat. You write ONE file:
`/home/z/my-project/lock-in/docs/research/pmech-ch07-wip/part-mech7NN.ts`.
The orchestrator owns harnesses, rasters, assembly, verification, book swap, gates, push.
Ground banked this fire: pin engine `scripts/pin_check_pmech7.py` 75/75 ALL GREEN;
keys probed FREE vs the live 1,258-lesson bank (`scripts/pmech7_key_census.ts`).

## The plan (the pool's 23 planned titles trimmed to the non-duplicative 7-seat spine, the ch.4/ch.6 fold precedent)

book.ts ch.7 plannedLessons carries 23 titles with heavy near-duplicate families.
The honest trim/fold pass (evidence below) retires 16 titles into their spines at
the close (the folded titles' strings leave plannedLessons; the verifier census
asserts the pool retired). Seven seats:

1. 7.1 Torque and Inertia — `pmech-torque-inertia`
   (FOLDS IN 'Calculation of Torque' + 'Couple': torque's moment-arm craft and
   the couple register are ONE section family — keph106 §6.7.1 'Moment of force
   (Torque)' defines τ = r×F, the moment arm, and names the couple in the same
   section family; no exam syllabus prices a separate 'calculation of torque'
   unit; both titles appear as pool lines only)
2. 7.2 The Axis Theorems — `pmech-axis-theorems`
   (FOLDS IN 'MI of a Square Lamina About Its Diagonal' + 'MI of a Triangular
   Lamina About Its Base' + 'Radius of Gyration': the perpendicular/parallel
   axis theorems ARE the machine that computes those lamina MIs and k — keph106
   §6.9 'Moment of Inertia' + its theorems carry the register; the lamina MIs
   are worked cases inside the theorems seat, k = √(I/M) one definition)
3. 7.3 Rolling Craft — `pmech-rolling-craft`
   (FOLDS IN 'Rolling without Slipping: Rings, Cylinders and Spheres' +
   'Finding Instantaneous Axis of Rotation in Different Situations' + 'Rolling
   as Pure Rotation About Point of Contact': v = ωR, the contact-point
   instantaneous axis, and the shape race are ONE register — keph106 §6.11
   'Dynamics of rotational motion about a fixed axis' ends in rolling; the JEE
   rotation unit prices rolling as one family; three pool titles describe the
   same craft from three doors)
4. 7.4 Angular Momentum — `pmech-angular-momentum`
   (keph106 §6.7.2 'Angular momentum of a particle' + §6.12 'Angular momentum
   in case of rotation about a fixed axis' + §6.12.1 conservation — the
   ice-skater ledger; the gyroscope named gently at the end)
5. 7.5 Rigid-Body Equilibrium and the Torque Balance — `pmech-rigid-equilibrium`
   (FOLDS IN 'Conditions for Equilibrium' + 'Toppling and Shifting of Normal
   Reaction' + 'Representing Normal Reaction in Different Situations': the two
   equilibrium conditions, the principle of moments, the ladder register, and
   the normal-reaction/toppling craft are ONE family — keph106 §6.8 'Equilibrium
   of a rigid body' + §6.8.1 principle of moments + §6.8.2 centre of gravity)
6. 7.6 Combined Translation and Rotation — `pmech-combined-trans-rot`
   (FOLDS IN 'Constraints on a Rod Having Combined Translational and Rotational
   Motion' + 'Dynamics of Combination of Translation and Rotation': the rod
   constraint walk and the pulled/spooled body are the same combined-motion
   machine — keph106 §6.11's rolling dynamics + the JEE combined-motion unit)
7. 7.7 The Rotation Register — `pmech-rotation-register` (the unit review)
   (FOLDS IN 'The Eigenvalues of the Inertia Tensor and the Principal Axis
   Transformation' + 'The Eigenvalue Equation and the Principal Axis
   Transformation' (a near-duplicate pair) + 'Finite Rotations' + 'Infinitesimal
   Rotations' + 'The Heavy Symmetrical Top with One Point Fixed': these are the
   university-register horizon — named honestly in the review's beyond-first-
   principles register, never computed here; the review carries the chapter
   census, the key results table, and the mixed exercise walk)

Fold-evidence ground: keph106 §6.5-§6.12 (the on-disk rotations reference,
103,157 chars) carries the whole chapter in five section families; OpenStax
UP1 ch.10-11 carry the same arc; the JEE 2026 mechanics unit lists 'Rotational
Motion' as ONE unit family; the pool's duplicate families (14/16 identical
topic; 4/7/9 one rolling craft; 12/23 one equilibrium-normal register) price
no separate units. Every fold title's string leaves book.ts's ch.7
plannedLessons at the close.

## File anatomy (exact)

```ts
import type { Lesson } from '../../../src/data/library/types'

const <FAM>C = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const <FAM>F = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const <FAM>Svg = (w: number, h: number, label: string, body: string | string[]): string => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const <FAM>Txt = (x: number, y: number, s: string, size = 13, color = <FAM>C.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${<FAM>F}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const <FAM>Line = (x1: number, y1: number, x2: number, y2: number, color = <FAM>C.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const <FAM>Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, rx = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" rx="${rx}"/>`
const <FAM>Circle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const <FAM>Arrow = (x1: number, y1: number, x2: number, y2: number, color = <FAM>C.ink, w = 2.5): string =>
  `<defs><marker id="m${x1}${y1}${x2}${y2}" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="${color}"/></marker></defs><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" marker-end="url(#m${x1}${y1}${x2}${y2})" stroke-linecap="round"/>`
const <FAM>Arc = (cx: number, cy: number, r: number, a1: number, a2: number, color = <FAM>C.mid, w = 2): string => {
  const rad = (d: number): number => (d * Math.PI) / 180
  const x1 = cx + r * Math.cos(rad(a1)), y1 = cy + r * Math.sin(rad(a1))
  const x2 = cx + r * Math.cos(rad(a2)), y2 = cy + r * Math.sin(rad(a2))
  return `<path d="M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}
```

- Seat helper families (prefix EVERY const with your family letters — the assembler
  asserts zero duplicate consts across the seven parts):
  - 7.1 → `mech7A` · 7.2 → `mech7B` · 7.3 → `mech7C` · 7.4 → `mech7D` ·
    7.5 → `mech7E` · 7.6 → `mech7F` · 7.7 → `mech7G`
  (palette const `mech7AC`, font `mech7AF`, fns `mech7ASvg/Txt/Line/Box/Circle/Arrow/Arc` for 7.1, etc.)
- Type the helper fns concretely (strings: string | string[]) —
  the file must pass `tsc --noEmit`.
- Raster rule for seats 7.3 and 7.4: ONE image block each is ALREADY provided by the
  orchestrator — do NOT write `kind: 'image'` blocks yourself; the orchestrator splices
  them in (you may reference "the photograph beside this section" in prose — say
  "the photograph" generically, the orchestrator's caption will name it). Seats
  7.1, 7.2, 7.5, 7.6, 7.7 are all-SVG by the three-instrument law (torque arms,
  lamina geometry, ladder free-body diagrams, spool/rod kinematics and the census
  table are precisely the SVG instrument).

## Lesson object law

- `id` (seat brief gives it), `number` ('7.1'...'7.7'), `title` exact per brief.
- `concepts`: 5-8 short chips. `objectives`: 4-6 sentences with pinned numbers inside.
- `prerequisites`: seat brief gives the exact id array. `sources`: seat brief's exact array.
- `blocks`: narrative prose. Kinds: `heading` (text), `para` (text), `list` (ordered?, items),
  `figure` (caption + svg), `table` (caption, head, rows), `quiz`, `exercises`.

## The laws (absolute — the harness scans all of them)

1. **Word floor >= 6,000** per lesson (countLessonWords over all block text); aim
   6,300-7,200 so the chapter lands ~46,000 across seven seats.
2. **Dollar law**: every `$` in prose pairs into `$...$` KaTeX spans (odd count = fail);
   ZERO `$` inside any svg string. Formula-heavy display math goes in `$...$`.
3. **Caret law (amendment 15)**: NO `^` anywhere in plain text (SVG labels, captions,
   quiz, tables, objectives). Powers are Unicode superscripts (m s⁻¹, 10⁻³, v², kg·m²,
   rad s⁻¹, (M+m)²). Never write `m/s2` (use m/s²). Angles in SVG labels: write "30°".
   Exponents Unicode cannot express go inside `$...$` KaTeX only.
4. **Palette law**: ONLY the slate hexes above. No other `#rrggbb` anywhere.
5. **No placeholders**: TODO/FIXME/XXX/undefined/NaN/【 anywhere = fail.
6. **Figures**: body `figure` blocks per seat brief (7.1-7.7: >= 4 each) — precise
   code-computed SVG in the design system, referenced by the surrounding prose, each
   with a teaching caption that starts lowercase and carries NO 'Figure N' prefix (the
   site auto-numbers); every svg has `role="img"` + `aria-label`. Graphs drawn to
   scale; KE ledgers with bars proportional to the pinned joules. NO `^` in any SVG
   text (use Unicode superscripts: v², (m+M)², 10⁻³). Amendment-16 numbering law:
   every step number/list number reads at page scale — circled badges >= 10.5 units,
   dark ink on a light disc, the semantic colour on the RING; chip labels >= 9.5 units
   with pill width computed from the label; no white-on-white self-halo. THE OVERLAP
   LAW (the amendment-16 auditor runs on every shipped figure): no two text labels'
   bboxes may overlap; no label may touch a line/arrow/circle/rect it does not own
   (a label fully inside its own box is legal); give every label >= 4 units of clear
   air on every side; arrows and their labels live on opposite sides of the drawn line.
7. **Quiz**: one `quiz` block, 5 items, each 4 options, answer per brief's key,
   every explain >= 60 chars. Keys are banked library-wide — DO NOT deviate.
8. **Exercises**: one `exercises` block, `sets` at levels L1..L6 (six sets), 12 questions
   total (2 per set), each question: `q`, `solution` >= 3 steps (strings), `answer` string.
   >= 2 questions across the sets carry `figures` (solution SVGs, same palette + role=img
   + no-$ + no-caret laws; caption accurate; figure referenced by the solution steps).
9. **Voice**: born-ELI5 (amendments 17+18) fused with the mechanics ch.1-ch.6 register —
   rich narrative prose; tiny sentences (aim <= 15 words, cap ~25); home-first analogies
   BEFORE the technical name; name-and-gloss at EVERY term's first use; warm coach voice;
   show-then-tell; never thin. The Cengage anchors kept: every formal definition opens a
   `callout` (tone 'definition') whose text carries the line "In five-year-old words: ..."
   right after the formal sentence; every worked solution keeps the Sol./Now,/So,/Hence
   staircase ending in a terminal answer line; NO step numbers.
10. **No raw book text**: NCERT keph106 §6.5-§6.12 and the OpenStax UP1 ch.10-11
    sections inform structure; every sentence is ours. Study-never-reproduce: no
    NCERT/OpenStax example is copied — the numbers used in THIS chapter are the
    pinned Worlds below, never the book's own example values.

## Chapter ladder (seat 7.1 lists it in its opening `list` block)

1. Torque and Inertia — `pmech-torque-inertia`
2. The Axis Theorems — `pmech-axis-theorems`
3. Rolling Craft — `pmech-rolling-craft`
4. Angular Momentum — `pmech-angular-momentum`
5. Rigid-Body Equilibrium and the Torque Balance — `pmech-rigid-equilibrium`
6. Combined Translation and Rotation — `pmech-combined-trans-rot`
7. The Rotation Register — `pmech-rotation-register`

## Quiz keys (probed FREE vs the live 1,258-lesson bank, pairwise distinct, spread >= 3)

7.1 [0,0,1,1,3] · 7.2 [0,1,0,0,3] · 7.3 [0,2,1,0,0] · 7.4 [0,2,3,2,2] · 7.5 [0,3,1,1,3] · 7.6 [0,3,2,3,3] · 7.7 [1,0,0,2,0]

## Prerequisites chain

7.1 ← ['pmech-neutron-atom-collision'] (the ch.6 close)
7.2 ← ['pmech-torque-inertia']
7.3 ← ['pmech-axis-theorems']
7.4 ← ['pmech-rolling-craft']
7.5 ← ['pmech-torque-inertia']
7.6 ← ['pmech-rolling-craft']
7.7 ← ['pmech-angular-momentum']

## Sources (exact arrays, every seat)

['ncert-class-11-keph106', 'openstax-up1-ch10-11']

## Seat-specific pinned registers (each seat quotes ONLY its own — engine truth, never memory)

**7.1 Torque and Inertia (mech7A)** — World 7A-1 the spanner: 15 N at r = 0.30 m
perpendicular → τ = 4.50 N·m; the same force at 60° → τ = 3.8971 N·m (τ = rF sin θ;
the moment arm d = r sin θ = 0.2598 m). World 7A-2 the couple: two 10 N forces,
arm 0.24 m → τ = 2.40 N·m, the same about ANY axis (10×0.34 − 10×0.10 = 2.4 the
walk). World 7A-3 the balance: 20 N at 0.45 m vs F at 0.60 m → F = 15 N (the
torque balance). World 7A-4 the grindstone bridge: I = 0.90 kg·m², τ = 4.5 N·m →
α = 5 rad s⁻²; ω = 20 rad s⁻¹ after 4 s from rest (τ = Iα — Newton's second law
for rotation). Torque's sign craft: counterclockwise positive.

**7.2 The Axis Theorems (mech7B)** — World 7B-1 the square lamina M = 2 kg,
a = 0.40 m: I_z = Ma²/6 = 0.0533333 kg·m² (perpendicular-axis); I_side = Ma²/12
= 0.0266667; I_diagonal = Ma²/12 = 0.0266667 (the symmetry walk: I_x = I_y,
I_z = I_x + I_y); I_edge = Ma²/3 = 0.1066667 (parallel-axis: I_cm + M(a/2)²).
World 7B-2 the triangular lamina M = 1.2 kg, h = 0.30 m: I_base = Mh²/6
= 0.018 kg·m². World 7B-3 radius of gyration: k = √(I/M) = a/√6 = 0.1632993 m
for the square's z-axis. World 7B-4 the rod: L = 1.2 m, M = 0.5 kg: I_end =
ML²/3 = 0.24, I_centre = ML²/12 = 0.06, k_end = L/√3 = 0.6928203 m; the
parallel-axis walk I_end − I_centre = M(L/2)² = 0.18.

**7.3 Rolling Craft (mech7C)** — World 7C-1 the rolling cylinder M = 3 kg,
R = 0.20 m at v = 2 m/s: ω = v/R = 10 rad s⁻¹; KE_trans = 6 J, KE_rot = 3 J,
KE = 9 J (rot/trans = ½ for the solid cylinder). World 7C-2 the race down
h = 1.00 m (v = √(2gh/(1 + k²/R²))): solid sphere √(10gh/7) = 3.7417 > solid
cylinder √(4gh/3) = 3.6148 > hollow sphere √(6gh/5) = 3.4293 > ring √(gh)
= 3.1305 m/s — mass and radius cancel; only the shape factor rides. World 7C-3
the incline check: solid cylinder down 30°, h = 1.00 m → L = 2.00 m; a =
g sin 30°/1.5 = 3.2667 m s⁻²; t = 1.10657 s; v = a·t = 3.6148 ✓ (consistency
with 7C-2). World 7C-4 the pulled cylinder (the honest friction surprise):
F = 6 N at the centre, M = 2 kg, R = 0.10 m, I = ½MR²: a = F/(M + I/R²) =
2 m s⁻²; α = 20 rad s⁻²; friction f = Iα/R = 2.0 N pointing FORWARD (F − f =
Ma holds: 6 − 2 = 4). World 7C-5 the instantaneous axis: contact point speed 0,
centre v = 2 m/s, top 2v = 4 m/s (pure rotation about the contact point).

**7.4 Angular Momentum (mech7D)** — World 7D-1 the skater: I 2.0 → 0.80 kg·m²,
ω₁ = 3.0 rad s⁻¹ → L = 6.0 kg·m² s⁻¹ conserved → ω₂ = 7.5 rad s⁻¹; KE 9 J →
22.5 J (ratio 2.5 — the arms-in work). World 7D-2 the point-mass circle:
0.5 kg at 4 m/s on r = 0.80 m → L = mvr = 1.6 kg·m² s⁻¹. World 7D-3 the
bullet-door: 0.02 kg at 300 m/s embeds at a 1.0 m hinge arm, I_door =
2.5 kg·m² → L = 6.0; I_after = 2.52 → ω = 2.38095 rad s⁻¹. World 7D-4 τ = dL/dt:
τ = 0.8 N·m on I = 1.6 kg·m² for 3 s → ΔL = 2.4, Δω = 1.5 rad s⁻¹. The
gyroscope named gently: a spinning top holds its direction — the honest note
that the full precession craft lives in the university register.

**7.5 Rigid-Body Equilibrium and the Torque Balance (mech7E)** — World 7E-1 the
seesaw: 30 kg at 1.2 m balances 45 kg at 0.8 m (the principle of moments).
World 7E-2 the ladder: 4.0 m uniform ladder, 12 kg (120 N), base 2.0 m from a
smooth wall (top at height 2√3 = 3.4641 m), person 600 N at 3.0 m along the
ladder, μ_floor = 0.5: moments about the base give H = 170√3 = 294.449 N (wall
push); N_floor = 720 N; needed friction 294.449 ≤ μN = 360 — the ladder HOLDS
(the safe margin). World 7E-3 the toppling walk: 6.0 kg box, 0.40 m wide ×
1.20 m tall, pushed at height 0.90 m, μ = 0.35: slide force 20.58 N vs tip
force W(w/2)/h_push = 13.0667 N — TIPS FIRST. World 7E-4 the plank: 4.0 m
plank 20 kg (200 N) with 80 N at 1.0 m from A: N_B = 120 N, N_A = 160 N
(both books close: 280 N total). The two conditions: ΣF = 0 and Στ = 0;
normal reactions SHIFT — that is their job.

**7.6 Combined Translation and Rotation (mech7F)** — World 7F-1 the rod on two
axes: rod A on the floor, B on the wall, length fixed; at θ = 30° with the
floor, v_A = 2.0 m/s → v_B = v_A/tan 30° = 2√3 = 3.4641 m/s (the constraint
walk x² + y² = L² → x·ẋ + y·ẏ = 0). World 7F-2 the spool: outer R = 0.20 m,
axle r = 0.10 m, I = 0.12 kg·m², M = 3 kg, string pulled F = 9 N from the top
of the axle: moments about the contact point: τ = F(R + r) = 2.7 N·m;
I_contact = I + MR² = 0.24 → α = 11.25 rad s⁻²; a = αR = 2.25 m s⁻²; friction
= Ma − F = −2.25 N (BACKWARD — the honest surprise). World 7F-3 the yoyo drop:
solid disc M = 0.2 kg, R = 0.05 m: a = g/(1 + I/MR²) = 6.5333 m s⁻²;
T = M(g − a) = 0.65333 N (torque check T·R = I·a/R holds).

**7.7 The Rotation Register (mech7G, the unit review)** — the census walk: all
six spine seats' key results in one table (the pin numbers above restated);
World 7G-1 the mixed walk: solid sphere rolls down h = 0.80 m → v = √(10gh/7)
= 3.3466 m/s (7C-2's law re-walked); the torque-balance ladder re-checked in
one line (H = 170√3, holds). The beyond-first-principles register (named,
never computed): the inertia tensor and its eigenvalues — the principal-axis
transformation; finite vs infinitesimal rotations (finite rotations do NOT
commute; infinitesimal ones do — that is why angular velocity is a vector);
the heavy symmetrical top with one point fixed and its slow precession. The
honest note: these live in the university register, beyond this book's first
-tools promise; the chapter's own craft — torque, the axis theorems, rolling,
angular momentum, equilibrium, combined motion — is complete.
