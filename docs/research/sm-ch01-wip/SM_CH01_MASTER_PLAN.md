# SM_CH01_MASTER_PLAN — strength-of-materials ch.1 'Stress: the Concept' (ENG RUN 20)

Banked 2026-12-17 BEFORE any prose (the RUN 13 lost-plan lesson; RE-BANKED
after the sandbox's TENTH recycle wiped the first ground commit 11329458 —
the bank-first law now means commit+push per milestone). The registry
(src/data/library/books/engineering/strength-of-materials/book.ts) plans THREE
lessons for ch.1 — no unit-review line — so the whole-chapter swarm is three
seats. Lesson-id prefix `som-` (verified unused). Exports lessonSom101..103.

## The arc the chapter carries (Beer ch.1 register, live-read from the LC
catdir TOC this run; NPTEL IITKGP 'Analysis of Stress I-V'; MIT 2.001 lecs 12-13)

The book opens exactly where engineering-mechanics 10.4 'The Doorstep' handed
off: the witness rod A = 200 mm², F = 40 kN, E = 200 GPa, L = 2 m ->
sigma = 200 MPa, eps = 0.001, delta = 2.000 mm (re-derived, not quoted).

## Seat 1.1 — som101 'Sectioning a Body: the Method of Internal Forces'
id 'som-sectioning-internal-forces', number '1.1', export lessonSom101.
quiz key [0,4,0,1,4]. Exercise census 3/3/2/2/2/1 (L1..L6).
prerequisites: ['mech-doorstep-rigid-to-deformable'] (the cross-book handoff).
sources: ['beer-mechanics-of-materials', 'mit-2001-multiaxial-stress', 'nptel-iitkgp-som', 'mech-ch10-doorstep-register'].

Witnesses (all numbers ride pin_check_sm1.py 134 GREEN, quoted at the pinned
rounding exactly):
- W1 handoff rod: 40 kN on 200 mm² -> 200.0000 MPa; eps 0.001; delta 2.000 mm.
  Unit bridges: 1 MPa = 1 N/mm², 200 GPa = 200000 MPa.
- W2 the stepped bar ABCD (uniform A = 500 mm², wall at D; loads: A 25 kN
  leftward, B 40 kN rightward, C 10 kN leftward):
  R_D = -( -25+40-10 ) = -5 kN (leftward 5 kN); internal forces by sections
  (tension +): N_AB = +25 kN (sigma +50 MPa), N_BC = -15 kN (sigma -30 MPa),
  N_CD = -5 kN (sigma -10 MPa). Right-piece cross-check: |R_D| = |N_CD|.
  TEACHING: equilibrium decides, never the picture's vibe; tension + convention.
- W3 the two-bar bracket: joint B carries P = 12 kN down; BA horizontal to the
  wall at A (left), BC at 30° up-right to the wall at C. BOTH TIES:
  N_BC = 12/sin30° = 24 kN, N_BA = 24·cos30° = 20.7846 kN.
  The force triangle is RIGHT-ANGLED: 12² + 20.7846² = 576 = 24².
  sigma_BC = 24000/300 = 80 MPa (A = 300 mm²); sigma_BA = 20784.61/400 =
  51.9615 MPa (A = 400 mm²) — force ≠ stress; the area enters.
- Figure plan (6 body + 2 solution; helper family somA, palette c101, font
  f101 — stems disjoint from somB/somC): F1 the sectioning idea (bar +
  imagined cut + N revealed, the two halves); F2 W2's full internal-force
  census (loads, N-diagram +25/-15/-5 along the length, sigma readouts);
  F3 W3 the bracket to scale with the joint-equilibrium arrows; F4 from
  member force to stress (the tie and its cross-section readout); F5 the
  sign convention census (tension pulls AWAY from the cut face, compression
  pushes INTO it, both cut faces shown); F6 the analysis-versus-design
  flowchart (load -> free body -> internal force -> stress -> allowance).
  S1 solution figure: W2-variant E1's N(x) diagram with the asked sections;
  S2 solution figure: W3-variant E2's force triangle to scale (11.3137 /
  8.0000 / 11.3137) or the W3 12/20.7846/24 triangle.
- Exercises (13): L1 x3, L2 x3, L3 x2, L4 x2, L5 x2, L6 x1. Pinned variants:
  E1 the bar census variant (loads 18 left/30 right/8 left, A = 450 mm²:
  R_D = -4 kN; N = +18/+12/+4 kN; sigma 40/26.6667/8.8889 MPa);
  E2 the 45° tie (P = 8 kN: N_BC = 11.3137 kN, N_BA = 8.0000 kN exact;
  sigma 56.5685 MPa on 200 mm², 80.0000 MPa on 100 mm²);
  E5 the hanging rod's own weight (P = 6 kN, rho = 7850 kg/m³, A = 300 mm²,
  L = 3 m: W = 69.3076 N = 1.1551% of P; sigma top 20.2310 vs bottom 20.0000 —
  own weight negligible for steel rods);
  E6 the design ladder on W2 (|sigma| <= 60 MPa: A >= 416.6667 mm², take 450:
  sigma 55.5556/33.3333/11.1111 MPa).

## Seat 1.2 — som102 'Normal, Shear and Bearing Stress'
id 'som-normal-shear-bearing-stress', number '1.2', export lessonSom102.
quiz key [0,4,2,4,2]. Exercise census 3/3/2/2/2/1.
prerequisites: ['som-sectioning-internal-forces'].
sources: ['beer-mechanics-of-materials', 'mit-2001-multiaxial-stress', 'nptel-iitkgp-som'].

Witnesses:
- W1 the handoff rod re-read as NORMAL stress: 200 MPa tension (an average —
  exact only because the rod is slender and homogeneous).
- W4 the lap joint: P = 25 kN, bolt d = 12 mm (A = pi·144/4 = 113.0973 mm²),
  plate t = 10 mm, width w = 40 mm:
  single shear tau = 25000/113.0973 = 221.0485 MPa;
  double shear tau = 110.5243 MPa (exactly half — the plane census);
  bearing A = d·t = 120 mm² -> sigma_b = 25000/120 = 208.3333 MPa;
  net section A = (40-12)·10 = 280 mm² -> sigma_net = 89.2857 MPa;
  gross A = 400 mm² -> 62.5 MPa. The HONEST ranking:
  tau 221.0485 > bearing 208.3333 > net 89.2857 > gross 62.5.
- W5 the tie-rod design ladder: F = 80 kN, sigma_allow = 160 MPa:
  A_req = 500 mm², d_req = 25.2313 mm, take d = 26: A = 530.9292 mm²,
  sigma_act = 150.6792 MPa, margin 5.8255% under the allowance;
  FOS at sigma_y 320: required 2.0, actual 320/150.6792 = 2.1237.
  TEACHING: analysis prices what EXISTS; design DIMENSIONS what does not;
  the catalogue steps d up, the stress lands under the allowance.
- Figure plan (6 body + 2 solution; family somB, palette c102, font f102):
  F1 the handoff rod's normal-stress readout; F2 the lap joint single vs the
  butt splice double (two shear planes, tau halved); F3 the bearing contact
  (shank against hole, the projected d·t rectangle); F4 the net vs gross
  section (the holed plate, 280 vs 400); F5 the design loop (FOS:
  sigma_allow = sigma_y/FOS); F6 the whole connection census (all three
  stresses annotated on one joint). S1 the lap-joint stress readout at the
  asked numbers; S2 the tie-rod design ladder (500 -> 25.2313 -> 26 ->
  530.9292 -> 150.6792).
- Exercises (13, same census). Pinned variants: E1 P = 18 kN, d = 10, t = 8,
  w = 30 (tau 229.1831 / double 114.5916 / bearing 225.0 / net 112.5 / gross
  75.0); E3 the two-bolt 36 kN joint (18 kN per bolt, tau 159.1549 MPa);
  E4 F = 100 kN, sigma_allow = 150 (A 666.6667 -> d 29.1346 -> take 30:
  A 706.8583, sigma 141.4710); E5 the FOS inversion (sigma_y 250, FOS 2.5,
  F = 75 kN: allow 100, A 750, d 30.9019, take 32: sigma 93.2548,
  FOS actual 2.6808). E2 = the clevis double-shear read (110.5243).

## Seat 1.3 — som103 'Stress on the Oblique Plane'
id 'som-oblique-plane-stress', number '1.3', export lessonSom103.
quiz key [0,4,4,3,3]. Exercise census 3/3/2/2/2/1.
prerequisites: ['som-normal-shear-bearing-stress'].
sources: ['beer-mechanics-of-materials', 'mit-2001-multiaxial-stress', 'nptel-iitkgp-som'].

Witnesses (sigma0 = 200 MPa, the handoff rod):
- The theta census (theta from the transverse plane; A_theta = A/cos theta;
  sigma_theta = sigma0·cos²theta; tau_theta = sigma0·sintheta·costheta =
  (sigma0/2)·sin2theta):
  0°: (200, 0); 15°: (186.6025, 50.0000); 30°: (150.0000, 86.6025);
  45°: (100, 100) — tau MAX = sigma0/2; 60°: (50.0000, 86.6025);
  75°: (13.3975, 50.0000); 90°: (0, 0) — the longitudinal plane carries
  NOTHING (the sliding-planes teaching).
- The perpendicular-plane pair + the invariant: at theta = 30°, the 120°
  plane reads sigma' = 50.0000, tau' = -86.6025; sigma + sigma' = 200.0000
  ALWAYS. tau' = -tau (the complementary read).
- The resultant identity: R = sqrt(sigma² + tau²) = sigma0·cos theta
  (at 30°: sqrt(150²+86.6025²) = 173.2051 = 200·cos30°).
- The weld/joint teaching: a bond plane at 45° carries the PEAK shear
  (100 MPa) while the transverse plane carries none; pure-tension planes
  are the transverse ones; shear-limited bonds avoid 45°.
- The two 45°-families: theta = 45° carries +100, theta = 135° carries
  -100 (sign census; both with sigma = 100).
- W7 the stress cube (general loading, the components census):
  sigma_x = 120, tau_xy = 40 MPa, cube side 5 mm: face area 25 mm²,
  normal force 3000 N, shear 1000 N per face, complementary couples
  40·25·5 = 5000 N·mm — tau_xy = tau_yx from the moment balance.
  E6 variant: sigma_x = 90, sigma_y = -40, tau_xy = 30, side 4 mm:
  face 16 mm², forces 1440 / -640 / 480 N, couple 1920 N·mm.
- Figure plan (6 body + 2 solution; family somC, palette c103, font f103):
  F1 the oblique cut on the handoff rod (P decomposed into the normal/shear
  pair on the theta plane, to scale); F2 the sigma_theta/tau_theta curves
  vs theta (0-90°, COMPUTED every 5° from the two closed forms, the 45°
  crossing marked); F3 the 45°-plane family + the weld joint teaching;
  F4 the perpendicular-plane invariant two-panel (sigma + sigma' = sigma0);
  F5 the stress cube with the nine components + the complementary-shear
  couple pair; F6 the sign-convention census (positive face, positive
  direction, the subscript read sigma_xy = on-plane-x / along-y).
  S1 the 30°-plane decomposition triangle to scale (P cos30 = 34.641 kN /
  P sin30 = 20 kN on A/cos30 = 230.9401 mm²); S2 the cube moment-balance
  couple census (the two 5000 N·mm couples equal and opposite).
- Exercises (13, same census). Pinned variants: E1 theta=30 on sigma0 = 150
  (112.5, 64.9519) and theta=45 on sigma0 = 80 (40, 40); E2 the inverse
  tau = 60 on sigma0 = 200 -> sin2theta = 0.6 -> theta 18.4349° and 71.5651°;
  E3 the resultant identity on sigma0 = 120 at 20° (105.9627, 38.5673,
  R = 112.7631 = 120·cos20°); E4 the perpendicular pair at 25° (164.2788,
  76.6044; prime 35.7212, -76.6044; invariant 200.0000); E5 the two
  45°-families (+100/-100); E6 the cube sigma_x 90 / sigma_y -40 /
  tau_xy 30, side 4 mm.

## Assembly + gates (the RUN 19 recipe, exact)
- Parts banked as docs/research/sm-ch01-wip/part-som10{1,2,3}.ts, staged
  s1-s4 saves per seat; assemble_sm1.py -> ch-01.ts (section consts suffixed
  per seat, : Block[] annotations, import strip, exports typed : Lesson,
  byte-pass-through), book.ts chapter1 swap (import + slot 1, chapter status
  complete, plannedLessons folded to [], book status -> 'in-progress' —
  chs 2-9 stay planned), STATUS comment refreshed.
- scripts/verify-sm-ch01.ts on the verify-eng-mech-ch10.ts pattern:
  engine subprocess, censuses, key seating, disjointness vs the live mech
  census + the ALL-BOOKS census, figure floors 6+2, word floors 6,000,
  prereq resolution against ALL live ids, id uniqueness, caret law, palette
  census (DLD slate, zero strays), assembly integration census.
- Scoped tsc tsconfig.sm-ch01.json; scoped eslint; lib:pack; build; routes
  200 on the prod standalone; e2e battery per lesson (desktop 1280 / mobile
  390 / dark, quiz 5/5 LIVE on the pinned keys); the amendment-16 SVG
  zero-overlap audit to 0 findings.
- Ledger close: WORKLOG run-20 block, PROGRESS engRun20, DETAILED_LOG,
  SOURCE_LOG eng-sm-ch01-ground, WORK_INVENTORY regenerated, pointer -> ENG
  RUN 21, commit + one-time-URL push + ls-remote verify.
