# SPEC geo704 — 'Cyclic Quadrilaterals' (GEOMETRY 7.4, RUN 136)

## Conventions — READ THESE FILES FIRST (they are the law)
1. `docs/research/geo-ch05-wip/part-geo501.ts` — the exemplar part: palette block, namespaced SVG helpers, figure usage, section/exercise/quiz shape, the `/* -- APPEND TAIL -- */` marker at the end. Copy its SHAPE, never its content.
2. `src/data/library/types.ts` — the Lesson type (the law); `countLessonWords` exported here.
3. `docs/research/geo-ch07-wip/v-geo73.ts` — the sibling engine+pin harness (staged-seat shape: engine section recomputes everything; pin section imports ./part-geo704 and tolerates a MISSING part by exiting 0 engine-only). Mirror its collector names (`engine`, `pins`), its `runPins()` guard strings EXACTLY (`existsSync(new URL('./part-geo704.ts', import.meta.url))`, `mod = await import('./part-geo704')`, `mod?.lessonGeo704`), and its `/* bottom harness` banner (the assembler cuts there).
4. This spec — the pinned numbers are IMMUTABLE (master pin engine `scripts/pin_check_geo135.py` 65/65 green; your lesson's pins are 704-01..704-06).
5. `docs/research/GEO_CH07_MASTER_PLAN.md` — the chapter census + reference ground.

## Lesson id/slug/fields
- id: `geo-cyclic-quadrilaterals`; number: `'7.4'`; title: `'Cyclic Quadrilaterals'`
- prereqs: `geo-angles-in-a-circle-centre-circumference-segment`, `geo-parallelograms-and-their-family-tree`
- sources: `geo-ncert9-circles-ground-135`, `geo-drive-m1-triangles-ground-135`, `geo-circle-canon-135`
- palette: `const c74` — lime family: ink #365314, mid #4d7c0f, teal #3f6212, amber #d97706, orange #ea580c, red #dc2626, green #16a34a, panel #ecfccb, panel2 #fef3c7, sep #d9f99d, faint #bef264, white #ffffff, paper #f7fee7. Font family string as exemplar; helpers prefixed `geo74`.
- part file `docs/research/geo-ch07-wip/part-geo704.ts`, export `lessonGeo704: Lesson`; harness `docs/research/geo-ch07-wip/v-geo74.ts`.

## Arc (sections, ~7)
1. The definition: four vertices on ONE circle — concyclic; the cyclic quadrilateral as the circle's own quadrilateral; the 7.2 fourth-point criterion restated as THE test; the witness quadrilateral with opposite pairs (70°, 110°) and (100°, 80°).
2. The opposite-angles theorem PROVED: each pair of opposite angles subtends complementary arcs (the inscribed-angle census from 7.2 doing the work); the theorem + the witness check 70 + 110 = 180, 100 + 80 = 180.
3. The exterior angle theorem: extend one side — the exterior angle equals the INTERIOR OPPOSITE angle (the linear pair + the supplementary law); the figure with the extended side and both 110° angles marked.
4. The converse: ONE pair of opposite angles supplementary forces the fourth vertex onto the circle through the other three — the contradiction proof (the circle through A, B, C and the point D′ where the ray from A meets it; angle chase forces D′ = D).
5. The rectangle census: every rectangle is cyclic (90 + 90 = 180 both ways); the circumradius is HALF THE DIAGONAL — the 3×4 rectangle → R = 2.5; every isosceles trapezium is cyclic (equal base angles → both opposite sums 180); the honest counter-side: a parallelogram is cyclic IFF it is a rectangle (rhombus fails — 60 + 120 fails only when... the acute/obtuse pair sums to 180 only at the rectangle).
6. Brahmagupta's formula: a CYCLIC quadrilateral with sides a, b, c, d has area √((s−a)(s−b)(s−c)(s−d)), s = the semiperimeter — the 5-6-7-8 witness: s = 13, area = √(8·7·6·5) = √1680 = 4√105 ≈ 40.9878031; Heron's formula re-derived as the degenerate case d → 0 (the honest handshake with ch.9's Heron lesson); why maximality holds (among quadrilaterals with given sides, the cyclic one has the largest area).
7. The registers: the Ptolemy doorstep (7.6 owns the diagonal product law — the cyclic quad is exactly where it lives); the exam drills (the angle-chase class, the find-the-fourth-vertex class); the two-circles-through-three-points fact (three non-collinear points fix exactly ONE circle — the circumcentre promise, paid in 7.8).

## PINNED NUMBERS (engine truth — NEVER deviate; re-derive ALL in your TS engine)
- Both opposite pairs supplementary: (70, 110) and (100, 80); sums exactly 180 both ways.
- Exterior angle = interior opposite angle: extending a side at the 110° vertex throws an exterior 110° equal to the remote interior opposite 110°.
- Converse: ONE supplementary pair (any single one of 70+110 or 100+80) forces the fourth vertex onto the circle of the other three.
- Brahmagupta, sides 5-6-7-8: s = 13, (s−a)(s−b)(s−c)(s−d) = 8·7·6·5 = 1680, area = √1680 = 4√105 = 40.9878031.
- Every rectangle cyclic: the 3×4 rectangle's circumradius = half the diagonal = 5/2 = 2.5.
- Every isosceles trapezium cyclic (equal base angles → opposite sums 180).

## Figures (>=9 body + >=3 solution, ALL code-computed SVG, every one referenced in prose)
The witness cyclic quad on its circle (both opposite pairs arc-shaded, 70+110 and 100+80 marked); the arc-complement proof figure (the two inscribed angles' arcs shading to the full circle); the exterior-angle figure (side extended, the two equal 110° angles in two colors); the converse figure (the circle through A, B, C, the ray from A, D′ vs D); the rectangle-on-its-circle figure (3×4, diagonals crossing at the centre, R = 2.5); the isosceles-trapezium-on-its-circle figure (the symmetry axis through the centre); the rhombus counterexample figure (the rhombus with 60/120 corners clearly OFF the circle through its other vertices); the Brahmagupta 5-6-7-8 quad with its diagonal drawn and both triangle areas shaded; the Heron-degeneration figure (D sliding onto A, the quad collapsing to the triangle). Solution figures: the angle-chase drill solved on the figure; the find-the-circumradius drill (the 3×4 rectangle's diagonal machine); the Brahmagupta 5-6-7-8 area build-up.

## Exercises: 15, L1–L6 spread, full step solutions, >=3 with solution figures. Quiz: 5 MCQ, key [0,2,1,3,4]. Terms >=6 (Cyclic quadrilateral, Concyclic points, Opposite angles, Exterior angle of a cyclic quadrilateral, Brahmagupta's formula, Isosceles trapezium, Circumcircle). Formula block: ∠A + ∠C = 180° and ∠B + ∠D = 180° (cyclic); exterior = interior opposite; area = √((s−a)(s−b)(s−c)(s−d)); rectangle circumradius = diagonal/2.

## Hard laws
- Minus U+2212 everywhere in SVG text; NO TeX inside SVG strings (plain text only); prose math in `$...$` inline only (never `$$`, never `\qquad`); no `words` field; headings plain text.
- `export const lessonGeo704: Lesson`; parts end with the APPEND TAIL marker exactly as the exemplar; file must be valid TypeScript after every staged write.
- ORIGINAL content only — the references inform, every sentence and figure is ours. House voice: reasons before results, every number earned.
- SVG true-to-scale where the figure shows measured geometry; accurate aria-labels; no label collisions (compute label extents; keep >=3px clearance; NUDGE LABELS AWAY from strokes, never let text sit on a segment).

## Staged-seat law — HARD WORKING WINDOW: 40 MINUTES
Write-early-often: (1) v-geo74.ts engine section green FIRST; (2) part skeleton (palette/helpers + export shell) saved; (3) sections landed one at a time, saving after each; (4) exercises + solutions; (5) quiz + terms + report. Staged saves must always leave valid TS. Run `bun run docs/research/geo-ch07-wip/v-geo74.ts` at the end — ALL GREEN required (engine x/x + pins x/x).

## REPORT BACK: the three paths (part file, harness file, report path) + word count (countLessonWords) + engine/pin score + body & solution figure counts + quiz key + any pin you had to re-derive (with the engine's value).
