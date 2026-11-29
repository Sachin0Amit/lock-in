# SPEC geo803 — GEOMETRY lesson 8.3 'Tangents and Similar Figures by Construction' (RUN 137, seat C, Task ID 5-C)

You are ONE authoring agent in the maths-lane swarm of the LockIn Library repo at
/home/z/my-project. Other agents write the OTHER lessons in parallel — you own ONLY the two
files below. Read NOTHING of the protocol; this spec + the exemplar + the types file are your
whole world.

## Deliverables (both under docs/research/geo-ch08-wip/)

1. **part-geo803.ts** — the complete lesson object (structure exemplar:
   docs/research/geo-ch07-wip/part-geo701.ts — READ IT FIRST: lines 1–70 for the helper/palette
   pattern, one full theory section, one full exercises block; mimic the shape EXACTLY).
2. **v-geo803.ts** — the verify-first ENGINE + PIN harness (exemplar: v-geo71.ts in the same
   dir — READ IT: ENGINE section with the pure-math checks, PIN section that imports
   './part-geo803' behind an `existsSync(new URL('./part-geo803.ts', import.meta.url))` guard
   (staged-seat tolerant: missing part = engine-only, exit 0), then `await runPins()` and the
   same bottom-harness verdict print as the exemplar). Run `cd /home/z/my-project && bun run
   docs/research/geo-ch08-wip/v-geo803.ts` and iterate until **ALL GREEN**.

## STAGED-SEAT LAW (binding)

Write part-geo803.ts EARLY AND OFTEN: first Write lands header + palette + helpers + opening
sections in your first minutes; then APPEND section by section (Edit-insert each before the
final `/* -- APPEND TAIL (sections land above this line) -- */` marker). Valid TypeScript at
EVERY stop point. Same for v-geo803.ts (engine first, pins second).

## Lesson identity (verbatim census)

- id: `geo-tangents-and-similar-figures-by-construction` · number: `'8.3'` · title:
  `'Tangents and Similar Figures by Construction'` (EXACT).
- prerequisites: `['geo-bisectors-perpendiculars-and-standard-triangles',
  'geo-tangents-and-the-alternate-segment-theorem', 'geo-similar-figures-same-shape-at-any-scale',
  'geo-the-similarity-criteria-aa-sas-sss']`
- concepts: 'tangent from an external point', 'circle on a diameter (Thales)',
  'tangent length engine', 'ratio division of a segment', 'scale-factor construction',
  'Basic Proportionality Theorem justification'.
- objectives: 5–7 lines. sources: `['geo-ch08-master-plan']`.

## Palette c83 (deep burnt-orange family — hard hexes)

ink `#7c2d12` · mid `#c2410c` · teal `#0d9488` · amber `#d97706` · orange `#ea580c` ·
red `#dc2626` · green `#16a34a` · panel `#ffedd5` · panel2 `#fef3c7` · sep `#fed7aa` ·
faint `#fdba74` · white `#ffffff` · paper `#fff7ed`. Prefix ALL helpers/consts geo83 (c83,
geo83Txt, geo83Line, geo83Dot, geo83Poly, geo83RA, geo83Head, geo83Arc …) — self-namespaced,
no other palette. SVG text plain (no $, no TeX; minus U+2212). role="img" + title/desc on
every figure svg; stroke-width ≥ 1.2; labels match prose; no overlap/clipping at 390/1280.

## The pinned numbers (scripts/pin_check_geo137.py 73/73 GREEN — engine wins over spec)

- Tangent engine √(d²−r²): r=3, d=5 → 4 (the 3-4-5 register).
- Circle-on-OP-as-diameter method: O(0,0) r=3, P(5,0) → diameter circle centre (2.5,0)
  r=2.5; contact points x=9/5=1.8, y=±12/5=±2.4 (Thales: ∠OTP=90° on the diameter circle);
  tangent length from P(5,0) to T(1.8,2.4) = √(3.2²+2.4²) = 4 EXACTLY; both contacts give
  the same length (the kite OATB: OA=OB=3, TA=TB=4).
- Angle between the tangents: half-angle at P = arcsin(3/5) = 36.8698976°; full
  73.7397953°; equals 180° − central 106.2602047° (agrees with the ch.7 engine).
- Point-ON-circle tangent (Euclid III.17): perpendicular to the radius at the contact;
  witness T(3,4) on r=5 — tangent direction (−4,3), dot with (3,4) = 0.
- Ratio division: AB=10, 3:2 → AC=6, CB=4; the ray AX ladder with 5 equal steps; the
  parallel through step 3; justified BY the Basic Proportionality Theorem (AA3/A3A5 = AC/CB).
- Scale factors on the 3-4-5: ×3/2 → 4.5, 6, 7.5 (SSS similar; area ratio (3/2)² = 9/4;
  area 6 → 13.5); ×3/5 → 1.8, 2.4, 3.0 (the scale<1 case built on the smaller side first).
- The two-scale honesty: scale>1 extends the ray ladder BEYOND the base end; scale<1 builds
  INSIDE (the NCERT 11.2 register, re-expressed as our own).

## Content arc (sections in this order)

1. The tangent problem restated as a construction problem: tangents FROM an external point
   (III.16-17 ground) — why the contact point must see OP at 90°.
2. Construction A (the classic): perpendicular bisector of OP → the circle on OP as diameter
   → its intersections with the given circle are the contacts (Thales does the proof) —
   numbered script + justification + figure with the kite OATB.
3. Construction B (point on the circle): the perpendicular to the radius at the contact
   (III.17) + figure; the tangent-length engine √(d²−r²) as the built-in check.
4. The angle census of the tangent pair (the kite's symmetry; 180° − central; the arcsin
   half-angle view) — reuse the ch.7 engines honestly.
5. Division of a segment in a given ratio m:n (the ray-ladder construction, BOTH NCERT
   methods re-expressed as ours) justified by the Basic Proportionality Theorem + figure.
6. Constructing a similar triangle per scale factor k: the k>1 and k<1 situations (the
   ray-ladder scales the base first; the parallels carry the apex), SSS/AA verification of
   the output + figure; the area-ratio square law as the check habit.
7. Exam-corner mapping (CBSE/X constructions registers) + the verify-your-own-output habit.

## Blocks (the BOOK_FORMAT contract — the exemplar shows each)

- ≥ 3 `example` Illustrations (Cengage chain; crisp titles; steps arrays; connectives; no
  step numbers; terminal answer).
- ≥ 2 `derivation` blocks (why the diameter-circle intersections ARE the contacts — the
  Thales/converse argument; why the ladder+bisector method divides in the asked ratio via BPT).
- ≥ 1 `equation` with \tag; ≥ 1 `table` (the two tangent constructions side by side, or the
  k>1/k<1 register); ≥ 1 `terms`; ≥ 2 `callout` mix; `formula` cards; `list` marker 'roman'
  where apt.
- ≥ 8 body `figure` SVGs (the external-point problem plate; construction A step panel; the
  kite OATB with right angles; construction B; the ratio ladder 3:2; the k=3/2 build; the
  k=3/5 build; the tangent-angle census dial).
- `quiz`: EXACTLY 5 items, 5 options each, answer indices **[3,0,1,2,4]** (PINNED).
- `exercises`: **15 questions**, L1→L6 spread (≈3-3-3-2-2-2), each with full worked
  `solution` steps array + terminal `answer`; include: a full tangent construction with the
  length check (√(d²−r²)); a ratio division 3:2 with BPT justification; a k=3/2 and a k=3/5
  similar-triangle build with SSS verification; the point-on-circle tangent; one L5
  two-circle tangent pair (common tangents cross-link, honest pointer to ch.7's lesson);
  one L6: why exactly TWO tangents exist from an external point (power-of-a-point reading).
- ≥ 3 SOLUTION figures (the diameter-circle step plate, the ladder, a scale build).

## TeX-escaping law (ABSOLUTE)

Every backslash inside a TS string literal is DOUBLED (`$\\frac{1}{2}$`, `$\\sqrt{9}$`,
`\\triangle`). Never single. `result:` fields ride `$...$` clause-wise; derivation titles and
step labels PLAIN. Inline prose math inside `$...$`.

## Words + honesty

Floor: **≥ 8,000 words** (pin harness asserts; aim 9–10k). Every printed number appears in
v-geo803.ts; exam-style items labelled; study-never-reproduce; ids stable; no other lesson's
content.

Return (final message): the two file paths + a ≤15-line summary (word count, engine/pins
score, figures count, quiz key echo).
