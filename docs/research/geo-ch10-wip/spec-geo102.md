# SPEC geo102 — GEOMETRY lesson 10.2 'Prisms and Cylinders' (RUN 141, seat B, Task ID 141-B)

You are ONE authoring agent in the maths-lane swarm of the LockIn Library repo at
/home/z/my-project. Other agents write the OTHER lessons in parallel — you own ONLY the two files
below. Read NOTHING of the protocol. FIRST read docs/research/geo-ch10-wip/spec-geo101.md — its
'STAGED-SEAT LAW', 'Palette c101' pattern (yours is c102), 'House laws' and 'Return' sections are
BINDING on you verbatim (with your seat's names). Structure exemplars: part-geo801.ts /
v-geo901.ts as named there.

## Deliverables (both under docs/research/geo-ch10-wip/)

1. **part-geo102.ts** — the complete lesson object (id `geo-prisms-and-cylinders`, number `'10.2'`,
   title `'Prisms and Cylinders'` EXACT).
2. **v-geo102.ts** — the verify-first ENGINE + PIN harness (iterate to ALL GREEN via
   `bun run docs/research/geo-ch10-wip/v-geo102.ts`).

## Identity

- prerequisites (exact ids, this order): `['geo-cross-sections-and-solids-of-revolution',
  'geo-areas-of-rectangles-parallelograms-and-triangles', 'geo-pythagoras-proved-the-theorem-earned']`
- concepts: 'prism', 'uniform cross-section', 'right vs oblique', 'lateral surface', 'cylinder',
  'unrolled label', 'capacity', 'body diagonal'.
- quiz intended key EXACT `42031` (q1→4, q2→2, q3→0, q4→3, q5→1); 5 questions, 5 options each.

## Palette c102 (violet family; helpers geo102; header comment `// mid teal — axes, shapes, structure`)

ink `#4c1d95` · mid `#0f766e` (teal) · teal `#0e7490` · amber `#b45309` · orange `#c2410c` ·
red `#b91c1c` · green `#15803d` · panel `#ccfbf1` · panel2 `#fef9c3` · sep `#99f6e4` · faint
`#5eead4` · white `#ffffff` · paper `#f0fdfa`.

## The pinned numbers (scripts/pin_check_geo140.py 83/83 — the engine wins)

- Cuboid 25×10×2: V = 500; TSA = 2(250+20+50) = 640. The V = A₁×A₂×A₃/√-free structure: V² =
  (base area)·(side face)·(other face) product law (Khattar's 518400 = 720³ witness: faces 120,
  27, 60 → V = sqrt(120·27·60)... USE OUR OWN: faces 60, 32, 15 → V = sqrt(60·32·15) = sqrt(28800)
  ≈ 169.7056275). State the product law honestly with our witness.
- Room 12-9-8: floor diagonal sqrt(144+81) = 15, body diagonal sqrt(225+64) = 17 — PROVED by two
  Pythagoras applications (this is the diagonal machine, not a memorized formula).
- Cube a=4: V = 64, TSA = 96, diagonal 4√3 ≈ 6.9282032; d² = 3a² (48).
- Cylinder r=7 h=10: V = 490π ≈ 1539.3804003; CSA = 140π ≈ 439.8229715; TSA = 238π ≈ 747.6990518.
- Unrolled label: rectangle 2πr × h; r=7 → width 14π ≈ 43.9822972, height 10.
- Triangular prism base 3-4-5, height 10: V = 6×10 = 60; LSA = (3+4+5)×10 = 120; TSA = 132.
- Capacity: tank 50×40×30 = 60,000 cm³ = 60 L (1 L = 1000 cm³; 1 m³ = 1000 L).
- Ratio laws with witnesses: equal radii (r=3, h 4 vs 6) → V 36π vs 54π, ratio 2:3 = h ratio;
  equal volumes (r 6 h 2 vs r 3 h 8: 36·2 = 9·8 = 72) → r ∝ 1/√h... careful: V = πr²h equal →
  r²h equal → r ∝ 1/√(h-witness): 6·6·2 = 3·3·8 = 72; CSA equal → r ∝ 1/√h too (2πrh equal).
  Derive each law in prose from the formula — never assert ratios blindly.
- Cavalieri consequence: oblique prism V = base × perpendicular height (same as right; base 24,
  h 8 → 192 both).

## Content arc

1. Opening: the uniform-cross-section family — a shape pushed along a line (callout: the first
   volume machine, and the only one geometry fully proves).
2. The prism family: right/oblique, base × height for both (Cavalieri honest-flag from 10.1);
   LSA = perimeter × height (the unrolled side band); TSA = LSA + 2 bases; triangular 3-4-5
   prism worked example (60/120/132).
3. The cylinder as the circular prism: the unrolled label derivation (roll the rectangle back),
   CSA = 2πrh, TSA = 2πr(h+r); the r=7 h=10 census (490π/140π/238π); why 'lateral' and 'curved'
   mean the same band here.
4. The cuboid diagonal PROVED: two Pythagoras applications (12-9-8 → 15 → 17); the diagonal as
   the longest pole in the room (the aptitude archetype, our own prose); cube census a³/6a²/√3a.
5. Capacity vs volume: the liter ladder (1 cm³ = 1 mL, 1000 cm³ = 1 L, 1 m³ = 1000 L); the tank
   50×40×30 → 60 L; why capacity questions subtract wall thickness (our own tank-with-thickness
   witness: outer 50×40×30, walls 1 → inner 48×38×28 = 51,072 cm³ ≈ 51.07 L... compute: 48·38·28
   = 51,072 exact; report both volumes and the brick volume 60,000 − 51,072 = 8,928 cm³).
6. The ratio laws derived (equal radii/equal heights/equal volumes/equal CSA) with the witnesses
   above; the aptitude register (how these questions are asked).
7. The exam shape callout; Illustrations ≥ 2 (the tent-canvas inverse? NO — keep prisms/cylinders:
   a water-tank cost illustration, a pipe illustration: outer r 5, inner r 4, h 20 → metal volume
   π(25−16)·20 = 180π ≈ 565.4866776, CSA outer 200π ≈ 628.3185307).
8. Quiz `42031`; 15 exercises L1–L6 with full solutions; ≥3 solution figures (e.g. the unrolled
   label figure; the two-Pythagoras diagonal figure; the pipe cross-section annulus).
9. Formula card + terms + closing tying to 10.3 (the pointed family: pyramids and cones).

## Figure plan (≥8 body + ≥3 solution)

B1 the prism push (base + translated copies → solid, right vs oblique pair); B2 the triangular
prism net (three rectangles 3×10/4×10/5×10 + two 3-4-5 triangles); B3 the unrolled cylinder label
(rectangle 43.98 × 10 wrapping a r=7 circle — true-to-scale); B4 the two-Pythagoras diagonal
figure (floor diagonal 15, then the vertical triangle 15-8-17); B5 the cube with its diagonal;
B6 the capacity tank (outer/inner walls); B7 the ratio-law visual (two cylinders equal-radius
different heights, equal-volume pair); B8 the pipe annulus cross-section (outer 5 inner 4);
S1–S3+: the diagonal machine for an exercise; the unroll for a CSA exercise; the annulus for
the pipe exercise. All values code-verified, true-to-scale.

## Return (final message)

File paths, the harness verdict line, word-proxy count, figure counts, quiz key shipped.
