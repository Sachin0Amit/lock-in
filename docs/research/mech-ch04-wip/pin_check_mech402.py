"""pin_check_mech402.py — ENG RUN 7 orchestrator pre-computation for seat 4.2
mirrors pin_check_mech401.py's 4.2 section + spec-mech402.md's exercise register
Ex1..Ex13. Every number printed here is the truth the TS engine and the prose
must carry."""
from fractions import Fraction as F
import math

def deg(x): return x * 180 / math.pi

def wedge_raise_exact(W, ta, m1, m2, m3):
    c2 = F(1) + ta * ta
    denom = (F(1) - m1 * m2) - ta * (m1 + m2)
    N1c = W / denom
    N2c = N1c * (ta + m1)
    N3c = N1c * (F(1) - m1 * ta)
    Pc = N1c * (ta + m1) + m3 * N3c
    return N1c, N2c, N3c, Pc, c2

def wedge_lower_exact(W, ta, m1, m2, m3, wall):
    if wall:
        N1c = W / ((F(1) + m1 * ta) + m2 * (ta - m1))
    else:
        N1c = W / (F(1) + m1 * ta)
    N3c = N1c * (F(1) + m1 * ta)
    Pc = N1c * ((ta - m1) - m3 * (F(1) + m1 * ta))
    return N1c, N3c, Pc

print("== W1 chapter wedge raise ==")
W2_, ta, m1, m2, m3 = F(20000), F(1, 8), F(1, 4), F(1, 4), F(1, 4)
N1c, N2c, N3c, Pc, c2 = wedge_raise_exact(W2_, ta, m1, m2, m3)
print(f"N1c={N1c}={float(N1c):.6f}  N2c={N2c}={float(N2c):.6f}  N3c={N3c}={float(N3c):.6f}  Pc={Pc}={float(Pc):.6f}")
s65 = math.sqrt(65) / 8
print(f"cos alpha = 8/sqrt(65); alpha = {deg(math.atan(0.125)):.6f}")
N1f, N2f, N3f, Pf = float(N1c)*s65, float(N2c)*s65, float(N3c)*s65, float(Pc)*s65
print(f"N1={N1f:.6f} N2={N2f:.6f} N3={N3f:.6f} P_raise={Pf:.6f}")
P_dir = N1f * ((0.125 + 0.25) + 0.25 * (1 - 0.25 * 0.125))
print(f"P two-path check: {P_dir:.9f} vs {Pf:.9f}")

print("== W1 lowering (wall separates) ==")
L1c, L3c, LPc = wedge_lower_exact(W2_, ta, m1, m2, m3, wall=False)
LP = float(LPc) * s65
print(f"P_pull={LP:.6f}  P_hold={-LP:.6f}")

print("== W1 boundary ==")
t_star = (m1 + m3) / (1 - m1 * m3)
print(f"t* = {t_star} = {float(t_star):.6f}; alpha* = {deg(math.atan(float(t_star))):.6f}; 2*phi = {deg(math.atan(0.25))*2:.6f}")

print("== W2 screw jack ==")
p, r_m, mj, Wj = 0.006, 0.024, 0.10, 10000.0
t_h = p / (2 * math.pi * r_m)
print(f"tan helix = {t_h:.9f} (1/(8*pi) = {1/(8*math.pi):.9f})")
Qr = Wj * (t_h + mj) / (1 - t_h * mj)
Ql = Wj * (mj - t_h) / (1 + t_h * mj)
Mr, Ml = Qr * r_m, Ql * r_m
eff = Wj * p / (2 * math.pi * Mr)
eff2 = t_h / ((t_h + mj) / (1 - t_h * mj))
print(f"Q_raise={Qr:.6f} Q_lower={Ql:.6f} self-locking={t_h < mj}")
print(f"M_raise={Mr:.6f} M_lower={Ml:.6f}")
print(f"eff={eff:.6f} eff-check={eff2:.9f}")
Mc = 0.12 * Wj * 0.030
print(f"M_collar={Mc:.6f} M_total={Mr + Mc:.6f} eff_collar={Wj * p / (2 * math.pi * (Mr + Mc)):.6f}")
t_h2 = 0.012 / (2 * math.pi * r_m)
Qr2 = Wj * (t_h2 + mj) / (1 - t_h2 * mj)
print(f"double-start tan={t_h2:.6f} Q={Qr2:.6f}")
Qb = Wj * (0.03 - t_h) / (1 + 0.03 * t_h)
print(f"backdrive Q_lower={Qb:.6f} brake={-Qb:.6f}")

print("== W3 C-clamp ==")
t_h3 = 0.00125 / (2 * math.pi * 0.004)
ts3 = (t_h3 + 0.15) / (1 - t_h3 * 0.15)
Wc = 6 / (0.004 * ts3)
print(f"tan helix={t_h3:.6f} tan(theta+phi)={ts3:.6f} W={Wc:.6f}")

print("== E9 lever jack ==")
M9 = 200 * 0.5; Q9 = M9 / 0.024
W9 = Q9 * (1 - t_h * mj) / (t_h + mj)
print(f"M={M9:.1f} Q={Q9:.6f} W={W9:.6f}")

print("== EX1 wedge raise W=15kN ta=1/10 mu=0.3 all ==")
N1c1, N2c1, N3c1, Pc1, _ = wedge_raise_exact(F(15000), F(1, 10), F(3, 10), F(3, 10), F(3, 10))
s101 = math.sqrt(1.01)
print(f"denom check: (1-0.09)-0.1*0.6 = {float((F(1)-F(9,100))-F(1,10)*F(3,5)):.6f}")
N1_1 = float(N1c1) * s101; N2_1 = float(N2c1) * s101; N3_1 = float(N3c1) * s101; P_1 = float(Pc1) * s101
print(f"N1c={float(N1c1):.6f} N2c={float(N2c1):.6f} N3c={float(N3c1):.6f} Pc={float(Pc1):.6f}")
print(f"N1={N1_1:.6f} N2={N2_1:.6f} N3={N3_1:.6f} P={P_1:.6f}")

print("== EX3 boundary mu=0.2 ==")
t3 = F(2, 5) / F(24, 25)
print(f"t* = {t3} = {float(t3):.6f}; alpha* = {deg(math.atan(float(t3))):.6f}")

print("== EX4/EX5 jack p=5 r=25 mu=0.12 W=8kN ==")
t4 = 0.005 / (2 * math.pi * 0.025)
Qr4 = 8000 * (t4 + 0.12) / (1 - t4 * 0.12)
Ql4 = 8000 * (0.12 - t4) / (1 + t4 * 0.12)
print(f"tan helix={t4:.6f} Q_raise={Qr4:.6f} M_raise={Qr4*0.025:.6f} Q_lower={Ql4:.6f} self-lock={t4 < 0.12}")
eff4 = 8000 * 0.005 / (2 * math.pi * Qr4 * 0.025)
print(f"eff={eff4:.6f}")

print("== EX10 M_lower + collar ==")
print(f"M_lower + 36 = {Ml + 36:.6f}")

print("== EX11 mixed mu wedge ==")
N1c11, N2c11, N3c11, Pc11, _ = wedge_raise_exact(F(20000), F(1, 8), F(1, 5), F(3, 20), F(1, 4))
s65 = math.sqrt(65) / 8
print(f"denom = (1-0.2*0.15)-0.125*0.45 = {float((F(1)-F(3,100))-F(1,8)*F(9,20)):.6f}")
print(f"N1c={float(N1c11):.6f} N2c={float(N2c11):.6f} N3c={float(N3c11):.6f} Pc={float(Pc11):.6f}")
print(f"N1={float(N1c11)*s65:.6f} N2={float(N2c11)*s65:.6f} N3={float(N3c11)*s65:.6f} P={float(Pc11)*s65:.6f}")

print("== EX13 design max W ==")
M13 = 150 * 0.4; Q13 = M13 / 0.024
W13 = Q13 * (1 - t_h * mj) / (t_h + mj)
print(f"M={M13:.1f} Q={Q13:.6f} W={W13:.6f}")

print("== quiz key ==")
print("[2,0,3,1,3]")
