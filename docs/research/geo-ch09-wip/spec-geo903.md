# SPEC geo903 — GEOMETRY lesson 9.3 'Sectors, Segments and Combinations of Figures' (RUN 138, seat C, Task ID 138-C)

You are ONE authoring agent in the maths-lane swarm of the LockIn Library repo at
/home/z/my-project. Other agents write the OTHER lessons in parallel — you own ONLY the two
files below (plus your own harness). Read NOTHING of the protocol; this spec + the exemplars
are your whole world.

## Deliverables (both under docs/research/geo-ch09-wip/)

1. **part-geo903.ts** — the complete lesson object (structure exemplar:
   docs/research/geo-ch08-wip/part-geo801.ts — READ IT FIRST: lines 1–100 for the
   helper/palette pattern, one full theory section, one full exercises block; mimic the shape
   EXACTLY. Also skim part-geo804.ts's exercises block).
2. **v-geo903.ts** — the verify-first ENGINE + PIN harness (exemplar:
   docs/research/geo-ch08-wip/v-geo801.ts — READ IT: ENGINE section with pure-math checks, PIN
   section importing './part-geo903' behind an existsSync guard (staged-seat tolerant), the
   same bottom-harness verdict print). Run `cd /home/z/my-project && bun run
   docs/research/geo-ch09-wip/v-geo903.ts` and iterate until ALL GREEN (engine 0 fail, pins 0 fail).

## STAGED-SEAT LAW (binding)

Write part-geo903.ts EARLY AND OFTEN: first Write lands header + palette + helpers + opening
sections within your first minutes; then APPEND section by section (Edit-insert each new
section immediately before the final `/* -- APPEND TAIL (sections land above this line) -- */`
marker, the part-geo801.ts convention). Valid TypeScript at EVERY stop point. Same for v-geo903.ts.

## Lesson identity (verbatim census)

- id: `geo-sectors-segments-and-combinations-of-figures` · number: `'9.3'` · title:
  `'Sectors, Segments and Combinations of Figures'` (EXACT — matches book.ts plannedLessons).
- prerequisites (exact ids, this order): `['geo-areas-of-rectangles-parallelograms-and-triangles',
  'geo-herons-formula-derived', 'geo-angles-in-a-circle-centre-circumference-segment']`
- concepts (5–8): e.g. 'sector', 'arc length', 'segment', 'apothem', 'inscribed polygon',
  'the area limit', 'composite region', 'additivity'.
- objectives: 5–7 lines. sources: `['geo-ch09-master-plan']`.

## Palette c93 (deep violet family — hard hexes, all figures; prefix helpers geo93)

ink `#4c1d95` · mid `#7c3aed` · teal `#0f766e` · amber `#d97706` · orange `#ea580c` ·
red `#dc2626` · green `#16a34a` · panel `#ede9fe` · panel2 `#fef3c7` · sep `#ddd6fe` ·
faint `#c4b5fd` · white `#ffffff` · paper `#f5f3ff`. SVG text = plain text only (NO `$`, NO TeX;
minus is U+2212 −). Every figure svg: role="img" + <title> (+ <desc>), viewBox, stroke-width ≥ 1.2,
true-to-scale coordinates (compute them; draw arcs with path arc commands at computed
endpoints), no text overlap/clipping at 390 and 1280 widths.

## The pinned numbers (scripts/pin_check_geo138.py 98/98 GREEN — the engine wins over the spec; π = 3.1415927)

Sectors and arcs (sector = (θ/360)·πr²; arc = (θ/360)·2πr):
- r=6, θ=60°: sector = **6π ≈ 18.8495559**; arc = **2π ≈ 6.2831853**; chord = 2·6·sin30° = **6** (the
  hexagon-side fact from ch.8's 60° walk); chord-vs-arc gap = 2π−6 ≈ 0.2831853.
- Quarter circle r=7: (90/360)·π·49 = 49π/4 ≈ **38.4845100**; with the 22/7 fraction: 49·(22/7)/4 = **38.5 exactly** (the fraction-vs-π honesty).
- r=10, θ=72°: sector = **20π ≈ 62.8318531**; arc = **4π ≈ 12.5663706**; chord = 2·10·sin36° ≈ **11.7557050**.
- Semicircle r=5: area = **12.5π ≈ 39.2699082**; perimeter = 5π + 10 ≈ **25.7079633**.

Segments (segment = sector − the O-centred triangle; the O-triangle via the halved-angle
right triangles + Pythagoras — the 30-60-90 ratios banked in ch.8, NOT the sine machinery:
name sine as Trigonometry's door):
- r=6, θ=90°: sector = 9π ≈ 28.2743339; O-triangle = ½·6·6 = **18**; segment = **9π−18 ≈ 10.2743339**.
- r=6, θ=120°: sector = 12π ≈ 37.6991118; O-triangle = ½·chord·apothem = ½·6√3·3 = **9√3 ≈ 15.5884573**;
  segment = **12π−9√3 ≈ 22.1106545**.

THE LIMIT (the shelf's first, met honestly): inscribed regular n-gon in r=1 —
- areas: n=3 → 1.2990381; n=6 → 2.5980762; n=12 → **3 exactly**; n=24 → 3.1058285; n=48 → 3.1326286;
  n=96 → **3.1393505**; n=192 → **3.1410320**; → π = 3.1415927.
- perimeters: n=6 → 6; n=12 → 6.2116571; n=96 → **6.2820639**; → 2π = 6.2831853.
- the halving gaps shrink (24→48 gap > 48→96 gap); Archimedes' 96-gon bounds:
  3 10/71 = **3.1408451** < π < 3 1/7 = **3.1428571**; the honest framing: the n-gon walk
  justifies the VALUE of π; the formula πr² is the DEFINITION the walk supports.

Combinations (additivity is the machine):
- L-shape: 12×10 minus 7×5 notch → **85**.
- Window: rectangle 4×3 + semicircle r=2 → 12 + 2π = **18.2831853**.
- Garden with cross paths: 30×20, paths width 2 → paths 30·2 + 20·2 − 2·2 = **96**; grass = 600−96 = **504**.
- House plate: square 6×6 + roof triangle base 6 height 3 → 36 + 9 = **45**.
- Flag: rectangle 12×8 + triangle same base height 5 → 96 + 30 = **126**.
- Trapezium 10/6 height 4 → ½·(10+6)·4 = **32**; trapezium + semicircle r=2 on the 6-side → 32 + 2π ≈ **38.2831853**.

## Content arc (sections in this order)

1. The circle joins the plane-region story: circumference 2πr and area πr² recalled; the π
   story — π is a LIMIT, not a measurement (set the stage honestly).
2. Sectors: the fraction-of-the-whole machine (θ/360); arc length the same fraction of the
   circumference; the witnesses above; the chord-vs-arc gap as the first taste of curvature.
3. Segments: sector minus the O-triangle; the O-triangle computed via the halved-angle right
   triangles + Pythagoras (30-60-90 ratios from ch.8's equilateral bisection); the witnesses;
   sine named as Trigonometry's door (honest boundary of this book).
4. THE LIMIT: the inscribed regular n-gon doubling census (table + figure); areas and
   perimeters march to πr² and 2πr; Archimedes' 96-gon bounds; what a limit IS (the gap
   shrinks below any tolerance) — the first limit since Advanced Algebra's infinite tail, the
   doorstep Integral Calculus will formalise.
5. Combination figures: additivity as the machine — split, machine, sum; subtract-the-hole;
   the witnesses above (window, garden paths, house, flag, trapezium+semicircle); perimeter
   vs area discipline on composites.
6. The aptitude roster: shaded-region exam problems re-authored (never copied); the split →
   machine → sum discipline; link forward to ch.10 (the third dimension: same additivity,
   new machines — volumes).

## Blocks (BOOK_FORMAT contract — the exemplar shows each)

- ≥ 3 `example` Illustrations (title = crisp problem statement, steps array, one move per
  line, connectives Now,/So,/Hence…, NO step numbers, terminal answer field).
- ≥ 2 `derivation` blocks (e.g. the segment machine via sector − triangle; the 120°
  O-triangle via the halved-angle right triangles).
- ≥ 1 `equation` with \tag, ≥ 2 `table`s (the n-gon doubling census; the sector/segment
  witness table), ≥ 1 `terms` block, ≥ 2 `callout` (definition/theorem/insight/historical/exam
  mix), `formula` cards, `list` blocks marker 'roman' where the style calls for (i)(ii)(iii).
- ≥ 8 body `figure` SVGs (the sector plate with arc/chord/radius labels; the segment
  shading; the 90° and 120° O-triangle decompositions; the n-gon doubling picture (6 → 12 →
  24 inscribed, true to scale); the Archimedes bounds strip; the window composite; the
  garden-paths grid; the trapezium+semicircle plate).
- `quiz`: EXACTLY 5 items, 5 options each, answer indices **[1,4,3,0,2]** (PINNED — item and
  option order built around it; explain fields say why wrong options fail).
- `exercises`: **15 questions**, levels L1→L6 spread (≈3-3-3-2-2-2), each a full worked
  `solution` as a steps array + terminal `answer`; include an L5 shaded-region composite and
  an L6 limit-reasoning item; exam-style items labelled honestly.
- ≥ 3 SOLUTION figures (SVG inside solutions: the segment computation plate, the composite
  split, the n-gon walk).

## TeX-escaping law (the eaten-TeX disease — ABSOLUTE)

Every backslash inside a TS string literal is DOUBLED: `$\\frac{1}{2}$`, `$\\pi r^2$`,
`\\triangle`, `\\tag{1}`. A single `\f` becomes a FORM FEED and KaTeX silently dies — never
emit single-backslash TeX. Captions: the site renderer prepends 'Figure N —' itself, so
caption text starts DIRECTLY with the description — NEVER begin a caption with 'Figure N.'.
Derivation titles and step labels plain words (no $). Prose keeps inline math in `$...$`.

## Words + honesty

Floor: **≥ 8,000 words** (countLessonWords; the pin harness asserts it; aim 9–10k).
Never inflate; label exam items; every number you print must be checked in your v-geo903.ts
engine/pins (recompute it); study-never-reproduce. ids stable; no other lesson's content.

Return (final message): the two file paths + ≤15-line summary (word count, engine/pins score,
figures count, quiz key echo).
