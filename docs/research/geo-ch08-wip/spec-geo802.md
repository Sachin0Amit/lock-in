# SPEC geo802 — GEOMETRY lesson 8.2 'Bisectors, Perpendiculars and Standard Triangles' (RUN 137, seat B, Task ID 5-B)

You are ONE authoring agent in the maths-lane swarm of the LockIn Library repo at
/home/z/my-project. Other agents write the OTHER lessons in parallel — you own ONLY the two
files below. Read NOTHING of the protocol; this spec + the exemplar + the types file are your
whole world.

## Deliverables (both under docs/research/geo-ch08-wip/)

1. **part-geo802.ts** — the complete lesson object (structure exemplar:
   docs/research/geo-ch07-wip/part-geo701.ts — READ IT FIRST: lines 1–70 for the helper/palette
   pattern, one full theory section, one full exercises block; mimic the shape EXACTLY).
2. **v-geo802.ts** — the verify-first ENGINE + PIN harness (exemplar: v-geo71.ts in the same
   dir — READ IT: ENGINE section with the pure-math checks, PIN section that imports
   './part-geo802' behind an `existsSync(new URL('./part-geo802.ts', import.meta.url))` guard
   (staged-seat tolerant: missing part = engine-only, exit 0), then `await runPins()` and the
   same bottom-harness verdict print as the exemplar). Run `cd /home/z/my-project && bun run
   docs/research/geo-ch08-wip/v-geo802.ts` and iterate until **ALL GREEN**.

## STAGED-SEAT LAW (binding)

Write part-geo802.ts EARLY AND OFTEN: first Write lands header + palette + helpers + opening
sections in your first minutes; then APPEND section by section (Edit-insert each before the
final `/* -- APPEND TAIL (sections land above this line) -- */` marker). Valid TypeScript at
EVERY stop point. Same for v-geo802.ts (engine first, pins second).

## Lesson identity (verbatim census)

- id: `geo-bisectors-perpendiculars-and-standard-triangles` · number: `'8.2'` · title:
  `'Bisectors, Perpendiculars and Standard Triangles'` (EXACT).
- prerequisites: `['geo-the-compass-and-straightedge-discipline',
  'geo-the-congruence-criteria-sas-asa-aas-sss-rhs', 'geo-isosceles-triangles-the-classic-consequences',
  'geo-pythagoras-proved-the-theorem-earned']`
- concepts: 'perpendicular bisector', 'angle bisector', 'rhombus witness', 'SSS construction',
  'SAS/ASA/RHS', 'CPCT justification'.
- objectives: 5–7 lines. sources: `['geo-ch08-master-plan']`.

## Palette c82 (deep plum family — hard hexes)

ink `#701a75` · mid `#a21caf` · teal `#0f766e` · amber `#d97706` · orange `#ea580c` ·
red `#dc2626` · green `#16a34a` · panel `#fae8ff` · panel2 `#fef3c7` · sep `#f5d0fe` ·
faint `#d8b4fe` · white `#ffffff` · paper `#fdf4ff`. Prefix ALL helpers/consts geo82 (c82,
geo82Txt, geo82Line, geo82Dot, geo82Poly, geo82RA, geo82Head, geo82Arc …) — self-namespaced,
no other palette. SVG text plain (no $, no TeX; minus U+2212). role="img" + title/desc on
every figure svg; stroke-width ≥ 1.2; labels match prose; no overlap/clipping at 390/1280.

## The pinned numbers (scripts/pin_check_geo137.py 73/73 GREEN — engine wins over spec)

- Perp-bisector witness: A(0,0), B(8,0), arcs r=5 → C(4,3), D(4,−3); AC=BC=AD=BD=5; ACBD a
  rhombus (CD=6 vertical ⊥ AB, AB=8), M=(4,0) midpoint; any point (4,y) equidistant from A,B
  (distance engine); the 3-4-5 inside (A-M-C legs 4,3 hyp 5).
- Angle-bisector witness: 60° at O, marks P,Q at r=3; PQ=3 (equilateral OPQ); rhombus OPWQ →
  OW bisects (30+30) and OW ⊥ PQ.
- I.11 erect-perp: marks at 60+60 on the arc → two equilateral pairs → CPCT half-angle →
  60+30 = 90.
- I.12 drop-perp: P(3,4) to the x-axis — equal-arc points (0,0),(6,0) at r=5, M=(3,0),
  PM=4, PM ⊥ AB.
- SSS: base BC=6 (B(0,0), C(6,0)), arcs r_B=5, r_C=4 → apex x=(36+25−16)/12=3.75,
  h=√(25−3.75²)=√10.9375=3.3071890; two mirror apexes; gate |5−4|<6<5+4; uniqueness up to mirror.
- SAS: base BC=6, ∠B=50°, AB=5 → apex B+5(cos50°,sin50°) = (3.2139380, 3.8302222).
- ASA: base BC=6, ∠B=50°, ∠C=60° → AB = 6·sin60°/sin70° = 5.5296299.
- RHS: right angle at B (built by the 90° construction), side 3, hyp 5 → other leg 4 (3-4-5);
  the arc meets iff hyp > side.
- Perimeter-and-angles classic: perimeter 12, target angles 60/40/80 → the double triangle
  has base 12, base ends 30 and 40 (the HALF-angles of 60 and 80), apex pair 60+80=140;
  bisect back at the base ends.
- The bisector equidistance theorem (any point on the bisector is equidistant from the SIDES;
  any point on the perp bisector is equidistant from the ENDPOINTS) — stated + justified.

## Content arc (sections in this order)

1. Bisection two ways: the angle bisector (Euclid I.9) and the segment bisector (I.10) as
   rhombus constructions — the equal-radii trick with full CPCT/SSS justification + figures.
2. The two equidistance theorems (bisector↔sides, perpendicular-bisector↔endpoints) with the
   rhombus witnesses — the converse directions included (locus reading).
3. Erecting a perpendicular (I.11) and dropping one (I.12) — the 60°-walk and the equal-arcs
   methods + figures; the midpoint as the free by-product.
4. The standard triangles: SSS from three given sides (two arcs, mirror twins, the
   triangle-inequality gate); SAS; ASA; the right-angle family (RHS: hyp + side) — each as a
   numbered construction script + justification + figure.
5. The perimeter-and-angles classic (the double-triangle trick) worked in full + figure.
6. Constructible check-tour: every triangle in this lesson is checkable by measuring — the
   verification habit (re-measure sides/angles against the givens); exam-corner mapping
   (CBSE constructions exercises, the justify-every-step marking scheme).

## Blocks (the BOOK_FORMAT contract — the exemplar shows each)

- ≥ 3 `example` Illustrations (Cengage chain; crisp problem-statement titles; steps arrays;
  connectives Now,/So,/Hence…; no step numbers; terminal answer).
- ≥ 2 `derivation` blocks (the rhombus diagonal theorem doing the bisecting; the SSS apex
  coordinate machine).
- ≥ 1 `equation` with \tag; ≥ 1 `table` (the four standard-triangle registers: given parts /
  first moves / where the apex comes from); ≥ 1 `terms`; ≥ 2 `callout` mix; `formula` cards;
  `list` with marker 'roman' where the style calls for it.
- ≥ 8 body `figure` SVGs (perp-bisector rhombus, angle-bisector rhombus, I.11 walk, I.12 drop,
  SSS two-arc with both mirror apexes, SAS/ASA/RHS plate, the double-triangle trick, the
  equidistance locus figure).
- `quiz`: EXACTLY 5 items, 5 options each, answer indices **[4,1,2,3,0]** (PINNED).
- `exercises`: **15 questions**, L1→L6 spread (≈3-3-3-2-2-2), every one with a full worked
  `solution` steps array + terminal `answer`; include: construct-and-justify items (exam-style),
  a base-8/r=5 rhombus computation, an ASA sine-engine check, an RHS build, one L5
  no-where-to-meet (inequality-gate) item, one L6 locus-proof item.
- ≥ 3 SOLUTION figures (step-plates inside solutions: the rhombus proof, the SSS arcs, the
  double triangle).

## TeX-escaping law (ABSOLUTE)

Every backslash inside a TS string literal is DOUBLED (`$\\frac{1}{2}$`, `$\\sqrt{10.9375}$`,
`\\triangle`). Never single. `result:` fields ride `$...$` clause-wise; derivation titles and
step labels PLAIN. Inline prose math inside `$...$`.

## Words + honesty

Floor: **≥ 8,000 words** (pin harness asserts; aim 9–10k). Every printed number appears in
v-geo802.ts; exam-style items labelled; study-never-reproduce; ids stable; no other lesson's
content.

Return (final message): the two file paths + a ≤15-line summary (word count, engine/pins
score, figures count, quiz key echo).
