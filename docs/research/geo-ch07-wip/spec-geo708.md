# SPEC geo708 — 'The Nine-Point Circle and Euler's Line' (GEOMETRY 7.8, RUN 136)

## Conventions — READ THESE FILES FIRST (they are the law)
1. `docs/research/geo-ch05-wip/part-geo501.ts` — the exemplar part: palette block, namespaced SVG helpers, figure usage, section/exercise/quiz shape, the `/* -- APPEND TAIL -- */` marker at the end. Copy its SHAPE, never its content.
2. `src/data/library/types.ts` — the Lesson type (the law); `countLessonWords` exported here.
3. `docs/research/geo-ch07-wip/v-geo73.ts` — the sibling engine+pin harness (staged-seat shape: engine section recomputes everything; pin section imports ./part-geo708 and tolerates a MISSING part by exiting 0 engine-only). Mirror its collector names (`engine`, `pins`), its `runPins()` guard strings EXACTLY (`existsSync(new URL('./part-geo708.ts', import.meta.url))`, `mod = await import('./part-geo708')`, `mod?.lessonGeo708`), and its `/* bottom harness` banner (the assembler cuts there).
4. This spec — the pinned numbers are IMMUTABLE (master pin engine `scripts/pin_check_geo135.py` 65/65 green; your lesson's pins are 708-01..708-14).
5. `docs/research/GEO_CH07_MASTER_PLAN.md` — the chapter census + reference ground.

## Lesson id/slug/fields
- id: `geo-the-nine-point-circle-and-euler-s-line`; number: `'7.8'`; title: `'The Nine-Point Circle and Euler’s Line'` (the apostrophe is the U+2019 right single quote, matching plannedLessons verbatim)
- prereqs: `geo-the-cevian-theorems-ceva-and-menelaus`, `geo-chords-and-arcs-the-first-circle-theorems`
- sources: `geo-ncert9-circles-ground-135`, `geo-drive-m1-triangles-ground-135`, `geo-circle-canon-135`
- palette: `const c78` — slate family: ink #0f172a, mid #334155, teal #475569, amber #d97706, orange #ea580c, red #dc2626, green #16a34a, panel #e2e8f0, panel2 #fef3c7, sep #cbd5e1, faint #94a3b8, white #ffffff, paper #f8fafc. Font family string as exemplar; helpers prefixed `geo78`.
- part file `docs/research/geo-ch07-wip/part-geo708.ts`, export `lessonGeo708: Lesson`; harness `docs/research/geo-ch07-wip/v-geo78.ts`.

## Arc (sections, ~7)
1. The three centres re-assembled: the circumcentre O (the perpendicular-bisectors' meeting — 7.1's promise PAID), the centroid G (the medians' meeting, the 2:1 cevian fact from ch.3), the orthocentre H (the altitudes' meeting) — all three DEFINED and COMPUTED on one witness triangle; the honest note that ch.3 proved the concurrence, this lesson COMPUTES it.
2. The witness computation: triangle A(0,0), B(6,0), C(2,4); AC has slope 2 so the altitude from B has slope −1/2; AB is horizontal so the altitude from C is the vertical x = 2; the two altitudes meet at H(2,2); the perpendicular bisector of AB is x = 3, of AC the line through (1,2) with slope −1/2; they meet at O(3,1); the circumradius R = OA = OB = OC = √10 ≈ 3.1622777 (the distance machine verified three ways); the medians meet at G(8/3, 4/3) ≈ (2.6667, 1.3333).
3. Euler's line: O, G, H are COLLINEAR with OG : GH = 1 : 2 — the vectors: OG = (−1/3, 1/3), GH = (−2/3, 2/3) = 2 × OG; the vector identity H = 3G − 2O (G divides OH in the ratio 1 : 2 from O); the proof sketch via the median-midpoint homothety (the medial triangle's circumcentre is the midpoint of OH — already half the nine-point story).
4. The nine points: the three SIDE midpoints (3,0), (1,2), (4,2); the three ALTITUDE FEET (2,0) [from C onto AB], (1.2, 2.4) [from B onto AC], (3,3) [from A onto BC]; the three EULER midpoints (vertex-to-orthocentre midpoints) (1,1), (4,1), (2,3) — nine points, three families, one figure with each family in its own color.
5. The nine-point circle: centre N = the MIDPOINT OF OH = (2.5, 1.5); radius = R/2 = √10/2 ≈ 1.5811388; the machine check — all NINE points at distance² 2.5 from N EXACTLY (the honest numeric census, each distance printed); the proof idea (the homothety centred H with scale 1/2 maps the circumcircle to the altitude-foot + Euler-midpoint circle; the homothety centred G with scale −1/2 maps it to the side-midpoint circle — same circle).
6. The generalization register: the SAME machine run on a second triangle (the honest demonstration that nothing was special about the witness — e.g. A(0,0), B(4,0), C(1,3) with the full census recomputed); the equilateral collapse (O = G = H, Euler's line shrinks to a point, the nine-point circle still R/2 around the shared centre); the right-triangle case (H at the right-angle vertex, the nine points partly degenerate — honest note).
7. The registers: FEUERBACH'S THEOREM STATED — the nine-point circle is tangent to the incircle and all three excircles — with the proof HONESTLY DEFERRED (it needs the distance machinery of the trigonometry book); the exam drills (find O, G, H, N from coordinates; the Euler-ratio chase); the doorsteps: to ch.9 (areas: the orthic triangle's area chains), to the trigonometry book (the vector proof of Euler's line), and the shelf-level arc close (the circle book ends where the triangle-centre story began — the two books of geometry are one).

## PINNED NUMBERS (engine truth — NEVER deviate; re-derive ALL in your TS engine; all are in pin_check_geo135.py 708-01..708-14)
- Witness triangle A(0,0), B(6,0), C(2,4): AC slope 2; altitude from B slope −1/2; altitude from C is x = 2.
- H(2,2): on x = 2 and on the altitude from B (y = −(x − 6)/2 → at x = 2, y = 2).
- O(3,1): on x = 3 and on the perpendicular bisector of AC; OA = OB = OC = √10 = 3.1622777.
- G(8/3, 4/3) = (2.6667, 1.3333).
- Euler honest recompute: OG = (−1/3, 1/3), GH = (−2/3, 2/3) = 2 × OG; OG : GH = 1 : 2; H = 3G − 2O.
- N = midpoint of OH = (2.5, 1.5); nine-point radius R/2 = √10/2 = 1.5811388.
- Side midpoints (3,0), (1,2), (4,2); altitude feet (2,0), (1.2, 2.4), (3,3); Euler midpoints (1,1), (4,1), (2,3).
- ALL NINE points at distance² 2.5 from N EXACTLY (checked numerically, each printed).
- Feuerbach: stated, proof deferred.

## Figures (>=9 body + >=3 solution, ALL code-computed SVG, every one referenced in prose)
The three-centres figure (the witness triangle with altitudes, medians and perpendicular bisectors in three colors, H, G, O marked); the altitude-computation figure (AC with slope 2, the two altitudes, the right angle at H); the circumcentre figure (the two perpendicular bisectors meeting, R = √10 drawn to all three vertices); the Euler-line figure (O, G, H collinear, the ratio 1 : 2 ticked, the vector OG and GH arrows); the H = 3G − 2O vector figure (the position vectors drawn from the origin); the nine-points figure (the triangle with ALL NINE points, the three families in red/amber/green); the nine-point-circle figure (N, the nine points on the circle of radius √10/2, R/2 vs R comparison); the homothety-proof figure (the circumcircle and its scale-1/2 images from H and G landing on the same circle); the Feuerbach figure (the incircle + excircles touching the nine-point circle, tangency points marked, honestly labelled 'stated, deferred'). Solution figures: the find-the-centres drill (O, G, H, N computed on the figure); the Euler-ratio chase drill; the second-triangle census drill (the generalization triangle fully solved).

## Exercises: 15, L1–L6 spread, full step solutions, >=3 with solution figures. Quiz: 5 MCQ, key [4,2,1,0,3]. Terms >=6 (Orthocentre, Circumcentre, Centroid, Euler line, Nine-point circle, Nine-point centre, Altitude foot, Feuerbach's theorem). Formula block: OG : GH = 1 : 2; H = 3G − 2O; N = (O + H)/2; nine-point radius = R/2.

## Hard laws
- Minus U+2212 everywhere in SVG text; NO TeX inside SVG strings (plain text only); prose math in `$...$` inline only (never `$$`, never `\qquad`); no `words` field; headings plain text.
- `export const lessonGeo708: Lesson`; parts end with the APPEND TAIL marker exactly as the exemplar; file must be valid TypeScript after every staged write.
- ORIGINAL content only — the references inform, every sentence and figure is ours. House voice: reasons before results, every number earned.
- SVG true-to-scale where the figure shows measured geometry (the nine-point figure MUST be computed to scale — the circle really passes through all nine drawn points); accurate aria-labels; no label collisions (compute label extents; keep >=3px clearance; NUDGE LABELS AWAY from strokes, never let text sit on a segment).

## Staged-seat law — HARD WORKING WINDOW: 40 MINUTES
Write-early-often: (1) v-geo78.ts engine section green FIRST; (2) part skeleton (palette/helpers + export shell) saved; (3) sections landed one at a time, saving after each; (4) exercises + solutions; (5) quiz + terms + report. Staged saves must always leave valid TS. Run `bun run docs/research/geo-ch07-wip/v-geo78.ts` at the end — ALL GREEN required (engine x/x + pins x/x).

## REPORT BACK: the three paths (part file, harness file, report path) + word count (countLessonWords) + engine/pin score + body & solution figure counts + quiz key + any pin you had to re-derive (with the engine's value).
