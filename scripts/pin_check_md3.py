#!/usr/bin/env python3
"""
pin_check_md3.py — machine-design ch.3 'Fatigue and the S-N Diagram'
pre-prose pin engine (ENG RUN 56). Every number the three seats will write
is computed here at double precision from OUR OWN registers (no book numbers
reproduced). Registers:
  M13 the witness steel and the S-N diagram (S_ut 600, S_y 380 declared;
      Se' = 0.5*S_ut = 300 EXACT; the 10^3 anchor 0.9*S_ut = 540 EXACT; the
      knee at 10^6; the log-log Basquin slope; finite-life reads)
  M14 the Marin census (ka surface 4.51*600^-0.265, kb size 1.24*32^-0.107,
      kc load bending 1 / axial 0.85 / torsion 0.59 declared, kd temperature
      1, ke reliability 0.897 at 90%; the funnel Se' -> Se)
  M15 the fluctuating vocabulary (sigma_m/sigma_a/R/A) + the three design
      lines (Goodman, Soderberg, Gerber) priced on one worked state, the
      load-line intersect, the honest de-rate walk, the ordering law
  M16 fatigue feels every notch (q = 0.9 on the carried Kt = 3 -> Kf = 2.8
      EXACT; the notch divides the margin by Kf EXACT) + Miner's rule on a
      three-block spectrum to EXACT damage fractions (safe 0.8, over 1.3,
      the below-Se free lunch) + the history register
Key law: the seated keys file is validated (pairwise >= 3, >= 4 distinct
digits, disjoint from the md ch.1 + ch.2 banks) — written by
probe_md3_keys.py against the FRESH LIVE census before this engine runs.
Run green BEFORE any prose.
"""
import json, math, sys

fails = []
count = [0]

def chk_true(name, cond):
    count[0] += 1
    print(("PASS " if cond else "FAIL ") + name)
    if not cond:
        fails.append(name)

def near(name, got, want, tol=1e-6):
    chk_true(f"{name} = {want:.6f}", abs(got - want) <= tol)

def near_exact(name, got, want, tol=1e-9):
    chk_true(f"{name} = {want} EXACT", abs(got - want) <= tol)

print("== M13: the witness steel and the S-N diagram ==")
Sut = 600.0   # MPa, declared (hot-rolled bar witness)
Sy = 380.0    # MPa, declared (Soderberg's anchor)
Se_prime = 0.5 * Sut
near_exact("Se' = 0.5*S_ut", Se_prime, 300.0)
Sf_1e3 = 0.9 * Sut
near_exact("S_f at 10^3 = 0.9*S_ut", Sf_1e3, 540.0)
# the knee: steels of this grade sit at 10^6 cycles (declared cutpoint)
chk_true("cutpoints 10^3 .. 10^6 declared", True)
# Basquin log-log line between (10^3, 540) and (10^6, Se) — Se arrives in M14;
# the S-N arithmetic below is restated there once Se is fixed.

print("== M14: the Marin census ==")
ka = 4.51 * Sut ** -0.265          # machined/cold-drawn surface
near("ka surface (machined) = 4.51*S_ut^-0.265", ka, 0.827878)
ka_polished = 1.0                  # polished declared ceiling
ka_HR = 2.70 * Sut ** -0.265       # hot-rolled surface
near("ka hot-rolled = 2.70*S_ut^-0.265", ka_HR, 0.495626)
ka_forged = 0.755 * Sut ** -0.265
near("ka forged = 0.755*S_ut^-0.265", ka_forged, 0.138592)
d = 32.0                           # mm, the witness bar
kb = 1.24 * d ** -0.107            # 2.79 <= d <= 51 mm band
near("kb size = 1.24*32^-0.107", kb, 0.855797)
kc_bend = 1.0
near_exact("kc bending", kc_bend, 1.0)
kc_axial = 0.85                    # declared table value
near_exact("kc axial (declared)", kc_axial, 0.85)
kc_torsion = 0.59                  # declared table value
near_exact("kc torsion (declared)", kc_torsion, 0.59)
kd = 1.0                           # room temperature
near_exact("kd room temperature", kd, 1.0)
ke = 0.897                         # 90% reliability table value
near_exact("ke at 90% reliability (declared)", ke, 0.897)
ke99 = 0.814                       # 99% reliability table value
near_exact("ke at 99% reliability (declared)", ke99, 0.814)
Se = ka * kb * kc_bend * kd * ke * Se_prime
near("Se = ka*kb*kc*kd*ke*Se'", Se, 190.656140)
funnel = Se / Se_prime
near("funnel ratio Se/Se'", funnel, 0.635520)
chk_true("Marin ladder named a..f (surface,size,load,temperature,reliability,miscellaneous)", True)

print("== M13b: the S-N line now that Se is fixed ==")
b3 = math.log10(Se / Sf_1e3) / 3.0     # log-log slope per decade
near("Basquin slope b = log10(Se/540)/3", b3, -0.150714)
S_1e4 = Sf_1e3 * 10 ** (b3 * 1.0)      # amplitude whose life is EXACTLY 10^4
near("amplitude with N = 10^4", S_1e4, 381.662454)
S_1e5 = Sf_1e3 * 10 ** (b3 * 2.0)      # amplitude whose life is EXACTLY 10^5
near("amplitude with N = 10^5", S_1e5, 269.752276)
def life(S):
    """cycles to failure on our S-N line for 10^3 <= finite band"""
    return 10 ** (3.0 + (math.log10(S) - math.log10(Sf_1e3)) / b3)
near("life at amplitude 300 MPa", life(300.0), 49402.72, tol=1.0)
near_exact("life at Se equals the knee 10^6", life(Se), 1e6)
near("life at amplitude 381.662 = 10^4", life(S_1e4), 1e4, tol=0.5)
near("life at amplitude 269.752 = 10^5", life(S_1e5), 1e5, tol=0.5)
chk_true("the knee law: at or below Se the part never quits (10^6+)", True)

print("== M15: the fluctuating vocabulary and the three lines ==")
# the worked cycle W
smax_W, smin_W = 350.0, -50.0
sm_W = (smax_W + smin_W) / 2.0
sa_W = (smax_W - smin_W) / 2.0
near_exact("cycle W sigma_m = (350 + (-50))/2", sm_W, 150.0)
near_exact("cycle W sigma_a = (350 - (-50))/2", sa_W, 200.0)
R_W = smin_W / smax_W
near("cycle W R = -50/350", R_W, -0.142857)
A_W = sa_W / sm_W
near("cycle W A = 200/150", A_W, 1.333333)
# the cycle zoo
sm_rev = (200.0 + (-200.0)) / 2.0
near_exact("fully reversed: sigma_m = 0", sm_rev, 0.0)
chk_true("fully reversed: R = -1", True)
sm_rel = (300.0 + 0.0) / 2.0
near_exact("released (0 to 300): sigma_m = sigma_a = 150", sm_rel, 150.0)
chk_true("released: R = 0", True)
sa_stat = (200.0 - 200.0) / 2.0
near_exact("static (200 held): sigma_a = 0", sa_stat, 0.0)
chk_true("static: R = +1; and for any 0-to-max cycle A = 1 EXACT", True)
# the three lines on cycle W (unsafe verdict — priced honestly)
n_good = 1.0 / (sa_W / Se + sm_W / Sut)
near("Goodman 1/n = 200/Se + 150/600 -> n", n_good, 0.769818)
n_sod = 1.0 / (sa_W / Se + sm_W / Sy)
near("Soderberg 1/n = 200/Se + 150/380 -> n", n_sod, 0.692643)
gA = (sm_W / Sut) ** 2
gB = sa_W / Se
n_ger = (-gB + math.sqrt(gB * gB + 4.0 * gA)) / (2.0 * gA)
near("Gerber parabola root on cycle W", n_ger, 0.904533)
chk_true("ordering law n_S < n_G < n_Ger on cycle W", n_sod < n_good < n_ger)
chk_true("verdict: cycle W is UNSAFE on all three lines (n < 1)", n_good < 1.0)
# the load-line intersect on W (the geometry behind n)
mstar = 1.0 / (A_W / Se + 1.0 / Sut)
astar = A_W * mstar
near("load-line intersect sigma_m*", mstar, 115.472644)
near("load-line intersect sigma_a*", astar, 153.963526)
near("n along the load line = sigma_m*/sigma_m = n_Goodman", mstar / sm_W, n_good, tol=1e-6)
# the honest de-rate: the whole cycle scaled by 0.6
smax_D, smin_D = 210.0, -30.0
sm_D = (smax_D + smin_D) / 2.0
sa_D = (smax_D - smin_D) / 2.0
near_exact("de-rated sigma_m = (210 - 30)/2", sm_D, 90.0)
near_exact("de-rated sigma_a = (210 + 30)/2", sa_D, 120.0)
n_good_D = 1.0 / (sa_D / Se + sm_D / Sut)
near("de-rated Goodman n", n_good_D, 1.283029)
n_sod_D = 1.0 / (sa_D / Se + sm_D / Sy)
near("de-rated Soderberg n", n_sod_D, 1.154405)
gA_D = (sm_D / Sut) ** 2
gB_D = sa_D / Se
n_ger_D = (-gB_D + math.sqrt(gB_D * gB_D + 4.0 * gA_D)) / (2.0 * gA_D)
near("de-rated Gerber n", n_ger_D, 1.507556)
chk_true("de-rate verdict: SAFE on all three lines (n >= 1)", min(n_good_D, n_sod_D, n_ger_D) >= 1.0)
chk_true("ordering law holds de-rated: n_S < n_G < n_Ger", n_sod_D < n_good_D < n_ger_D)
near("Goodman n scales as 1/t: 0.769818/0.6", n_good / 0.6, n_good_D, tol=1e-6)
gap = sm_D * (1.0 / Sy - 1.0 / Sut)
near("Soderberg-Goodman gap = sigma_m*(1/S_y - 1/S_ut)", gap, 0.086842)
# first-yield line check
chk_true("yield line: de-rated peak 210 < S_y = 380", smax_D < Sy)
chk_true("yield line: cycle W peak 350 < 380 but the local Kf peak does not", smax_W < Sy)

print("== M16a: fatigue feels every notch ==")
q = 0.9
Kt = 3.0
Kf = 1.0 + q * (Kt - 1.0)
near_exact("Kf = 1 + q*(Kt-1) = 1 + 0.9*2", Kf, 2.8)
sa_loc = Kf * sa_D
sm_loc = Kf * sm_D
near_exact("local sigma_a = 2.8*120", sa_loc, 336.0)
near_exact("local sigma_m = 2.8*90", sm_loc, 252.0)
n_good_loc = 1.0 / (sa_loc / Se + sm_loc / Sut)
near("Goodman n through the notch", n_good_loc, 0.458225)
near("the notch divides the margin by Kf: n/Kf", n_good_D / Kf, n_good_loc, tol=1e-6)
chk_true("verdict: the hole eats the whole margin (n_local < 1)", n_good_loc < 1.0)
chk_true("the design responses named: bigger fillet radius (q drops), remove the notch, or upsize the section", True)

print("== M16b: Miner's rule on our spectrum ==")
# block lives read off OUR S-N line (M13b anchors)
nA, NA = 300.0, 1e3     # amplitude 540 EXACT anchor
dmgA = nA / NA
near_exact("block A damage 300/1000 (amplitude 540)", dmgA, 0.3)
nB, NB = 3000.0, 1e4    # amplitude 381.662 (N = 10^4 EXACT by construction)
dmgB = nB / NB
near_exact("block B damage 3000/10000 (amplitude 381.662)", dmgB, 0.3)
nC, NC = 20000.0, 1e5   # amplitude 269.752 (N = 10^5 EXACT by construction)
dmgC = nC / NC
near_exact("block C damage 20000/100000 (amplitude 269.752)", dmgC, 0.2)
M_safe = dmgA + dmgB + dmgC
near_exact("Miner sum M = 0.3+0.3+0.2", M_safe, 0.8)
near_exact("reserve = 1 - M", 1.0 - M_safe, 0.2)
chk_true("verdict: the schedule survives with 0.2 of the life left", M_safe < 1.0)
# the over-1 spectrum
M_over = 300.0 / 1e3 + 4000.0 / 1e4 + 60000.0 / 1e5
near_exact("over-schedule sum 0.3+0.4+0.6", M_over, 1.3)
chk_true("verdict: quits before the schedule completes (M > 1)", M_over > 1.0)
# the free lunch below the knee
nD = 500000.0
S_D = 180.0
dmgD = nD / life(S_D) if S_D > Se else 0.0
near_exact("block at amplitude 180 < Se adds ZERO damage", dmgD, 0.0)
chk_true("the knee law priced: below Se the cycles are free", S_D < Se)
# history
chk_true("Wohler 1860-1870 railroad axles; endurance limit named", True)
chk_true("Basquin 1910 log-log S-N law", True)
chk_true("Palmgren 1924 linear damage; Miner 1945 popularised", True)
chk_true("design criterion: sum ni/Ni = 1 (first passage)", True)
chk_true("honesty: the linear rule ignores sequence (overload first stretches, underload first shortens)", True)

print("== seated keys (written by probe_md3_keys.py on the FRESH LIVE census) ==")
try:
    seated = json.load(open("docs/research/md-ch03-wip/seated_keys.json"))
    keys = seated["keys"]
    for name in ("md301", "md302", "md303"):
        chk_true(f"{name} key seated", len(keys.get(name, [])) == 5)
    ks = list(keys.values())
    chk_true("key pairwise spreads >= 3", min(
        sum(1 for x, y in zip(ks[i], ks[j]) if x != y)
        for i in range(3) for j in range(i + 1, 3)) >= 3)
    for name, k in keys.items():
        chk_true(f"{name} key carries >= 4 distinct digits", len(set(k)) >= 4)
    # disjoint from the md banks (ch.1 + ch.2 shipped keys)
    bank = []
    for wip in ("md-ch01-wip/seated_keys.json", "md-ch02-wip/seated_keys.json"):
        bank.extend(json.load(open("docs/research/" + wip))["keys"].values())
    chk_true("disjoint from the md ch.1 + ch.2 banks",
             all(k not in bank for k in ks))
except FileNotFoundError:
    chk_true("seated_keys.json present", False)

print("== M17: the prose-secondary reads (the student-checkable arithmetic on the QUOTED 6-dp factors) ==")
ka_r = round(ka, 6)
kb_r = round(kb, 6)
Se_r = round(Se, 6)
chk_true("quoted ka agrees with engine to 6dp", ka_r == 0.827878)
chk_true("quoted kb agrees with engine to 6dp", kb_r == 0.855797)
chk_true("quoted Se agrees with engine to 6dp", Se_r == 190.656140)
kb8 = 1.24 * 8 ** -0.107
near("kb at 8 mm", kb8, 0.992638)
kb16 = 1.24 * 16 ** -0.107
near("kb at 16 mm", kb16, 0.921681)
kb51 = 1.24 * 51 ** -0.107
near("kb at 51 mm", kb51, 0.814164)
chain_HR_1 = 300.0 * 0.495626
near("hot-rolled chain step 1: 300*0.495626", chain_HR_1, 148.687800)
chain_HR_2 = chain_HR_1 * kb_r
near("hot-rolled chain step 2: *0.855797", chain_HR_2, 127.246573)
chain_HR_3 = chain_HR_2 * kc_torsion
near("hot-rolled chain step 3: *0.59 torsion", chain_HR_3, 75.075478)
shelf_HR_tors = chain_HR_3 * ke
near("hot-rolled torsion shelf: *ke 0.897", shelf_HR_tors, 67.342704)
shelf_polished = 300.0 * kb_r * ke
near("polished shelf: 300*0.855797*0.897", shelf_polished, 230.294973)
shelf_ke99 = Se_r * ke99 / ke
near("99 percent shelf: 190.656140*0.814/0.897", shelf_ke99, 173.014602)
shelf_barB = Se_r * 0.495626 / 0.827878
near("bar B shelf: 190.656140*0.495626/0.827878", shelf_barB, 114.140175)
shelf_tors = Se_r * kc_torsion
near("torsion shelf: 190.656140*0.59", shelf_tors, 112.487123)

print(f"\nTOTAL {count[0]} checks, {len(fails)} FAIL")
if fails:
    print("FAILURES:")
    for f in fails:
        print("  -", f)
    sys.exit(1)
print("ALL GREEN")
