# SM_CH04_MASTER_PLAN — strength-of-materials ch.4 'Torsion of Circular Shafts' (ENG RUN 25)

Banked 2026-12-19 BEFORE any prose (the bank-first law). The registry
(src/data/library/books/engineering/strength-of-materials/book.ts) plans
FOUR lessons for ch.4 — no unit-review line — so the whole-chapter swarm
is four seats. Lesson-id prefix `som-` (registry's own; ch.1-3 ids live).
Exports lessonSom401..404. Quiz keys probed FREE vs the LIVE 684-key
all-books census (dump_quiz_census.ts -> sm-ch04-wip/quiz_census.json,
1008 lessons, dumpedAt 2026-12-19T02:21:52Z): 4.1 [4,3,4,0,4],
4.2 [3,2,0,4,3], 4.3 [4,1,3,4,3], 4.4 [2,2,3,4,4] — spread >= 4 vs the
som bank (10 keys), pairwise >= 3 (spreads 5/4/4/3/3/3), zero collisions.
Reference ground SOURCE_LOG eng-sm-ch04-ground: Beer ch.3 'Torsion'
register (web re-confirmation: 3.4 Statically Indeterminate Shafts,
3.5 Design of Transmission Shafts p.186, 3.6 Stress Concentrations;
LC catdir attempted, JS-blocked — logged), Gere & Goodno 9e ch.3
'Torsion' (Cengage faculty TOC live), NPTEL IITKGP 105105108 lecs
18-21 'Torsion-I..IV' (course page live 2026-12-19), MIT 2.001/3.11
torsion register, GATE 2026 ME + VTU BCV301 syllabus lines. Two real
books + two course poles + two syllabi = six independent references.

## The chapter register (ours — engine truth pin_check_sm4.py 189 GREEN)

THE WITNESS SHAFT WS1: solid steel shaft d = 40 mm, L = 1.5 m,
T = 800 N·m, G = 76923.0769 MPa (the book register G = E/(2(1+nu)) on
E 200 GPa, nu 0.30). J = pi·d^4/32 = 251327.4123 mm^4; tau_max
63.6620 MPa (the 16T/pi·d^3 road agrees); tau ladder rho 5/10/15/20 =
15.9155/31.8310/47.7465/63.6620; phi 0.0620681 rad = 3.5563735 deg;
gamma_max 8.2758e-4, gamma mid 4.1379e-4; Zp = J/c 12566.3706 mm^3;
FOS vs tau_y 144.3376 (= 250/sqrt(3), the von Mises bridge) = 2.2672492.
THE HOLLOW COMPARATOR WS2: outer 60 / inner 40, J 1021017.6122 mm^4,
tau_max 23.5059608 MPa, phi 0.0152789 rad = 0.8754150 deg — priced
against the SAME-OUTER-DIAMETER solid 60 (J 1272345.0247, tau 18.8628,
area 2827.4334): weight ratio 0.5555556, J ratio 0.8024691, tau ratio
1.2461538 (+24.6% stress for −44.4% weight — the honest trade);
solid d 40 area 1256.6371 (tau ratio hollow/witness 0.369231).
THE STEPPED SHAFT WS3: AB d 40 L 600 + BC d 60 L 900, T 800 through:
phi AB 0.0248273 + BC 0.0073565 = 0.0321847 rad = 1.8440455 deg;
tau AB 63.6620, tau BC 18.8628.
THE POWER REGISTER: 10 kW at 600 rpm -> omega 62.8318531 rad/s ->
T 159.1549 N·m; the same-torque pair 15 kW at 900 rpm (omega
94.2477796, same T); ladder 7.5 kW at 500 rpm (omega 52.3598776,
T 143.2394); 20 kW at 1200 rpm (omega 125.6637061, T 159.1549).
DESIGN REGISTER: tau_allow 40 -> d_stress 27.2631950 mm; twist limit
2 deg = 0.0349066 rad over L 1000 -> J_min 59272.8924 -> d_twist
27.8749474 — TWIST GOVERNS; chosen d 28: J 60343.7117, tau 36.9246296,
phi 1.9645093 deg (margins 0.9231157 / 0.9822547). Variant tau_allow 30
-> d 30.0070288; variant T 300/tau 45/twist 3 deg/L 800 -> d_stress
32.3812008 GOVERNS over d_twist 27.9118755 (J_min 59587.6107).
NONCIRCULAR CHART REGISTER (OUR reads, quoted approx): square c1 0.208,
c2 0.141; rectangle a/b = 2 c1 0.246, c2 0.229. FILLET/KEYWAY (OUR
reads, approx): stepped fillet K(D/d 1.5, r/d 0.125) = 1.35; keyed
K = 1.70. THIN-WALLED REGISTER: box outer 60x60 t 4 (A_m 2704, q
369.8225 N/mm, tau 92.4556 MPa, phi 0.0369822485 rad = 2.1189268 deg);
thin circular tube r_m 50 t 3 (A_m 7853.9816, q 127.3240, tau 42.4413
— Bredt = the exact thin-limit identity, phi roads agree 0.0088276).

## Seat 4.1 — som401 'The Torsion Formula Earned'
id 'som-torsion-formula-earned', number '4.1', export lessonSom401.
Quiz key [4,3,4,0,4]. Exercise census 3/3/2/2/2/1 (L1..L6).
prerequisites: ['som-saint-venant-concentrations-multiaxial'] (ch.3
completion). sources: ['beer-mechanics-of-materials',
'nptel-iitkgp-som', 'mit-2001-multiaxial-stress'].

Witnesses (all numbers ride pin_check_sm4.py 189 GREEN at the pinned
precision exactly):
- W1 THE WITNESS SHAFT (the central witness): WS1 priced end to end —
  J 251327.4123, tau_max 63.6620 with the linear ladder, phi
  0.0620681 rad = 3.5563735 deg, gamma_max 8.2758e-4, Zp 12566.3706.
- W2 THE HOLLOW PRICING: WS2 vs the same-outer solid 60 — the weight
  story 0.5555556 / 0.8024691 / 1.2461538 (stiffness kept, weight cut,
  stress paid) — the honest trade table.
- W3 THE GEOMETRY LAW: plane sections stay plane, radii stay straight,
  gamma = rho·phi/L linear in the radius; Hooke in shear tau = G·gamma;
  equilibrium integral = T — the three-step earn (geometry -> material
  -> equilibrium), verified at WS1 (G·gamma_max = 63.6620).
- W4 THE STEPPED SHAFT: WS3 segment stacking, phi total 0.0321847 rad
  = 1.8440455 deg, tau per segment 63.6620 / 18.8628.
- W5 THE T-JUMP CENSUS: the internal-torque diagram (0 / 800 across the
  gear station, jump 800 = the gear's own torque).
- W6 THE YIELD MARGIN: FOS 2.2672492 on WS1, 6.1404666 on WS2, against
  tau_y 144.3376 (the ch.3 multiaxial bridge carried).
- Figure plan (6 body + 2 solution; family somK, palette c401, font
  f401 — stems disjoint from somA..somJ): F1 the witness shaft + the
  tau ladder across the radius; F2 the geometry law (plane sections,
  gamma ladder); F3 hollow vs solid cross-sections + the honest-trade
  bars; F4 the stepped shaft + phi stacking; F5 the T-diagram with the
  gear jump; F6 the yield-margin map (tau ladder vs the tau_y line).
  S1: E1's d 50 variant ladder; S2: E5's area-ratio bars.
- Exercises (13): L1 x3, L2 x3, L3 x2, L4 x2, L5 x2, L6 x1. Pinned
  variants: E1 d 50, T 1200 N·m, L 2 m: J 613592.3152, tau_max
  48.8924, phi 0.0508479 rad; E2 the rho 10 ladder read 31.8310;
  E3 J of d 20 = 15707.9633; E4 hollow outer 50 inner 30, T 600:
  J 534070.7511, tau_max 28.0863; E5 the WS2 trade table re-read
  (0.5556/0.8025/1.2462); E6 gamma at mid-radius 4.1379e-4; E7 (L3)
  WS3's phi total 1.8440455 deg; E8 (L3) G = E/(2(1+nu)) = 76923.0769
  re-derived; E9 (L4) the FOS read 2.2672492 + the von-Mises honesty;
  E10 (L4) design probe tau_allow 60 at T 800: d_min 40.7977566;
  E11 (L5) the assumptions essay (small strain, linear elastic,
  circular, plane sections — and what breaks each); E12 (L5) the
  hollow-vs-solid essay on WS2's numbers; E13 (L6) the derivation
  essay (earn tau = T·rho/J from the three steps, verify 63.6620).

## Seat 4.2 — som402 'Angle of Twist and Power Transmission'
id 'som-angle-of-twist-power-transmission', number '4.2', export
lessonSom402. Quiz key [3,2,0,4,3]. Exercise census 3/3/2/2/2/1.
prerequisites: ['som-torsion-formula-earned'].
sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som',
'mit-2001-multiaxial-stress'].

Witnesses:
- W1 THE POWER LAW: P = T·omega; 10 kW at 600 rpm -> omega
  62.8318531 rad/s -> T 159.1549 N·m.
- W2 THE SAME-TORQUE PAIR: 15 kW at 900 rpm -> omega 94.2477796 ->
  T 159.1549 — torque prices the RATIO P/omega, not either alone.
- W3 THE STRESS-GOVERNED LADDER: tau_allow 40 at T 159.1549:
  d_stress 27.2631950 mm.
- W4 THE TWIST-GOVERNED BRANCH: phi_allow 2 deg over L 1000:
  J_min 59272.8924 -> d_twist 27.8749474 — TWIST GOVERNS (27.87 >
  27.26); both limits checked, the larger diameter wins.
- W5 THE MULTI-SEGMENT TWIST: gear A +500, gear B +700, wall C;
  internal AB 500 / BC 1200 N·m, d 40: phi AB 0.0129310 + BC
  0.0248273 = 0.0377583 rad = 2.1634606 deg; the jump at B is 700.
- W6 THE DIAMETER SENSITIVITY: same T through d 40 vs d 50 (L 1.5 m):
  phi d40 0.0620681 vs d50 0.0254239 — ratio 0.4096 (J ratio 2.4414;
  phi ∝ 1/J ∝ 1/d^4 — the fourth-power wall).
- Figure plan (6 body + 2 solution; family somL, c402, f402): F1 the
  motor-gear-load line + T-diagram; F2 the P/omega map (the same-T
  pairs); F3 the stress-governed ladder; F4 the twist-governed branch
  (both limits, larger d wins); F5 the multi-segment phi stacking;
  F6 the 1/d^4 sensitivity curve. S1: E3's power variant; S2: E9's
  stress-governs variant ladder.
- Exercises (13, same census). Pinned variants: E1 omega of 1200 rpm
  125.6637061, T of 20 kW = 159.1549 (the third same-T twin); E2
  7.5 kW at 500 rpm: omega 52.3598776, T 143.2394; E3 WS1's phi in
  degrees 3.5563735; E4 tau_allow 30: d 30.0070288; E5 the J_min read
  59272.8924; E6 the phi ratio 0.4096; E7 (L3) W5's total 2.1634606
  deg; E8 (L3) the P = T·omega line (2x omega -> 2x P at same T:
  20 kW); E9 (L4) T 300/tau 45/twist 3 deg/L 800: d_stress 32.3812008
  GOVERNS over 27.9118755; E10 (L4) the T-diagram read of W5 (jump
  700 = gear B's torque); E11 (L5) the degree/radian honesty essay
  (1 deg = 0.0174533 rad; phi formulas eat radians); E12 (L5) the
  gear-station essay (why torque diagrams jump at gears); E13 (L6)
  the full design synthesis (power line -> T -> both limits ->
  governing d 27.8749 -> round UP to 28 -> re-checks tau 36.9246296,
  phi 1.9645093 deg — both inside).

## Seat 4.3 — som403 'Indeterminate Shafts and Design'
id 'som-indeterminate-shafts-design', number '4.3', export lessonSom403.
Quiz key [4,1,3,4,3]. Exercise census 3/3/2/2/2/1.
prerequisites: ['som-angle-of-twist-power-transmission'].
sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som',
'mit-2001-multiaxial-stress'].

Witnesses:
- W1 THE TWO-WALL SHAFT (the central witness): both ends fixed, T0
  800 N·m applied at junction B; steel AB d 40 L 400 + steel BC d 40
  L 600. Equilibrium T_A + T_C = T0; compatibility phi_AB = phi_BC
  -> T_A·L_A = T_C·L_B: T_A 480 N·m (the SHORT/STIFF side takes
  more), T_C 320; phi 0.0099313 rad = 0.5690198 deg (both segments);
  tau AB 38.1972, tau BC 25.4648 MPa.
- W2 THE MIXED-DIAMETER TWO-WALL: AB d 40 L 400 + BC d 50 L 600:
  flexibilities f_AB 2.0689e-8, f_BC 1.2712e-8 rad/(N·mm) -> T_A
  304.4598612, T_C 495.5401388 N·m; phi 0.0062979 rad; tau AB
  24.2281459, tau BC 20.1901216.
- W3 THE PARALLEL GEAR PAIR: shaft1 d 40 L 500 + shaft2 d 60 L 500
  between rigid gears, total T 1000 N·m: shares by J (same L, G):
  T1 164.9484536, T2 835.0515464; common phi 0.0042660 rad; fractions
  0.1649485 / 0.8350515.
- W4 THE STIFFNESS LAW: k_i = G·J_i/L_i; T_i = T·k_i/Sum k — the
  torsion twin of ch.3's stiffness fractions: k1 38665755.7, k2
  195745388.4 N·mm/rad, ratio 0.1975309.
- W5 RELEASE-AND-SUPERPOSE on W1: release wall C -> free twist at
  the junction 0.0165472 rad; the closing torque X = 320 N·m = T_C
  (the same road ch.3's W6 walked — the book's rhyme).
- W6 THE DESIGN CONSOLIDATION: the four-line transmission-shaft
  checklist (torque from power; stress limit; twist limit; margin
  on both) verified on the power register: d_stress 27.2631950,
  d_twist 27.8749474 GOVERNS, round UP to 28 standard: tau 36.9246296
  (margin 0.9231157), phi 1.9645093 deg (margin 0.9822547) — both
  inside, the design honestly closed.
- Figure plan (6 body + 2 solution; family somM, c403, f403): F1 the
  two-wall shaft + the T-diagram (480/320); F2 the mixed two-wall
  flexibility map; F3 the parallel gear pair + share bars (16.5% /
  83.5%); F4 the stiffness-fraction map (k = GJ/L); F5 the release-
  and-superpose picture; F6 the four-line design checklist flow.
  S1: E1's both-steel variant T-ladder; S2: E4's parallel share
  variant (117.6 / 1882.4 N·m).
- Exercises (13, same census). Pinned variants: E1 two-wall both-steel
  d 40, L_A 300, L_B 500, T0 400: T_A 250, T_C 150, tau 19.8944 /
  11.9366, phi 0.0038793 rad; E2 W1's split read (480/320); E3 W1's
  phi 0.5690198 deg; E4 parallel d 40 + d 80, L 400, T 2000: J80
  4021238.5966, T1 117.6470588, T2 1882.3529412, phi 0.0024341344;
  E5 W3's fractions 16.4948/83.5052 %; E6 W2's split 304.46/495.54;
  E7 (L3) release-and-superpose re-derivation of W1 (X 320); E8 (L3)
  the degree-of-redundancy census (two-wall 1 deg, parallel pair
  1 deg, three-wall 2 deg); E9 (L4) design variant T 500/tau 50/
  twist 4 deg/L 1200: d_stress 37.0672218 GOVERNS over d_twist
  32.6617415 (J_min 111726.77); E10 (L4) the FOS ladder on W1 (3.7787
  AB / 5.6681 BC vs tau_y); E11 (L5) the indeterminacy essay (why
  statics alone fails; compatibility as the second book); E12 (L5)
  the parallel-vs-series essay (stiffness adds in parallel,
  flexibilities in series — verified on W3's fractions); E13 (L6)
  the design synthesis essay (the four-line checklist verified on
  W6's numbers, margins 0.9231/0.9823).

## Seat 4.4 — som404 'The Honest Limits: Noncircular and Thin-Walled'
id 'som-honest-limits-noncircular-thin-walled', number '4.4', export
lessonSom404. Quiz key [2,2,3,4,4]. Exercise census 3/3/2/2/2/1.
prerequisites: ['som-indeterminate-shafts-design'].
sources: ['beer-mechanics-of-materials', 'mit-2001-multiaxial-stress',
'nptel-iitkgp-som'].

Witnesses:
- W0 THE HONESTY FRAME: the torsion formula's four assumptions and
  where they crack (noncircular -> plane sections break and sections
  WARP; thin walls -> the linear ladder compresses to a constant
  shear flow).
- W1 THE SQUARE SHAFT: a 40, L 1000, T 600 N·m: tau_max approx
  T/(c1·a·b^2) = 600000/(0.208·40·1600) = 45.0721154 MPa (the
  4.8077·T/a^3 road gives 45.0721875 — same read, quoted approx);
  phi approx 0.0216090426 rad = 1.2381069 deg; J-equivalent c2·a^4 =
  360960 vs the solid circular same-a 251327.4123; tau_max rides the
  MIDDLE of the sides; CORNERS CARRY ZERO SHEAR (warping lesson).
- W2 THE RECTANGLE PRICING: a 60 x b 30 (a/b 2), T 600 N·m: tau_max
  approx 45.1671183 MPa (c1 0.246); phi approx 0.0210243 rad (c2
  0.229) — the chart-read census quoted with approx signs.
- W3 THE THIN-WALLED BOX (Bredt-Batho): outer 60x60, t 4, T 2 kN·m,
  L 800: mean side 52, A_m 2704 mm^2, perimeter 208; q = T/(2·A_m)
  = 369.8225 N/mm; tau = q/t = 92.4556 MPa; phi = T·L·s/(4·A_m^2·t·G)
  = 0.0369822485 rad = 2.1189268 deg (J-equivalent 4A_m^2·t/s =
  562432 — quoted as the honesty cross-check).
- W4 THE THIN CIRCULAR TUBE: mean diameter 100 (r_m 50), t 3, T
  2 kN·m, L 800: A_m 7853.9816, q 127.3240 N/mm, tau 42.4413 MPa —
  and J_thin = 2·pi·r_m^3·t = 2356194.4902 gives tau = T·r_m/J =
  42.4413 EXACTLY (Bredt = the exact thin-limit identity for the
  circle); phi roads agree 0.0088276 rad.
- W5 THE CONCENTRATION PASSES (chart reads, approx): the d 40
  witness side tau_nominal 63.6620; stepped fillet K 1.35 -> 85.9437
  MPa (FOS 1.6794439); keyed K 1.70 -> 108.2254 MPa — the ch.3 K
  honesty carried into shafts.
- W6 THE WEIGHT-SAVING FINALE at T 2 kN·m: the thin tube's wall area
  942.4778 mm^2 = 0.75 of the solid d 40's 1256.6371; the solid d 40
  would run tau 159.1549 — OVER tau_y 144.3376, it FAILS; the tube
  runs 42.4413 with FOS 3.4008738. Three shafts, same torque, three
  honest answers (the E13 synthesis table: solid d 40 159.1549 FAIL,
  tube 42.4413 PASS, box 60x60x4 92.4556 PASS with wall area 896).
- Figure plan (6 body + 2 solution; family somN, c404, f404): F1 the
  square shaft + tau-max-on-sides/corners-zero map; F2 the rectangle
  c1/c2 chart-read census; F3 the box section + the shear-flow loop;
  F4 the thin circular tube (Bredt = exact limit identity); F5 the
  fillet/keyway concentration reads; F6 the weight-vs-strength finale
  bars. S1: E4's box variant; S2: E7's rectangle variant.
- Exercises (13, same census). Pinned variants: E1 square a 30, T
  300 N·m: tau approx 53.4189 MPa, phi approx 0.0341476228 rad; E2
  the corner-zero read; E3 A_m of the W3 box 2704; E4 box outer
  80x80 t 5, T 4 kN·m: mean side 70, A_m 4900, q 408.1633, tau
  81.6327, phi 0.0242565598 rad; E5 the q = tau·t identity on W3
  (369.8225 = 92.4556·4); E6 thin tube r_m 40 t 2.5, T 1 kN·m:
  A_m 5026.5482, q 99.4718, tau 39.7887 both roads (J thin
  1005309.6491); E7 (L3) rectangle a 40 x b 20: tau approx
  152.4390 MPa, phi approx 0.1064410480 rad; E8 (L3) the fillet
  ladder 63.6620 -> 85.9437 approx; E9 (L4) the identity proof on
  W4 (42.4413 both roads); E10 (L4) the wall design probe: choose t
  for the W3 box to hold tau_allow 60 at T 2 kN·m: (60-t)^2·t =
  16666.6667 -> t 5.6401762 mm (A_m 2954.9904, tau check 60.0);
  E11 (L5) the warping essay; E12 (L5) the honesty essay (chart
  reads carry approx; the assumption census); E13 (L6) the synthesis
  table (three shafts at T 2 kN·m — solid FAIL 159.1549, tube PASS
  42.4413, box PASS 92.4556; the material-area column decides).

## Assembly + gates (the RUN 21-24 recipe, exact)
- Parts banked as docs/research/sm-ch04-wip/part-som40{1,2,3,4}.ts,
  staged s1-s3 saves per seat; assemble_sm4.py (the assemble_sm2.py
  pattern) -> ch-04.ts (byte-pass-through, WIP import strip, seat
  banners, chapter4 export on the registry's own summary), book.ts
  chapter4 swap (import + slot 4, chapter status complete,
  plannedLessons folded to [], STATUS refreshed to the 4/9 census,
  lessons seated 4.1 -> 4.2 -> 4.3 -> 4.4).
- scripts/verify-sm-ch04.ts on the verify-sm-ch02.ts pattern: the pin
  engine subprocess, per-seat censuses + key seating ([4,3,4,0,4]/
  [3,2,0,4,3]/[4,1,3,4,3]/[2,2,3,4,4]), disjointness vs the live
  all-books census + the banked som keys (10 + 4), figure floors
  6+2, word floors 6,000, prereq resolution against ALL live ids, id
  uniqueness, the caret law, the DLD palette census, assembly
  integration census.
- Scoped tsc (tsconfig.sm-ch04.json on the sm-ch03 pattern); scoped
  eslint on the lane's files; lib:pack (THE PACK LAW); build (kill
  the renamed next-server zombie BEFORE build — the 137 wall);
  prod-standalone routes 200; e2e-sm4.sh per lesson (the e2e-sm2.sh
  pattern, keys above); the amendment-16 SVG audit to 0.
- Ledger close: WORKLOG run-25 block (root + project), PROGRESS
  engRun25, DETAILED_LOG run-25 block, SOURCE_LOG eng-sm-ch04-ground
  + consumption note, WORK_INVENTORY regenerated, pointer -> ENG
  RUN 26 (ch.5 'Shear Force and Bending Moment Diagrams' whole-
  chapter swarm per the registry), commit + one-time-URL push +
  ls-remote verify. No token anywhere.
- SWARM DISCIPLINE: the wave -> solo-relaunch (smaller spec, fast
  tier) -> ORCHESTRATOR-WRITES after any empty death; staged saves
  s1-s3; bank each landed seat commit+push IMMEDIATELY (the recycle
  law: every landed artifact committed+pushed before the next seat
  starts). THIS FIRE'S RECOVERY LAW: assemble_sm3.py/verify-sm-ch03.ts/
  e2e-sm3.sh were untracked (gitignored) and died with the recycled
  sandbox — the sm4 chain scripts are WHITELISTED in .gitignore and
  committed so the recipe survives.
