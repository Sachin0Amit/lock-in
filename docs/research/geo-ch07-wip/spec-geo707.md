# SPEC geo707 — 'Common Tangents and Centres of Similitude' (GEOMETRY 7.7, RUN 136)

## Conventions — READ THESE FILES FIRST (they are the law)
1. `docs/research/geo-ch05-wip/part-geo501.ts` — the exemplar part: palette block, namespaced SVG helpers, figure usage, section/exercise/quiz shape, the `/* -- APPEND TAIL -- */` marker at the end. Copy its SHAPE, never its content.
2. `src/data/library/types.ts` — the Lesson type (the law); `countLessonWords` exported here.
3. `docs/research/geo-ch07-wip/v-geo73.ts` — the sibling engine+pin harness (staged-seat shape: engine section recomputes everything; pin section imports ./part-geo707 and tolerates a MISSING part by exiting 0 engine-only). Mirror its collector names (`engine`, `pins`), its `runPins()` guard strings EXACTLY (`existsSync(new URL('./part-geo707.ts', import.meta.url))`, `mod = await import('./part-geo707')`, `mod?.lessonGeo707`), and its `/* bottom harness` banner (the assembler cuts there).
4. This spec — the pinned numbers are IMMUTABLE (master pin engine `scripts/pin_check_geo135.py` 65/65 green; your lesson's pins are 707-01..707-06).
5. `docs/research/GEO_CH07_MASTER_PLAN.md` — the chapter census + reference ground.

## Lesson id/slug/fields
- id: `geo-common-tangents-and-centres-of-similitude`; number: `'7.7'`; title: `'Common Tangents and Centres of Similitude'`
- prereqs: `geo-tangents-and-the-alternate-segment-theorem`, `geo-dilations-scale-factors-and-similarity-re-read`
- sources: `geo-ncert9-circles-ground-135`, `geo-drive-m1-triangles-ground-135`, `geo-circle-canon-135`
- palette: `const c77` — orange family: ink #7c2d12, mid #c2410c, teal #9a3412, amber #d97706, orange #ea580c, red #dc2626, green #16a34a, panel #ffedd5, panel2 #fef3c7, sep #fed7aa, faint #fdba74, white #ffffff, paper #fff7ed. Font family string as exemplar; helpers prefixed `geo77`.
- part file `docs/research/geo-ch07-wip/part-geo707.ts`, export `lessonGeo707: Lesson`; harness `docs/research/geo-ch07-wip/v-geo77.ts`.

## Arc (sections, ~7)
1. The setup: TWO circles and their common tangents; the census by relative position — disjoint (d > r₁ + r₂): FOUR (2 direct + 2 transverse); externally touching (d = r₁ + r₂): THREE (the shared tangent at the touch point + 2 direct); intersecting (|r₁ − r₂| < d < r₁ + r₂): TWO (direct only); internally touching (d = |r₁ − r₂|): ONE; nested (d < |r₁ − r₂|): ZERO. The witness pair throughout: r₁ = 3, r₂ = 1, d = 10 → four tangents.
2. Direct (external) common tangents: the segment between the contact points has length √(d² − (r₁ − r₂)²) — the proof: shift the tangent PARALLEL toward the smaller circle until it passes through its centre; the right triangle with legs (r₁ − r₂) and the tangent segment, hypotenuse d; the witness √(100 − 4) = √96 = 4√6 ≈ 9.7979590.
3. Transverse (internal) common tangents: segment length √(d² − (r₁ + r₂)²) — the same shift trick but the tangent now passes BETWEEN the circles; the witness √(100 − 16) = √84 = 2√21 ≈ 9.1651514; why the transverse tangents cross the line of centres and the direct ones do not.
4. The external centre of similitude: the point E on the line of centres dividing it EXTERNALLY in the ratio r₁ : r₂ — the witness EO₁ = 15, EO₂ = 5 (3 : 1, beyond the smaller circle); BOTH direct tangents pass through E (the two-tangent law from 7.3 at work); the homothety reading — the dilation centred at E with scale r₂/r₁ maps circle 1 onto circle 2 (the 5.4 handshake: similarity of circles is a centre + a scale).
5. The internal centre of similitude: the point I dividing O₁O₂ INTERNALLY in r₁ : r₂ — the witness IO₁ = 7.5, IO₂ = 2.5 (3 : 1, between the centres); BOTH transverse tangents pass through I; the ANTI-homothety reading (a negative scale −r₂/r₁ — the dilation with a half-turn folded in); the honest note that the internal centre lies between the circles exactly when they are disjoint.
6. The construction register: HOW the tangents are drawn with ruler and compass — the circle-on-O₁O₂-as-diameter trick for the transverse tangents, the circle centred on the line of centres with radius (r₁ − r₂) for the direct ones; honestly deferred to ch.8 (which owns constructions) but SETUP here; the belt problem (the open belt = 2 tangent segments + 2 arcs; the crossed belt) worked numerically.
7. The registers: the exam drills (the tangent-length chase from the similitude centre: from E, the tangent lengths to BOTH circles are equal — the 7.3 law applied twice; the ratio machines EO₁/EO₂ = r₁/r₂ = IO₁/IO₂); the eclipse/transit re-read (the eye, the moon and the sun aligned at a similitude centre — why the angular sizes can coincide); the doorstep to ch.8 (the constructions) and to Coordinate Geometry (the two-circle family).

## PINNED NUMBERS (engine truth — NEVER deviate; re-derive ALL in your TS engine)
- The census: disjoint d = 10 > 3 + 1 = 4 → FOUR common tangents; external touch (d = 4) → 3; intersecting (2 < d < 4) → 2; internal touch (d = 2) → 1; nested (d < 2) → 0.
- Direct common tangent segment: √(d² − (r₁ − r₂)²) = √(100 − 4) = √96 = 4√6 = 9.7979590.
- Transverse common tangent segment: √(d² − (r₁ + r₂)²) = √(100 − 16) = √84 = 2√21 = 9.1651514.
- External centre E: divides O₁O₂ externally 3 : 1 → EO₁ = 15, EO₂ = 5 (EO₁ − EO₂ = 10 = d).
- Internal centre I: divides internally 3 : 1 → IO₁ = 7.5, IO₂ = 2.5 (IO₁ + IO₂ = 10 = d).
- The homothety scale r₂/r₁ = 1/3 maps circle 1 onto circle 2 from E (direct) and −1/3 from I (transverse).

## Figures (>=9 body + >=3 solution, ALL code-computed SVG, every one referenced in prose)
The census panel (five mini-diagrams in one row: disjoint 4, external-touch 3, intersecting 2, internal-touch 1, nested 0 — each with its tangents drawn); the direct-tangent figure (both circles, the two direct tangents, the shifted-parallel helper line dashed, the right triangle with legs r₁ − r₂ = 2 and √96 labelled); the transverse-tangent figure (the two transverse tangents crossing the centre line, the helper right triangle with legs r₁ + r₂ = 4 and √84); the external-centre figure (E beyond the small circle, both direct tangents through E, the ratio ticks 15/5); the internal-centre figure (I between the centres, both transverse tangents through I, the ratio ticks 7.5/2.5); the homothety figure (rays from E through both circles, the scale 1/3 marked on the ray, the image circle); the anti-homothety figure (rays from I, the half-turn folded in, the negative scale −1/3); the belt-problem figure (the open belt around both circles: 2 straight segments + the two arcs, lengths labelled); the tangent-length-from-E figure (equal tangent pairs from E to each circle, the 7.3 law quoted). Solution figures: the census-classification drill (given r₁, r₂, d → the tangent count, solved on the census panel); the direct-segment drill (√96 built on the figure); the similitude-division drill (E and I located on the line of centres to scale).

## Exercises: 15, L1–L6 spread, full step solutions, >=3 with solution figures. Quiz: 5 MCQ, key [2,3,0,4,1]. Terms >=6 (Common tangent, Direct/transverse common tangent, Centre of similitude, External/internal centre, Homothety, Belt problem, Touching circles). Formula block: direct segment = √(d² − (r₁−r₂)²); transverse segment = √(d² − (r₁+r₂)²); EO₁/EO₂ = IO₁/IO₂ = r₁/r₂; tangent count by position (4/3/2/1/0).

## Hard laws
- Minus U+2212 everywhere in SVG text; NO TeX inside SVG strings (plain text only); prose math in `$...$` inline only (never `$$`, never `\qquad`); no `words` field; headings plain text. Subscripts in SVG text written as r₁/r₂ (U+2081/U+2082) or as r1/r2 — pick ONE style and keep it consistent; NO TeX inside SVG.
- `export const lessonGeo707: Lesson`; parts end with the APPEND TAIL marker exactly as the exemplar; file must be valid TypeScript after every staged write.
- ORIGINAL content only — the references inform, every sentence and figure is ours. House voice: reasons before results, every number earned.
- SVG true-to-scale where the figure shows measured geometry; accurate aria-labels; no label collisions (compute label extents; keep >=3px clearance; NUDGE LABELS AWAY from strokes, never let text sit on a segment).

## Staged-seat law — HARD WORKING WINDOW: 40 MINUTES
Write-early-often: (1) v-geo77.ts engine section green FIRST; (2) part skeleton (palette/helpers + export shell) saved; (3) sections landed one at a time, saving after each; (4) exercises + solutions; (5) quiz + terms + report. Staged saves must always leave valid TS. Run `bun run docs/research/geo-ch07-wip/v-geo77.ts` at the end — ALL GREEN required (engine x/x + pins x/x).

## REPORT BACK: the three paths (part file, harness file, report path) + word count (countLessonWords) + engine/pin score + body & solution figure counts + quiz key + any pin you had to re-derive (with the engine's value).
