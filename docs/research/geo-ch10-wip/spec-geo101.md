# SPEC geo101 — GEOMETRY lesson 10.1 'Cross-Sections and Solids of Revolution' (RUN 141, seat A, Task ID 141-A)

You are ONE authoring agent in the maths-lane swarm of the LockIn Library repo at
/home/z/my-project. Other agents write the OTHER lessons in parallel — you own ONLY the two files
below. Read NOTHING of the protocol; this spec + the exemplars are your whole world.

## Deliverables (both under docs/research/geo-ch10-wip/)

1. **part-geo101.ts** — the complete lesson object (structure exemplar:
   docs/research/geo-ch08-wip/part-geo801.ts — READ IT FIRST: lines 1–100 for the helper/palette
   pattern, one full theory section, one full exercises block; skim part-geo802.ts's exercises).
2. **v-geo101.ts** — the verify-first ENGINE + PIN harness (exemplar:
   docs/research/geo-ch09-wip/v-geo901.ts — ENGINE section with pure-math recompute of every
   pinned number; PIN section importing './part-geo101' behind an existsSync guard (staged-seat
   tolerant), same bottom verdict print). Run `cd /home/z/my-project && bun run
   docs/research/geo-ch10-wip/v-geo101.ts` and iterate until ALL GREEN.

## STAGED-SEAT LAW (binding)

Write part-geo101.ts EARLY AND OFTEN: first Write lands header + palette + helpers + the opening
sections within your first minutes; then APPEND section by section (Edit-insert each new section
immediately before the final `/* -- APPEND TAIL (sections land above this line) -- */` marker, the
part-geo801.ts convention). Valid TypeScript at EVERY stop point. Same for v-geo101.ts.

## Lesson identity (verbatim census)

- id: `geo-cross-sections-and-solids-of-revolution` · number: `'10.1'` · title:
  `'Cross-Sections and Solids of Revolution'` (EXACT — matches book.ts plannedLessons).
- prerequisites (exact ids, this order): `['geo-sectors-segments-and-combinations-of-figures',
  'geo-areas-of-rectangles-parallelograms-and-triangles',
  'geo-tangents-and-similar-figures-by-construction', 'geo-pythagoras-proved-the-theorem-earned']`
- concepts (5–8): 'cross-section', 'plane of section', 'great circle', 'small circle', 'slice
  machine', 'Cavalieri's principle', 'solid of revolution', 'generating curve'.
- objectives: 5–7 lines. sources: `['geo-ch10-master-plan']`.

## Palette c101 (violet family — hard hexes, all figures; prefix helpers geo101)

ink `#4c1d95` · mid `#7c3aed` (violet — axes, shapes, structure) · teal `#0f766e` · amber
`#b45309` · orange `#c2410c` · red `#b91c1c` · green `#15803d` · panel `#ede9fe` · panel2
`#fef9c3` · sep `#ddd6fe` · faint `#a78bfa` · white `#ffffff` · paper `#f5f3ff`. SVG text =
plain text only (NO `$`, NO TeX; minus is U+2212 −). Every figure svg: role="img" + <title>
(+ <desc>), viewBox, stroke-width ≥ 1.2, true-to-scale coordinates (compute them), no text
overlap/clipping at 390 and 1280 widths. Header comment: `// mid violet — axes, shapes, structure`.

## The pinned numbers (scripts/pin_check_geo140.py 83/83 GREEN — the engine wins over the spec)

- Cone slice machine r(y) = r(h−y)/h; witness r=6 h=12: y=0→6, y=3→4.5, y=6→3, y=9→1.5, y=12→0.
- Slice areas at r=6 h=12: 36π ≈ 113.0973355 · 20.25π ≈ 63.6172512 · 9π ≈ 28.2743339 ·
  2.25π ≈ 7.0685835 · 0. (Ratio law: areas scale as r² → 16:9:4:1:0 for radii 6:4.5:3:1.5:0.)
- Sphere slices ρ = sqrt(R²−d²); witness R=5: d=0→5 (great circle), d=3→4, d=4→3 (the 3-4-5
  slice); slice areas 25π ≈ 78.5398163 · 16π ≈ 50.2654825 · 9π ≈ 28.2743339.
- Cavalieri experiment: oblique prism vs right prism, same base 6×4 = 24, height 8 → both
  V = 192; every horizontal slice area 24 (equal height + equal cross-section at every level →
  equal volume). State honestly: the proof belongs to Integral Calculus; geometry VERIFIES it
  by experiment.
- Revolution: rectangle 6×4 about side 4 → cylinder r=6 h=4, V = 144π ≈ 452.3893421; about
  side 6 → cylinder r=4 h=6, V = 96π ≈ 301.5928947 (the axis choice changes the solid).
- Right triangle legs 6 (radius) 8 (height) about leg 8 → cone V = 96π ≈ 301.5928947; about
  leg 6 → cone V = 128π ≈ 402.1238597.
- Semicircle r=5 revolved about its diameter → sphere V = 500π/3 ≈ 523.5987756.

## Content arc (sections in this order)

1. Opening: the third dimension asks a new question — what a knife does to a solid (plane of
   section; the cross-section as the solid's fingerprint). At least one callout.
2. Slicing the cylinder and the prism: horizontal slice = the base again (area πr² / base area);
   vertical slice through the axis = rectangle 2r×h (area 2rh; witness r=5 h=12 → 120);
   vertical slice NOT through the axis of a cylinder = smaller rectangle; the prism's vertical
   slice = parallelogram/rectangle census.
3. Slicing the cone: the slice machine derived from similar triangles (r(y) = r(h−y)/h, PROVED
   in-figure), the witness table (r=6, h=12, y = 0/3/6/9/12), the area ratio law (16:9:4:1),
   the honest note that adding the slice areas is calculus (flagged, not done).
4. Slicing the sphere: ρ = sqrt(R²−d²) derived from the right triangle (center, foot, slice
   point); the great circle (d=0) vs small circles; the 3-4-5 slice witness (R=5, d=3/4);
   every plane through the center gives a great circle — the sphere is the most symmetric solid.
5. The conic sections, named honestly: plane angle vs axis → circle (perpendicular) → ellipse
   (gentle incline) → parabola (parallel to a generator) → hyperbola branch (steeper); ONE
   figure with the four slice lines on a cone outline; honest flag: full conic treatment lives
   in Coordinate Geometry; no equations claimed here.
6. Cavalieri's principle: the stacking-coins argument, the oblique-vs-right prism experiment
   (both 192), the exact statement with equal height + equal cross-section at every level;
   the honest flag (calculus owns the proof); where it will be used (10.2's oblique prisms).
7. Solids of revolution: the generating curve idea; rectangle→cylinder (both-axis witnesses
   144π vs 96π), triangle→cone (96π vs 128π), semicircle→sphere (500π/3); every revolved solid
   has circular cross-sections perpendicular to the axis; Pappus named, flagged to Integral
   Calculus.
8. The exam shape of this lesson (callout): how board/aptitude questions ask slices (the water-
   tank level, the cone-slice radius at a height, the sphere slice radius).
9. Self-check quiz — 5 questions, 5 options each (indices 0–4), intended key EXACT `31402`
   (q1→3, q2→1, q3→4, q4→0, q5→2). Each item: question text, 5 options, explanation of the
   intended answer + why each wrong option fails. Numbers from the pin set only.
10. Practice exercises — 15 exercises L1–L6 ladder with FULL worked solutions (L1–L2 direct
    machine, L3–L4 two-step, L5–L6 multi-step/witness tables). At least 3 exercise SOLUTIONS
    carry solution figures (SVG, code-computed, values verified) where they aid: e.g. the cone
    slice machine table as a figure, the 3-4-5 sphere slice, the Cavalieri pair.
11. Formula card + terms block + closing para tying to 10.2 (prisms/cylinders are the uniform-
    cross-section family the slice machine now prices).

## Figure plan (≥8 body figures + ≥3 solution figures)

B1 cylinder slice census (horizontal/vertical through axis/vertical off-axis — three mini panels);
B2 the cone slice machine (true-to-scale r=6 h=12 with the y=3/6/9 slices drawn, radii labelled);
B3 the slice-area ratio bars or table figure (36π/20.25π/9π/2.25π);
B4 the sphere slice right triangle (R=5, d=3, ρ=4 — the 3-4-5 slice, true-to-scale);
B5 great vs small circles on the sphere;
B6 the four conic-section slice lines on one cone outline (plain-text labels);
B7 the Cavalieri stacking-coins pair (oblique vs right prism, slice lines at equal heights);
B8 the revolution sweep (rectangle about axis-4 vs axis-6, two mini panels with dashed circles);
B9+ welcome (the triangle→cone sweep, the semicircle→sphere sweep).
Solution figures: S1 the slice-machine table figure for a chosen exercise; S2 the 3-4-5 slice
triangle with the foot construction; S3 the Cavalieri volume comparison; S4+ as needed.
Every drawn value must be code-verified before drawing (true-to-scale, computed coordinates).

## House laws (binding)

TeX double-backslash law (every LaTeX backslash doubled in TS string literals: `\\pi`, `\\frac{1}{3}` —
never a single backslash outside `\\`); caption law: NO 'Figure N.' prefixes (captions are
sentences, referenced by the surrounding prose); no junk strings (NaN/TODO/XXX/'undefined' except
the id 'geo-the-undefined-words-and-the-defined-ones' if referenced); quiz block kind 'quiz' with
items answer indices 0–4 EXACT key `31402`; exercises block kind 'practice' with L1–L6 ladder;
blocks include at least: 2+ 'derivation', 1+ 'terms', 1+ 'formula' cards, 1+ 'table', 1+ 'callout'
+ the exam-shape callout, 'Illustration N' titled worked examples (2+). Word floor: ≥ 8,600 REAL
countLessonWords words (prose+labels; TeX counts as ' M '). Write your harness with pin floor
proxy ≥ 8,000 and identity/quiz/figure/caption/TeX checks mirroring v-geo901.ts.

## Return (your final message)

Report: the two file paths, the harness verdict line (`=== v-geo101: ENGINE + PINS — N pass,
0 fail ===`), the word-proxy count, body/solution figure counts, the quiz key you shipped.
