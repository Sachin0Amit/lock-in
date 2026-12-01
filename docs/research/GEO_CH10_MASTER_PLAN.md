# GEO_CH10_MASTER_PLAN — 'Surface Areas and Volumes' (book 5, maths lane, RUN 141)

Book: Geometry (book 5, mathematics shelf). Chapter 10, slug `solids-and-volumes`, FIVE lessons,
unit review NOT planned (census = exactly the five plannedLessons lines in book.ts).
Whole-chapter cadence per docs/project/RUN_PROTOCOL.md v9.7: five authoring agents, one seat each,
chapter closed COMPLETE in this run; ch.11 opens only on a clean close with >=45 honest minutes left.

## Reference ground (amendment 9 — books AND internet both; SOURCE_LOG keys geo-ch10-*)

1. **Khattar, The Pearson Guide to Quantitative Aptitude, ch. 34 'Mensuration II: Volume and
   Surface Area'** (the real book; Drive id 12YnlSYX16Hl-Oze9Io7bBN0hZ_2qRcbi, downloaded to
   temporary-references/khattar-qa.pdf, pdftotext over its digital text layer): the full mensuration
   canon — cuboid V=lbh, TSA=2(lb+bh+lh), diagonal sqrt(l²+b²+h²) (illustrations 25×10×2=500/640 m²
   and the 12-9-8 room diagonal 17 m); cube a³/6a²/a√3 and the ratio laws (ratio of volumes =
   (ratio of sides)³, ratio of surface areas = (ratio of sides)²); cylinder πr²h / 2πrh / 2πr(h+r)
   with the roll-a-rectangle generation and the equal-radii/equal-volumes/equal-CSA ratio tables;
   cone ⅓πr²h / πrl / πr(r+l) with l = sqrt(h²+r²) and the conical-tent canvas+capacity archetype;
   frustum l = sqrt(h²+(R−r)²), CSA π(R+r)l, TSA π[(R²+r²)+l(R+r)], V = πh/3(R²+r²+Rr) with the
   reservoir illustration (8 m across top, 4 m bottom, 6 m deep); sphere 4/3πr³, 4πr²; hemisphere
   ⅔πr³, 2πr², 3πr²; the (ratio of radii)²/³ laws for spheres. Every number we ship is OUR OWN
   (study-never-reproduce); the clean-integer witnesses (the 17 m diagonal, the 4-2-6 frustum) are
   re-used as TEACHING witnesses with our own prose and figures.
2. **BYJU'S CBSE class-10 'Surface Area and Volumes' notes** (internet, byjus.com, fetched
   2026-12-02): the formula census cross-check (all SA/V formulas agree with Khattar), the NCERT
   combination-of-solids archetypes re-keyed to our own numbers: two 64 cm³ cubes joined end to end
   → 8×4×4 cuboid TSA 160 cm²; the cone-on-hemisphere toy (r=3, h=5 → 33π); the frustum glass
   (h=14, diameters 2 and 4 → 308/3 with 22/7, true-π 102.6253601); the melted sphere (r=4.2 →
   cylinder r=6, h=2.744); the frustum CSA-by-circumferences exercise (6 and 18 cm, l=4 → 48 cm²).
3. **CMU solid-angle note** (internet, cs.cmu.edu physics classnotes, fetched 2026-12-02):
   dω = sinθ dθ dφ (equivalently dω = d(cosθ) dφ) and the full-sphere integral 4π — the honest
   internet anchor for lesson 10.5's steradian integral; the closed form Ω = 2π(1−cos α) for a cone
   of half-angle α is verified by our own Simpson integration (scripts/pin_check_geo140.py).
4. **The library's sibling books**: geometry chs 1–9 (the sector/segment ground of chs 7 & 9 —
   (θ/360)·πr² machine; ch.8's 'geo-tangents-and-similar-figures-by-construction' similarity craft;
   ch.9's area machines and additivity postulates; Pythagoras proved in
   'geo-pythagoras-proved-the-theorem-earned'); foundation-mathematics ch-08's composite-area
   census; foundation-physics ch.1's SI measurement register (the steradian as an SI derived unit).

## Lesson arc (5 seats, ids/prereqs EXACT)

- **10.1 'Cross-Sections and Solids of Revolution'** — id `geo-cross-sections-and-solids-of-revolution`,
  quiz `31402`. Planes meet solids: horizontal/inclined slices; the cone slice machine r(y) =
  r(h−y)/h by similar triangles (witness r=6 h=12: y=0/3/6/9/12 → r 6/4.5/3/1.5/0, slice areas
  36π/20.25π/9π/2.25π/0); sphere slices ρ = sqrt(R²−d²) (R=5: d=0/3/4 → 5/4/3, the 3-4-5 slice);
  great vs small circles; Cavalieri's principle stated honestly (the proof belongs to calculus —
  verified by experiment: oblique vs right prism same base 24, height 8 → both 192); solids of
  revolution (rectangle→cylinder, right triangle→cone, semicircle→sphere, with both-axis witnesses
  144π vs 96π; Pappus named and flagged to Integral Calculus); the conic-section family named
  honestly (circle/ellipse/parabola/hyperbola as plane-vs-axis angles; full treatment lives in
  Coordinate Geometry).
- **10.2 'Prisms and Cylinders'** — id `geo-prisms-and-cylinders`, quiz `42031`. The uniform
  cross-section family: V = base area × height for right AND oblique (Cavalieri honest-flag);
  prism LSA = perimeter × height, TSA; cylinder as the circular prism, the unrolled label
  (2πr × h rectangle), CSA/TSA 2πr(h+r); cuboid diagonal = sqrt(l²+b²+h²) PROVED by two
  Pythagoras applications (the 12-9-8 room → 17); cube census a³/6a²/a√3; capacity vs volume
  (1 L = 1000 cm³; the 50×40×30 tank → 60 L); the Khattar ratio laws re-derived (equal radii →
  V ∝ h; equal V → r ∝ 1/h) with witnesses.
- **10.3 'Pyramids, Cones and Frustums'** — id `geo-pyramids-cones-and-frustums`, quiz `01423`.
  Pyramid V = ⅓ prism (the three-pyramids cube dissection as the special-case proof — edge 6 cube
  → 3 pyramids of 72 — the general case honestly flagged to calculus); square pyramid face slant
  s = sqrt(h²+(a/2)²) (witness h=12, a=10 → s=13, the 5-12-13 hidden triple; LSA 260); cone =
  circular pyramid: l² = h²+r² (6-8-10), V 96π, CSA πrl = 60π, TSA 96π (V = TSA witness!), the
  unroll sector angle (r/l)·360° = 216°; the frustum: complete-cone-minus-small-cone derivation
  (R=4 r=2 h=6 → big H=12, 64π − 8π = 56π = direct formula), l = 2√10, CSA 12√10·π, TSA
  π(20+12√10), V 56π; the glass witness (h=14, r 2 and 1 → 98π/3 ≈ 102.6253601); tent canvas +
  capacity archetype (r=6 h=8 → 60π m² canvas, 96π m³ air, 16 persons at 18 m³).
- **10.4 'Spheres, Hemispheres and Combinations of Solids'** — id
  `geo-spheres-hemispheres-and-combinations-of-solids`, quiz `23410`. Sphere = semicircle revolved;
  V = 4/3πr³ and SA = 4πr² (honest: both are calculus-owned facts; the ARCHIMEDES certificate is
  our proof-adjacent anchor: sphere = 2/3 of the circumscribing cylinder in BOTH volume and
  surface, verified at R=3 → 36π vs 54π both ways — the tomb theorem); hemisphere ⅔πr³ / 2πr² /
  3πr² (r=6 → 144π / 72π / 108π); the (ratio of radii)²/³ laws; combinations: the capsule
  (r=3 h=10 → V 126π, TSA 96π), the toy (cone r=3 h=5 on hemisphere r=3 → 33π; TSA
  π(18+3√34)), the tent (cylinder r=3 h=5 + cone l=5 → V 57π, canvas 45π); the joined-cubes
  surface-area trap (2×96 − 32 = 160); melting/recasting = volume conservation (sphere 4.2 →
  cylinder r=6 h=2.744); the water-rise displacement witness (tank 20×20, sphere r=3 → 0.09π ≈
  0.2827433 cm).
- **10.5 'Relation in Half Angle of Cone and Solid Angle at Vertex'** — id
  `geo-half-angle-and-solid-angle-at-the-vertex`, quiz `30142`. The apex right triangle r²+h²=l²:
  sin(θ/2) = r/l, cos(θ/2) = h/l, tan(θ/2) = r/h (witnesses 6-8-10 → θ ≈ 73.7397953°; 5-12-13 →
  sin 5/13, θ ≈ 45.2397300°... verify by script). The solid angle as the sphere's radians: steradian
  ω = A/r² (SI derived unit, cross-ref foundation-physics); unit-sphere cap area 2π(1−cos α);
  Ω = 2π(1−cos α) verified by our own Simpson integration (the CMU anchor's dω = sinθ dθ dφ);
  full sphere 4π sr; hemisphere cap 2π sr; α=60° → π sr; the 6-8-10 cone → Ω = 0.4π sr; the
  5-12-13 flashlight → Ω = 2π/13 sr; the sr-vs-radian distinction; aptitude beam-angle register.

## Palette family (violet — distinct from ch.9's deep blue)

Per-seat palette consts c101..c105 (module-local, prefix helpers geo10{seat}); shared family:
ink `#4c1d95` · panel `#ede9fe` · panel2 `#fef9c3` · sep `#ddd6fe` · faint `#a78bfa` ·
white `#ffffff` · paper `#f5f3ff` · red `#b91c1c` · green `#15803d` · amber `#b45309` ·
orange `#c2410c` · teal `#0f766e`; per-lesson mid: 10.1 `#7c3aed` (violet), 10.2 `#0f766e`
(teal), 10.3 `#b45309` (amber), 10.4 `#be123c` (rose), 10.5 `#1d4ed8` (blue). SVG text = plain
text only (NO `$`, NO TeX; minus U+2212). Every figure: role="img" + <title> (+<desc>), viewBox,
stroke-width >= 1.2, true-to-scale coordinates computed by code, no overlap/clipping at 390/1280.

## Gates per seat (binding)

part-geo10{n}.ts + v-geo10{n}.ts in docs/research/geo-ch10-wip/; STAGED-SEAT law (write early,
append section by section, valid TS at every stop); word floor >= 8,000 REAL countLessonWords
words; >= 8 body figures (10.5: >= 7); >= 3 solution figures; 15 exercises L1–L6; quiz key EXACT;
TeX double-backslash law; caption law (no 'Figure N.' prefix); no junk strings. Assembly:
scripts/assemble_run141.py → ch-10.ts; verifier verify-book5-ch10.ts (engines + pins + Z with
floors 8000, keys distinct + disjoint from ALL 40 shipped, Z-census chs 1-10 complete, 11-12
planned); book.ts swap (ch.10 status in-progress→complete with lessons import; STATUS comment
refresh; chs 11-12 stay planned).
