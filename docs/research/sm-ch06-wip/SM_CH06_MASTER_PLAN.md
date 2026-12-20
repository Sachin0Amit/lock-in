# SM_CH06_MASTER_PLAN.md — ENG RUN 28 verify-first bank
# strength-of-materials ch.6 'Bending Stresses in Beams' — 4 seats, no unit-review line
# BANKED BEFORE ANY PROSE (the bank-first law). Engine: scripts/pin_check_sm6.py —
# 141/141 ALL GREEN (2026-12-20). Keys probed FREE by scripts/probe_sm6_keys.py vs the
# LIVE 712-key census (docs/research/sm-ch06-wip/quiz_census.json, dumped
# 2026-12-20T08:13:26Z, 1036 lessons) + the 17-key som bank.

## THE CHAPTER ARC (one sentence per seat)
6.1 (som601) EARNS the flexure formula from the strain geometry on the pure-bending
plateau; 6.2 (som602) turns it into the DESIGN instrument (S, allowables, several
materials, eccentric axial); 6.3 (som603) adds the OTHER stress the beam carries
(tau = VQ/It, shear flow, built-up fasteners); 6.4 (som604) prices WHERE the load
must be applied (the shear centre, twist, unsymmetric bending).

## THE CARRIED REGISTERS (from ch.1-5, quoted consistently)
E 200 GPa; nu 0.30; G 76923.0769 MPa; sigma_y 250 MPa; tau_y 144.3376 MPa.
THE CARRIED SPECIMEN (ch.5 WS1): simply supported L 6 m, P 12 kN at midspan,
R_A = R_B = 6 kN, M_max 18 = P·L/4. Ch.6's WS1 EVOLVES it: the same 12 kN total
SPLIT into two 6 kN loads at x 2 and x 4 — the four-point arrangement whose
midspan [2,4] is in PURE BENDING (V = 0, M constant 12 kN·m).

## WITNESS LEDGER (every number engine-pinned at the 7-decimal rounding)
WS1  four-point pure bending: R 6/6; V +6/0/-6; M plateau 12 kN·m on [2,4];
     ladder 6/12/12/12/6; carried peak 18 = P·L/4; M = P1·a identity; plateau 2 m.
WS2  rectangle 120x200 (b 0.12, h 0.2, E 200 GPa): A 0.024 m²; I_z 8.0e-5 m⁴ =
     80.0e6 mm⁴; c 0.1 m; at M 12: sigma_max 15.0 MPa, ladder 0/7.5/15,
     epsilon_max 7.5e-5, kappa 7.5e-4 1/m, rho 1333.3333333 m, contraction 0.15 mm
     over 2 m; at carried M 18: sigma_max 22.5; margin to yield 235.0.
WS3  T-beam (flange 120x20 top + web 20x120, d 140): A_f = A_w 2400 mm²; ybar 95
     from bottom; I 8.84e6 mm⁴ (I_f 3.02e6 + I_w 5.82e6); c_top 45, c_bot 95;
     at M 12: sigma_top 61.0859729, sigma_bot 128.9592760 — stress follows
     DISTANCE, not area; NA pulled toward the heavy flange side.
WS4  section modulus: S = I/c = 8.0e-4 m³ = 8.0e5 mm³ = bh²/6 identity; sigma =
     M/S = 22.5 at M 18; design brief sigma_allow 165 MPa: S_req 109090.9091 mm³;
     rectangle b 80: h_req 90.4534 mm -> seat h 92: S 112853.3333 mm³, sigma
     159.4990548 <= 165 OK; area 7360 vs 24000 (3.2608696x lighter).
WS5  hollow-vs-solid: solid d 100 (A 7853.9816, I 4908738.5212, S 98174.7705) vs
     hollow D 100 t 10 (A 2827.4334, I 2898119.2229, S 57962.3845); at M 5:
     sigma 50.9295818 / 86.2628418; S per area 12.5 / 20.5 mm; weight ratio 0.36 —
     the hollow wins per kilo.
WS6  transformed section (timber 100x160 + steel plate 100x10 below; E_t 10 GPa,
     E_s 200 GPa, n 20): timber->steel 5x160 at y 10..170, plate 100x10 at y
     0..10; ybar 42.7777778 from bottom; I 4926111.1111 mm⁴; at M 6: steel-unit
     top 154.9565806 MPa -> timber actual 7.7478290; plate bottom 52.1033044.
WS7  eccentric axial + kern (120x200, P 200 kN + M 12): sigma_P 8.3333333,
     bend ±15.0 -> corners +23.3333333 / -6.6666667 MPa; kern e_k = Z/A =
     33.3333333 mm = h/6.
WS8  rectangle shear (WS2 section, V 6 kN = the carried left-half shear): Q(0)
     6.0e-4 m³; tau_max 0.3750000 MPa = 1.5V/A; ladder 0/0.2812500/0.3750000/
     0.2812500/0; the plateau carries NO shear (V = 0 there); sigma/tau 40.0.
WS9  I-beam 200x100x12/8: I 24869717.3333 mm⁴; V 6 kN: Q_f 1.128e-4, Q_max
     1.43776e-4 m³; tau_web,max 4.3358756 MPa; junction (web) 3.4017274; flange
     root 1.1339091 (each flange carries HALF the junction flow: t_f tau_f =
     t_w tau_w / 2); V/A_web 4.2613636; factor 1.0174855; sigma_max 48.2514531
     at M 12.
WS10 built-up shear flow (flanges 100x20 + web 20x160): I 3.936e7 mm⁴; Q_f
     1.8e-4 m³; q 27.4390244 kN/m per seam; nails 800 N: s 29.1555556 mm ->
     seated pitch 28 mm, capacity 28.5714286 >= 27.4390 OK.
WS11 channel shear centre (t 8 uniform; web 200, flanges 80, centerline dims):
     I 18140160.0 mm⁴; V 6 kN: F_f 846.7400508 N per flange (integral road
     F_f = V t b² h/(4I)); couple 169.3480102 N·m; e = 28.2246684 mm BOTH roads
     (e = F_f·h/V and e = b²h²t/(4I) — the identity); e < b (bound); e/b
     0.3528084; tau web root 2.6460627, midheight 3.0595099.
WS12 centroid/twist: A 2880 mm²; xbar 17.7777778 mm forward of web; the SC
     sits on the side OPPOSITE the flanges (corrected 2026-12-21, see the
     CORRECTION note below): gap 46.0024461 mm; torque T 276.0146768 N·m;
     J_open 61440.0 mm⁴; theta = TL/(GJ) over L 2: 0.1168031 rad =
     6.6923239 deg; the Bredt closed comparison (tips closed into a
     200 x 80 tube, A_m = h·b, s = 2(h+b)): J_closed 14628571.4285714 mm⁴
     = 238.0952381 x J_open, theta_closed 0.0281078 deg.

## CORRECTION (RUN 28 CONTINUATION, 2026-12-21, the engine-truth class)
The banked WS12 carried two physics slips, caught by the orchestrator's
pre-authoring re-derivation and fixed at source in scripts/pin_check_sm6.py
BEFORE any 6.4 prose (engine now 143/143 ALL GREEN):
  1. THE SIDE: the two one-leg flange forces are anti-parallel (continuity:
     V up -> bottom flange tip->junction, web up, top flange junction->tip),
     so they form a couple F_f·h and the external force must sit at
     e = F_f·h/V on the side OPPOSITE the flanges (SC outside the channel,
     on the web's free side). The centroid-to-SC distance is xbar + e_sc =
     46.0024461 mm, NOT e_sc − xbar = 10.4468906 mm; the classic torque
     form T = P(e + x̄) and the wide-flange limit (SC-to-centroid -> b,
     growing) both confirm; C-purlin torsion practice agrees.
  2. BREDT: J = 4·A_m²·t/s needs the ENCLOSED centerline area (closing the
     tips: A_m = h·b = 16000 mm², s = 2(h+b) = 560 mm), not the material
     area A 2880 with the doubled open perimeter. Honest closed/open:
     238.0952381 x, not 6.0 x.
WS11 (all distances, forces, taus) and WS13 re-derived sound: unchanged.
No banked seat quotes the old WS12 numbers (grep-verified clean).
WS13 unsymmetric bending (WS2 rectangle, M_z 12 tilted 15 deg): M_y 3.2153903;
     I_y 2.88e-5 m⁴; corner sigma 21.6987298 (= 15.0 + 6.6987298); NA rotation
     alpha = atan((I_z/I_y) tan theta) = 36.6604323 deg — the NA rotates MORE
     than the load plane (2.7777778x).

## QUIZ KEYS (probed FREE, seated at authoring time)
6.1 [2,4,3,1,3]  6.2 [2,0,4,3,4]  6.3 [4,4,1,2,3]  6.4 [4,2,3,3,0]
pairwise spreads 4/3/4/5/4/4; zero collisions vs the LIVE census; >= 4 distinct
digits per key; min spread vs the 17-key som bank = 3 — the ACHIEVABLE OPTIMUM
(17 x 821 > 3125 covers the space at radius 3; the >= 4-vs-bank law became
unsatisfiable when the bank grew past 14 keys — recorded honestly).

## SEAT SPECS (one agent per lesson; STAGED saves s1-s3; orchestrator integrates)
Each seat ships: >= 6,000 counted words (countLessonWords floor); 6 body figures
+ 2 solution figures (code-computed SVG, DLD slate palette, helper family stem
disjoint); quiz 5 items on the seated key (answers never drift — re-seat options,
never the key, if prose drifts: the hin re-seat law); exercise census 3/3/2/2/2/1
(13 exercises, L1..L6) with 2 solution-figure-bearing exercises; the caret law
(Unicode superscripts in plain text; carets only inside $...$ KaTeX); SVG-text
angle brackets escaped &lt; &gt;; amendment-16 numbering visibility at authoring
time (badges >= 10.5 units, pill widths computed, no self-halo text).
  som601 'The Flexure Formula Earned' — helpers somR*, c601, f601 — WS1 (the
    four-point plateau: WHY pure bending is the honest laboratory), the three-step
    derivation (strain geometry -> Hooke -> equilibrium: integral y dA = 0 puts NA
    at the centroid; sigma = -My/I), WS2 (rectangle ladder + curvature/rho), WS3
    (T-beam NA shift), the sign/strength honest notes; figures: F1 the carried
    specimen evolving to four-point (three-deck), F2 the strain/stress linear
    profile, F3 the derivation map, F4 WS2 stress ladder, F5 curvature/rho
    geometry, F6 WS3 T-section NA read; S1 S2 solution figures.
  som602 'Section Modulus and Beam Design' — helpers somS*, c602, f602 — S = I/c
    as the design number, WS4 (S_req -> seat the rectangle), WS5 (hollow vs
    solid, S per kilo), WS6 (transformed section, several materials), WS7
    (eccentric axial + the kern), the allowable-stress design flow; figures: F1
    the design flow, F2 WS4 S_req -> seat, F3 WS5 hollow-vs-solid bars, F4 WS6
    transformed section, F5 WS7 superposed stress block, F6 the kern; S1 S2.
  som603 'Shearing Stresses and Shear Flow' — helpers somT*, c603, f603 — WHY
    bending needs a partner (the complementary-shear story: the sliding layers),
    tau = VQ/(It), WS8 (rectangle parabola + 1.5V/A), WS9 (I-beam: the web
    carries the shear, the flange almost none; the junction flow split), WS10
    (shear flow q = VQ/I -> fastener spacing), the honest limits (thin-walled,
    the plateau has V = 0); figures: F1 the sliding-layers thought experiment,
    F2 tau = VQ/It anatomy, F3 WS8 parabola, F4 WS9 I-beam profile, F5 WS10
    fastener spacing, F6 the V-M pair map; S1 S2.
  som604 'The Shear Centre' — helpers somU*, c604, f604 — WHY an unsymmetric
    open section twists under a centric load; the channel shear-flow ledger
    (flange forces -> couple -> e = F_f·h/V = b²h²t/(4I)), WS11 (both roads,
    the bound e < b), WS12 (centroid vs shear centre gap 46.0024461 mm ->
    torque 276.0146768 N·m -> theta 6.6923239 deg via J_open; the Bredt
    closed comparison 238.0952381x, theta_closed 0.0281078 deg), WS13 (unsymmetric bending + the NA
    rotation), the design practice (load through the shear centre); figures: F1
    the twisting channel photo-story (SVG), F2 channel shear flow anatomy, F3
    WS11 e both roads, F4 WS12 twist geometry, F5 WS13 rotated NA, F6 the
    design rule card; S1 S2.

## CLOSE CHAIN (the ch.5 recipe, exact)
assemble_sm6.py -> ch-06.ts byte-pass-through; book.ts ch.6 swap (import +
slot 6, status complete, plannedLessons [], STATUS to the 6/9 census — chs 7-9
planned); scripts/verify-sm-ch06.ts (pin engine subprocess 141, per-seat
censuses 3/3/2/2/2/1, keys vs LIVE census + som bank, figure floors 6+2 x4,
word floors >= 6000 x4, prereq chain som503 -> som601 -> som602 -> som603 ->
som604, id uniqueness, caret law, DLD palette census); tsconfig.sm-ch06.json
scoped to ch-06.ts + book.ts + types.ts (verifier rides bun); scoped tsc;
sm6_svg_harness.ts audit to 0 BEFORE assembly; lib:pack (KILL SERVERS FIRST);
build FOREGROUND (zombies killed first); prod-standalone routes 200;
scripts/e2e-sm6.sh; ledgers closed; pointer -> ch.7.
