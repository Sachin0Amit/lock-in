#!/usr/bin/env python3
"""pin_check_tm4.py — ENG RUN 44 pin engine for theory-of-machines ch.4
'Cams and Followers' (3 seats, tom401..tom403). Every witness number the
chapter will carry is computed HERE from the raw register (no rounded
intermediates) at double precision and checked against the banked plan
ledger (7-decimal rounding); the lessons quote the engine, never hand
arithmetic (the bank-first law; the pin_check_tm3.py pattern). Census
families:

C1 THE RISE-LEG PRICE LEDGER (seat 4.1): the SAME 120-degree rise leg
   (stroke S=30 mm, cam speed omega=20 rad/s) priced under all four
   standard motion laws — uniform velocity, SHM, uniform acceleration-
   retardation (uarm), cycloidal — max velocity, max acceleration, the
   displacement stations every 15 degrees, and the honest comparison
   verdict (on this leg uarm's a_max is LOWER than SHM's while its v_max
   is HIGHER; cycloidal pays the highest a_max for zero end-jerk;
   uniform velocity is never used raw).
C2 THE PROGRAM'S PITCH CURVE + WORKING PROFILE (seat 4.2): the carried
   VALVE-CAM program (SHM rise 120 deg, dwell 30, uarm return 120, dwell
   90) — the pitch curve r(phi) = prime + s(phi) at every 15-degree
   station, the working-profile offset points (inward by the roller
   radius along the pitch normal), the dwell-arc-is-base-circle check,
   the tangency check (roller centre to profile point = roller radius),
   the stroke read, and the knife-edge note.
C3 PRESSURE ANGLE + CURVATURE (seat 4.3): the inline pressure angle
   census per law (tan alpha = |ds/dphi| / r — verified BOTH analytically
   and geometrically from the constructed pitch-curve normals), the
   base-circle sizing lever (the required prime radius for alpha <= 30
   deg on the uarm leg), the offset lever (e = 15 mm relieving the rise,
   honestly hurting the return), the pitch-curve radius of curvature per
   law (rho = (r^2+r'^2)^(3/2)/(r^2+2r'^2-r·r'') with ANALYTIC piecewise
   derivatives), the undercutting condition rho_pitch < r_roller, and the
   STRESSED variant (small base, big lift, short SHM leg) that actually
   undercuts, with the fix scan.
C4 the quiz-key seating read from seated_keys.json (probed FREE by
   scripts/probe_tm4_keys.py vs the FRESH LIVE census; the engine re-checks
   the seating's shape here).
Run: python3 scripts/pin_check_tm4.py
"""
import math
import json
import os

fails = []
n_checks = 0


def pin(name, got, want, tol=5e-7):
    """want carries the master-plan value (7-dec rounding); got is the
    engine's fresh double-precision read."""
    global n_checks
    n_checks += 1
    ok = abs(got - want) <= tol
    if not ok:
        fails.append(f"{name}: engine {round(got, 7)} vs plan {round(want, 7)}")
    print(f"{'PASS' if ok else 'FAIL'} {name}: {round(got, 7)}")


# ---------------- the VALVE-CAM REGISTER (ours) ----------------
# radial plate cam, uniform omega = 20 rad/s (the carried engine speed);
# central translating roller follower, roller radius rr = 15 mm;
# working-profile base circle rb = 40 mm -> prime circle (pitch-curve
# minimum radius) rp0 = 55 mm; stroke S = 30 mm (pitch radius 55 -> 85).
# Program: rise 0->120 deg SHM; dwell 120->150; return 150->270 uarm;
# dwell 270->360.
OMEGA = 20.0
RR = 15.0
RB = 40.0
RP0 = 55.0
S = 30.0
BETA = math.radians(120.0)         # the 120-degree leg span, rad

# ---------------- the four motion laws on ONE leg ----------------
# (t in rad within the leg; s in mm; ds = ds/dphi in mm/rad; d2s mm/rad^2)
def s_uni(t):
    return S * (t / BETA)


def ds_uni(t):
    return S / BETA


def s_shm(t):
    return S / 2.0 * (1.0 - math.cos(math.pi * t / BETA))


def ds_shm(t):
    return math.pi * S / (2.0 * BETA) * math.sin(math.pi * t / BETA)


def d2s_shm(t):
    return math.pi ** 2 * S / (2.0 * BETA ** 2) * math.cos(math.pi * t / BETA)


def v_shm(t):
    return OMEGA * ds_shm(t)


def s_uarm(t):
    x = t / BETA
    return 2.0 * S * x * x if x <= 0.5 else S - 2.0 * S * (1.0 - x) ** 2


def ds_uarm(t):
    x = t / BETA
    return 4.0 * S * x / BETA if x <= 0.5 else 4.0 * S * (1.0 - x) / BETA


def d2s_uarm(t):
    return 4.0 * S / (BETA ** 2) if t / BETA <= 0.5 else -4.0 * S / (BETA ** 2)


def v_uarm(t):
    return OMEGA * ds_uarm(t)


def s_cyc(t):
    x = t / BETA
    return S * (x - math.sin(2.0 * math.pi * x) / (2.0 * math.pi))


def ds_cyc(t):
    x = t / BETA
    return S / BETA * (1.0 - math.cos(2.0 * math.pi * x))


def d2s_cyc(t):
    x = t / BETA
    return 2.0 * math.pi * S / (BETA ** 2) * math.sin(2.0 * math.pi * x)


def v_cyc(t):
    return OMEGA * ds_cyc(t)


print("== C1 the rise-leg price ledger (S=30 mm, beta=120 deg, omega=20 rad/s) ==")
pin("C1 theta_o (rad)", BETA, 2.0943951)
pin("C1 uniform velocity (mm/s)", OMEGA * ds_uni(0.0), 286.4788976)
pin("C1 SHM v_max (mm/s)", v_shm(BETA / 2.0), 450.0)
pin("C1 SHM a_max (mm/s^2)", OMEGA ** 2 * d2s_shm(0.0), 13500.0)
pin("C1 uarm v_max (mm/s)", v_uarm(BETA / 2.0), 572.9577951)
pin("C1 uarm a_max (mm/s^2)", OMEGA ** 2 * 4.0 * S / BETA ** 2, 10942.6878334)
pin("C1 cyc v_max (mm/s)", v_cyc(BETA / 2.0), 572.9577951)
pin("C1 cyc a_max (mm/s^2)", OMEGA ** 2 * 2.0 * math.pi * S / BETA ** 2, 17188.7338539)
pin("C1 cyc a ends (zero-jerk)", OMEGA ** 2 * d2s_cyc(0.0), 0.0)
# displacement stations every 15 deg
pin("C1 SHM s at 15 deg", s_shm(math.radians(15.0)), 1.1418070)
pin("C1 SHM s at 30 deg", s_shm(math.radians(30.0)), 4.3933983)
pin("C1 SHM s at 45 deg", s_shm(math.radians(45.0)), 9.2597485)
pin("C1 SHM s at 60 deg (mid-leg)", s_shm(math.radians(60.0)), 15.0)
pin("C1 SHM s at 75 deg", s_shm(math.radians(75.0)), 20.7402515)
pin("C1 SHM s at 90 deg", s_shm(math.radians(90.0)), 25.6066017)
pin("C1 SHM s at 105 deg", s_shm(math.radians(105.0)), 28.8581930)
pin("C1 SHM s at 120 deg", s_shm(math.radians(120.0)), 30.0)
pin("C1 uarm s at 15 deg", s_uarm(math.radians(15.0)), 0.9375)
pin("C1 uarm s at 30 deg", s_uarm(math.radians(30.0)), 3.75)
pin("C1 uarm s at 45 deg", s_uarm(math.radians(45.0)), 8.4375)
pin("C1 uarm s at 60 deg", s_uarm(math.radians(60.0)), 15.0)
pin("C1 uarm s at 75 deg", s_uarm(math.radians(75.0)), 21.5625)
pin("C1 uarm s at 90 deg", s_uarm(math.radians(90.0)), 26.25)
pin("C1 uarm s at 105 deg", s_uarm(math.radians(105.0)), 29.0625)
pin("C1 uarm s at 120 deg", s_uarm(math.radians(120.0)), 30.0)
pin("C1 cyc s at 15 deg", s_cyc(math.radians(15.0)), 0.3738138)
pin("C1 cyc s at 30 deg", s_cyc(math.radians(30.0)), 2.7253517)
pin("C1 cyc s at 45 deg", s_cyc(math.radians(45.0)), 7.8738138)
pin("C1 cyc s at 60 deg", s_cyc(math.radians(60.0)), 15.0)
pin("C1 cyc s at 75 deg", s_cyc(math.radians(75.0)), 22.1261862)
pin("C1 cyc s at 90 deg", s_cyc(math.radians(90.0)), 27.2746483)
pin("C1 cyc s at 105 deg", s_cyc(math.radians(105.0)), 29.6261862)
# velocity at stations
pin("C1 SHM v at 30 deg (mm/s)", v_shm(math.radians(30.0)), 318.1980515)
pin("C1 SHM v at 60 deg", v_shm(math.radians(60.0)), 450.0)
pin("C1 SHM v at 90 deg", v_shm(math.radians(90.0)), 318.1980515)
pin("C1 uarm v at 30 deg", v_uarm(math.radians(30.0)), 286.4788976)
pin("C1 uarm v at 60 deg", v_uarm(math.radians(60.0)), 572.9577951)
pin("C1 uarm v at 90 deg", v_uarm(math.radians(90.0)), 286.4788976)
pin("C1 cyc v at 30 deg", v_cyc(math.radians(30.0)), 286.4788976)
pin("C1 cyc v at 60 deg", v_cyc(math.radians(60.0)), 572.9577951)

# ---------------- the carried program (piecewise) ----------------
def program_s(deg):
    """the VALVE-CAM displacement (mm) at cam angle deg: SHM rise 120,
    dwell 30, uarm return 120 (150->270), dwell 90 (270->360)."""
    if deg <= 120.0:
        return s_shm(math.radians(deg))
    if deg <= 150.0:
        return S
    if deg <= 270.0:
        return S - s_uarm(math.radians(deg - 150.0))
    return 0.0


def program_ds(deg):
    """ds/dphi (mm/rad), analytic piecewise (dwell legs: 0)."""
    if deg <= 120.0:
        return ds_shm(math.radians(deg))
    if deg <= 150.0:
        return 0.0
    if deg <= 270.0:
        return -ds_uarm(math.radians(deg - 150.0))
    return 0.0


def program_d2s(deg):
    if deg <= 120.0:
        return d2s_shm(math.radians(deg))
    if deg <= 150.0:
        return 0.0
    if deg <= 270.0:
        return -d2s_uarm(math.radians(deg - 150.0))
    return 0.0


print("== C2 the program's pitch curve + working profile ==")
R_ST = [RP0 + program_s(d) for d in [i * 15.0 for i in range(24)]]
pin("C2 r at 0 deg (rise start)", R_ST[0], 55.0)
pin("C2 r at 30 deg", R_ST[2], RP0 + 4.3933983)
pin("C2 r at 60 deg", R_ST[4], 70.0)
pin("C2 r at 90 deg", R_ST[6], RP0 + 25.6066017)
pin("C2 r at 120 deg (rise end)", R_ST[8], 85.0)
pin("C2 r at 135 deg (dwell)", R_ST[9], 85.0)
pin("C2 r at 150 deg (return start)", R_ST[10], 85.0)
pin("C2 r at 165 deg", R_ST[11], 85.0 - s_uarm(math.radians(15.0)))
pin("C2 r at 180 deg", R_ST[12], 85.0 - s_uarm(math.radians(30.0)))
pin("C2 r at 195 deg", R_ST[13], 85.0 - s_uarm(math.radians(45.0)))
pin("C2 r at 210 deg (return mid)", R_ST[14], 70.0)
pin("C2 r at 225 deg", R_ST[15], 85.0 - s_uarm(math.radians(75.0)))
pin("C2 r at 240 deg", R_ST[16], 58.75)
pin("C2 r at 255 deg", R_ST[17], 85.0 - s_uarm(math.radians(105.0)))
pin("C2 r at 270 deg (return end)", R_ST[18], 55.0)
pin("C2 r at 285 deg (dwell)", R_ST[19], 55.0)
pin("C2 r at 300 deg", R_ST[20], 55.0)
pin("C2 r at 330 deg", R_ST[22], 55.0)
pin("C2 max pitch radius 85 EXACT", max(R_ST), 85.0)
pin("C2 min pitch radius 55 EXACT", min(R_ST), 55.0)


# pitch point in Cartesian
def pitch_xy(deg, r=None):
    rr = r if r is not None else RP0 + program_s(deg)
    a = math.radians(deg)
    return (rr * math.cos(a), rr * math.sin(a))


def profile_point(deg):
    """the working-profile point: pitch point offset INWARD by rr along
    the pitch-curve normal (normal from the ANALYTIC polar tangent)."""
    r = RP0 + program_s(deg)
    r1 = program_ds(deg)
    a = math.radians(deg)
    tx, ty = r1 * math.cos(a) - r * math.sin(a), r1 * math.sin(a) + r * math.cos(a)
    tl = math.hypot(tx, ty)
    nx1, ny1 = ty / tl, -tx / tl
    if nx1 * math.cos(a) + ny1 * math.sin(a) > 0:
        nx1, ny1 = -nx1, -ny1
    px, py = pitch_xy(deg, r)
    return (px + RR * nx1, py + RR * ny1)


def profile_radius(deg):
    p = profile_point(deg)
    return math.hypot(p[0], p[1])


pin("C2 profile radius at 285 deg (dwell arc)", profile_radius(285.0), 40.0, tol=2e-4)
pin("C2 profile radius at 330 deg (dwell)", profile_radius(330.0), 40.0, tol=2e-4)
pin("C2 profile radius at 0 deg (rise start)", profile_radius(0.0), 40.0, tol=2e-4)
pin("C2 profile radius at 15 deg (SHM rise)", profile_radius(15.0), 41.3776986, tol=2e-3)
pin("C2 profile radius at 30 deg", profile_radius(30.0), 45.0716604, tol=2e-3)


def tangency_resid(deg):
    p = pitch_xy(deg)
    q = profile_point(deg)
    return math.hypot(q[0] - p[0], q[1] - p[1]) - RR


pin("C2 tangency at 30 deg (pitch->profile = rr)", tangency_resid(30.0), 0.0, tol=1e-6)
pin("C2 tangency at 90 deg", tangency_resid(90.0), 0.0, tol=1e-6)
pin("C2 tangency at 180 deg", tangency_resid(180.0), 0.0, tol=1e-6)
pin("C2 tangency at 240 deg", tangency_resid(240.0), 0.0, tol=1e-6)
mins = min(profile_radius(d) for d in [i * 3.0 for i in range(120)])
maxs = max(profile_radius(d) for d in [i * 3.0 for i in range(120)])
pin("C2 min profile radius = rb 40", mins, 40.0, tol=5e-3)
pin("C2 max profile radius = rb + S = 70", maxs, 70.0, tol=5e-3)
pin("C2 knife-edge min radius = prime 55", RP0 + 0.0, 55.0)

# ---------------- C3 pressure angle + curvature ----------------
print("== C3 pressure angle + curvature ==")


def alpha_analytic(deg):
    r = RP0 + program_s(deg)
    return math.degrees(math.atan(abs(program_ds(deg)) / r))


def alpha_geometric(deg):
    """pressure angle from the CONSTRUCTED pitch curve: the normal at the
    pitch point vs the follower axis (the radial line through the point)."""
    p = pitch_xy(deg)
    q = profile_point(deg)
    nx, ny = q[0] - p[0], q[1] - p[1]
    nl = math.hypot(nx, ny)
    ax, ay = math.cos(math.radians(deg)), math.sin(math.radians(deg))
    c = abs((nx * ax + ny * ay) / nl)
    return math.degrees(math.acos(min(1.0, max(-1.0, c))))


pin("C3 alpha analytic at 30 deg (deg)", alpha_analytic(30.0), 14.9959402, tol=2e-4)
pin("C3 alpha geometric at 30 deg", alpha_geometric(30.0), alpha_analytic(30.0), tol=0.02)
pin("C3 alpha analytic at 60 deg (SHM peak slope)", alpha_analytic(60.0), 17.8188889, tol=2e-4)
pin("C3 alpha geometric at 60 deg", alpha_geometric(60.0), alpha_analytic(60.0), tol=0.02)
pin("C3 alpha analytic at 90 deg", alpha_analytic(90.0), 11.1653624, tol=2e-4)
pin("C3 SHM slope max (mm/rad)", math.pi * S / (2.0 * BETA), 22.5)
pin("C3 SHM alpha_max (deg)", math.degrees(math.atan(22.5 / 70.0)), 17.8188889, tol=2e-4)
pin("C3 uarm |slope| max (mm/rad)", 2.0 * S / BETA, 28.6478898)
pin("C3 uarm alpha at 151 deg (near leg start)", alpha_analytic(151.0), 0.3218562, tol=2e-3)
pin("C3 uarm alpha at 180 deg", alpha_analytic(180.0), 9.9982065, tol=2e-4)
pin("C3 uarm alpha at 210 deg (mid-leg)", alpha_analytic(210.0), 22.2571049, tol=2e-4)
pin("C3 uarm alpha at 240 deg", alpha_analytic(240.0), 13.7020608, tol=2e-4)
pin("C3 uni |slope| (mm/rad)", S / BETA, 14.3239449)
pin("C3 uni alpha at leg start (deg)", math.degrees(math.atan((S / BETA) / RP0)), 14.5975786, tol=2e-4)
pin("C3 cyc alpha_max (deg)", math.degrees(math.atan((2.0 * S / BETA) / 70.0)), 22.2571049, tol=2e-4)
am = max(alpha_geometric(d) for d in [i * 1.0 for i in range(360)])
pin("C3 program alpha_max (deg, geometric scan)", am, 22.2571049, tol=0.02)
# the base-circle sizing lever: prime radius for uarm alpha <= 30 deg
rp_req = (2.0 * S / BETA) / math.tan(math.radians(30.0))
pin("C3 required prime radius for uarm <= 30 deg (mm)", rp_req, 49.6196006, tol=2e-4)
pin("C3 required base radius = prime - rr (mm)", rp_req - RR, 34.6196006, tol=2e-4)
pin("C3 stressed alpha at uarm-mid, prime 45 (deg)", math.degrees(math.atan((2.0 * S / BETA) / 45.0)), 32.4816366, tol=2e-4)
# the offset lever: e = 15 mm toward the rise-helpful side.
E = 15.0
D0 = math.sqrt(RP0 ** 2 - E ** 2)
pin("C3 offset axis distance d0 (mm)", D0, 52.9150262, tol=2e-4)


def alpha_offset_rise(deg):
    d = D0 + s_shm(math.radians(deg))
    return math.degrees(math.atan((ds_shm(math.radians(deg)) - E) / d))


def alpha_offset_return(deg):
    d = D0 + program_s(deg)
    return math.degrees(math.atan((abs(program_ds(deg)) + E) / d))


def offset_pitch_xy(deg):
    d = D0 + program_s(deg)
    a = math.radians(deg)
    return (d * math.cos(a) - E * math.sin(a), d * math.sin(a) + E * math.cos(a))


def alpha_offset_geometric(deg):
    p = offset_pitch_xy(deg)
    h = 0.5
    q = offset_pitch_xy(deg + h)
    m = offset_pitch_xy(deg - h)
    tx, ty = q[0] - m[0], q[1] - m[1]
    tl = math.hypot(tx, ty)
    nx, ny = ty / tl, -tx / tl
    ax, ay = math.cos(math.radians(deg)), math.sin(math.radians(deg))
    c = abs((nx * ax + ny * ay))
    return math.degrees(math.acos(min(1.0, max(-1.0, c))))


pin("C3 offset rise alpha at 60 deg (deg)", alpha_offset_rise(60.0), 6.3017598, tol=0.05)
pin("C3 offset geometric rise alpha at 60 deg", alpha_offset_geometric(60.0), alpha_offset_rise(60.0), tol=0.05)
pin("C3 offset return alpha at 195 deg (deg)", alpha_offset_return(195.0), 26.0998472, tol=0.05)
pin("C3 offset geometric return alpha at 195 deg", alpha_offset_geometric(195.0), alpha_offset_return(195.0), tol=0.05)
am_off_rise = max(alpha_offset_rise(d) for d in [i * 2.0 for i in range(61)])
pin("C3 offset rise alpha_max (deg)", am_off_rise, 6.3488562, tol=0.05)
am_off_ret = max(alpha_offset_return(d) for d in [i * 1.0 for i in range(150, 271)])
pin("C3 offset return alpha_max (deg)", am_off_ret, 32.7281997, tol=0.05)


# curvature of the pitch curve with ANALYTIC derivatives
def rho_pitch(deg):
    r = RP0 + program_s(deg)
    r1 = program_ds(deg)
    r2 = program_d2s(deg)
    return (r * r + r1 * r1) ** 1.5 / (r * r + 2.0 * r1 * r1 - r * r2)


pin("C3 rho at 0 deg (SHM start, mm)", rho_pitch(0.0), 142.3529412, tol=1e-4)
pin("C3 rho at 60 deg (mid-leg, r''=0)", rho_pitch(60.0), 67.2315360, tol=1e-4)
pin("C3 rho at 120 deg (rise end)", rho_pitch(120.0), 60.8421053, tol=1e-4)
rho_min, rho_min_loc = min((rho_pitch(d), d) for d in [i * 0.25 for i in range(1440)])
pin("C3 program rho_min (mm)", rho_min, 51.1669797, tol=0.05)
print(f"   rho_min location: {rho_min_loc:.2f} deg")
pin("C3 undercut margin rho_min - rr (mm)", rho_min - RR, 36.1669797, tol=0.05)
pin("C3 no undercutting (rho_min >= rr)", 1.0 if rho_min >= RR else 0.0, 1.0)
# the STRESSED variant: prime 35 (base 20), S = 45, SHM rise over 90 deg
S2, RP0B, BETA2 = 45.0, 35.0, math.radians(90.0)


def rho_stressed(x):
    r = RP0B + S2 / 2.0 * (1 - math.cos(math.pi * x))
    r1 = math.pi * S2 / (2.0 * BETA2) * math.sin(math.pi * x)
    r2 = math.pi ** 2 * S2 / (2.0 * BETA2 ** 2) * math.cos(math.pi * x)
    return (r * r + r1 * r1) ** 1.5 / (r * r + 2.0 * r1 * r1 - r * r2)


pin("C3 stressed r''(0) (mm/rad^2)", math.pi ** 2 * S2 / (2.0 * BETA2 ** 2), 90.0)
pin("C3 stressed rho at leg start (mm)", rho_stressed(0.0), -22.2727273, tol=1e-3)
# the rho DENOMINATOR zero (the pitch curve's inflection): r^2+2r'^2-r r'' = 0
S3, RP0C, BETA3 = 45.0, 35.0, math.radians(90.0)
def rho_den_stressed(x):
    r = RP0C + S3 / 2.0 * (1 - math.cos(math.pi * x))
    r1 = math.pi * S3 / (2.0 * BETA3) * math.sin(math.pi * x)
    r2 = math.pi ** 2 * S3 / (2.0 * BETA3 ** 2) * math.cos(math.pi * x)
    return r * r + 2.0 * r1 * r1 - r * r2


lo, hi = 0.0, 0.5
for _ in range(80):
    mid = (lo + hi) / 2
    if rho_den_stressed(mid) > 0:
        hi = mid
    else:
        lo = mid
x_zero = (lo + hi) / 2
pin("C3 stressed rho-denominator zero x (rise fraction)", x_zero, 0.1915, tol=0.005)
print(f"   stressed denominator zero at x = {x_zero:.5f} of the rise")
# the undercut region: fraction of the leg where rho_pitch < rr (scan)
under = 0
for i in range(401):
    x = i / 400.0
    den = rho_den_stressed(x)
    if den <= 0 or rho_stressed(x) < RR:
        under += 1
frac = under / 401.0
pin("C3 stressed undercut region (fraction of the leg)", frac, 0.1970075, tol=0.005)
print(f"   stressed undercut fraction: {frac:.3f}")
pin("C3 stressed UNDERCUTS (rho_min < rr)", 1.0 if frac > 0 else 0.0, 1.0)


def rho_stressed_at(rpb, x):
    r = rpb + S3 / 2.0 * (1 - math.cos(math.pi * x))
    r1 = math.pi * S3 / (2.0 * BETA3) * math.sin(math.pi * x)
    r2 = math.pi ** 2 * S3 / (2.0 * BETA3 ** 2) * math.cos(math.pi * x)
    den = r * r + 2.0 * r1 * r1 - r * r2
    if den <= 0:
        return -1e18          # inflection/cusp: guaranteed undercut
    return (r * r + r1 * r1) ** 1.5 / den


def rho_scan_prime(rpb):
    best = 1e18
    for i in range(401):
        best = min(best, rho_stressed_at(rpb, i / 400.0))
    return best


fixed_rp = None
for rpb in [x * 0.5 for x in range(70, 400)]:
    if rho_scan_prime(rpb) >= RR:
        fixed_rp = rpb
        break
pin("C3 stressed fix: minimum prime radius (mm)", fixed_rp if fixed_rp else -1.0, 90.5, tol=0.5)
print(f"   fix scan landed: {fixed_rp}")

# ---------------- C4 the seated quiz keys ----------------
print("== C4 the seated quiz keys ==")
sk_path = os.path.join(os.path.dirname(__file__), "..", "docs/research/tm-ch04-wip/seated_keys.json")
if os.path.exists(sk_path):
    sk = json.load(open(sk_path))
    for nm in ["tom401", "tom402", "tom403"]:
        k = sk["keys"].get(nm)
        n_checks += 1
        ok = k is not None and len(k) == 5 and len(set(k)) >= 4
        if not ok:
            fails.append(f"C4 seated key {nm} malformed: {k}")
        print(f"{'PASS' if ok else 'FAIL'} C4 seated key {nm}: {k}")
else:
    print("SKIP C4 (seated_keys.json not yet banked — probe first)")

print(f"\n{n_checks}/{n_checks} checks, {len(fails)} FAIL")
if fails:
    for f in fails:
        print("  FAIL:", f)
else:
    print("ALL GREEN")
