# SPEC geo705 — 'Power of a Point' (GEOMETRY 7.5, RUN 136)

## Conventions — READ THESE FILES FIRST (they are the law)
1. `docs/research/geo-ch05-wip/part-geo501.ts` — the exemplar part: palette block, namespaced SVG helpers, figure usage, section/exercise/quiz shape, the `/* -- APPEND TAIL -- */` marker at the end. Copy its SHAPE, never its content.
2. `src/data/library/types.ts` — the Lesson type (the law); `countLessonWords` exported here.
3. `docs/research/geo-ch07-wip/v-geo73.ts` — the sibling engine+pin harness (staged-seat shape: engine section recomputes everything; pin section imports ./part-geo705 and tolerates a MISSING part by exiting 0 engine-only). Mirror its collector names (`engine`, `pins`), its `runPins()` guard strings EXACTLY (`existsSync(new URL('./part-geo705.ts', import.meta.url))`, `mod = await import('./part-geo705')`, `mod?.lessonGeo705`), and its `/* bottom harness` banner (the assembler cuts there).
4. This spec — the pinned numbers are IMMUTABLE (master pin engine `scripts/pin_check_geo135.py` 65/65 green; your lesson's pins are 705-01..705-07).
5. `docs/research/GEO_CH07_MASTER_PLAN.md` — the chapter census + reference ground.

## Lesson id/slug/fields
- id: `geo-power-of-a-point`; number: `'7.5'`; title: `'Power of a Point'`
- prereqs: `geo-tangents-and-the-alternate-segment-theorem`, `geo-pythagoras-proved-the-theorem-earned`
- sources: `geo-ncert9-circles-ground-135`, `geo-drive-m1-triangles-ground-135`, `geo-circle-canon-135`
- palette: `const c75` — fuchsia family: ink #4a044e, mid #a21caf, teal #86198f, amber #d97706, orange #ea580c, red #dc2626, green #16a34a, panel #fae8ff, panel2 #fef3c7, sep #f5d0fe, faint #f0abfc, white #ffffff, paper #fdf4ff. Font family string as exemplar; helpers prefixed `geo75`.
- part file `docs/research/geo-ch07-wip/part-geo705.ts`, export `lessonGeo705: Lesson`; harness `docs/research/geo-ch07-wip/v-geo75.ts`.

## Arc (sections, ~7)
1. The idea: fix a point P and a circle; draw ANY line through P meeting the circle at A and B; the product PA · PB is the SAME for every such line — this constant is the POWER of the point; the one-circle-many-lines figure with three secants and the equal products.
2. Intersecting chords (P inside): XA · XB = XC · XD for two chords through X — the similar-triangles proof (vertical angles + the 7.2 same-segment law → AA); the witness: chords through X with pieces 3 and 4 crossing pieces 2 and 6, both products 12.
3. Signed power: pow(P) = d² − r² where d = OP — INSIDE the circle negative (d = 3, r = 5 → −16), ON the circle zero, OUTSIDE positive (d = 13, r = 5 → +144); the sign census figure (the three zones).
4. The perpendicular chord: the chord through X perpendicular to OX is bisected (the 7.1 law) — half-chord √(r² − d²) = 4; the signed products along it (−4)(+4) = −16 AGREE with d² − r² = −16 — the signed bookkeeping verified twice on one figure.
5. Tangent-secant (P outside): PT² = PA · PB — the tangent as the LIMITING secant (B slides into A) and the similar-triangle proof (∠PTA = ∠PBT by 7.3's alternate segment → AA); the witness PT = 6, PA = 4 → PB = 9; the 7.3 engine re-read: tangent length √(d² − r²) is exactly √(power) — the two lessons shake hands.
6. Two secants from outside: PA · PB = PC · PD with the witness 3 · 12 = 4 · 9 = 36; the secant-secant machine worked both directions (find the far piece from the near + far of the other); the tangent length as the GEOMETRIC MEAN of a secant's pieces (√(4·9) = 6 — the tangent is the geometric-mean secant).
7. The registers: the radical-axis doorstep (the locus of equal power for two circles — a line; honestly deferred to the Coordinate Geometry re-read); the exam drills (the find-the-distance class: power + radius → d; the tangent-from-power class); the power criterion for concyclicity (four points with XA·XB = XC·XD are concyclic — the 7.4 converse re-read through power).

## PINNED NUMBERS (engine truth — NEVER deviate; re-derive ALL in your TS engine)
- Intersecting chords through X: XA · XB = XC · XD with 3 · 4 = 2 · 6 = 12.
- Signed power d² − r²: r = 5, d = 3 → −16 (inside, negative); d = 5 → 0 (on the circle); d = 13 → +144 (outside, positive).
- The chord through X ⊥ OX: half-chord √(25 − 9) = 4; signed products (−4)(+4) = −16 = d² − r².
- Tangent-secant: PT² = PA · PB with PT = 6, PA = 4 → PB = 9 (36 = 36).
- Two secants: 3 · 12 = 4 · 9 = 36.
- Outside d = 13, r = 5 → power 144 → tangent length 12 — the 5-12-13 handshake with 7.3's pin.
- Geometric mean: √(4 · 9) = 6 = PT.

## Figures (>=9 body + >=3 solution, ALL code-computed SVG, every one referenced in prose)
The power definition figure (one circle, point P outside, THREE secants fanning out, all products labelled 36); the intersecting-chords figure (two chords crossing at X inside, the four pieces labelled 3/4/2/6, both products 12); the similar-triangle proof figure (the AA pairs ticked, the vertical angles marked); the sign-census figure (the three zones: inside/negative, on/zero, outside/positive with the d² − r² values −16, 0, +144); the perpendicular-chord figure (OX, the bisected chord with halves 4 and 4, (−4)(+4) = −16 printed); the tangent-secant figure (PT² = PA·PB with the tangent segment thick and the secant pieces labelled 4/9); the limiting-secant figure (three secant positions sliding into the tangent, the near point A converging); the geometric-mean figure (the secant 4/9 with the tangent 6 as √36 marked on the same scale); the radical-axis doorstep figure (two circles, the equal-power line dashed). Solution figures: the find-the-distance drill (power −16 → d = 3 solved on the figure); the tangent-from-power drill (d = 13, r = 5 → tangent 12, the 5-12-13 triangle shaded); the secant-secant drill (find the unknown piece 36-machine solved).

## Exercises: 15, L1–L6 spread, full step solutions, >=3 with solution figures. Quiz: 5 MCQ, key [3,4,2,1,0]. Terms >=6 (Power of a point, Secant, Intersecting-chords theorem, Tangent-secant theorem, Signed power, Geometric mean, Radical axis). Formula block: XA·XB = XC·XD (chords through X); pow(P) = d² − r²; PT² = PA·PB = pow(P); tangent length = √(d² − r²).

## Hard laws
- Minus U+2212 everywhere in SVG text; NO TeX inside SVG strings (plain text only); prose math in `$...$` inline only (never `$$`, never `\qquad`); no `words` field; headings plain text.
- `export const lessonGeo705: Lesson`; parts end with the APPEND TAIL marker exactly as the exemplar; file must be valid TypeScript after every staged write.
- ORIGINAL content only — the references inform, every sentence and figure is ours. House voice: reasons before results, every number earned.
- SVG true-to-scale where the figure shows measured geometry; accurate aria-labels; no label collisions (compute label extents; keep >=3px clearance; NUDGE LABELS AWAY from strokes, never let text sit on a segment).

## Staged-seat law — HARD WORKING WINDOW: 40 MINUTES
Write-early-often: (1) v-geo75.ts engine section green FIRST; (2) part skeleton (palette/helpers + export shell) saved; (3) sections landed one at a time, saving after each; (4) exercises + solutions; (5) quiz + terms + report. Staged saves must always leave valid TS. Run `bun run docs/research/geo-ch07-wip/v-geo75.ts` at the end — ALL GREEN required (engine x/x + pins x/x).

## REPORT BACK: the three paths (part file, harness file, report path) + word count (countLessonWords) + engine/pin score + body & solution figure counts + quiz key + any pin you had to re-derive (with the engine's value).
