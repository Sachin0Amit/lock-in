# SPEC geo105 — GEOMETRY lesson 10.5 'Relation in Half Angle of Cone and Solid Angle at Vertex' (RUN 141, seat E, Task ID 141-E)

You are ONE authoring agent in the maths-lane swarm of the LockIn Library repo at
/home/z/my-project. Other agents write the OTHER lessons in parallel — you own ONLY the two files
below. Read NOTHING of the protocol. FIRST read docs/research/geo-ch10-wip/spec-geo101.md — its
'STAGED-SEAT LAW', 'Palette c101' pattern (yours is c105), 'House laws' and 'Return' sections are
BINDING on you verbatim (with your seat's names). Structure exemplars: part-geo801.ts /
v-geo901.ts as named there.

## Deliverables (both under docs/research/geo-ch10-wip/)

1. **part-geo105.ts** — the complete lesson object (id
   `geo-half-angle-and-solid-angle-at-the-vertex`, number `'10.5'`,
   title `'Relation in Half Angle of Cone and Solid Angle at Vertex'` EXACT — the title must be
   EXACTLY the book.ts plannedLessons line).
2. **v-geo105.ts** — the verify-first ENGINE + PIN harness (iterate to ALL GREEN via
   `bun run docs/research/geo-ch10-wip/v-geo105.ts`).

## Identity

- prerequisites (exact ids, this order): `['geo-pyramids-cones-and-frustums',
  'geo-spheres-hemispheres-and-combinations-of-solids', 'geo-cross-sections-and-solids-of-revolution']`
- concepts: 'half angle', 'apex right triangle', 'solid angle', 'steradian', 'spherical cap',
  'the 2π(1−cos α) machine', 'SI derived unit'.
- quiz intended key EXACT `30142` (q1→3, q2→0, q3→1, q4→4, q5→2); 5 questions, 5 options each.

## Palette c105 (violet family; helpers geo105; header comment `// mid blue — axes, angles, structure`)

ink `#4c1d95` · mid `#1d4ed8` (blue) · teal `#0f766e` · amber `#b45309` · orange `#c2410c` ·
red `#b91c1c` · green `#15803d` · panel `#dbeafe` · panel2 `#ede9fe` · sep `#bfdbfe` · faint
`#93c5fd` · white `#ffffff` · paper `#eff6ff`.

## The pinned numbers (scripts/pin_check_geo140.py 83/83 — the engine wins)

- Apex right triangle: r² + h² = l² PROVED (Pythagoras, the cone's cross-section through the
  apex); half-angle θ/2 at the apex: sin(θ/2) = r/l, cos(θ/2) = h/l, tan(θ/2) = r/h — all three
  DERIVED from the triangle (not asserted).
- Witness cone 6-8-10: sin(θ/2) = 0.6, cos(θ/2) = 0.8, tan(θ/2) = 0.75; half-angle = arcsin(0.6)
  ≈ 36.8698976°; apex angle θ ≈ 73.7397953°.
- Witness cone 5-12-13: sin = 5/13 ≈ 0.3846154, cos = 12/13 ≈ 0.9230769, tan = 5/12 ≈
  0.4166667; half-angle ≈ 22.6198649°; apex θ ≈ 45.2397299°.
- The radian memory: arc = r·θ (the circle lesson's machine); the solid angle is its sphere-side
  sibling.
- Steradian definition: ω = A/r² on the unit sphere (A = the cap area at radius r); SI derived
  unit (cross-ref foundation-physics ch.1's SI register); full sphere surface 4πr² → ω_full =
  4π ≈ 12.5663706 sr; hemisphere cap → 2π ≈ 6.2831853 sr.
- THE 2π(1−cos α) MACHINE: a cone of half-angle α cuts a spherical cap of solid angle
  Ω = 2π(1−cos α) sr — VERIFIED by our own Simpson integration of Ω = 2π∫₀ᵅ sinθ dθ (the honest
  flag: the exact antiderivative is calculus; our integration is the verification): Ω(90°) =
  2π ≈ 6.2831853 (Simpson agrees to 1e-6); Ω(60°) = π ≈ 3.1415927; Ω(30°) = 2π(1−√3/2) ≈
  0.8417872.
- Witness cones: the 6-8-10 cone (cos(θ/2) = 0.8) → Ω = 2π(0.2) = 0.4π ≈ 1.2566371 sr; the
  5-12-13 flashlight (cos = 12/13) → Ω = 2π(1/13) = 2π/13 ≈ 0.4833219 sr.
- ω = A/r² inverse law: the SAME solid angle at distance 2r spreads over 4× the area (the
  inverse-square law's geometric root; witness: α=60° cap at r=1 → A = π ≈ 3.1415927; at r=2 →
  A = 4π ≈ 12.5663706).
- sr vs radian distinction: the radian measures plane angle (dimensionless, arc/radius); the
  steradian measures solid angle (dimensionless, area/radius²) — both are 'ratio' units.

## Content arc

1. Opening: a flashlight's beam is a cone; the question 'how WIDE is that cone' has two answers
   — the plane angle at the apex and the solid angle it sweeps (callout: the last lesson of the
   solids chapter points the family outward at light, view, and spread).
2. The apex right triangle: the through-axis cross-section; r² + h² = l² re-derived; the half
   angle θ/2 defined (half the apex angle); sin/cos/tan relations DERIVED with the 6-8-10
   witness (drawn true-to-scale); the 5-12-13 flashlight witness.
3. From plane angle to solid angle: the radian memory (arc = rθ); the sphere-side sibling — the
   steradian ω = A/r² (the cap-area-over-radius-squared ratio); the SI register cross-ref; the
   full sphere 4π sr, hemisphere 2π sr (face-census on the unit sphere).
4. The 2π(1−cos α) machine: stated; VERIFIED by Simpson integration (the honest flag: calculus
   owns the exact antiderivative; our numerics certify the machine to 1e-6); the α = 90/60/30
   witnesses; the machine read backwards (Ω = π → α = 60°).
5. The witness cones priced: 6-8-10 → 0.4π sr; 5-12-13 flashlight → 2π/13 sr; the inverse-square
   consequence (same cone at 2r covers 4A — why light and signal strength fall as 1/r²).
6. The aptitude register: beam/view-cone questions; the megaphone/lighthouse archetype (our own
   numbers); how half-angle questions hide in slant-height questions.
7. The exam shape callout; Illustrations ≥ 2 (the lighthouse sweep; the phone-camera field of
   view — 5-12-13 half-angle ≈ 22.6° → FOV ≈ 45.2°).
8. Quiz `30142`; 15 exercises L1–L6 with full solutions; ≥3 solution figures.
9. Formula card + terms + closing: the chapter's theorem map in one para (the solids family:
   uniform → pointed → round → pointed-outward), the book's next chapter named (11: proof and
   the postulates — where these formulas' logical houses get inspected).

## Figure plan (≥7 body + ≥3 solution)

B1 the apex right triangle (6-8-10 true-to-scale with θ/2 at the apex, r/h/l labelled);
B2 the 5-12-13 flashlight cone (true-to-scale, half-angle 22.6°); B3 the radian memory arc
(arc = rθ on a circle); B4 the unit sphere with a spherical cap patch (α=60° cap, A = π on the
unit sphere); B5 the Ω vs α machine curve or bar census (90°/60°/30° → 2π/π/0.8417872);
B6 the inverse-square pair (same cone at r and 2r, cap areas A and 4A); B7 the lighthouse sweep;
S1–S3+: the half-angle triangle for an exercise; the cap-area machine for an exercise; the
inverse-square pair for an exercise. All values code-verified, true-to-scale.

## Return (final message)

File paths, the harness verdict line, word-proxy count, figure counts, quiz key shipped.
