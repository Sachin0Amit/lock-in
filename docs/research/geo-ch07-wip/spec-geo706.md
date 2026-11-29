# SPEC geo706 — 'Ptolemy's Theorem' (GEOMETRY 7.6, RUN 136)

## Conventions — READ THESE FILES FIRST (they are the law)
1. `docs/research/geo-ch05-wip/part-geo501.ts` — the exemplar part: palette block, namespaced SVG helpers, figure usage, section/exercise/quiz shape, the `/* -- APPEND TAIL -- */` marker at the end. Copy its SHAPE, never its content.
2. `src/data/library/types.ts` — the Lesson type (the law); `countLessonWords` exported here.
3. `docs/research/geo-ch07-wip/v-geo73.ts` — the sibling engine+pin harness (staged-seat shape: engine section recomputes everything; pin section imports ./part-geo706 and tolerates a MISSING part by exiting 0 engine-only). Mirror its collector names (`engine`, `pins`), its `runPins()` guard strings EXACTLY (`existsSync(new URL('./part-geo706.ts', import.meta.url))`, `mod = await import('./part-geo706')`, `mod?.lessonGeo706`), and its `/* bottom harness` banner (the assembler cuts there).
4. This spec — the pinned numbers are IMMUTABLE (master pin engine `scripts/pin_check_geo135.py` 65/65 green; your lesson's pins are 706-01..706-05).
5. `docs/research/GEO_CH07_MASTER_PLAN.md` — the chapter census + reference ground.

## Lesson id/slug/fields
- id: `geo-ptolemy-s-theorem`; number: `'7.6'`; title: `'Ptolemy’s Theorem'` (the apostrophe is the U+2019 right single quote, matching plannedLessons verbatim)
- prereqs: `geo-cyclic-quadrilaterals`, `geo-similar-figures-same-shape-at-any-scale`
- sources: `geo-ncert9-circles-ground-135`, `geo-drive-m1-triangles-ground-135`, `geo-circle-canon-135`
- palette: `const c76` — cyan family: ink #164e63, mid #0e7490, teal #155e75, amber #d97706, orange #ea580c, red #dc2626, green #16a34a, panel #cffafe, panel2 #fef3c7, sep #a5f3fc, faint #67e8f9, white #ffffff, paper #ecfeff. Font family string as exemplar; helpers prefixed `geo76`.
- part file `docs/research/geo-ch07-wip/part-geo706.ts`, export `lessonGeo706: Lesson`; harness `docs/research/geo-ch07-wip/v-geo76.ts`.

## Arc (sections, ~7)
1. The statement: in a CYCLIC quadrilateral ABCD, AC · BD = AB·CD + BC·DA — the product of the diagonals equals the SUM of the products of opposite sides; the orientation census figure (which sides pair against which diagonal product; the order ABCD must be cyclic order).
2. The rectangle checks: the unit square — AC·BD = √2·√2 = 2 and AB·CD + BC·DA = 1 + 1 = 2 ✓; the 3×4 rectangle — diagonals 5, so AC·BD = 25 and 4·4 + 3·3 = 16 + 9 = 25 ✓ — Ptolemy on a rectangle DEGENERATES INTO PYTHAGORAS (the diagonal identity re-read: AC² = AB² + BC² dressed in Ptolemy's clothes).
3. The proof: construct E on AC with ∠ABE = ∠DBC; triangle ABE ~ triangle DBC (one angle equal by construction, one by the same-segment law) and triangle ABD ~ triangle EBC; the two proportions AD·BC = BD·BE and AB·CD = BD·(AC − AE); the addition gives the theorem. Every step drawn.
4. The regular pentagon: side 1, diagonal d; Ptolemy on four consecutive vertices (the isosceles trapezium of 7.4) gives d² = 1 + d — so d = φ = (1+√5)/2 = 1.6180340; the golden identity φ² = 1 + φ earned GEOMETRICALLY — Ptolemy DERIVES the golden ratio; the pentagon figure with the diagonal and the derived quadratic.
5. The chord engine: a chord subtending central angle θ in a unit circle has length 2 sin(θ/2); Ptolemy on four points A, B, C, D at arguments 0, a, a+b, a+b+c... — the honest single-gap setup: points at angles 0°, a, a+b, −b (the fourth BEFORE the first) gives sin(a+b) = sin a cos b + cos a sin b; the numeric witness a = 30°, b = 60°: sin 90° = 1 = 0.5·0.5 + (√3/2)(√3/2) = 0.25 + 0.75 ✓ — Ptolemy's theorem IS the sine-addition formula in disguise (the ch.2 transversal census and the 7.2 inscribed angles doing the angle bookkeeping).
6. Ptolemy's inequality: for ANY quadrilateral, AC · BD ≤ AB·CD + BC·DA, with EQUALITY iff cyclic — the honest statement with the straight-path argument sketch (the broken path through the inverted point; the cyclic case is the maximal one); the numeric witness: a deliberately non-cyclic quad computed and shown STRICTLY LESS (e.g. the rhombus from 7.4's counterexample).
7. The registers: the exam drills (the diagonal chase: three sides + the cyclic condition → the fourth and both diagonals via Ptolemy + Ptolemy again); the Brahmagupta handshake (7.4's area ↔ Ptolemy's diagonals: the two great cyclic-quad laws side by side); the doorstep to trigonometry (the sine-addition identity as the first of the addition formulas — the honest promise that the trigonometry book generalizes it).

## PINNED NUMBERS (engine truth — NEVER deviate; re-derive ALL in your TS engine)
- Unit square: AC·BD = √2 · √2 = 2; AB·CD + BC·DA = 1 + 1 = 2. Equal.
- 3×4 rectangle (AB = 4, BC = 3): both diagonals 5; AC·BD = 25; 4·4 + 3·3 = 16 + 9 = 25. Equal — Ptolemy degenerates to Pythagoras.
- Regular pentagon side 1: diagonal φ = (1+√5)/2 = 1.6180340; Ptolemy gives φ² = 1 + φ exactly (the golden identity); φ² = 2.6180340.
- Chord engine: chord = 2 sin(θ/2) in the unit circle — the central-60° chord = 2 sin 30° = 1 (the hexagon side).
- Sine-addition witness: sin(30° + 60°) = sin 90° = 1; sin 30° cos 60° + cos 30° sin 60° = (1/2)(1/2) + (√3/2)(√3/2) = 1/4 + 3/4 = 1. Equal.
- Ptolemy's inequality: strictly less for any non-cyclic quadrilateral; equality iff cyclic.

## Figures (>=9 body + >=3 solution, ALL code-computed SVG, every one referenced in prose)
The statement figure (cyclic ABCD with both diagonals drawn amber and the four sides labelled, the pairing displayed); the unit-square check figure (the square on its circle, both products printed 2 = 2); the 3×4-rectangle figure (Ptolemy-as-Pythagoras: 25 = 16 + 9 printed across the two readings); the proof construction figure (E on AC, the two similar-triangle pairs ticked in two colors, the angle copies marked); the pentagon figure (side 1, diagonal φ, the isosceles-trapezium half highlighted, φ² = 1 + φ printed); the golden-rectangle handshake figure (φ × 1 with the square cut off, the residual φ−1 × 1 similar); the chord-engine figure (unit circle, the chord 2 sin(θ/2), the 60° hexagon chord = 1 marked); the sine-addition figure (the four points at 0°, 30°, 90°, −60° on the unit circle, Ptolemy's quadrilateral inscribed, the identity printed); the inequality figure (the cyclic quad vs a flexed non-cyclic twin, the products 2 = 2 vs strictly less). Solution figures: the diagonal-chase drill solved (three sides given, diagonals via Ptolemy twice); the pentagon-diagonal drill (d² = 1 + d solved by the quadratic on the figure); the rectangle-Pythagoras drill.

## Exercises: 15, L1–L6 spread, full step solutions, >=3 with solution figures. Quiz: 5 MCQ, key [1,0,3,2,4]. Terms >=6 (Ptolemy's theorem, Diagonal of a quadrilateral, Cyclic order, Golden ratio, Chord engine, Ptolemy's inequality, Sine-addition formula). Formula block: AC·BD = AB·CD + BC·DA (cyclic); AC·BD < AB·CD + BC·DA (non-cyclic, equality iff cyclic); chord = 2R sin(θ/2); d² = 1 + d for the pentagon → d = φ.

## Hard laws
- Minus U+2212 everywhere in SVG text; NO TeX inside SVG strings (plain text only); prose math in `$...$` inline only (never `$$`, never `\qquad`); no `words` field; headings plain text.
- `export const lessonGeo706: Lesson`; parts end with the APPEND TAIL marker exactly as the exemplar; file must be valid TypeScript after every staged write.
- ORIGINAL content only — the references inform, every sentence and figure is ours. House voice: reasons before results, every number earned.
- SVG true-to-scale where the figure shows measured geometry; accurate aria-labels; no label collisions (compute label extents; keep >=3px clearance; NUDGE LABELS AWAY from strokes, never let text sit on a segment).

## Staged-seat law — HARD WORKING WINDOW: 40 MINUTES
Write-early-often: (1) v-geo76.ts engine section green FIRST; (2) part skeleton (palette/helpers + export shell) saved; (3) sections landed one at a time, saving after each; (4) exercises + solutions; (5) quiz + terms + report. Staged saves must always leave valid TS. Run `bun run docs/research/geo-ch07-wip/v-geo76.ts` at the end — ALL GREEN required (engine x/x + pins x/x).

## REPORT BACK: the three paths (part file, harness file, report path) + word count (countLessonWords) + engine/pin score + body & solution figure counts + quiz key + any pin you had to re-derive (with the engine's value).
