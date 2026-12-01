# SPEC geo103 — GEOMETRY lesson 10.3 'Pyramids, Cones and Frustums' (RUN 141, seat C, Task ID 141-C)

You are ONE authoring agent in the maths-lane swarm of the LockIn Library repo at
/home/z/my-project. Other agents write the OTHER lessons in parallel — you own ONLY the two files
below. Read NOTHING of the protocol. FIRST read docs/research/geo-ch10-wip/spec-geo101.md — its
'STAGED-SEAT LAW', 'Palette c101' pattern (yours is c103), 'House laws' and 'Return' sections are
BINDING on you verbatim (with your seat's names). Structure exemplars: part-geo801.ts /
v-geo901.ts as named there.

## Deliverables (both under docs/research/geo-ch10-wip/)

1. **part-geo103.ts** — the complete lesson object (id `geo-pyramids-cones-and-frustums`,
   number `'10.3'`, title `'Pyramids, Cones and Frustums'` EXACT).
2. **v-geo103.ts** — the verify-first ENGINE + PIN harness (iterate to ALL GREEN via
   `bun run docs/research/geo-ch10-wip/v-geo103.ts`).

## Identity

- prerequisites (exact ids, this order): `['geo-cross-sections-and-solids-of-revolution',
  'geo-prisms-and-cylinders', 'geo-pythagoras-proved-the-theorem-earned',
  'geo-sectors-segments-and-combinations-of-figures']`
- concepts: 'pyramid', 'cone', 'slant height', 'unrolled sector', 'frustum', 'similar-triangle
  completion', 'three-pyramids dissection'.
- quiz intended key EXACT `01423` (q1→0, q2→1, q3→4, q4→2, q5→3); 5 questions, 5 options each.

## Palette c103 (violet family; helpers geo103; header comment `// mid amber — axes, shapes, structure`)

ink `#4c1d95` · mid `#b45309` (amber) · teal `#0f766e` · amber `#d97706` · orange `#ea580c` ·
red `#b91c1c` · green `#15803d` · panel `#fef3c7` · panel2 `#ede9fe` · sep `#fde68a` · faint
`#fbbf24` · white `#ffffff` · paper `#fffbeb`.

## The pinned numbers (scripts/pin_check_geo140.py 83/83 — the engine wins)

- Cube dissection: edge 6 cube V = 216 splits into THREE congruent square-base pyramids, each
  V = 72 — the special-case proof of the one-third law; the GENERAL case honestly flagged to
  calculus (we do the experiment + the special case, we do not fake the general proof).
- Square pyramid a=10 h=12: V = ⅓·100·12 = 400; face slant s = sqrt(12²+5²) = 13 (the hidden
  5-12-13 triple); LSA = 4·½·10·13 = 260; TSA = 360.
- Cone r=6 h=8: l = 10 (6-8-10); V = 96π ≈ 301.5928947; CSA = 60π ≈ 188.4955592; TSA = 96π ≈
  301.5928947 — the V = TSA witness (r=6 h=8 makes ⅓rh = r... state honestly: ⅓·36·8 = 96 and
  6·(6+10)/2·... no: V = ⅓πr²h = ⅓π·36·8 = 96π; TSA = πr(r+l) = π·6·16 = 96π — coincidence of
  the 6-8-10 family, verified numerically, explained as an algebra identity ⅓rh = r(r+l) ⇔ h = 3(r+l)/... do NOT force an explanation; verify + name it a witness).
- Unroll sector: sector radius l = 10, arc = 2πr = 12π ≈ 37.6991118; sector angle θ_sector =
  (r/l)·360° = 216°; sector area = π·l²·(216/360) = π·100·0.6 = 60π (CSA agrees — the unroll
  certificate).
- Frustum R=4 r=2 h=6: l = sqrt(36+4) = 2√10 ≈ 6.3245553; CSA = 12√10·π ≈ 119.2154857; TSA =
  π(20 + 12√10) ≈ 182.0588792... ENGINE WINS — recompute; V = 56π ≈ 175.9291887.
- Frustum by completion: big cone H = h·R/(R−r) = 6·4/2 = 12; big V = 64π ≈ 201.0619298; small
  cone (r=2, h=6) V = 8π ≈ 25.1327412; difference 56π = direct formula (the derivation rendered
  honest).
- Glass witness: h=14, radii 2 and 1: V = π·14/3·(4+1+2) = 98π/3 ≈ 102.6253601.
- Tent: r=6 h=8 → canvas CSA = 60π ≈ 188.4955592 m²; air V = 96π ≈ 301.5928947 m³; persons at
  18 m³ each → 96π/18 ≈ 16.7551608 → 16 whole persons (floor, stated honestly).
- Cone ratio laws: equal radii → V ∝ h; equal heights → V ∝ r²; equal V → r ∝ 1/√h... (mirror
  10.2's derivations for cones; witness: r 6 h 2 vs r 3 h 8 both 72π·...: ⅓π·36·2 = 24π and
  ⅓π·9·8 = 24π ✓).

## Content arc

1. Opening: the pointed family — shapes that come to an edge/apex; the pyramid as the prism's
   sibling (callout: the one-third law is the deepest fact in this chapter).
2. The three-pyramids dissection (edge-6 cube → 3 × 72): the special-case proof in-figure; the
   honest flag for the general case; the experiment table (cube 216 → 72 each).
3. The pyramid census: square pyramid a=10 h=12 — V 400, face slant 13 via the hidden right
   triangle (5-12-13), LSA 260, TSA 360; the face-slant vs edge-slant distinction (drawn).
4. The cone: l² = h² + r² (Pythagoras, PROVED); V = ⅓πr²h; CSA = πrl derived by the unroll
   (sector angle 216°, arc 2πr, sector area 60π = CSA certificate); TSA = πr(r+l); the 6-8-10
   census with the V = TSA witness.
5. The frustum: definition (plane parallel to the base); the complete-cone-minus-small-cone
   derivation (similar triangles → H = 12 → 64π − 8π = 56π = the direct formula πh/3(R²+r²+Rr)
   — derived, not asserted); l = sqrt(h²+(R−r)²); CSA = π(R+r)l (stated, its own honest flag:
   the band-unroll is an annulus-sector — the full unroll argument flagged); TSA; the reservoir
   witness (4/2/6); the glass witness (14, 2, 1).
6. The aptitude register: the tent (canvas + capacity + persons), the reservoir, the bucket/glass
   volume; how exam questions dress these machines.
7. The exam shape callout; Illustrations ≥ 2; the water-level-in-cone witness? (keep: an
   inverted-cone partial-fill illustration: r=6 h=12, water depth 4 → water radius = 2, water
   V = ⅓π·4·4 ≈ 16.7551608 — the slice machine of 10.1 doing real work).
8. Quiz `01423`; 15 exercises L1–L6 with full solutions; ≥3 solution figures (the dissection;
   the unroll sector with arc/angle; the frustum completion).
9. Formula card + terms + closing tying to 10.4 (the round family's crown: the sphere).

## Figure plan (≥8 body + ≥3 solution)

B1 the pyramid family (square pyramid with a/2·h·s triangle drawn); B2 the three-pyramids
dissection (cube edge 6, three colored pyramids, each 72); B3 the face-slant right triangle
(5-12-13 true-to-scale); B4 the cone with r/h/l (6-8-10, true-to-scale); B5 the unroll sector
(sector angle 216°, arc 12π labelled, radius 10 — true-to-scale: 216/360 of a circle r=10);
B6 the frustum with the completion cone dashed (H=12 above, h=6 frustum below, radii 4/2 —
true-to-scale); B7 the reservoir figure (4/2/6 frustum with l labelled); B8 the inverted cone
water-fill (depth 4, radius 2, similar triangles marked); S1–S3+: the dissection for an exercise;
the sector for a CSA exercise; the completion algebra for a frustum exercise. All values
code-verified, true-to-scale.

## Return (final message)

File paths, the harness verdict line, word-proxy count, figure counts, quiz key shipped.
