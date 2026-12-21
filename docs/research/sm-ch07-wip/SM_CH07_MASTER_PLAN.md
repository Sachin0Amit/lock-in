# SM_CH07_MASTER_PLAN.md — ENG RUN 29 verify-first bank
# strength-of-materials ch.7 'Transformation of Stress and Strain' — 4 seats, no unit-review line
# BANKED BEFORE ANY PROSE (the bank-first law). Engine: scripts/pin_check_sm7.py —
# 138/138 ALL GREEN (2026-12-21). Keys probed FREE by scripts/probe_sm7_keys.py vs the
# FRESH LIVE 726-key census (docs/research/sm-ch07-wip/quiz_census.json, dumped
# 2026-12-21T02:17:05Z, 1050 lessons) + the 21-key som bank.

## THE CHAPTER ARC (one sentence per seat)
7.1 (som701) turns one state of stress into a CIRCLE — the equations and Mohr's
graphic road read the same numbers two ways; 7.2 (som702) repeats the whole
grammar in strain language (the equations are form-identical, gamma/2 rides
where tau sat) and closes the loop Hooke opens: principal strains HAND you the
principal stresses; 7.3 (som703) makes the language MEASURED — gauges read
directions, rosettes (45 deg and 60 deg) resolve a full plane-strain state from
three readings; 7.4 (som704) cashes the chapter in on the pressure vessel, the
one structure whose stress state is already principal (hoop, axial, radial ~ 0).

## THE CARRIED REGISTERS (from ch.1-6, quoted consistently)
E 200 GPa; nu 0.30; G 76923.0769 MPa; sigma_y 250 MPa; tau_y 144.3376 MPa.
THE CARRIED SPECIMEN (chs. 5-6): simply supported L 6 m, two 6 kN loads at
x 2 and x 4 (R_A = R_B = 6 kN), M plateau 12 kN·m on [2, 4] with V = 0 there;
the WS2 rectangle (b 120 x h 200, I_z 80.0e6 mm^4); the WS9 I-beam
(200x100x12/8, I 24869717.3333 mm^4, junction tau 3.4017274 MPa at V 6 kN).

## WITNESS LEDGER (every number engine-pinned at the 7-decimal rounding)
WS1  THE BEAM-POINT STATE (7.1): the carried specimen at x = 1 m (V 6 kN,
     M 6 kN·m), a point 40 mm BELOW the NA of the WS2 rectangle (the tension
     side): sigma_x = M·y/I = 3.0 MPa; Q(40) = 120 x 60 x 70 = 5.04e-4 m^3;
     tau_xy = V·Q/(I·b) = 0.315 MPa; sigma_y 0 (plane stress). The circle:
     centre 1.5 MPa, R 1.5327182 MPa, sigma_1 3.0327182, sigma_2 -0.0327182,
     theta_p 5.9298896 deg (2 theta_p 11.8597791, tan 2 theta_p 0.21),
     theta_s 50.9298896 deg, sigma-prime on the max-shear planes 1.5 MPa,
     margin to yield 246.9672818 MPa.
WS2  THE TRANSFORMATION LADDER (7.1): the WS1 state rotated 15/30/45 deg:
     15 deg -> sigma_x' 2.9565381, sigma_y' 0.0434619, tau_x'y' -0.4772020;
     30 deg -> 2.5227980 / 0.4772020 / -1.1415381; 45 deg -> 1.8150000 /
     1.1850000 / -1.5000000. Each angle read TWO ROADS (equations and
     circle-point) — identical to 1e-9; the invariance sigma_x' + sigma_y'
     = 3.0 MPa at every angle.
WS3  THE UNIAXIAL AND PURE-SHEAR LIMITS (7.1): uniaxial sigma_x 3.0 alone
     (the plateau state, V = 0 at midspan): theta_p 0, sigma_1 3.0,
     sigma_2 0, tau_max 1.5 at 45 deg, sigma' 1.5 on the shear planes;
     pure shear tau 0.315 alone (the ch.4 torsion carryover): sigma_1
     +0.315 at +45 deg, sigma_2 -0.315 — the 45 deg principal story that
     explains why torsion fractures brittle shafts on a 45 deg helix.
WS4  THE MOHR-GEOMETRY WITNESS (7.1): Beer's plotting rule (read live, 7e
     p. 452): X at (sigma_x, -tau_xy) = (3.0, -0.315), Y at (sigma_y,
     +tau_xy) = (0, +0.315), C (1.5, 0), R 1.5327182, diameter XY
     3.0654363 = 2R; the 2-theta rule pinned numerically at 30 deg; the
     invariance across the 0/15/30/45 sweep.
WS5  THE PLANE-STRAIN STATE (7.2): the SAME WS1 beam point in strain
     language: eps_x = sigma_x/E = 15.0 microstrain, eps_y = -nu·sigma_x/E
     = -4.5 micro, gamma_xy = tau_xy/G = 4.095 micro-rad EXACTLY (the
     carried G 76923.0769 MPa does that). The strain circle: centre 5.25
     micro, R_eps 9.9626681 micro, eps_1 15.2126681, eps_2 -4.7126681,
     gamma_max in-plane 19.9253363 micro-rad; theta_p STRAIN 5.9298896 deg
     = theta_p STRESS — the directions COINCIDE (tan 2 theta = 0.21 both
     roads, isotropic Hooke in plane stress).
WS6  THE ROSETTE-TO-STRESS CONSISTENCY (7.2): Hooke's plane-stress pair
     sigma_1 = E(eps_1 + nu eps_2)/(1 - nu^2) = 3.0327182 MPa,
     sigma_2 = E(eps_2 + nu eps_1)/(1 - nu^2) = -0.0327182 MPa — the
     strain circle reproduces the stress circle EXACTLY (same numbers, two
     alphabets; the chapter's hinge).
WS7  THE 45 DEG ROSETTE WITNESS (7.3): rectangular rosette 0/45/90 reads
     eps_a 220, eps_b 60, eps_c -40 microstrain: eps_x 220, eps_y -40,
     gamma_xy = 2 eps_b - eps_a - eps_c = -60 micro-rad; centre 90 micro,
     R 133.4166406 micro, eps_1 223.4166406, eps_2 -43.4166406, theta_p
     -6.4973084 deg (|2 theta_p| 12.9946168 — the negative gamma swings
     the principal axis clockwise), gamma_max 266.8332813 micro-rad;
     Hooke to stress: sigma_1 46.2399227 MPa, sigma_2 5.1886487 MPa,
     tau_max 20.5256370 MPa (cross-checked (sigma_1 - sigma_2)/2 =
     E·R/(1 + nu) — both roads agree).
WS8  THE 60 DEG (DELTA) ROSETTE WITNESS (7.3): readings eps_a 150, eps_b
     -30, eps_c -60 at 0/60/120: eps_x 150, eps_y = (2(eps_b + eps_c) -
     eps_a)/3 = -110 micro, gamma_xy = 2(eps_b - eps_c)/sqrt(3) =
     34.6410162 micro-rad; the delta invariant eps_a + eps_b + eps_c = 60
     = 3 eps_avg pinned; centre 20 micro, R 131.1487705 micro, eps_1
     151.1487705, eps_2 -111.1487705, gamma_max 262.2975410; Hooke:
     sigma_1 25.8910196 MPa, sigma_2 -14.4624482 MPa.
WS9  THE GAUGE-AT-30 WITNESS (7.3): ONE gauge at 30 deg on the WS5 state
     reads eps(30) = eps_avg + R_eps·cos(2 theta_p - 60 deg) = 11.898187
     microstrain — the rosette's atom: one equation, one number, both
     roads agree to 1e-15.
WS10 THE CYLINDER WITNESS (7.4): steel cylinder r 150 mm, t 3 mm, p 1.2
     MPa gauge: hoop sigma_h = pr/t = 60.0 MPa, axial sigma_a = pr/2t =
     30.0 MPa, radial ~ 0 at the wall; the axial force balance
     p·pi·r^2 = 84.8230016 kN carried by the wall ring 2·pi·r·t =
     2827.4333882 mm^2 (sigma_a from the balance, engine-checked); the
     2:1 hoop/axial ratio (why pipes split LENGTHWISE); max shear
     in-plane (sigma_h - sigma_a)/2 = 15.0 MPa; ABSOLUTE (3-D) max shear
     (sigma_h - sigma_r)/2 = 30.0 MPa on the hoop-radial planes; strains:
     eps_hoop (60 - 0.3·30)/E = 255.0 micro, eps_axial (30 - 0.3·60)/E =
     60.0 micro, delta_r = r·eps_h = 0.03825 mm, diameter growth 0.0765
     mm, volumetric 2 eps_h + eps_a = 570.0 micro; the design brief
     sigma_h_allow 120 MPa: t_req = pr/sigma = 1.5 mm (seated t 3 mm
     clears at 60 MPa).
WS11 THE SPHERE WITNESS (7.4): same r 150, t 3, p 1.2: sigma = pr/2t =
     30.0 MPa UNIFORM — equal to the cylinder's AXIAL, HALF its hoop;
     equal principal stresses -> zero shear on EVERY plane (Mohr's circle
     shrinks to a point, the hydrostatic-tension limit); eps =
     sigma(1 - nu)/E = 105.0 micro, delta_r 0.01575 mm, volumetric 3 eps
     = 315.0 micro < the cylinder's 570.0 — the sphere works the wall at
     half the peak stress and swells less: why LPG bullets are spherical.
WS12 THE I-BEAM JUNCTION STATE (7.4 exit / 7.1 echo): the carried WS9
     I-beam at the carried peak M 12 kN·m, the web-flange junction
     (y 88 mm): sigma_x = M·y/I = 42.4612787 MPa, tau_xy 3.4017274 MPa
     (the WS9 junction register); circle: centre 21.2306394, R
     21.5014371, sigma_1 42.7320765, sigma_2 -0.2707977, theta_p
     4.5514865 deg (2 theta_p 9.1029730), tau_max in-plane 21.5014371 —
     Mohr applied to a REAL beam point; sigma_1 > 0 > sigma_2 so the
     in-plane max shear IS the absolute max here.

## QUIZ KEYS (probed FREE, seated at authoring time)
7.1 [4,0,1,2,1]  7.2 [1,2,1,4,3]  7.3 [3,4,0,1,1]  7.4 [2,3,4,4,0]
pairwise spreads 4/4/5/5/4/5; zero collisions vs the LIVE 726-key census;
>= 4 distinct digits per key; min spread vs the 21-key som bank = 2 — the
ACHIEVABLE OPTIMUM (21 x 149 > 3125 covers the space at radius 3, so the
>= 3-vs-bank law became unsatisfiable when the bank grew past 14 keys —
recorded honestly, the RUN 28 17-key-cover-law precedent generalized).

## SEAT SPECS (stems somV family — palette c701..c704, font f701..f704, DISJOINT from somR/somU)
som701 'Mohr's Circle for Plane Stress'
  id som-mohrs-circle-plane-stress; helpers somV (c701, f701); figures
  somVF1..somVF6 body + somVSol1..somVSol2 solution; census 3/3/2/2/2/1;
  quiz key [4,0,1,2,1]; word floor 6,000.
  Figure plan: F1 the beam-point state staged on the carried specimen
  (element + the WS1 readings); F2 the transformation-ladder three-angle
  sweep (15/30/45) as element triptych; F3 the equations road (the
  algebra map); F4 MOHR'S CIRCLE CONSTRUCTED HONESTLY (X, Y, C, R, the
  principal reads, the 2-theta rule — Beer's plotting convention, drawn
  to scale from the engine numbers); F5 the uniaxial and pure-shear
  limit circles side by side; F6 the invariance sweep (the vertical line
  sigma_x' + sigma_y' = 3.0 across four angles).
som702 'Mohr's Circle for Plane Strain'
  id som-mohrs-circle-plane-strain; helpers somV (c702, f702); figures
  somVF1..somVF6 + somVSol1..somVSol2 (the somV PREFIX WITHIN the seat's
  own module scope — stems stay disjoint by seat-scoped consts, the
  assemble-time namespacing the assembler flattens); census 3/3/2/2/2/1;
  quiz key [1,2,1,4,3]; word floor 6,000.
  Figure plan: F1 the same beam point in strain language (the deforming
  element, eps_x 15 / eps_y -4.5 / gamma_xy 4.095 micro); F2 the
  epsilon-transformation equations map (gamma/2 riding where tau sat); F3
  the strain circle constructed to scale (centre 5.25, R_eps 9.9626681,
  the principal reads); F4 the direction coincidence (stress and strain
  theta_p the same 5.9298896 deg — two circles one angle); F5 the Hooke
  loop eps -> sigma closed on the same numbers; F6 gamma_max and the
  45 deg shear planes.
som703 'Strain Gauges and Rosettes'
  id som-strain-gauges-rosettes; helpers somV (c703, f703); census
  3/3/2/2/2/1; quiz key [3,4,0,1,1]; word floor 6,000.
  Figure plan: F1 the gauge anatomy (a grid gauge on a surface, SVG);
  F2 one gauge at one angle (the WS9 reading 11.898187 micro); F3 the
  45 deg rosette wired (0/45/90 with the three readings); F4 the 45
  rosette resolution map (eps_x/eps_y/gamma_xy from three numbers) +
  the principal circle read; F5 the 60 deg delta rosette and its
  invariant; F6 the full pipeline: three voltages -> eps state -> Hooke
  -> sigma state (the exam's favourite walk).
som704 'Thin Cylinders Under Pressure'
  id som-thin-cylinders-pressure; helpers somV (c704, f704); census
  3/3/2/2/2/1; quiz key [2,3,4,4,0]; word floor 6,000.
  Figure plan: F1 the cylinder cut open (hoop derivation: the free body
  p·2r·L vs 2·t·L·sigma_h); F2 the axial force balance (p·pi·r^2 vs the
  wall ring); F3 the stress-state element (hoop 60, axial 30, radial ~ 0
  — the already-principal state); F4 Mohr's circle of the vessel state
  (in-plane 15, absolute 30 — the 3-D read the chapter earns); F5 the
  sphere comparison (30 uniform, the point-circle); F6 the swelling
  ledger (delta_r 0.03825 vs 0.01575 mm, the volumetric pair).

## SOLUTION-FIGURE SEATS (2 per lesson, per the amendment-11 bar)
som701: Sol1 the WS1 circle read (drawn to scale with the ladder sweep);
  Sol2 the exercise's 2-D state drawn on its element with the principal
  directions.
som702: Sol1 the strain circle of the exercise state; Sol2 the Hooke
  loop diagram (eps circle -> sigma circle, one arrow).
som703: Sol1 the exercise rosette wired with its readings; Sol2 the
  resolved circle with the principal directions marked.
som704: Sol1 the vessel free-body cut; Sol2 the vessel's Mohr circle
  with the in-plane/absolute shear planes.

## EXERCISE CENSUS (the RUN 28 law: 3/3/2/2/2/1 = 13 per seat)
L1 3 (substitution reads on the WS numbers), L2 3 (one-step inversions),
L3 2 (two-step reasoned chains), L4 2 (design/criterion judgments),
L5 2 (carried-register integrations), L6 1 (the derivation essay).
Every exercise answer rides the engine pins; quiz keys seated at
authoring time (the five quiz options per item carry the honest traps).

## LAWS the seats ride
- study-never-reproduce absolute (Beer 7e read live: concepts only);
- the caret law (superscript notation, amendment 15) — no ^ anywhere;
- SVG-text &lt;/&gt; escaping; amendment-16 visibility (badges >= 10.5
  with dark ink on light discs, pills width-computed);
- write-early-often (staged saves); the 35-minute law absolute;
- never touch the sibling lanes' files; FIRST-SHIPPED-STANDS.
