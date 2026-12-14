# SEAT 7.2 SPEC — 'General Plane Motion: the Velocity Construction' (ENG RUN 14)

Author ONE file: `docs/research/mech-ch07-wip/part-mech702.ts` — a self-contained
lesson module for the LockIn engineering-mechanics book, ch.7 lesson 7.2.
**Structural template: read `docs/research/mech-ch07-wip/part-mech701.ts` first and
clone its structure exactly** (same block kinds, same helper design, same lesson
export shape). Every number below is ENGINE-PINNED (scripts/pin_check_mech7.py,
87 GREEN) — quote them at the pinned rounding EXACTLY; never invent a number.

## Hard constraints

1. Helper family `mech7B` (Svg/Txt/Line/Rect/Circ/Poly/Dot/Arc/Arrow/Hatch/Dim/Badge/Pill/Pin —
   14 functions), byte-identical design to `mech7A` in part-mech701.ts but renamed
   mech7B*. NO mech7A* calls anywhere in this file.
2. Palette `const c72 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }` — value-identical DLD slate; NO other hex colors anywhere.
3. Font `const f72 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`.
4. Body figures: `mech7BF1()` … `mech7BF6()` — each ends `return mech7BSvg(740, <h>, '<english aria-label>', b.join(''))`, aria-labels in plain English (no symbols like ω/θ — spell them). Every drawn length/speed must be computed from the pinned numbers (state the scale in a comment).
5. Import line: `import type { Lesson, Block } from '../../../src/data/library/types'`.
6. Section consts named exactly: `openingBlocks, sec1Blocks, sec2Blocks, sec3Blocks, sec4Blocks, sec5Blocks, sec6Blocks, termsBlocks, formulaBlocks, quizBlocks, exerciseBlocks` (plain, NO suffix; the assembler renames later).
7. Lesson export:
```ts
export const lessonMech702: Lesson = {
  id: 'mech-general-plane-motion-velocity',
  number: '7.2',
  title: 'General Plane Motion: the Velocity Construction',
  concepts: ['rigid body', 'translation', 'rotation about a fixed axis', 'general plane motion', 'relative velocity', 'instantaneous center', 'angular velocity omega', 'rolling without slipping'],
  objectives: [ ...6 objectives, each carrying real pinned numbers... ],
  prerequisites: ['mech-force-vectors-and-their-resultants', 'mech-equilibrium-of-a-particle-2d-and-3d'],
  sources: ['ncert-keph106-particles-rotation', 'ncert-keph103-motion-in-a-plane', 'beer-johnston-dynamics', 'hibbeler-14e-dynamics'],
  blocks: [...openingBlocks, ...sec1Blocks, ...sec2Blocks, ...sec3Blocks, ...sec4Blocks, ...sec5Blocks, ...sec6Blocks, ...termsBlocks, ...formulaBlocks, ...quizBlocks, ...exerciseBlocks],
}
```
8. Quiz: 5 items, exactly 5 options each, answers seated **[0, 2, 4, 1, 3]** in order, every `explain` >= 60 chars and must say why the wrong options fail.
9. Exercises: census **3/3/2/2/2/1** for L1..L6, Cengage-voice solutions (steps like 'Split: … / Take: … / So, … / Check: … / Hence …'), `answer:` on every question. 3 questions carry inline solution figures (L3 both, L5 one) built inline with mech7B helpers inside `figures: [{ caption, svg: (() => {...})() }]` — clone 7.1's inline-IIFE pattern.
10. Amendment-15 caret law: NO `^` character in any string outside `$...$` spans — use unicode superscripts (v², m s⁻¹, m s⁻²) exactly like 7.1 does.
11. Callout tones legal: 'insight' | 'warn' | 'definition' | 'theorem' | 'historical' | 'exam' only.
12. Prose word floor: >= 6000 counted words. Counted words = para/heading/callout/example/answer text words (KaTeX `$...$` counts as one token). Aim ~6100-6300. Long, rich paragraphs (3-6 sentences), the voice of 7.1.
13. STAGED WRITES: build the file in 4 stages, writing to disk after each: (a) header+helpers+F1-F6 figure builders; (b) opening+sec1+sec2+sec3; (c) sec4+sec5+sec6+terms+formula; (d) quiz+exercises+lesson export. Never leave the file unparseable between stages (comment out unfinished block consts with a `/* STAGE n pending */` placeholder const if needed).

## The pinned number bank (quote EXACTLY)

### W1 — the rolling wheel (the decomposition witness)
R = 0.4 m, v_c = 6 m s⁻¹ → ω = v_c/R = 15 rad s⁻¹; v_top = 2·v_c = 12 m s⁻¹;
contact point 0 (v = v_O − ωR = 6 − 6 = 0); superposition v_top = v_O + ωR = 6 + 6 = 12;
chord from contact to a rim point at β = 90°: 2R·sin(β/2) = 0.8·sin45° = 0.565685 m
(exactly 0.4·√2); v_rim(90°) = ω·chord = 15 × 0.4·√2 = 6√2 = 8.485281 m s⁻¹.

### W2 — the crank-slider (the relative-velocity witness)
Crank OA: r = 0.12 m, ω = 20 rad s⁻¹ CCW; rod AB: l = 0.36 m; θ = 60° (crank above the
x-axis, piston B slides along the x-axis, O the origin).
A = (r cosθ, r sinθ) = (0.06, 0.103923) m.
v_A = ω·r = 2.4 m s⁻¹, components (−2.078461, 1.2) m s⁻¹ (v_Ax = −ω·r sinθ = −2.4 sin60° = −2.078461; v_Ay = ω·r cosθ = +1.2).
B_x = r cosθ + √(l² − r² sin²θ) = 0.06 + √(0.1296 − 0.0108) = 0.06 + √0.1188 = 0.404674 m.
Constraint read: v_B = −2.440275 m s⁻¹ (along x, toward O — the piston moves left at this instant).
Relative piece: v_{B/A} = v_B − v_A = (−0.361814, −1.2) m s⁻¹, magnitude 1.253359 m s⁻¹.
Rod angular rate: ω_AB = 1.253359/0.36 = 3.481553 rad s⁻¹, CLOCKWISE (sign from the cross-direction check).
Calculus cross-check: dx/dθ = −r sinθ − r² sinθ cosθ/√(l² − r² sin²θ) = −0.122014 m/rad; v_B = ω·dx/dθ = −2.440275 m s⁻¹. TRIPLE CONSISTENCY: construction, calculus, IC all land on −2.440275.

### W3 — the instantaneous center (the IC witness, same crank-slider)
IC = intersection of the line ⊥ v_B through B (the vertical x = B_x) and the line ⊥ v_A
through A (the crank line OA extended, slope tan60°): IC = (0.404674, 0.700916) m.
dist(IC, A) = 0.689348 m → ω = v_A/dist = 2.4/0.689348 = 3.481553 rad s⁻¹ (same as the relative route).
dist(IC, B) = 0.700916 m (pure vertical) → v_B = ω·dist(IC,B) = 3.481553 × 0.700916 = 2.440275 m s⁻¹. NOTE for chains computed from rounded intermediates: quote IC-route products at 4-5 significant decimals or via exact radical forms (6√2 style) — the full-precision values are pinned.

### W4 — the sliding ladder (the linked-bodies witness)
Ladder AB: l = 5 m; foot A on the floor at x_A = 3 m sliding OUT at v_A = 2 m s⁻¹; top B on the wall at y_B = 4 m sliding DOWN.
sinθ = y_B/l = 0.8, cosθ = x_A/l = 0.6, θ = 53.130102°.
Differentiate x_A² + y_B² = l²: 2x_A·v_A + 2y_B·v_B = 0 → v_B = −x_A·v_A/y_B = −3·2/4 = −1.5 m s⁻¹ (downward 1.5).
ω = v_A/y_B = 0.5 rad s⁻¹ (equivalently |v_B|/x_A = 0.5); θ̇ = −v_A/(l·sinθ) = −2/(5·0.8) = −0.5 rad s⁻¹ (θ closing — the ladder falls).
IC = (x_A, y_B) = (3, 4) m: the ⊥-to-v_A line through A is vertical (x = 3), the ⊥-to-v_B line through B is horizontal (y = 4).
dist(IC, A) = y_B = 4 m → v_A = ω·4 = 2 ✓; dist(IC, B) = x_A = 3 m → v_B = ω·3 = 1.5 ✓; the two IC radii are the ladder's own 3-4 legs.

## The six body figures (mech7BF1..F6)

- F1 — the rolling wheel velocity field (W1). Wheel R = 0.4 m at scale 200 px/m → radius 80 px, center (400, 220), ground y = 300, contact (400, 300). Velocity arrows from center/top/contact: scale 6 px per m s⁻¹ → v_c 36 px right, v_top 72 px right, contact zero (a small dot + 'v = 0' label). Also mark the rim point at β = 90° from the contact (i.e. the LEFT-most point of the wheel, (320, 220)) with its velocity arrow ω·R√2 = 8.485281 → 50.9 px directed perpendicular to the chord from contact to that point (the chord direction is (−0.4, 0)... compute honestly: chord vector from contact (400,300) to rim point (320,220) = (−80, −80)/|.|; velocity ⊥ to it). Caption mentions ω = 15, v_top = 12, contact 0.
- F2 — the three motion species panel. Three mini-panels: (a) pure translation — a link with identical arrows v on two points, ω = 0; (b) pure rotation about fixed pivot O — arrows v = ωr growing with radius; (c) general plane motion — the two effects superposed (v_A arrow + rotation arcs). No pinned numbers required except the caption.
- F3 — the crank-slider construction (W2). Scale 500 px/m, origin O at (150, 280): A = (150 + 30, 280 − 51.96) = (180, 228); B = (150 + 202.3, 280) = (352, 280); crank O→A teal 3px, rod A→B mid 3px, ground line + hatch, piston block at B. Velocity arrows scale 30 px per m s⁻¹: v_A = 2.4 → 72 px at direction (−0.8660254, −0.5) (SVG y down: A's velocity (−2.078461, +1.2) math → SVG (−0.8660254, −0.5)·72 ≈ (−62.4, −36) from A); v_B = 2.440275 → 73.2 px pointing LEFT from B (SVG (−73.2, 0)). Labels 'v_A = 2.4 m s⁻¹', 'v_B = 2.440275 m s⁻¹'. ω badge 'ω = 20 rad s⁻¹ (ccw)'.
- F4 — the IC construction on the crank-slider (W3). Same base geometry as F3 (O (150,280), A (180,228), B (352,280)) plus: the crank line extended to the IC (dashed teal), the vertical through B (dashed), IC dot at (150 + 0.404674·500, 280 − 0.700916·500) = (352.3, −70.5)?? — TOO HIGH for the canvas. FIX: use scale 300 px/m and shift the origin DOWN: O = (140, 380), canvas 740×460: A = (140 + 36, 380 − 31.2) = (176, 348.8); B = (140 + 0.404674·300, 380) = (261.4, 380); IC = (261.4, 380 − 0.700916·300) = (261.4, 169.7). Radii drawn: IC→A (0.689348·300 = 206.8 px) and IC→B (0.700916·300 = 210.3 px) in orange dashed with ω badges 'ω_AB = 3.481553 rad s⁻¹'. Label the perpendicular right-angle marks. v_A ⊥ crank, v_B ⊥ IC-B radius.
- F5 — the superposition anatomy of the rolling wheel (W1 again): wheel center O with the translation arrow v_O = 6 (36 px at 6 px per m s⁻¹) plus the rotation field (arrows ωR = 6 at top pointing right, at bottom pointing left, drawn from the rim), and the SUM arrows at top (12 → 72 px) and contact (0) — show the addition as stacked arrows (translation component ghosted + rotation component ghosted = solid resultant).
- F6 — the ladder world (W4). Floor y = 400, wall x = 100, scale 60 px/m: A = (100 + 180, 400) = (280, 400); B = (100, 400 − 240) = (100, 160); ladder teal 3.5px. v_A arrow at A: 2 m s⁻¹ → 48 px right (scale 24 px per m s⁻¹); v_B arrow at B: 1.5 → 36 px DOWN. IC dot at (280, 160) with dashed radii to A (240 px = y_B·60) and to B (180 px = x_A·60), badges 'ω = 0.5 rad s⁻¹'. Right-angle marks where the radii meet the velocities. Caption: the 3-4 legs are the IC radii.

## Section plan (6 sections; ~2-4 paras + figure/example each; the 7.1 voice)

- opening: what changes when the particle becomes a body; the two new questions (how does ONE angular rate govern a field of point velocities; where is the point that is momentarily at rest); the lesson's promise: every velocity in the plane from ONE construction.
- sec1 'The three motion species' — translation (ω = 0, every point shares v), fixed-axis rotation (v = ω·r about the pivot), general plane motion (the superposition: v(P) = v_O + ω × r_{OP}); the rolling wheel W1 as the species boundary walker (contact 0, center 6, top 12). Figure F1 + F2. Callout (definition): rigid body = the distances locked.
- sec2 'The relative-velocity construction' — v_B = v_A + ω × r_{B/A}; the component work on the crank-slider W2 (v_A first, then the constraint read for v_B, then v_{B/A} and ω_AB); the cross/direction check that names the rod's turn CLOCKWISE. The calculus cross-check dx/dθ = −0.122014 landing on the same v_B — triple consistency. Example block: the full W2 construction (6 steps). Figure F3. Callout (warn): the classic error — treating v_{B/A} as free; it must be ⊥ AB with magnitude ω_AB·l.
- sec3 'The instantaneous center' — the point momentarily at rest; the perpendicular construction; W3: IC = (0.404674, 0.700916), the two radii 0.689348/0.700916, ω = 3.481553 both routes, v_B back out 2.440275; when the IC is the FASTER route (visible perpendiculars) and when it lies off the drawing (at infinity for translation). Figure F4. Callout (insight): the IC is instantaneous — it walks along as the body moves; ω is the same number everywhere on the body, v is not.
- sec4 'Rolling without slipping: the superposition read' — the rolling condition v_c = ωR; W1 fully priced via superposition (v_top = v_O + ωR = 12, contact = 0); the chord method for any rim point: v_rim(β) = 2ωR sin(β/2), the β = 90° witness 8.485281 (= 6√2), the max at β = 180° (12, the top), the identity v_rim(60°) = v_c. Figure F5. Callout (exam): the rail-wheel design read — v_top = 2v_c is the flange-clearance and noise number.
- sec5 'Linked bodies: the sliding ladder' — constraints differentiate (x_A² + y_B² = l² → the v_B read) AND the IC route lands the same numbers; W4 fully priced: θ̇ = −0.5, v_B = −1.5, ω = 0.5, IC = (3,4) with the legs as radii. Figure F6. Callout (insight): one world, two engines — the differentiated constraint and the IC must agree; if they don't, the sketch lies.
- sec6 'Choosing the route: an engineer's decision rule' — relative-velocity (always lawful, works when the IC is off-page), IC (fastest when perpendiculars are visible), calculus (the auditor); the two-question checklist; the units close (ω in rad s⁻¹, v = ωr dimensional audit, radians dimensionless); the doorstep to ch.8 kinetics (forces next).

## terms (8) / formula (6)

terms: rigid body; translation; rotation about a fixed axis; general plane motion; relative-velocity equation; instantaneous center of zero velocity; rolling without slipping; angular velocity ω.
formula cards (kind 'formula', name/latex/note):
1. 'relative velocity' `v_B = v_A + \omega \times r_{B/A}` note 'the construction this lesson runs'
2. 'fixed-axis speed' `v = \omega\, r` note 'every point of the spinning body'
3. 'rolling condition' `v_c = \omega R` note 'contact point momentarily at rest'
4. 'rim-point speed' `v_{\text{rim}}(\beta) = 2\omega R \sin(\beta/2)` note 'the chord from the contact point'
5. 'instantaneous center' `\omega = \frac{v_A}{d(IC, A)}` note 'any point works — ω is body-wide'
6. 'ladder constraint read' `x_A v_A + y_B v_B = 0` note 'differentiate x_A² + y_B² = l²'

## The quiz (answers seated [0,2,4,1,3] in order)

1. answer 0 — the rolling wheel's contact point: v = v_O − ωR = 6 − 6 = 0 (options: 'zero — v_O − ωR = 0 for rolling contact' / '6 m s⁻¹, the same as the center' / '12 m s⁻¹, doubled like the top' / 'ωR = 6 but pointing backward' / 'it depends on the rim material').
2. answer 2 — which quantity is the same for EVERY point of a rigid body in general plane motion: 'the velocity' / 'the radius from the IC' / 'the angular velocity ω' (correct) / 'the distance to the pivot' / 'none of these'.
3. answer 4 — the ladder at x_A = 3, y_B = 4, v_A = 2 out: v_B reads — '2 m s⁻¹ up' / '3 m s⁻¹ down' / '2.5 m s⁻¹ down (the average)' / '0 — the wall holds it' / '1.5 m s⁻¹ down' (correct: v_B = x_A·v_A/y_B = 1.5).
4. answer 1 — the crank-slider's rod ω_AB: '20 rad s⁻¹, the crank's own rate' / '3.481553 rad s⁻¹, clockwise' (correct) / '3.481553 rad s⁻¹, counterclockwise' / '2.4 rad s⁻¹' / 'cannot be found without the acceleration'.
5. answer 3 — when does the IC route fail as a drawing construction: 'when the body rolls' / 'when ω exceeds 20 rad s⁻¹' / 'when the body translates — then it never fails' / 'in pure translation the IC retreats to infinity — the perpendiculars never meet' (correct) / 'the IC always exists on the drawing'.

## Exercises (13, census 3/3/2/2/2/1 — numbers ALL pinned above)

L1 (3): (1) wheel R = 0.5 m, v_c = 4 → ω = 8 rad s⁻¹, v_top = 8. (2) disc ω = 12 rad s⁻¹: v at r = 0.25 → 3; at r = 0.4 → 4.8. (3) rack in pure translation at 3 m s⁻¹: ω = 0, every point 3.
L2 (3): (1) wheel R = 0.25, v_c = 5 → ω = 20, v_top = 10; rim point at β = 60°: chord = 0.25 (= R), v = 5 (= v_c). (2) flywheel ω = 25: v(0.16) = 4, v(0.3) = 7.5. (3) crank r = 0.15, ω = 10: v_A = 1.5, ⊥ crank.
L3 (2, both with solution figures): (1) the W2 world read via the IC ONLY: dist(IC,A) = 0.689348, ω = 2.4/0.689348 ≈ 3.481553 rad s⁻¹ (the engine's full-precision read), v_B = ω·dist(IC,B) = ω·0.700916 ≈ 2.4403 m s⁻¹ matching the construction's 2.440275 — quote the cross-check at 4-5 s.f. [figure: the IC construction, mini version of F4]. (2) the rolling superposition audit on W1: v_top = v_O + ωR = 12, contact = 0, rim(β=90°) = 6√2 = 8.485281 [figure: the stacked-arrow anatomy, mini version of F5].
L4 (2): (1) the ladder W4 full read: θ = 53.130102°, θ̇ = −0.5 rad s⁻¹, v_B = 1.5 down, ω = 0.5. (2) rail wheel R = 0.35 m with v_top ≤ 14 m s⁻¹: v_c ≤ 7, ω ≤ 20 rad s⁻¹.
L5 (2, first with solution figure): (1) the chord method on W1: v_rim(β) = 2ωR sin(β/2); β = 90° → 8.485281 (= 6√2); β = 180° → 12 (= v_top, the max); v_rim = v_c at sin(β/2) = 0.5 → β = 60°. [figure: the chord geometry]. (2) the ladder's IC both-ways: IC = (3, 4); v_A = ω·y_B = 2, v_B = ω·x_A = 1.5 — the radii ARE the 3-4 legs (dist(IC,A) = 4, dist(IC,B) = 3, ladder √(3²+4²) = 5).
L6 (1): the velocity-image midpoint of the W2 rod: v_M = (v_A + v_B)/2 = ((−2.078461 + (−2.440275))/2, 1.2/2) = (−2.259368, 0.6), |v_M| = √(2.259368² + 0.6²) = √5.464744 = 2.337679 m s⁻¹.

## Figure honesty

Every px number in the SVG code must come from the stated scale × the pinned value
(write the arithmetic in the comment above each figure builder, like 7.1 does).
Angles: the mech7B Arc helper measures standard math angles (y up); SVG y is down —
convert honestly. Test-read every label position for overlap before finalizing.
