# SPEC_CORE — MECHANICS ch.6 'Momentum and Collisions' (PHYSICS RUN 24, 2027-01-01)

Self-contained contract for every seat. You write ONE file:
`/home/z/my-project/lock-in/docs/research/pmech-ch06-wip/part-mech6NN.ts`.
The orchestrator owns harnesses, rasters, assembly, verification, book swap, gates, push.
RE-DERIVED after the mid-fire sandbox recycle (the fire's first wave banked two seats
that the recycle ate; the ground re-banked from context, engine 57/57 GREEN again,
keys re-probed vs the fresh 1,216-lesson bank).

## The plan (banked at the open per the pointer — the pool's 10 titles trimmed to the non-duplicative 6-seat spine, the ch.4 fold precedent)

book.ts ch.6 plannedLessons carries 10 titles with near-duplicate pairs. The honest
trim/fold pass (evidence below) retires 4 titles into their spines at the close
(the folded titles' strings leave plannedLessons; the verifier's Z census asserts
the pool retired). Six seats, no unit review (the registry plans none):

1. 6.1 Impulse and Restatement — `pmech-impulse-restatement`
   (FOLDS IN 'A New Look at Momentum': both titles restate Newton's second law in
   momentum form F = dp/dt ↔ J = Δp — one theorem, one register; NCERT keph105
   §5.11's impulse intro + keph106's momentum sections + OpenStax UP1 9.1-9.2
   carry one impulse register; no exam syllabus prices two units; both titles
   appear as pool lines only)
2. 6.2 Centre of Mass and Linear Momentum — `pmech-centre-of-mass-momentum`
   (FOLDS IN 'Centre of Mass of a Semicircular Disc': the lamina's COM-by-integration
   4R/3π is 6.2's showcase worked craft INSIDE the COM register — a worked example,
   not a unit; keph106 §6.2-6.4 carries COM by summation/integration + the motion
   of COM in one section family; OpenStax UP1 9.6 the same)
3. 6.3 Collision Taxonomy — `pmech-collision-taxonomy`
   (FOLDS IN 'Collision or Impact': the impact/impulsive-force register (crashes,
   airbags, crumple zones) IS the taxonomy's entry door; OpenStax UP1 merges them
   in 9.2 'Impulse and Collisions'; NCERT 5.11 opens classification the same way)
4. 6.4 General Equation for Direct Impact — `pmech-direct-impact-equations`
5. 6.5 Two-Dimensional Collisions — `pmech-two-dimensional-collisions`
   (FOLDS IN 'Oblique Collision of Two Discs': the smooth-disc oblique craft —
   velocity resolved along/normal to the line of impact, restitution only along
   the normal — IS the 2D method's second act; OpenStax 9.5 + the JEE oblique
   register price one unit)
6. 6.6 Collision of a Neutron with an Atom — `pmech-neutron-atom-collision`

Fold-evidence ground: every folded title's register is carried by its spine seat
(keph105/keph106 section families + OpenStax section families read this run); the
JEE 2026 mechanics unit lists momentum/collisions as ONE unit family; the on-disk
corpus greps the duplicate titles only as pool lines. Every fold title's string
leaves book.ts's ch.6 plannedLessons at the close.

## File anatomy (exact)

```ts
import type { Lesson } from '../../../src/data/library/types'

const <FAM>C = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const <FAM>F = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const <FAM>Svg = (w, h, label, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const <FAM>Txt / Line / Box / Circle / Arrow — the ch.5 helper shapes (see the shipped ch-05.ts or the pmech-ch05-wip git history)
```

- Seat helper families (prefix EVERY const with your family letters — the assembler
  asserts zero duplicate consts across the six parts):
  - 6.1 → `mech6A` · 6.2 → `mech6B` · 6.3 → `mech6C` · 6.4 → `mech6D` ·
    6.5 → `mech6E` · 6.6 → `mech6F`
  (palette const `mech6AC`, font `mech6AF`, fns `mech6ASvg/Txt/Line/Box/Circle/Arrow` for 6.1, etc.)
- Type the helper fns concretely (strings: string | string[]) —
  the file must pass `tsc --noEmit`.
- Raster rule for seats 6.1 and 6.6: ONE image block each is ALREADY provided by the
  orchestrator — do NOT write `kind: 'image'` blocks yourself; the orchestrator splices
  them in (you may reference "the photograph beside this section" in prose — say
  "the photograph" generically, the orchestrator's caption will name it). Seats
  6.2-6.5 are all-SVG by the three-instrument law (COM maps, KE ledgers, after-speed
  geometry and wall-bounce reflections are precisely the SVG instrument).

## Lesson object law

- `id` (seat brief gives it), `number` ('6.1'...'6.6'), `title` exact per brief.
- `concepts`: 5-8 short chips. `objectives`: 4-6 sentences with pinned numbers inside.
- `prerequisites`: seat brief gives the exact id array. `sources`: seat brief's exact array.
- `blocks`: narrative prose. Kinds: `heading` (text), `para` (text), `list` (ordered?, items),
  `figure` (caption + svg), `table` (caption, head, rows), `quiz`, `exercises`.

## The laws (absolute — the harness scans all of them)

1. **Word floor >= 6,000** per lesson (countLessonWords over all block text); aim
   6,300-7,000 so the chapter lands ~40,000 across six seats.
2. **Dollar law**: every `$` in prose pairs into `$...$` KaTeX spans (odd count = fail);
   ZERO `$` inside any svg string. Formula-heavy display math goes in `$...$`.
3. **Caret law (amendment 15)**: NO `^` anywhere in plain text (SVG labels, captions,
   quiz, tables, objectives). Powers are Unicode superscripts (m s⁻¹, 10⁻³, v², kg·m s⁻¹,
   10⁵, (m+M)²). Never write `m/s2` (use m/s²). Angles in SVG labels: write "30°".
   Exponents Unicode cannot express go inside `$...$` KaTeX only.
4. **Palette law**: ONLY the 11 slate hexes above. No other `#rrggbb` anywhere.
5. **No placeholders**: TODO/FIXME/XXX/undefined/NaN/【 anywhere = fail.
6. **Figures**: body `figure` blocks per seat brief (6.1-6.6: >= 4 each) — precise
   code-computed SVG in the design system, referenced by the surrounding prose, each
   with a teaching caption that starts lowercase and carries NO 'Figure N' prefix (the
   site auto-numbers); every svg has `role="img"` + `aria-label`. Graphs drawn to
   scale; KE ledgers with bars proportional to the pinned joules. NO `^` in any SVG
   text (use Unicode superscripts: v², (m+M)², 10⁻³). Amendment-16 numbering law:
   every step number/list number reads at page scale — circled badges >= 10.5 units,
   dark ink on a light disc, the semantic colour on the RING; chip labels >= 9.5 units
   with pill width computed from the label; no white-on-white self-halo.
7. **Quiz**: one `quiz` block, 5 items, each 4 options, answer per brief's key,
   every explain >= 60 chars. Keys are banked library-wide — DO NOT deviate.
8. **Exercises**: one `exercises` block, `sets` at levels L1..L6 (six sets), 12 questions
   total (2 per set), each question: `q`, `solution` >= 3 steps (strings), `answer` string.
   >= 2 questions across the sets carry `figures` (solution SVGs, same palette + role=img
   + no-$ + no-caret laws; caption accurate; figure referenced by the solution steps).
9. **Voice**: born-ELI5 (amendments 17+18) fused with the mechanics ch.1-ch.5 register —
   rich narrative prose; tiny sentences (aim <= 15 words, cap ~25); home-first analogies
   BEFORE the technical name; name-and-gloss at EVERY term's first use; warm coach voice;
   show-then-tell; never thin. The Cengage anchors kept: every formal definition opens a
   `callout` (tone 'definition') whose text carries the line "In five-year-old words: ..."
   right after the formal sentence; every worked solution keeps the Sol./Now,/So,/Hence
   staircase ending in a terminal answer line; NO step numbers.
10. **No raw book text**: NCERT keph105 §5.11 + keph106 and the OpenStax UP1 ch.9 sections
    inform structure; every sentence is ours. Study-never-reproduce: no NCERT/OpenStax
    example is copied — the numbers used in THIS chapter are the pinned Worlds below,
    never the book's own example values.

## Chapter ladder (seat 6.1 lists it in its opening `list` block)

1. Impulse and Restatement — `pmech-impulse-restatement`
2. Centre of Mass and Linear Momentum — `pmech-centre-of-mass-momentum`
3. Collision Taxonomy — `pmech-collision-taxonomy`
4. General Equation for Direct Impact — `pmech-direct-impact-equations`
5. Two-Dimensional Collisions — `pmech-two-dimensional-collisions`
6. Collision of a Neutron with an Atom — `pmech-neutron-atom-collision`

## Quiz keys (probed FREE vs the fresh live 1,216-lesson bank, pairwise distinct, spread >= 3)

6.1 [0,0,1,1,2] · 6.2 [0,0,3,2,3] · 6.3 [0,2,0,1,1] · 6.4 [0,2,2,3,3] · 6.5 [0,3,0,2,3] · 6.6 [0,3,2,2,0]

## Prerequisites chain

6.1 ← ['pmech-energy-shortcut', 'pmech-power-rate-of-work'] (the ch.5 close)
6.2 ← ['pmech-impulse-restatement']
6.3 ← ['pmech-centre-of-mass-momentum']
6.4 ← ['pmech-collision-taxonomy']
6.5 ← ['pmech-direct-impact-equations']
6.6 ← ['pmech-two-dimensional-collisions']

## Sources (exact arrays, every seat)

['ncert-class-11-keph105-106', 'openstax-up1-ch9']

## Seat-specific pinned registers (each seat quotes ONLY its own — engine truth, never memory)

**6.1 Impulse and Restatement (mech6A)** — World 6A-1 the carrom striker: mass 20 g,
finger contact Δt = 8 ms, average force 25 N → impulse J = 0.2 N·s → Δv = 10 m/s.
World 6A-2 the airbag mirror: 60 kg driver at 15 m/s carries p = 900 kg·m/s; the
airbag's 0.30 s stop prices F_avg = 3,000 N; the hard wheel's 0.03 s stop prices
30,000 N — the tenfold ratio (10×). World 6A-3 the triangular F-t push: base
0.05 s, peak 80 N → area J = 2.0 N·s → on a 0.8 kg ball Δv = 2.5 m/s. The
restatement register: F = Δp/Δt; the impulse-momentum theorem J = Δp; impulse is
the AREA under the F-t curve.

**6.2 Centre of Mass and Linear Momentum (mech6B)** — World 6B-1 the two-particle
census: 2 kg at x = 1 m and 4 kg at x = 4 m → x_cm = 3.0 m. World 6B-2 the binary
roster: 1 kg at 0 and 3 kg at 2 m → x_cm = 1.5 m. World 6B-3 the semicircular
lamina: y_cm = 4R/(3π) = 0.424413·R; R = 0.60 m → y_cm = 0.2546 m from the flat
edge (the strip-integration walk). World 6B-4 the velocity census: 3 kg at
+4 m/s and 5 kg at −2 m/s → v_cm = 0.25 m/s; p_total = M·v_cm = 2.0 kg·m/s. The
third-law conservation argument; the COM as the system's diplomat.

**6.3 Collision Taxonomy (mech6C)** — World 6C-1 the sticky pair (perfectly
inelastic, e = 0): 2 kg at 3 m/s meets 2 kg at −1 m/s → v = 1 m/s; KE 10 J → 2 J;
8 J lost (the maximum-loss register). World 6C-2 the bounce gauge: dropped 2.0 m,
rebounds 1.28 m → e = √(h′/h) = 0.8. World 6C-4 super-elastic: 11 J → 12 J (the
loaded spring releases 1 J). The e bands: e = 1 elastic; 0 < e < 1 inelastic;
e = 0 perfectly inelastic; momentum ALWAYS conserved, KE only by exception.

**6.4 General Equation for Direct Impact (mech6D)** — the 1D machine: momentum
m1u1 + m2u2 = m1v1 + m2v2 PLUS restitution v2 − v1 = e(u1 − u2). World 6D-1 the
elastic solve (e = 1): 2 kg at 6 m/s meets 4 kg at 2 m/s (same direction) →
v1′ = 0.6667 m/s, v2′ = 4.6667 m/s; p 20 = 20; KE 44 J = 44 J. World 6D-2 the
equal-mass exchange: both 3 kg at 5 and 1 m/s → they exchange (1 and 5 m/s).
World 6D-3 the rest-target e-walk: 4 kg at 8 m/s meets 6 kg at rest with e = 0.5
→ v1′ = 0.8 m/s, v2′ = 4.8 m/s; p 32 = 32; KE 128 J → 70.4 J; 57.6 J lost. The
e-census law: separation speed = e × approach speed. Elastic special cases: equal
masses exchange; the target-at-rest elastic share v2′ = 2m1·u1/(m1+m2).

**6.5 Two-Dimensional Collisions (mech6E)** — the 2D method: momentum bookkeeping
per component; the line of impact; restitution acts ONLY along the normal (the
folded oblique-disc craft). World 6E-2 the billiard split: A (0.2 kg) at 3 m/s
strikes identical B at rest; after, A runs 30° above the original line, B 60°
below → v_A′ = 2.598 m/s, v_B′ = 1.5 m/s; y-components cancel (0.2599 kg·m s⁻¹
each way); x-momentum 0.6 kg·m s⁻¹ holds; KE 0.9 J holds; the 90° law for
identical elastic pairs (one at rest). World 6E-3 the wall bounce: θ = 30° in,
e = 0.8 → tan θ′ = 0.8·tan 30° → θ′ = 24.79°; out-speed = 0.9539·u (the factor
√(cos²30° + e²·sin²30°) = √0.91).

**6.6 Collision of a Neutron with an Atom (mech6F)** — the head-on elastic,
target at rest (6.4's machine with e = 1): the energy-transfer fraction
f = 4mM/(m+M)²; the rebound law v1′ = ((m−M)/(m+M))·u. The roster: hydrogen
f = 1.000 (the neutron STOPS, v1′ = 0); deuterium f = 8/9 = 0.8889, v1′ = −u/3;
carbon-12 f = 48/169 = 0.2840, v1′ = −11u/13 (rebounds at 0.8462u); lead-206
f = 0.01923, v1′ = −205u/207 (rebounds at 0.9615u). The moderation census:
2 MeV → thermal 0.025 eV (a factor 8×10⁷); each head-on carbon hit leaves factor
0.71598 → n = ln(8×10⁷)/ln(1/0.71598) = 54.6 → ~55 hits; hydrogen ~1 head-on hit.
The honest note: head-on is the idealisation; real moderation glances; water and
graphite moderate, lead loses.
