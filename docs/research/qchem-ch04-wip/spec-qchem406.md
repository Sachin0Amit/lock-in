# SPEC seat F — qchem-angular-plots (Quantum Chemistry ch.4, lesson 4.6)

EXAM-GAP LANE RUN 53 (slot 10 chemistry). Read docs/research/qchem-ch04-wip/COMMON_SPEC.md FIRST — binding law. Seat letter F; export `lessonQchemF`; engine final line `qchemF TOTAL: N pass, M fail`.

## Lesson identity
- id: 'qchem-angular-plots'; number: '4.6'; title: 'Plots of Angular Wave Function 'ΘΦ''  — write the TS title EXACTLY as "Plots of Angular Wave Function 'ΘΦ'" (the book.ts plannedLessons string; the inner quotes are part of the title)
- prerequisites: ['qchem-node-arithmetic', 'qchem-spherical-separation']
- quiz key: [0,2,4,3,2]
- concepts: angular wavefunction, spherical harmonic, polar plot, nodal plane, nodal cone, orbital shape, phase, real orbital, hybridization preview
- objectives (exactly 5): (1) write the explicit Y_00, Y_10, Y_1±1, Y_20 and the real d forms with their prefactors; (2) draw and interpret the polar plots of |Y|^2 for s, p and d orbitals; (3) locate every nodal plane and cone (including the d_z2 cones at 54.7356 deg); (4) compute the angular-momentum vector angles for the l=2 family; (5) connect the shapes to bonding directions and the hybridization preview.

## Pinned register (recompute EVERY one inline; quote only these roundings)
- Y_00 = 1/sqrt(4 pi) = 0.28209479 (the constant sphere)
- p-family prefactors: sqrt(3/(4 pi)) = 0.48860251 (Y_10 = pref cos theta); sqrt(3/(8 pi)) = 0.34549415 (Y_1±1 = ∓ pref sin theta e±i phi)
- d-family prefactors: sqrt(5/(16 pi)) = 0.31539157 (Y_20 = pref (3cos^2 theta - 1)); sqrt(15/(16 pi)) = 0.54627422 (each real d member: d_xz = pref sin theta cos theta cos phi; d_yz likewise sin phi; d_xy = pref sin^2 theta sin phi cos phi; d_x2-y2 = pref sin^2 theta cos 2phi)
- d_z2 nodal cones: cos theta = ±1/sqrt3 -> theta = 54.7356 deg and 125.2644 deg
- d_z2 amplitude witnesses: lobe max 2 x 0.31539157 = 0.63078313 (theta = 0); the belt minimum -0.31539157 (theta = 90 deg)
- orthonormality numeric: <Y00|Y10> = 0, <Y10|Y10> = 1, <Y10|Y20> = 0 (Simpson census)
- angular-momentum vector angles: l=2: m=±2 -> 35.2644 deg; m=±1 -> 65.9052 deg; m=0 -> 90 deg; the m_max/|L| ratios 0.7071 (l=1), 0.8165 (l=2), 0.8660 (l=3) — never 1
- the selection arithmetic: <Y00|cos theta|Y10> = 1/sqrt3 = 0.57735027; <Y00|cos theta|Y20> = 0
- the angular census: s -> 1, p -> 3, d -> 5, f -> 7; p_z carries 1 nodal plane (theta = 90 deg); d_z2 carries 2 nodal cones; d_xy carries the xz and yz planes as nodes; d_xy lobe maxima at phi = 45 deg
- the shape vocabulary: s sphere; p two lobes + nodal plane; d four lobes (or dz2's two lobes + belt); f seven
- |Y_1±1|^2 max at theta = 90 deg (the torus reading of the m = ±1 donut)

## Content plan (>= 6000 words)
1. Heading 'The Angular Half of the Atom' — why Theta*Phi (the angular product) deserves its own lesson; the spherical harmonics named as the angular eigenfunctions of L^2 and L_z; terms (spherical harmonic, polar plot, nodal plane, nodal cone, phase, real orbital).
2. Heading 'The s and p Families' — Y_00 the constant 0.28209479 (the sphere); Y_10 = 0.48860251 cos theta (the dumbbell along z, node at 90 deg); the complex pair Y_1±1 = ∓0.34549415 sin theta e±i phi and the real px/py reading; the |Y_1±1|^2 torus honesty (max at theta = 90 deg); figure F1 the p_z polar plot; figure F2 the three p orientations.
3. Heading 'The d Family' — the five real forms with prefactor 0.54627422 (four) and 0.31539157 (dz2); the d_z2 anatomy derived: lobes at theta = 0 with amplitude 0.63078313, the belt at -0.31539157, the two cones at 54.7356/125.2644 deg (cos theta = ±1/sqrt3 — the magic angle the spin lesson echoed); the d_xy nodal planes (xz, yz) and the 45 deg lobe maxima; figure F3 the d_z2 cross-section with cones marked; figure F4 the four-leaf d_xy with its nodes.
4. Heading 'Nodes and Phases' — the angular-node law (l nodes per harmonic); the phase coloring honesty (sign matters for bonding — the green/orange lobes of the palette stand for the two signs); the orthonormality census <Y00|Y10> = 0, <Y10|Y10> = 1, <Y10|Y20> = 0 quoted as computed witnesses.
5. Heading 'The Vector Geometry, Again' — the l=2 family angles 35.2644/65.9052/90 deg; the never-vertical honesty (m_max/|L| = 0.8660 at l=3, never 1); the selection arithmetic <Y00|cos|Y10> = 0.57735027 vs <Y00|cos|Y20> = 0 (why s->p lives and s->d dies); Illustration: the 54.7356 cone arithmetic.
6. Heading 'Shapes to Bonds: The Doorway' — the 90-deg p-lobe geometry vs the 109.5-deg methane honesty (the pre-hybridization problem); the directional honesty of p lobes along axes; the hybridization preview (ch.6's LCAO machinery consumes these shapes); the f census (7) named for the lanthanides; callout exam: GATE CY 'atomic orbitals' + CSIR-NET 'shapes of atomic orbitals' priced HERE verbatim; NEET/JEE shape-and-node drills; callout insight: the shapes ARE the periodic table's block structure (s/p/d/f blocks).
7. Quiz (5 items, key [0,2,4,3,2]).
8. Exercises: 15, census 2/3/3/3/2/2, steps arrays + answers, >= 3 solution figures. Pinned exercise keys: e46_Y10 0.48860251; e46_Y1pm 0.34549415; e46_Y20 0.31539157; e46_Y2pref 0.54627422; e46_dz2_cone 54.7356; e46_dz2_cone2 125.2644; e46_dz2_max 0.63078313; e46_ang_l2m2 35.2644; e46_ang_l2m1 65.9052; e46_mmax_l3 0.866025; e46_sel_00_10 0.57735027; e46_Y00 0.28209479; e46_dz2_belt -0.31539157 (quote as −0.31539157).

## Figure plan (>= 4 body + >= 3 solution)
F1 the p_z polar plot (the dumbbell, node at 90 deg, the 0.48860251 amplitude marks); F2 the three p orientations (z/x/y axes); F3 the d_z2 cross-section (two lobes + belt + the 54.7356/125.2644 deg cones); F4 the d_xy four-leaf with the xz/yz nodal planes and the 45 deg maxima. Solution figures: the l=2 vector-angle fan (35.2644/65.9052/90); the cone-arithmetic strip (cos = 1/sqrt3); the selection-rule matrix (<Y00|cos|Y10> = 0.57735 vs <Y00|cos|Y20> = 0).

## Laws
KaTeX double-backslash; SVG plain Unicode (−, θ, φ, ², ½, °); no caret in plain text; vivid palette only; the TS title string carries the inner quotes exactly. Quiz key EXACTLY [0,2,4,3,2].

Return: the two file paths + a 6-line content summary.
