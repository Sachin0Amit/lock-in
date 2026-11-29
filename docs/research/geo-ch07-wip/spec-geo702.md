# SPEC geo702 — 'Angles in a Circle: Centre, Circumference, Segment' (GEOMETRY 7.2, RUN 135)

## Conventions — READ THESE FILES FIRST (they are the law)
1. `docs/research/geo-ch05-wip/part-geo501.ts` — the exemplar part (palette block, namespaced SVG helpers, section/exercise/quiz shape, the `/* -- APPEND TAIL -- */` marker). Copy its SHAPE, never its content.
2. `src/data/library/types.ts` — the Lesson type (the law); `countLessonWords` exported here.
3. `docs/research/geo-ch05-wip/v-geo501.ts` — the exemplar engine+pin harness (staged-seat shape: engine recomputes everything; pin section imports ./part-geo702, tolerates a MISSING part by exiting 0 engine-only).
4. This spec — the pinned numbers are IMMUTABLE (master pin engine `scripts/pin_check_geo135.py` 65/65 green; your lesson's pins are 702-01..702-08).
5. `docs/research/GEO_CH07_MASTER_PLAN.md` — the chapter census + reference ground.

## Lesson id/slug/fields
- id: `geo-angles-in-a-circle-centre-circumference-segment`; number: `'7.2'`; title: `'Angles in a Circle: Centre, Circumference, Segment'`
- prereqs: `geo-chords-and-arcs-the-first-circle-theorems`, `geo-polygons-vertex-side-angle-sums-convexity`
- sources: `geo-ncert9-circles-ground-135`, `geo-drive-m1-triangles-ground-135`, `geo-circle-canon-135`
- palette: `const c72` — violet family: ink #4c1d95, mid #5b21b6, teal #6d28d9, amber #d97706, orange #ea580c, red #dc2626, green #16a34a, panel #ede9fe, panel2 #fef3c7, sep #ddd6fe, faint #c4b5fd, white #ffffff, paper #f5f3ff. Font family string as exemplar; helpers prefixed `geo72`.
- part file `docs/research/geo-ch07-wip/part-geo702.ts`, export `lessonGeo702: Lesson`; harness `docs/research/geo-ch07-wip/v-geo72.ts`.

## Arc (sections, ~7)
1. The central angle re-read: the arc as the angle's shadow; the stage set with central ∠AOB = 110° on r = 5; degree measure of an arc = its central angle.
2. THE theorem of theorems (NCERT Grade-9 Theorem 9 verbatim acknowledged): the angle an arc subtends at the centre is DOUBLE the angle it subtends at any point of the remaining arc — the proof via the auxiliary radius OP and the exterior angle of the two isosceles triangles OAP and OBP (both cases: P on each side); the 110° → 55° witness.
3. Thales: the angle in a semicircle is 90° — the semicircle family figure (three points on the arc, all right angles); the CONVERSE (the circle on a right triangle's hypotenuse as diameter passes through the vertex — the circumcircle of a right triangle), proved.
4. Angles in the same segment are equal: the moving-point figure — as P slides along the arc, ∠APB stays 55°; why (both are half the same central angle).
5. Opposite segments: ∠APB + ∠AQB = 180° when P, Q sit on opposite arcs (the 55 + 125 witness) — proved from the two half-central-angles summing to 360/2.
6. The cyclic quadrilateral preview: both opposite pairs supplementary (70/110 and 100/80); the CONVERSE criterion (one supplementary pair forces the fourth point onto the circle) honestly flagged as 7.4's main law.
7. The inscribed census: the regular hexagon's side (central 60° → inscribed 30° on the major arc); the square's side (90° → 45°); the arc-half engine (inscribed = half the intercepted arc measure: arc 84° → 42°); the exam registers and the three-angle chase drills.

## PINNED NUMBERS (engine truth — NEVER deviate; re-derive ALL in your TS engine)
- Central 110° → inscribed on the remaining arc 55°.
- Diameter → inscribed 90° (Thales); the hypotenuse-diameter converse.
- Same segment both 55°; opposite segments 55° + 125° = 180°.
- Cyclic quadrilateral: 70 + 110 = 180 and 100 + 80 = 180.
- Hexagon side: central 60° → inscribed 30°; square side: central 90° → inscribed 45°.
- Arc 84° → inscribed 42° (inscribed = half the intercepted arc).
- The r=5 stage carries the 110° figure (consistent with 7.1's witness circle).

## Figures (>=9 body + >=3 solution, ALL code-computed SVG, every one referenced in prose)
The 110°→55° machine (centre + circumference angles on one figure, both arcs shaded); the theorem-9 proof figure (auxiliary radius OP drawn, exterior angles marked on the two isosceles triangles); the Thales semicircle family (three right angles at three arc points); the hypotenuse-diameter converse (right triangle + its circumcircle); the same-segment slide (P at three positions, 55° constant); the opposite-segment supplement (P and Q on opposite arcs, 55 + 125); the cyclic-quad preview (70/110/100/80 all marked); the inscribed census (hexagon 30° + square 45° side-by-side); the arc-half dial (84° arc → 42° inscribed). Solution figures: the three-angle chase drill; the hexagon-30° computed two ways (central and arc-half); a "find the fourth angle" ladder.

## Exercises: 15, L1–L6 spread, full step solutions, >=3 with solution figures. Quiz: 5 MCQ, key [4,1,3,0,2]. Terms >=6 (Central angle, Inscribed angle, Same segment, Opposite segments, Angle in a semicircle, Intercepted arc). Formula block: central = 2 × inscribed; inscribed = ½ intercepted arc; same-segment equality; opposite-segment supplement.

## Hard laws
- Minus U+2212 everywhere in SVG text; NO TeX inside SVG strings (plain text only); prose math in `$...$` inline only (never `$$`, never `\qquad`); no `words` field; headings plain text.
- `export const lessonGeo702: Lesson`; parts end with the APPEND TAIL marker exactly as the exemplar; file must be valid TypeScript after every staged write.
- ORIGINAL content only — the references inform, every sentence and figure is ours. House voice: reasons before results, every number earned.
- SVG true-to-scale where the figure shows measured geometry; accurate aria-labels; no label collisions (compute label extents; keep >=3px clearance; NUDGE LABELS AWAY from strokes, never let text sit on a segment).

## Staged-seat law — HARD WORKING WINDOW: 40 MINUTES
Write-early-often: (1) v-geo72.ts engine section green FIRST; (2) part skeleton (palette/helpers + export shell) saved; (3) sections landed one at a time, saving after each; (4) exercises + solutions; (5) quiz + terms + report. Staged saves must always leave valid TS. Run `bun run docs/research/geo-ch07-wip/v-geo72.ts` at the end — ALL GREEN required (engine x/x + pins x/x).

## REPORT BACK: the three paths (part file, harness file, report path) + word count (countLessonWords) + engine/pin score + body & solution figure counts + quiz key + any pin you had to re-derive (with the engine's value).
