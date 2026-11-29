# SPEC geo703 — 'Tangents and the Alternate Segment Theorem' (GEOMETRY 7.3, RUN 135)

## Conventions — READ THESE FILES FIRST (they are the law)
1. `docs/research/geo-ch05-wip/part-geo501.ts` — the exemplar part (palette block, namespaced SVG helpers, section/exercise/quiz shape, the `/* -- APPEND TAIL -- */` marker). Copy its SHAPE, never its content.
2. `src/data/library/types.ts` — the Lesson type (the law); `countLessonWords` exported here.
3. `docs/research/geo-ch05-wip/v-geo501.ts` — the exemplar engine+pin harness (staged-seat shape: engine recomputes everything; pin section imports ./part-geo703, tolerates a MISSING part by exiting 0 engine-only).
4. This spec — the pinned numbers are IMMUTABLE (master pin engine `scripts/pin_check_geo135.py` 65/65 green; your lesson's pins are 703-01..703-07).
5. `docs/research/GEO_CH07_MASTER_PLAN.md` — the chapter census + reference ground.

## Lesson id/slug/fields
- id: `geo-tangents-and-the-alternate-segment-theorem`; number: `'7.3'`; title: `'Tangents and the Alternate Segment Theorem'`
- prereqs: `geo-angles-in-a-circle-centre-circumference-segment`, `geo-pythagoras-proved-the-theorem-earned`
- sources: `geo-ncert9-circles-ground-135`, `geo-drive-m1-triangles-ground-135`, `geo-circle-canon-135`
- palette: `const c73` — rose family: ink #881337, mid #9f1239, teal #be123c, amber #d97706, orange #ea580c, red #dc2626, green #16a34a, panel #ffe4e6, panel2 #fef3c7, sep #fecdd3, faint #fda4af, white #ffffff, paper #fff1f2. Font family string as exemplar; helpers prefixed `geo73`.
- part file `docs/research/geo-ch07-wip/part-geo703.ts`, export `lessonGeo703: Lesson`; harness `docs/research/geo-ch07-wip/v-geo73.ts`.

## Arc (sections, ~7)
1. The tangent defined: exactly one common point; the secant ROTATING until its two intersection points merge — the limit picture; the perpendicularity law (tangent ⊥ radius at the point of contact) with its proof via the shortest-distance argument (any other point of the tangent line lies strictly outside, so its distance to O exceeds r), plus the converse (the perpendicular to the radius at its end IS the tangent).
2. Two tangents from an external point: PA = PB — the kite proof (OAPB split into two HL-congruent right triangles along OP); OP bisects BOTH the angle between the tangents and the angle at the centre.
3. The tangent-length engine: PA = √(d² − r²); the 3-4-5 witness (r = 3, OP = 5 → PA = 4) and the 5-12-13 witness (r = 5, OP = 13 → PA = 12); the engine re-read as a power-of-a-point preview (honestly flagged to 7.5).
4. The angle between the two tangents: ∠APB = 180° − ∠AOB — the OAPB quadrilateral angle census (two right angles at the contact points); the table: central 90° → 90°, central 120° → 60°, central 100° → 80°.
5. THE alternate segment theorem: the angle between the tangent and the chord at the point of contact equals the angle in the alternate segment — the proof via the diameter construction (radius to the contact point, Thales twice, the x + (180° − x) chase); the witness: chord subtending central 100° → inscribed on the alternate arc 50° → tangent-chord angle 50°.
6. The converse of the alternate segment theorem (a line through a chord's endpoint making the alternate angle with the chord is a tangent) — proved by contradiction; the circumscribed-polygon re-read (a polygon whose sides are tangents — its incircle; the triangle case with the three tangent lengths).
7. The tangent registers: the exam drills (the two-tangent perimeter class — a triangle circumscribed about r = 3 with semiperimeter s has area 3s; the 120° kite), the chord-of-contact preview to 7.5/7.7, the common-tangent census preview to 7.7.

## PINNED NUMBERS (engine truth — NEVER deviate; re-derive ALL in your TS engine)
- Tangent ⊥ radius at the contact point (the 90° pin).
- r = 3, OP = 5 → tangent length 4 (3-4-5 in triangle OAP); r = 5, OP = 13 → tangent length 12 (5-12-13).
- PA = PB from any external point P; OP bisects ∠APO = ∠OPB and ∠AOP = ∠POB.
- ∠APB = 180° − ∠AOB: central 90° → 90°; central 120° → 60°; central 100° → 80°.
- Alternate segment: chord subtending central 100° → inscribed alternate 50° → tangent-chord angle 50°.
- Tangent length engine √(d² − r²) — the same root the secant products share (7.5 preview).

## Figures (>=9 body + >=3 solution, ALL code-computed SVG, every one referenced in prose)
The secant-rotates-to-tangent limit (three positions of the secant, merge point marked); the ⊥-radius law with the shortest-distance argument drawn (the outside point, its longer segment); the kite OAPB with the two right angles and HL ticks; the 3-4-5 tangent triangle (shaded right triangle OAP); the tangent-angle engine (three cases: 90/120/100 central); the alternate-segment figure (chord AB, tangent at A, both 50° angles marked in the two colors); the diameter-construction proof figure; the converse figure (the false line vs the true tangent); the circumscribed triangle with its incircle and the three equal tangent pairs. Solution figures: the perimeter drill (circumscribed triangle, area = r·s); the 120° kite chase; the alternate-segment exam chase.

## Exercises: 15, L1–L6 spread, full step solutions, >=3 with solution figures. Quiz: 5 MCQ, key [2,0,4,1,3]. Terms >=6 (Tangent, Point of contact, Tangent length, Alternate segment, Tangent-chord angle, Circumscribed polygon). Formula block: PA = √(d² − r²); PA = PB; ∠APB = 180° − ∠AOB; tangent-chord = alternate-segment angle.

## Hard laws
- Minus U+2212 everywhere in SVG text; NO TeX inside SVG strings (plain text only); prose math in `$...$` inline only (never `$$`, never `\qquad`); no `words` field; headings plain text.
- `export const lessonGeo703: Lesson`; parts end with the APPEND TAIL marker exactly as the exemplar; file must be valid TypeScript after every staged write.
- ORIGINAL content only — the references inform, every sentence and figure is ours. House voice: reasons before results, every number earned.
- SVG true-to-scale where the figure shows measured geometry; accurate aria-labels; no label collisions (compute label extents; keep >=3px clearance; NUDGE LABELS AWAY from strokes, never let text sit on a segment).

## Staged-seat law — HARD WORKING WINDOW: 40 MINUTES
Write-early-often: (1) v-geo73.ts engine section green FIRST; (2) part skeleton (palette/helpers + export shell) saved; (3) sections landed one at a time, saving after each; (4) exercises + solutions; (5) quiz + terms + report. Staged saves must always leave valid TS. Run `bun run docs/research/geo-ch07-wip/v-geo73.ts` at the end — ALL GREEN required (engine x/x + pins x/x).

## REPORT BACK: the three paths (part file, harness file, report path) + word count (countLessonWords) + engine/pin score + body & solution figure counts + quiz key + any pin you had to re-derive (with the engine's value).
