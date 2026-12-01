# SPEC geo104 — GEOMETRY lesson 10.4 'Spheres, Hemispheres and Combinations of Solids' (RUN 141, seat D, Task ID 141-D)

You are ONE authoring agent in the maths-lane swarm of the LockIn Library repo at
/home/z/my-project. Other agents write the OTHER lessons in parallel — you own ONLY the two files
below. Read NOTHING of the protocol. FIRST read docs/research/geo-ch10-wip/spec-geo101.md — its
'STAGED-SEAT LAW', 'Palette c101' pattern (yours is c104), 'House laws' and 'Return' sections are
BINDING on you verbatim (with your seat's names). Structure exemplars: part-geo801.ts /
v-geo901.ts as named there.

## Deliverables (both under docs/research/geo-ch10-wip/)

1. **part-geo104.ts** — the complete lesson object (id
   `geo-spheres-hemispheres-and-combinations-of-solids`, number `'10.4'`,
   title `'Spheres, Hemispheres and Combinations of Solids'` EXACT).
2. **v-geo104.ts** — the verify-first ENGINE + PIN harness (iterate to ALL GREEN via
   `bun run docs/research/geo-ch10-wip/v-geo104.ts`).

## Identity

- prerequisites (exact ids, this order): `['geo-prisms-and-cylinders',
  'geo-pyramids-cones-and-frustums', 'geo-cross-sections-and-solids-of-revolution']`
- concepts: 'sphere', 'hemisphere', 'circumscribing cylinder', 'Archimedes certificate',
  'combination of solids', 'volume conservation', 'displacement'.
- quiz intended key EXACT `23410` (q1→2, q2→3, q3→4, q4→1, q5→0); 5 questions, 5 options each.

## Palette c104 (violet family; helpers geo104; header comment `// mid rose — axes, shapes, structure`)

ink `#4c1d95` · mid `#be123c` (rose) · teal `#0f766e` · amber `#b45309` · orange `#c2410c` ·
red `#b91c1c` · green `#15803d` · panel `#ffe4e6` · panel2 `#fef9c3` · sep `#fecdd3` · faint
`#fb7185` · white `#ffffff` · paper `#fff1f2`.

## The pinned numbers (scripts/pin_check_geo140.py 83/83 — the engine wins)

- Sphere r=14: SA = 784π ≈ 2463.0086400; V = 10976π/3 ≈ 11494.0403219. (Honest note: the
  22/7 canon prints 2464/11492⅔ — the true-π engine wins; the lesson prints true-π 7-dp values
  and may NAME the 22/7 quick-check as an aptitude shortcut with its known small error.)
- Hemisphere r=6: V = 144π ≈ 452.3893421; CSA = 72π ≈ 226.1946711; TSA = 3πr² = 108π ≈
  339.2920066.
- ARCHIMEDES CERTIFICATE (the proof-adjacent anchor; both facts calculus-owned but the relation
  is verified exactly): sphere vs its circumscribing cylinder (r=R, h=2R):
  V_sphere = 4/3πR³, V_cyl = 2πR³ → ratio 2/3 EXACT; SA_sphere = 4πR², TSA_cyl = 2πR·2R +
  2πR² = 6πR² → ratio 2/3 EXACT. Witness R=3: 36π vs 54π both ways. The tomb theorem (Archimedes
  had the cylinder-and-sphere figure carved on his tomb — history verified, one sentence, no
  folklore).
- Capsule (cylinder r=3 h=10 + two hemispheres r=3): V = 90π + 36π = 126π ≈ 395.8406744; TSA =
  60π + 36π = 96π ≈ 301.5928947.
- Toy (cone r=3 h=5 standing on hemisphere r=3): V = 15π + 18π = 33π ≈ 103.6725576; l = √34 ≈
  5.8309519; TSA = π·3·√34 + 18π = π(18+3√34) ≈ 111.5003714 (ENGINE WINS — recompute).
- Tent (cylinder r=3 h=5 topped by cone r=3 h=4, l=5): V = 45π + 12π = 57π ≈ 179.0697180;
  canvas = CSA cyl + CSA cone = 30π + 15π = 45π ≈ 141.3716694.
- Joined-cubes trap: two cubes V=64 (side 4) joined end to end → cuboid 8×4×4 TSA = 160; naive
  2×96 = 192 minus 2 hidden faces 2×16 = 160 — the hidden-face census PROVED.
- Melting/recasting = volume conservation: sphere r=4.2 → cylinder r=6: h = (4/3)(74.088)/36 =
  2.744 EXACT (4.2³ = 74.088; ×4/3 = 98.784; ÷36 = 2.744).
- Water rise: tank 20×20 (area 400), sphere r=3 fully submerged → rise = 36π/400 = 0.09π ≈
  0.2827433 cm.
- Ratio laws: (ratio of radii)² = ratio of surface areas; (ratio of radii)³ = ratio of volumes
  (witnesses: radii 2:3 → SA 4:9, V 8:27); inverse ladder: SA 1:2 → radii 1:√2 → V 1:2√2.

## Content arc

1. Opening: the round family's crown — the sphere as the semicircle's revolution (10.1's sweep
   made permanent); why its formulas are the book's honest flags (callout: two facts we VERIFY
   and use, whose proofs are calculus's).
2. The sphere census: SA = 4πr², V = 4/3πr³; the r=14 census with true-π values + the 22/7
   quick-check honesty note; the hemisphere (V ⅔πr³, CSA 2πr², TSA 3πr²) with the r=6 census;
   WHY hemisphere TSA = 3πr² (the flat face is πr² — count the faces).
3. The Archimedes certificate: the circumscribing cylinder drawn (R=3 witness 36π vs 54π both
   ways); the 2/3 relation stated for BOTH volume and surface; the tomb history in one verified
   sentence; the honest flag (calculus owns both formulas; the 2/3 relation is our exact check).
4. The ratio laws for spheres (r²/r³ laws + the inverse ladder) with witnesses; the aptitude
   register (how SA:V ratio questions are asked — the ball-cost vs ball-capacity pair).
5. Combinations of solids: the census discipline — VOLUME adds, SURFACE does not (hidden faces
   die); the capsule (126π/96π), the toy (33π; TSA π(18+3√34)), the tent (57π/45π); for each:
   WHICH faces survive (the toy's flat hemisphere face is hidden — CSA only; the capsule's two
   flat faces die).
6. The joined-cubes trap done PROPERLY (160, not 192 — the hidden-face census); why 'surface
   area of a combination' questions are face-census questions.
7. Volume conservation: melting/recasting (sphere 4.2 → cylinder 6 → h 2.744 EXACT); the
   displacement register (water rise 0.09π cm; the overflow-tank aptitude archetype — our own:
   tank 20×20 base, sphere r=3 dropped fully in → 0.09π rise; the SAME machine).
8. The exam shape callout; Illustrations ≥ 2; closing tying to 10.5 (the cone's apex angle —
   the geometry that turns these solids into light-beams and view-cones).
9. Quiz `23410`; 15 exercises L1–L6 with full solutions; ≥3 solution figures.

## Figure plan (≥8 body + ≥3 solution)

B1 the semicircle→sphere sweep (10.1's B9 made permanent, true-to-scale r=5); B2 the sphere with
a great circle + the 4πr² band idea; B3 the hemisphere face census (curved 2πr² + flat πr² =
3πr²); B4 the Archimedes cylinder-sphere figure (R=3 true-to-scale: cylinder h=6 r=3, sphere
inscribed, both V and SA ratio 2/3 labelled); B5 the capsule (r=3 h=10, hidden faces marked ×);
B6 the toy (cone on hemisphere, the hidden flat face marked ×); B7 the tent (cylinder + cone);
B8 the joined-cubes hidden-face census (8×4×4 with the two dead faces marked); B9 the melting
recast (sphere 4.2 → cylinder 6×2.744, volume arrow 'conserved'); B10 the water-rise tank.
S1–S3+: the hidden-face census for an exercise; the Archimedes ratio for an exercise; the
displacement figure for the water-rise exercise. All values code-verified, true-to-scale.

## Return (final message)

File paths, the harness verdict line, word-proxy count, figure counts, quiz key shipped.
