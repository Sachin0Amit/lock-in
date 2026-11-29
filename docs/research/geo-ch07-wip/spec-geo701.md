# SPEC geo701 — 'Chords and Arcs: the First Circle Theorems' (GEOMETRY 7.1, RUN 135)

## Conventions — READ THESE FILES FIRST (they are the law)
1. `docs/research/geo-ch05-wip/part-geo501.ts` — the exemplar part: palette block, namespaced SVG helpers, figure usage, section/exercise/quiz shape, the `/* -- APPEND TAIL -- */` marker at the end. Copy its SHAPE, never its content.
2. `src/data/library/types.ts` — the Lesson type (the law); `countLessonWords` exported here.
3. `docs/research/geo-ch05-wip/v-geo501.ts` — the exemplar engine+pin harness (staged-seat shape: engine section recomputes everything; pin section imports ./part-geo701 and tolerates a MISSING part by exiting 0 engine-only).
4. This spec — the pinned numbers are IMMUTABLE (master pin engine `scripts/pin_check_geo135.py` 65/65 green; your lesson's pins are 701-01..701-09).
5. `docs/research/GEO_CH07_MASTER_PLAN.md` — the chapter census + reference ground.

## Lesson id/slug/fields
- id: `geo-chords-and-arcs-the-first-circle-theorems`; number: `'7.1'`; title: `'Chords and Arcs: the First Circle Theorems'`
- prereqs: `geo-pythagoras-proved-the-theorem-earned`, `geo-polygons-vertex-side-angle-sums-convexity`
- sources: `geo-ncert9-circles-ground-135`, `geo-drive-m1-triangles-ground-135`, `geo-circle-canon-135`
- palette: `const c71` — sky family: ink #0c4a6e, mid #0369a1, teal #0e7490, amber #d97706, orange #ea580c, red #dc2626, green #16a34a, panel #e0f2fe, panel2 #fef3c7, sep #bae6fd, faint #7dd3fc, white #ffffff, paper #f0f9ff. Font family string as exemplar; helpers prefixed `geo71`.
- part file `docs/research/geo-ch07-wip/part-geo701.ts`, export `lessonGeo701: Lesson`; harness `docs/research/geo-ch07-wip/v-geo71.ts` (engine section + pin section, the v-geo501 staged shape).

## Arc (sections, ~7)
1. The circle charter: centre, radius, diameter, chord, arc, segment, sector — the vocabulary census on ONE anatomy figure; the ch.6 doorstep honored (the circle as the limit of the regular polygon ladder, the F10 preview).
2. The first theorem: the perpendicular from the centre bisects the chord — the two-congruent-right-triangles proof (shared radius, HL); the 3-4-5 witness (r=5, chord A(−4,−3)–B(4,−3) of length 8, distance 3, midpoint (0,−3), OM ⊥ AB).
3. The converse pair: the join from centre to chord midpoint is perpendicular; the perpendicular bisector of ANY chord passes through the centre — two chords' perp bisectors meet at the centre (the circumcentre preview, honestly flagged to 7.8).
4. Equal chords, equal distances — BOTH directions, each via the right-triangle engine; the r=5 table (chord 6 → distance 4; chord 8 → distance 3; the longer chord sits closer); the diameter is the LONGEST chord (2r = 10).
5. Equal chords subtend equal central angles (+ the converse); the central-angle engine 2·arcsin(c/2r): chord 6 → 73.7397953°, chord 8 → 106.2602047°, the halves 36.8698976° + 53.1301024° summing to 90° so the pair sums to 180°.
6. Arcs and their measure: arc length = rθ (radians), the witness central 72° at r=5 → arc 2π ≈ 6.2831853; major vs minor; the arc-chord dictionary (equal arcs ⇔ equal chords ⇔ equal central angles).
7. The chord formula machine: c = 2√(r² − d²) worked BOTH directions; the 5-12-13 doubling (r=13, d=5 → c = 24); the concentric-circles re-read (same chord length, two radii, two distances); the exam callout — the NCERT exemplar drill (diameter 34, chord 30 → half-chord 15, radius 17, distance √(289−225) = 8).

## PINNED NUMBERS (engine truth — NEVER deviate; re-derive ALL in your TS engine)
- r=5, chord A(−4,−3)–B(4,−3): AB = 8, midpoint M = (0,−3), OM = 3, OM ⊥ AB; d = √(r²−(c/2)²) = √(25−16) = 3.
- Chord 6 in r=5 → half 3 → distance 4; chord 8 → half 4 → distance 3.
- Central angles: 2·arcsin(3/5) = 73.7397953°; 2·arcsin(4/5) = 106.2602047°; sum exactly 180°.
- Diameter = 2r = 10, the longest chord.
- Arc for central 72° at r=5: L = 5·72π/180 = 2π = 6.2831853.
- c = 2√(r²−d²): r=13, d=5 → c = 24.
- Exemplar drill: diameter 34, chord 30 → radius 17, half-chord 15, distance 8.

## Figures (>=9 body + >=3 solution, ALL code-computed SVG, every one referenced in prose)
The anatomy census (all vocabulary on one circle); the 3-4-5 witness with the right triangle OMB shaded; the perp-bisects proof figure (HL ticks on the two right triangles); the two-perp-bisectors-meet-at-centre figure; the equal-chords-equidistant engine (both chords with their distance right triangles); the central-angle pair (73.74°/106.26° with the arcs shaded); the arc-length dial (the 72° sector with arc 2π); the concentric-circles re-read; the diameter sweep (chord rotating up to the diameter). Solution figures: the exemplar 34/30 drill solved on the figure; the chord-6 distance construction; the r=13 d=5 machine check.

## Exercises: 15, L1–L6 spread, full step solutions, >=3 with solution figures. Quiz: 5 MCQ, key [1,3,0,4,2]. Terms >=6 (Chord, Minor/Major arc, Segment, Sector, Central angle, Distance of a chord). Formula block: c = 2√(r² − d²), d = √(r² − (c/2)²), arc = rθ (θ in radians), equal-chords ⇔ equidistant.

## Hard laws
- Minus U+2212 everywhere in SVG text; NO TeX inside SVG strings (plain text only); prose math in `$...$` inline only (never `$$`, never `\qquad`); no `words` field; headings plain text.
- `export const lessonGeo701: Lesson`; parts end with the APPEND TAIL marker exactly as the exemplar; file must be valid TypeScript after every staged write.
- ORIGINAL content only — the references inform, every sentence and figure is ours. House voice: reasons before results, every number earned.
- SVG true-to-scale where the figure shows measured geometry; accurate aria-labels; no label collisions (compute label extents; keep >=3px clearance; NUDGE LABELS AWAY from strokes, never let text sit on a segment).

## Staged-seat law — HARD WORKING WINDOW: 40 MINUTES
Write-early-often: (1) v-geo71.ts engine section green FIRST; (2) part skeleton (palette/helpers + export shell) saved; (3) sections landed one at a time, saving after each; (4) exercises + solutions; (5) quiz + terms + report. Staged saves must always leave valid TS. Run `bun run docs/research/geo-ch07-wip/v-geo71.ts` at the end — ALL GREEN required (engine x/x + pins x/x).

## REPORT BACK: the three paths (part file, harness file, report path) + word count (countLessonWords) + engine/pin score + body & solution figure counts + quiz key + any pin you had to re-derive (with the engine's value).
