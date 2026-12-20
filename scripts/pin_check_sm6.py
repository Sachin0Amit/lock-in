#!/usr/bin/env python3
"""pin_check_sm6.py — ENG RUN 28 verify-first engine for strength-of-materials
ch.6 'Bending Stresses in Beams' (the shelf's SECOND book, SIXTH chapter;
four planned lessons, no unit-review line in the registry):
  6.1 'The Flexure Formula Earned'        (som601)
  6.2 'Section Modulus and Beam Design'   (som602)
  6.3 'Shearing Stresses and Shear Flow'  (som603)
  6.4 'The Shear Centre'                  (som604)
Every number the prose will quote is pinned here and computed from first
principles at double precision. Run BEFORE any prose; the chapter ships
only with this GREEN (the bank-first law).

Reference ground (SOURCE_LOG eng-sm-ch06-ground, 2026-12-20):
  - Beer, Johnston, DeWolf & Mazurek, Mechanics of Materials — ch.4 'Pure
    Bending' (4.1-4.6: the flexure derivation read LIVE in the downloaded
    book PDF pp. 229-233: strain linear in y, Hooke, integral y dA = 0 puts
    the neutral axis at the centroid, M = -integral y sigma dA gives
    sigma = -My/I) and ch.6 'Shearing Stresses in Beams and Thin-Walled
    Members' (6.2-6.9 incl. Shear Center p. 414) — the REAL-BOOK leg
    (study-never-reproduce);
  - NPTEL Strength of Materials, Prof. K. Ramesh, IIT Madras (112106319):
    lec26 'Bending 4 - Shear Stress in Beams' + lec28 'Bending 6 - Shear in
    I-Beams and Shear Centre' (PDFs downloaded live 2026-12-20) — the
    tau = VQ/(Izz t) arc and the shear-centre concept;
  - Hibbeler, Mechanics of Materials 9e/10e — ch.6 'Bending' (6.4 The
    Flexure Formula p. 289; 6.5 Unsymmetric Bending p. 306 — TOC live via
    web search 2026-12-20) — the second REAL-BOOK pole (web-confirmed);
  - GATE 2026 ME Section 2 line 'bending and shear stresses; concept of
    shear centre' (carried from the registry's research phase);
  - the library's own strength-of-materials ch.1-5 registers (E 200 GPa,
    nu 0.30, G 76923.0769 MPa, sigma_y 250 MPa, tau_y 144.3376 MPa) and
    the carried ch.5 specimen register (WS1: simply supported L 6 m,
    P 12 kN at midspan, R_A = R_B = 6 kN, M_max 18 = P L/4 — quoted as
    the CARRIED witness this chapter evolves);
  - engineering-mechanics' rigid-body statics engine (reactions, equilibrium).

Study-never-reproduce: every roster, figure, quiz item and exercise below
is OUR OWN; the references informed and verified concepts only.

CONVENTION (fixed for the whole chapter, the one ch.5's diagrams obey):
  x runs A -> B along the beam; V(x) = sum of UPWARD forces to the LEFT of
  the cut; M(x) sag-positive; z the horizontal section axis, y measured UP
  from the section's own datum; bending stress sigma = M y / I about the z
  centroidal axis with the sag-tension side read honestly; tau = V Q/(I t),
  q = V Q/I (shear flow, N/m); E 200 GPa, nu 0.30, G 76923.0769 MPa,
  sigma_y 250 MPa throughout. ALL engine computations in SI base units
  (N, m, Pa); prose quotes the 7-decimal pinned roundings.

THE CHAPTER'S OWN WITNESSES (ours, engine-computed):
  WS1  THE FOUR-POINT PURE-BENDING WITNESS (6.1): the carried ch.5 WS1
       register (L 6 m, total load 12 kN) SPLIT into two loads of 6 kN at
       x 2 and x 4 — reactions 6/6, V +6/0/-6, M 6x rising to the CONSTANT
       plateau M 12 kN·m on [2,4] (pure bending: V = 0 there), symmetric
       fall; the carried single-load read (P 12 at midspan, M_max 18)
       quoted as the comparison register;
  WS2  THE RECTANGLE FLEXURE WITNESS (6.1): b 120 x h 200 mm, E 200 GPa:
       I 80.0e6 mm^4, c 100 mm; on the WS1 plateau M 12: sigma_max 15.0,
       ladder 0/7.5/15, epsilon_max 7.5e-5, kappa 7.5e-4 1/m, rho
       1333.3333333 m; on the carried peak M 18: sigma_max 22.5;
  WS3  THE T-BEAM NEUTRAL-AXIS WITNESS (6.1): flange 120x20 top + web
       20x120 (d 140): ybar 95 from bottom, I 8.84e6 mm^4, c_top 45,
       c_bot 95; on M 12: sigma_top 61.0859729, sigma_bot 128.9592760 —
       stress follows distance, not area;
  WS4  THE SECTION-MODULUS DESIGN WITNESS (6.2): S_rect = bh²/6 = 8.0e5
       mm^3; sigma = M/S identity 22.5 at M 18; design brief sigma_allow
       165 MPa, M 18: S_req 109090.9091 mm^3; rectangle b 80: h_req
       90.4534 mm -> seat h 92: S 112853.3333 mm^3, sigma 159.4990548
       (<= 165 OK); area 7360 vs 24000 (3.2608696x lighter);
  WS5  THE HOLLOW-VS-SOLID WITNESS (6.2): solid d 100 vs hollow D 100
       t 10 (d_i 80): areas 7853.9816/2827.4334 mm², I 4908738.5212/
       2898119.2229 mm^4, S 98174.7705/57962.3845 mm^3; at M 5 kN·m:
       sigma 50.9295818/86.2628418 MPa; S per area 12.5/20.5 mm — the
       hollow wins per kilo at 36% of the weight;
  WS6  THE TRANSFORMED-SECTION WITNESS (6.2): timber 100x160 + steel plate
       100x10 bonded below; E_t 10 GPa, E_s 200 GPa, n 20; transform to
       steel: timber 5x160 (y 10..170), plate 100x10 (y 0..10): ybar
       42.7777778 mm from bottom, I 4926111.1111 mm^4; at M 6 kN·m:
       sigma steel-unit top 154.9565806 -> timber actual 7.7478290; plate
       bottom fibre 52.1033044;
  WS7  THE ECCENTRIC-AXIAL + KERN WITNESS (6.2): 120x200 column, P 200 kN
       + M 12: sigma_P 8.3333333, +/- 15.0 -> corners +23.3333333 /
       -6.6666667 MPa; kern e_k = Z/A = 33.3333333 mm = h/6;
  WS8  THE RECTANGLE SHEAR WITNESS (6.3): the WS2 section under V 6 kN
       (the left-half shear of the carried single-load register): Q(0)
       6.0e-4 m^3, tau_max 0.3750000 MPa = 1.5V/A identity; ladder
       0/0.2812500/0.3750000/0.2812500/0; the plateau honest note: V = 0
       there, so the pure-bending stretch carries NO shear; sigma/tau
       ratio 40.0 at (M 12, V 6);
  WS9  THE I-BEAM SHEAR WITNESS (6.3): our I 200x100x12/8: I
       24869717.3333 mm^4; V 6 kN: Q_flange 1.128e-4, Q_max 1.43776e-4
       m^3; tau_web,max 4.3358756 MPa; tau junction (web side) 3.4017274;
       flange-root tau 1.1339091 (each flange carries HALF the junction
       flow: q_f = t_w tau_w/2, tau_f = q_f/t_f); the 1.0174855 factor
       over V/A_web; sigma_max 48.2514531 at M 12;
  WS10 THE BUILT-UP SHEAR-FLOW WITNESS (6.3): flanges 100x20 + web 20x160:
       I 39.36e6 mm^4; V 6 kN: Q_flange 1.8e-4 m^3, q_junction
       27.4390244 kN/m per seam; nails F 800 N: s = 29.1555556 mm ->
       seated pitch 28 mm, capacity 28.5714286 kN/m >= 27.4390 OK;
  WS11 THE CHANNEL SHEAR-CENTRE WITNESS (6.4): uniform t 8, web 200
       (centerline), flanges b 80 from the web centerline: I 18140160.0
       mm^4; V 6 kN: flange force F_f 846.7400508 N (integral road),
       couple F_f*h 169.3480102 N·m, e = F_f*h/V = 28.2246684 mm (formula
       road e = b²h²t/(4I) agrees — the identity); e < b 80 (the bound);
       e/b 0.3528084; tau web at root 2.6460627, at midheight 3.0595099;
  WS12 THE CENTROID/TWIST WITNESS (6.4): channel centroid xbar 17.7777778
       mm forward of the web centerline; A 2880 mm²; shear centre at
       28.2246684 on the side OPPOSITE the flanges (corrected 2026-12-21,
       see the WS12 block note): gap 46.0024461 mm; loading through the
       centroid torques T 276.0146768 N·m; J_open 61440.0 mm^4; theta =
       TL/(GJ) over L 2 m: 0.1168031 rad = 6.6923239 deg; the closed-tube
       Bredt comparison (tips closed into a 200 x 80 tube, A_m = h*b,
       s = 2(h+b)): J_closed 14628571.4285714 mm^4 = 238.0952381 x J_open,
       theta_closed 0.0281078 deg — the honest open-vs-closed story;
  WS13 THE UNSYMMETRIC-BENDING WITNESS (6.4): the WS2 rectangle bent by
       M_z 12 kN·m with the load plane tilted 15 deg: M_y 3.2153903,
       I_y 2.88e-5 m^4; corner sigma 21.6987298 MPa (15.0 + 6.6987298);
       the NA rotation alpha = atan((I_z/I_y) tan theta) = 36.6604323 deg
       — the neutral axis rotates MORE than the load plane (2.7777778x).

THE SEAT/HELPER REGISTERS (the pointer's law): seats som601..som604, exports
lessonSom601..604, helper family stems somR/somS/somT/somU (disjoint from
somA..somQ), palettes c601..c604 (value-identical to the DLD slate), fonts
f601..f604. Quiz keys seated by probe_sm6_keys.py FREE vs the LIVE 712-key
census (dumped 2026-12-20T08:13:26Z): 6.1 [2,4,3,1,3], 6.2 [2,0,4,3,4],
6.3 [4,4,1,2,3], 6.4 [4,2,3,3,0] — pairwise spreads 4/3/4/5/4/4, min spread
vs the 17-key som bank 3 (the achievable optimum: 17 keys x 821 keys/ball
> 3125 covers the space at radius 3 — the >= 4-vs-bank law is now
unsatisfiable, recorded honestly; zero LIVE collisions, >= 4 distinct
digits per key).

Run: python3 scripts/pin_check_sm6.py   (prints one PIN line per number +
the ALL GREEN count; any violated pin exits nonzero).
"""
from math import pi, sqrt, tan, radians, degrees, atan

ok_count = 0
fail_count = 0

def pin(name, value, expect=None, unit=''):
    """Print one pinned value; if expect is given, compare at the 7-decimal
    pinned rounding with a 1.5e-7 relative tolerance."""
    global ok_count, fail_count
    if expect is not None:
        good = abs(value - expect) <= 1.5e-7 * max(1.0, abs(expect))
    else:
        good = True
    if good:
        ok_count += 1
    else:
        fail_count += 1
        print(f'FAIL {name}: got {value!r} expected {expect!r}')
    print(f'PIN {name} = {value!r} {unit}'.rstrip())

def check(name, cond, detail=''):
    global ok_count, fail_count
    if cond:
        ok_count += 1
    else:
        fail_count += 1
        print(f'FAIL {name} {detail}')

def fmt(v, nd=7):
    return f'{v:.{nd}f}'


# ==================== WS1 — the four-point pure-bending witness (6.1) ====================
L = 6.0                 # m, the carried span
P_tot = 12.0            # kN, the carried total load, now split
Pa = 6.0                # kN each point load
a = 2.0                 # m, load offsets from the supports
R_A = (Pa * (L - a) + Pa * a) / L   # by moments about B (symmetry check)
check('WS1 R_A symmetry road', abs(R_A - Pa) < 1e-12, f'{R_A}')
pin('WS1 R_A', R_A, expect=6.0, unit='kN')
pin('WS1 R_B', R_A, expect=6.0, unit='kN')
# V: +Pa on (0,2); 0 on (2,4); -Pa on (4,6)
V_left, V_mid, V_right = R_A, 0.0, -Pa
# M: R_A x on [0,2]; R_A*2 = 12 constant on [2,4]; R_B*(6-x) on [4,6]
M_plateau = Pa * a
pin('WS1 M plateau (pure bending)', M_plateau, expect=12.0, unit='kN·m')
pin('WS1 M at x=2', R_A * a, expect=M_plateau, unit='kN·m')
pin('WS1 M at x=4 (right road R_B*(L-x))', R_A * (L - 4.0), expect=M_plateau, unit='kN·m')
pin('WS1 V midstretch', V_mid, expect=0.0, unit='kN')
M_ladder = [R_A * 1.0, R_A * 2.0, M_plateau, R_A * (L - 4.0), R_A * (L - 5.0)]
pin('WS1 M ladder x1..x5', M_ladder[0], unit='kN·m')
check('WS1 M ladder values', M_ladder == [6.0, 12.0, 12.0, 12.0, 6.0], f'{M_ladder}')
# the CARRIED single-load register (ch.5 WS1) for comparison
M_carried_peak = P_tot * L / 4.0
pin('WS1 carried M_max = P·L/4', M_carried_peak, expect=18.0, unit='kN·m')
pin('WS1 plateau/peak ratio', M_plateau / M_carried_peak, expect=12.0 / 18.0)
pin('WS1 plateau length', 2.0, expect=2.0, unit='m')
check('WS1 M = P1·a identity', abs(M_plateau - Pa * a) < 1e-12)
check('WS1 pure-bending region has V=0', V_mid == 0.0)


# ==================== WS2 — the rectangle flexure witness (6.1) ====================
b, h = 0.120, 0.200     # m
E = 200e9               # Pa (the library register)
A_rect = b * h
pin('WS2 A', A_rect, expect=0.024, unit='m²')
I_z = b * h**3 / 12.0
pin('WS2 I_z (m⁴)', I_z, expect=8.0e-5, unit='m⁴')
pin('WS2 I_z (mm⁴)', I_z * 1e12, expect=8.0e7, unit='mm⁴')
c = h / 2.0
pin('WS2 c', c, expect=0.1, unit='m')
M = M_plateau * 1e3     # 12000 N·m — SI base units from here on
sigma_max = M * c / I_z
pin('WS2 sigma_max at M 12 (MPa)', sigma_max / 1e6, expect=15.0, unit='MPa')
sigma_ladder = [sigma_max * y / c for y in (0.0, 0.05, 0.1)]
pin('WS2 sigma ladder MPa', [s / 1e6 for s in sigma_ladder])
check('WS2 ladder linear', [round(s / 1e6, 7) for s in sigma_ladder] == [0.0, 7.5, 15.0])
eps_max = sigma_max / E
pin('WS2 epsilon_max', eps_max, expect=7.5e-5, unit='—')
kappa = M / (E * I_z)
pin('WS2 kappa = M/EI (1/m)', kappa, expect=7.5e-4, unit='1/m')
pin('WS2 rho = 1/kappa (m)', 1.0 / kappa, expect=1333.3333333, unit='m')
dl = eps_max * 2.0      # gauge length 2 m at the top fibre
pin('WS2 top-fibre contraction over 2 m (mm)', dl * 1e3, expect=0.15, unit='mm')
check('WS2 NA at mid-height (centroid)', abs(c - 0.1) < 1e-15)
sigma_peak = M_carried_peak * 1e3 * c / I_z
pin('WS2 sigma_max at carried M 18 (MPa)', sigma_peak / 1e6, expect=22.5, unit='MPa')
pin('WS2 margin to yield at M 12 (MPa)', 250.0 - sigma_max / 1e6, expect=235.0, unit='MPa')


# ==================== WS3 — the T-beam neutral-axis witness (6.1) ====================
bf, tf, tw, hw = 120.0, 20.0, 20.0, 120.0   # mm (flange 120x20 on top, web 20x120 below)
Af = bf * tf
Aw = tw * hw
yf = hw + tf / 2.0     # flange centroid from bottom
yw = hw / 2.0
ybar = (Af * yf + Aw * yw) / (Af + Aw)
pin('WS3 A_f (mm²)', Af, expect=2400.0, unit='mm²')
pin('WS3 A_w (mm²)', Aw, expect=2400.0, unit='mm²')
pin('WS3 ybar from bottom (mm)', ybar, expect=95.0, unit='mm')
If = bf * tf**3 / 12.0 + Af * (yf - ybar)**2
Iw = tw * hw**3 / 12.0 + Aw * (yw - ybar)**2
I_tee = If + Iw
pin('WS3 I (mm⁴)', I_tee, expect=8.84e6, unit='mm⁴')
pin('WS3 I_f part (mm⁴)', If, expect=3.02e6, unit='mm⁴')
pin('WS3 I_w part (mm⁴)', Iw, expect=5.82e6, unit='mm⁴')
c_top = (hw + tf) - ybar
c_bot = ybar
pin('WS3 c_top (mm)', c_top, expect=45.0, unit='mm')
pin('WS3 c_bot (mm)', c_bot, expect=95.0, unit='mm')
M3 = 12.0e3            # N·m
sig_top = M3 * (c_top * 1e-3) / (I_tee * 1e-12)
sig_bot = M3 * (c_bot * 1e-3) / (I_tee * 1e-12)
pin('WS3 sigma_top (MPa)', sig_top / 1e6, expect=61.0859729, unit='MPa')
pin('WS3 sigma_bot (MPa)', sig_bot / 1e6, expect=128.9592760, unit='MPa')
check('WS3 stress follows distance', abs(sig_bot / sig_top - c_bot / c_top) < 1e-12)
check('WS3 NA pulled toward the heavy flange side', c_top < c_bot)


# ==================== WS4 — the section-modulus design witness (6.2) ====================
S_rect = I_z / c
pin('WS4 S_rect (m³)', S_rect, expect=8.0e-4, unit='m³')
pin('WS4 S_rect (mm³)', S_rect * 1e9, expect=8.0e5, unit='mm³')
check('WS4 S = bh²/6 identity', abs(S_rect - b * h**2 / 6.0) < 1e-18)
sig_via_S = M_carried_peak * 1e3 / S_rect
pin('WS4 sigma = M/S at M 18 (MPa)', sig_via_S / 1e6, expect=22.5, unit='MPa')
sigma_allow = 165e6
S_req = M_carried_peak * 1e3 / sigma_allow
pin('WS4 S_req (mm³)', S_req * 1e9, expect=109090.9090909, unit='mm³')
b2 = 0.080
h_req = sqrt(6.0 * S_req / b2)
pin('WS4 h_req for b 80 (m)', h_req, expect=0.0904534, unit='m')
h2 = 0.092
S2 = b2 * h2**2 / 6.0
pin('WS4 S at b80/h92 (mm³)', S2 * 1e9, expect=112853.3333333, unit='mm³')
sig2 = M_carried_peak * 1e3 / S2
pin('WS4 sigma at b80/h92 (MPa)', sig2 / 1e6, expect=159.4990548, unit='MPa')
check('WS4 design closes under allow', sig2 <= sigma_allow)
pin('WS4 area b80/h92 (mm²)', b2 * h2 * 1e6, expect=7360.0, unit='mm²')
pin('WS4 weight ratio vs 120x200', (b * h) / (b2 * h2), expect=3.2608696)


# ==================== WS5 — the hollow-vs-solid witness (6.2) ====================
d_solid = 0.100
A_solid = pi * d_solid**2 / 4.0
I_solid = pi * d_solid**4 / 64.0
S_solid = I_solid / (d_solid / 2.0)
pin('WS5 A solid (mm²)', A_solid * 1e6, expect=7853.9816, unit='mm²')
pin('WS5 I solid (mm⁴)', I_solid * 1e12, expect=4908738.5212341, unit='mm⁴')
pin('WS5 S solid (mm³)', S_solid * 1e9, expect=98174.7704247, unit='mm³')
D, di = 0.100, 0.080
A_hol = pi * (D**2 - di**2) / 4.0
I_hol = pi * (D**4 - di**4) / 64.0
S_hol = I_hol / (D / 2.0)
pin('WS5 A hollow (mm²)', A_hol * 1e6, expect=2827.4334, unit='mm²')
pin('WS5 I hollow (mm⁴)', I_hol * 1e12, expect=2898119.2229366, unit='mm⁴')
pin('WS5 S hollow (mm³)', S_hol * 1e9, expect=57962.3844587, unit='mm³')
M5 = 5.0e3
sig_solid = M5 / S_solid / 1e6
sig_hol = M5 / S_hol / 1e6
pin('WS5 sigma solid at M 5 (MPa)', sig_solid, expect=50.9295818, unit='MPa')
pin('WS5 sigma hollow at M 5 (MPa)', sig_hol, expect=86.2628418, unit='MPa')
pin('WS5 S per area solid (mm)', S_solid / A_solid * 1e3, expect=12.5, unit='mm')
pin('WS5 S per area hollow (mm)', S_hol / A_hol * 1e3, expect=20.5, unit='mm')
pin('WS5 weight ratio hollow/solid', A_hol / A_solid, expect=0.36)
check('WS5 hollow wins per kilo', S_hol / A_hol > S_solid / A_solid)


# ==================== WS6 — the transformed-section witness (6.2) ====================
bt, ht, bs, ts = 0.100, 0.160, 0.100, 0.010   # timber 100x160 + steel plate 100x10 below
Et, Es = 10e9, 200e9
n = Es / Et
pin('WS6 n = Es/Et', n, expect=20.0)
bt_tr = bt / n
A_tr_timber = bt_tr * ht
A_plate = bs * ts
y_tr_timber = ts + ht / 2.0
y_plate = ts / 2.0
ybar6 = (A_tr_timber * y_tr_timber + A_plate * y_plate) / (A_tr_timber + A_plate)
pin('WS6 A timber transformed (mm²)', A_tr_timber * 1e6, expect=800.0, unit='mm²')
pin('WS6 A plate (mm²)', A_plate * 1e6, expect=1000.0, unit='mm²')
pin('WS6 ybar from bottom (mm)', ybar6 * 1e3, expect=42.7777778, unit='mm')
I_timber_tr = bt_tr * ht**3 / 12.0 + A_tr_timber * (y_tr_timber - ybar6)**2
I_plate = bs * ts**3 / 12.0 + A_plate * (y_plate - ybar6)**2
I_tr = I_timber_tr + I_plate
pin('WS6 I transformed (mm⁴)', I_tr * 1e12, expect=4926111.1111111, unit='mm⁴')
c_top6 = (ts + ht) - ybar6
M6 = 6.0e3
sig_steel_unit_top = M6 * c_top6 / I_tr
pin('WS6 sigma steel-unit top (MPa)', sig_steel_unit_top / 1e6, expect=154.9565806, unit='MPa')
sig_timber_top = sig_steel_unit_top / n
pin('WS6 sigma timber actual top (MPa)', sig_timber_top / 1e6, expect=7.7478290, unit='MPa')
sig_plate_bot = M6 * ybar6 / I_tr
pin('WS6 sigma steel plate bottom (MPa)', sig_plate_bot / 1e6, expect=52.1033044, unit='MPa')


# ==================== WS7 — the eccentric-axial + kern witness (6.2) ====================
P7 = 200e3
M7 = 12.0e3
sig_P = P7 / A_rect
pin('WS7 sigma_P (MPa)', sig_P / 1e6, expect=8.3333333, unit='MPa')
sig_bend7 = M7 * c / I_z
pin('WS7 sigma_bend (MPa)', sig_bend7 / 1e6, expect=15.0, unit='MPa')
pin('WS7 corner + (MPa)', (sig_P + sig_bend7) / 1e6, expect=23.3333333, unit='MPa')
pin('WS7 corner − (MPa)', (sig_P - sig_bend7) / 1e6, expect=-6.6666667, unit='MPa')
e_k = S_rect / A_rect
pin('WS7 kern e_k (mm)', e_k * 1e3, expect=33.3333333, unit='mm')
check('WS7 kern = h/6 for the rectangle', abs(e_k - h / 6.0) < 1e-15)


# ==================== WS8 — the rectangle shear witness (6.3) ====================
V8 = 6.0e3    # N — the left-half shear of the CARRIED single-load register
Q0 = b * h**2 / 8.0
pin('WS8 Q(0) (m³)', Q0, expect=6.0e-4, unit='m³')
tau_max8 = V8 * Q0 / (I_z * b)
pin('WS8 tau_max (MPa)', tau_max8 / 1e6, expect=0.375, unit='MPa')
check('WS8 1.5V/A identity', abs(tau_max8 - 1.5 * V8 / A_rect) < 1e-9)
tau_ladder = [tau_max8 * (1.0 - (y / c)**2) for y in (-0.1, -0.05, 0.0, 0.05, 0.1)]
pin('WS8 tau ladder MPa', [t / 1e6 for t in tau_ladder])
check('WS8 ladder values', [round(t / 1e6, 6) for t in tau_ladder] == [0.0, 0.28125, 0.375, 0.28125, 0.0])
Q50 = b * (h**2 / 8.0 - 0.05**2 / 2.0)
tau50 = V8 * Q50 / (I_z * b)
pin('WS8 tau at y 50 (MPa)', tau50 / 1e6, expect=0.28125, unit='MPa')
check('WS8 the plateau carries NO shear (V=0 there)', V_mid == 0.0)
pin('WS8 sigma/tau ratio at M12-V6', sigma_max / tau_max8, expect=40.0)


# ==================== WS9 — the I-beam shear witness (6.3) ====================
H9, B9, tf9, tw9 = 0.200, 0.100, 0.012, 0.008
I9 = (B9 * H9**3 - (B9 - tw9) * (H9 - 2 * tf9)**3) / 12.0
pin('WS9 I (mm⁴)', I9 * 1e12, expect=24869717.3333333, unit='mm⁴')
hw9 = H9 - 2 * tf9          # 176
A_web9 = tw9 * hw9
Qf9 = B9 * tf9 * (H9 / 2.0 - tf9 / 2.0)
Qmax9 = Qf9 + tw9 * (hw9 / 2.0) * (hw9 / 4.0)
pin('WS9 Q_flange (m³)', Qf9, expect=1.128e-4, unit='m³')
pin('WS9 Q_max (m³)', Qmax9, expect=1.43776e-4, unit='m³')
q_junction9 = V8 * Qf9 / I9
tau_wmax = V8 * Qmax9 / (I9 * tw9)
tau_junction = tau_wmax * (Qf9 / Qmax9)
tau_f_root = (q_junction9 / 2.0) / tf9   # each flange carries HALF the junction flow
pin('WS9 tau web,max (MPa)', tau_wmax / 1e6, expect=4.3358756, unit='MPa')
pin('WS9 tau junction web side (MPa)', tau_junction / 1e6, expect=3.4017274, unit='MPa')
pin('WS9 tau flange at root (MPa)', tau_f_root / 1e6, expect=1.1339091, unit='MPa')
check('WS9 q-continuity t_f tau_f = t_w tau_w / 2',
      abs(tf9 * tau_f_root - tw9 * tau_junction / 2.0) < 1e-6)
pin('WS9 V/A_web (MPa)', (V8 / A_web9) / 1e6, expect=4.2613636, unit='MPa')
pin('WS9 tau_wmax / (V/A_web)', tau_wmax / (V8 / A_web9), expect=1.0174855)
sig9 = 12.0e3 * (H9 / 2.0) / I9
pin('WS9 sigma_max at M 12 (MPa)', sig9 / 1e6, expect=48.2514531, unit='MPa')


# ==================== WS10 — the built-up shear-flow witness (6.3) ====================
Hf, Bf, hw10, tw10 = 0.020, 0.100, 0.160, 0.020   # flanges 100x20, web 20x160, H 200
I10 = (Bf * (Hf * 2 + hw10)**3 - (Bf - tw10) * hw10**3) / 12.0
pin('WS10 I (mm⁴)', I10 * 1e12, expect=3.936e7, unit='mm⁴')
Qf10 = Bf * Hf * (hw10 / 2.0 + Hf / 2.0)
pin('WS10 Q_flange (m³)', Qf10, expect=1.8e-4, unit='m³')
q10 = V8 * Qf10 / I10
pin('WS10 q at the seam (kN/m)', q10 / 1e3, expect=27.4390244, unit='kN/m')
F_nail = 800.0
s10 = F_nail / q10
pin('WS10 nail spacing s (mm)', s10 * 1e3, expect=29.1555556, unit='mm')
s_seat = 0.028
pin('WS10 seated pitch (mm)', s_seat * 1e3, expect=28.0, unit='mm')
q_cap = F_nail / s_seat
pin('WS10 capacity at 28 mm (kN/m)', q_cap / 1e3, expect=28.5714286, unit='kN/m')
check('WS10 capacity >= demand', q_cap >= q10)


# ==================== WS11 — the channel shear-centre witness (6.4) ====================
t11, h11, b11 = 0.008, 0.200, 0.080   # uniform thickness 8; web centerline 200; flanges 80
I11 = t11 * h11**3 / 12.0 + 2.0 * (b11 * t11**3 / 12.0 + b11 * t11 * (h11 / 2.0)**2)
pin('WS11 I (mm⁴)', I11 * 1e12, expect=18140160.0, unit='mm⁴')
Ff = V8 * t11 * b11**2 * h11 / (4.0 * I11)
pin('WS11 flange force F_f (N)', Ff, expect=846.7400508, unit='N')
couple = Ff * h11
pin('WS11 flange couple (N·m)', couple, expect=169.3480102, unit='N·m')
e_sc = couple / V8
pin('WS11 e (integral road, mm)', e_sc * 1e3, expect=28.2246684, unit='mm')
e_formula = b11**2 * h11**2 * t11 / (4.0 * I11)
pin('WS11 e (formula road, mm)', e_formula * 1e3, expect=28.2246684, unit='mm')
check('WS11 the two e roads agree', abs(e_sc - e_formula) < 1e-15)
check('WS11 e < b bound', e_sc < b11)
pin('WS11 e/b', e_sc / b11, expect=0.3528084)
Qw_root = b11 * t11 * (h11 / 2.0)
tau_w11_root = V8 * Qw_root / (I11 * t11)
pin('WS11 tau web at root (MPa)', tau_w11_root / 1e6, expect=2.6460627, unit='MPa')
Qw_mid = Qw_root + t11 * (h11 / 4.0) * (h11 / 8.0)
tau_w11_mid = V8 * Qw_mid / (I11 * t11)
pin('WS11 tau web at midheight (MPa)', tau_w11_mid / 1e6, expect=3.0595099, unit='MPa')


# ==================== WS12 — the centroid/twist witness (6.4) ====================
A12 = h11 * t11 + 2.0 * b11 * t11
pin('WS12 A (mm²)', A12 * 1e6, expect=2880.0, unit='mm²')
xbar = 2.0 * (b11 * t11) * (b11 / 2.0) / A12
pin('WS12 centroid xbar (mm)', xbar * 1e3, expect=17.7777778, unit='mm')
# RUN 28 CONTINUATION CORRECTION (the 2026-12-21 01:35 IST fire, orchestrator
# pre-authoring audit): the banked WS12 carried two physics slips, caught by
# re-deriving the shear-centre geometry from first principles and fixed HERE
# at source BEFORE any 6.4 prose was written (the engine-truth class).
#   Slip 1 -- the side: continuity of flow (V up: bottom flange tip->junction,
#     web up, top flange junction->tip) makes the two one-leg flange forces
#     ANTI-PARALLEL: a couple of magnitude F_f*h. Matching the external single
#     force V (tau_z = e*V) against the internal system (V at the web line +
#     the couple) forces e on the side OPPOSITE the flanges: SC at -e from the
#     web, so the centroid-to-SC distance is xbar + e_sc, NOT e_sc - xbar
#     (the wide-flange limit b->inf converges SC-to-centroid to b, growing --
#     same-side would wrongly converge to 0; the classic T = P(e + xbar)
#     torque form confirms; cold-formed C-purlin practice agrees: the C's
#     shear centre lies OUTSIDE the section on the web's free side).
#   Slip 2 -- Bredt's formula needs the ENCLOSED centerline area, not the
#     material area: closing the tips makes a 200 x 80 tube with A_m = h*b
#     and perimeter s = 2(h+b). The banked J = 4*A_material^2*t/(2(h+2b))
#     matched no standard formula (and its self-consistent 6x ratio was not
#     physics); the honest closed tube is ~238x stiffer than the open U.
# WS11 (distances) and WS13 are re-derived sound and unchanged.
gap = xbar + e_sc
pin('WS12 SC−centroid gap (mm)', gap * 1e3, expect=46.0024461, unit='mm')
T12 = V8 * gap
pin('WS12 torque through centroid (N·m)', T12, expect=276.0146768, unit='N·m')
J12 = (h11 + 2.0 * b11) * t11**3 / 3.0
pin('WS12 J open (mm⁴)', J12 * 1e12, expect=61440.0, unit='mm⁴')
G12 = 7.69230769e10    # Pa — the library register G 76923.0769 MPa
L12 = 2.0
theta12 = T12 * L12 / (G12 * J12)
pin('WS12 theta (rad)', theta12, expect=0.1168031)
pin('WS12 theta (deg)', degrees(theta12), expect=6.6923239, unit='deg')
s_closed = 2.0 * (h11 + b11)          # the closed-tube centerline perimeter
A_enc = h11 * b11                     # the ENCLOSED centerline area (Bredt)
J_bredt = 4.0 * A_enc**2 * t11 / s_closed
pin('WS12 J closed (Bredt, mm⁴)', J_bredt * 1e12, expect=14628571.4285714, unit='mm⁴')
pin('WS12 closed/open ratio', J_bredt / J12, expect=238.0952381)
check('WS12 the closed tube is ~238x stiffer in torsion here', abs(J_bredt / J12 - 238.0952381) < 1e-6)
theta_c12 = theta12 / (J_bredt / J12)
pin('WS12 theta closed (rad)', theta_c12, expect=0.0004906)
pin('WS12 theta closed (deg)', degrees(theta_c12), expect=0.0281078, unit='deg')


# ==================== WS13 — the unsymmetric-bending witness (6.4) ====================
theta13 = radians(15.0)
Mz13 = 12.0e3
My13 = Mz13 * tan(theta13)
pin('WS13 M_y (kN·m)', My13 / 1e3, expect=3.2153903, unit='kN·m')
I_y13 = h * b**3 / 12.0
pin('WS13 I_y (m⁴)', I_y13, expect=2.88e-5, unit='m⁴')
sig_corner = Mz13 * c / I_z + My13 * (b / 2.0) / I_y13
pin('WS13 sigma corner (MPa)', sig_corner / 1e6, expect=21.6987298, unit='MPa')
pin('WS13 M_y contribution (MPa)', (My13 * (b / 2.0) / I_y13) / 1e6, expect=6.6987298, unit='MPa')
alpha13 = atan((I_z / I_y13) * tan(theta13))
pin('WS13 NA rotation alpha (deg)', degrees(alpha13), expect=36.6604323, unit='deg')
pin('WS13 I_z/I_y', I_z / I_y13, expect=2.7777778)


# ==================== the quiz-key seating ledger (probed, not computed) ====================
keys = {'som601': [2, 4, 3, 1, 3], 'som602': [2, 0, 4, 3, 4],
        'som603': [4, 4, 1, 2, 3], 'som604': [4, 2, 3, 3, 0]}
import json, itertools
for k, v in keys.items():
    check(f'{k} key 5 options', len(v) == 5 and all(0 <= d <= 4 for d in v))
    check(f'{k} key >= 4 distinct digits', len(set(v)) >= 4)
pairwise = [sum(1 for x, y in zip(p, q) if x != y) for p, q in itertools.combinations(keys.values(), 2)]
check('pairwise spreads all >= 3', min(pairwise) >= 3, f'{pairwise}')
census = json.load(open('docs/research/sm-ch06-wip/quiz_census.json'))
live = {json.dumps(r['key']) for r in census['rows']}
for k, v in keys.items():
    check(f'{k} zero collisions vs the LIVE census', json.dumps(v) not in live)

print()
print(f'pin_check_sm6: {ok_count} OK, {fail_count} FAIL')
if fail_count:
    raise SystemExit(1)
print('ALL GREEN')
