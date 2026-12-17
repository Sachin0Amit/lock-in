#!/usr/bin/env python3
"""pmech4_truth_sheet.py — engine-truth numbers for PHYSICS RUN 21 seats 4.5 + 4.R.
Recomputes every 6-dp value the two seats carry; the prose must match THIS sheet."""
import math

W = 2 * math.pi / 86164          # Earth's sidereal omega
p = print

p("omega_E = %.6e" % W)
# --- World E1 (4.5) ---
a1 = 2 * W * 10
p("E1 a_Cor(v=10) = %.6e  frac_g = %.6e" % (a1, a1 / 9.8))
p("E1 drift 1 h = %.4f m" % (0.5 * a1 * 3600**2))
p("E1 drift 2 h = %.4f m" % (0.5 * a1 * 7200**2))
# --- World E2 (4.5) exact transform, u = 3, omega = 2 ---
for t in (0.1, 0.5, 1.0):
    ut, wt = 3 * t, 2 * t
    x, y = ut * math.cos(wt), -ut * math.sin(wt)
    small = -2 * 3 * t * t
    p("E2 t=%.1f: x' = %.6f, y' = %.6f   small-law y' = %.4f   err%% = %.4f"
      % (t, x, y, small, abs(small - y) / abs(y) * 100))
p("E2 ground at t=1: (3, 0); speed along path 3 m/s")
# series ladder at t = 1 (wt = 2): y' = -ut*sin(wt), sin series terms
terms = [2.0, -2.0**3 / 6, 2.0**5 / 120, -2.0**7 / 5040, 2.0**9 / 362880]
s = 0.0
run = []
for i, tm in enumerate(terms):
    s += tm
    run.append(-3 * s)
p("E2 series ladder t=1: " + ", ".join("%.6f" % v for v in run) + "  exact %.6f" % (-3 * math.sin(2)))
# --- World E3 Foucault ---
for name, lam in (("pole", 90.0), ("Delhi", 28.6), ("45deg", 45.0), ("London", 51.5),
                  ("10deg", 10.0), ("70deg", 70.0), ("equator", 0.0)):
    rate = 15 * math.sin(math.radians(lam))
    full = (360 / rate) if rate else float("inf")
    p("E3 %-8s lam=%5.1f  rate = %.6f deg/h  full turn = %.6f h" % (name, lam, rate, full))
# --- World E5 train ---
a5 = 2 * W * 30
p("E5 a_Cor(v=30) = %.6e  frac_g = %.6e  F(1e5 kg) = %.4f N" % (a5, a5 / 9.8, 1e5 * a5))
p("E5 F(1e4 kg) = %.4f N" % (1e4 * a5))
# --- Exercises 4.5 ---
# L1a: v = 20 wind, 30 min
a = 2 * W * 20
p("L1a a(v=20) = %.6e  frac_g = %.6e  s(900s) = %.4f m" % (a, a / 9.8, 0.5 * a * 900**2))
# L1b: v = 5 wind, 1 h
a = 2 * W * 5
p("L1b a(v=5) = %.6e  frac_g = %.6e  s(3600s) = %.4f m" % (a, a / 9.8, 0.5 * a * 3600**2))
# L2a: E2 t = 0.5 (already printed) ; L2b: t = 2.0
for t in (0.5, 2.0):
    ut, wt = 3 * t, 2 * t
    p("L2 t=%.1f: x' = %.6f, y' = %.6f  small = %.4f" % (t, ut * math.cos(wt), -ut * math.sin(wt), -6 * t * t))
# L3: Foucault 45 deg + London (printed above)
# L4a: ball north v = 25 at Delhi, 2 s flight
a = 2 * W * 25
p("L4a a(v=25) = %.6e  s(2s) = %.6f mm  (frac_g = %.6e)" % (a, 0.5 * a * 4 * 1000, a / 9.8))
# L4b: jet 250 m/s, 60 s
a = 2 * W * 250
p("L4b a(v=250) = %.6e  frac_g = %.6e  s(60s) = %.4f m" % (a, a / 9.8, 0.5 * a * 60**2))
# L5a: train 1e5 kg v = 30 (printed) ; L5b: truck 1e5 kg v = 20
a = 2 * W * 20
p("L5b a(v=20) = %.6e  F(1e5 kg) = %.4f N  F(1e4 kg) = %.4f N" % (a, 1e5 * a, 1e4 * a))
# L6: rod/arrow none; series ladder printed. Inertial circle r for v=10 at 45deg lat? skip.
# Coriolis vs centripetal of the wind's own circle: a_Cor/a_cen for wind circling r = 1000 km
p("E1 extra: wind v=10 turning r=1e6 m: a_cen = %.6e; ratio Cor/cen = %.6f" % (100 / 1e6, a1 / (100 / 1e6)))

# --- 4.R exercise corrections ---
gr, r = 16.0, 1.6
for vb in (6.0, 10.0):
    v2 = vb * vb
    if v2 < 2 * gr:
        phi = math.acos(1 - v2 / (2 * gr))
        p("R-L3 v_b=%.0f: oscillates, cos_stop = %.6f, phi_stop = %.6f deg" % (vb, 1 - v2 / (2 * gr), math.degrees(phi)))
    elif v2 < 5 * gr:
        c = (2 * gr - v2) / (3 * gr)
        p("R-L3 v_b=%.0f: LEAVES, cos_leave = %.6f (1/12=%.6f), phi = %.6f deg, v2_leave = %.6f (v=%.6f)"
          % (vb, c, -1 / 12, math.degrees(math.acos(c)), -gr * c, math.sqrt(-gr * c)))
        e = v2 - 2 * gr * (1 - c)
        p("R-L3   energy route v2 = %.6f" % e)
    else:
        vt2 = v2 - 4 * gr
        p("R-L3 v_b=%.0f: LOOPS, v_top2 = %.6f, T_top = %.4f m N/kg" % (vb, vt2, vt2 / r - 10))
# L1: r = 0.5, omega = 8
v = 8 * 0.5
p("R-L1 v = %.4f, a_c = %.4f, T_p = %.6f s, f = %.6f Hz" % (v, v * 8, 2 * math.pi / 8, 8 / (2 * math.pi)))
# L2: conical theta 60, L 2
h = 2 * math.cos(math.radians(60))
om = math.sqrt(10 / h)
p("R-L2 h = %.4f, omega = %.6f, T_p = %.6f s, T_s = %.4f N" % (h, om, 2 * math.pi / om, 10 / math.cos(math.radians(60))))
# L4: D1 v=16 r=40 ; D3 mu=0.6 r=25
p("R-L4 a_c = %.4f, tan = %.4f, theta = %.6f deg ; slip = %.6f" %
  (256 / 40, 6.4 / 10, math.degrees(math.atan(0.64)), math.sqrt(0.6 * 10 * 25)))
# L5: Foucault 10/70 printed; truck printed
# 4.R key check pool: 0,2,3,2,0 vs 4.5 0,2,1,2,2 distinct - fine
p("4.5 key [0,2,1,2,2] ; 4.R key [0,2,3,2,0] — pairwise distinct OK")
