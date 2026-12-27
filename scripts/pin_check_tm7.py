#!/usr/bin/env python3
"""
pin_check_tm7.py — theory-of-machines ch.7 'Flywheels, Turning Moments and
Governors' pre-prose pin engine (ENG RUN 47). Every number the seats will
write is computed here at double precision from OUR OWN carried registers
(no book numbers reproduced). Run green BEFORE any prose.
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

print("== C1: the engine TMD register (2-stroke, N=300, P=20 kW) ==")
N = 300.0
omega = 2 * math.pi * N / 60.0
near("omega_mean = 10pi", omega, 31.41592653589793, 1e-9)
P = 20000.0
T_mean = P / omega
near("T_mean = 2000/pi", T_mean, 636.6197723675814, 1e-6)
W_cyc = T_mean * 2 * math.pi
near("W_cyc = 4000 J EXACT", W_cyc, 4000.0, 1e-6)
# the energy walk over the cycle: [0, +2000, -800, -1200]
walk = [0.0, 2000.0, 1200.0, 0.0]
E_max, E_min = max(walk), min(walk)
dE = E_max - E_min
near("delta_E = 2000 J", dE, 2000.0, 1e-9)
CE = dE / W_cyc
near("C_E = 0.5 EXACT", CE, 0.5, 1e-12)
Cs = 0.02
I = dE / (omega**2 * Cs)
near("I = 1000/pi^2", I, 101.3211836423378, 1e-6)
w_max, w_min = omega * (1 + Cs / 2), omega * (1 - Cs / 2)
near("omega_max", w_max, 31.730085801256912, 1e-9)
near("omega_min", w_min, 31.10176727053895, 1e-9)
near("N_max = 303 rpm", w_max * 60 / (2 * math.pi), 303.0, 1e-9)
near("N_min = 297 rpm", w_min * 60 / (2 * math.pi), 297.0, 1e-9)
chk_true("Cs = 2(Nmax-Nmin)/(Nmax+Nmin)", abs(2 * (303 - 297) / (303 + 297) - 0.02) < 1e-12)
k = 0.45
m_rim = I / (k * k)
near("m_rim = I/k^2", m_rim, 500.3514387009051, 1e-4)
rho, depth = 7200.0, 0.12
A_rim = m_rim / (rho * 2 * math.pi * k)
near("A_rim", A_rim, 0.024578215541228084, 1e-9)
t_rim = A_rim / depth
near("t_rim", t_rim, 0.20481846284356736, 1e-9)

print("== C2: the press register (30 punches/min, 1500 J per punch) ==")
T_cyc = 2.0
E_punch = 1500.0
Pm, t_stroke = 1000.0, 0.1
dE2 = E_punch - Pm * t_stroke
near("delta_E press = 1400 J EXACT", dE2, 1400.0, 1e-12)
w2 = 20.0
Cs2 = 0.1
I2 = dE2 / (w2**2 * Cs2)
near("I_press = 35 kg m^2 EXACT", I2, 35.0, 1e-12)
k2 = 0.5
near("m_rim press = 140 kg EXACT", I2 / (k2 * k2), 140.0, 1e-12)
near("omega_max press = 21", w2 * 1.05, 21.0, 1e-12)
near("omega_min press = 19", w2 * 0.95, 19.0, 1e-12)
chk_true("Cs press = 2(21-19)/(21+19)", abs(2 * 2 / 40 - 0.1) < 1e-12)

print("== C3: the Watt/Porter ledger (g = 9.81) ==")
g = 9.81
h60 = g / (2 * math.pi) ** 2
near("Watt h at N=60", h60, 0.2484902028828334, 1e-9)
h120 = g / (4 * math.pi) ** 2
near("Watt h at N=120", h120, 0.06212255072070835, 1e-9)
chk_true("Watt h*N^2 constant", abs(h60 * 3600 - h120 * 14400) < 1e-9)
const895 = g * 3600 / (4 * math.pi**2)
near("the 895 convention = 894.565", const895, 894.5647303782002, 1e-6)
# Porter: m=4, M=20, equal arms (K=1), h=0.2
m, M, hp = 4.0, 20.0, 0.2
wP2 = g * (m + M) / (m * hp)
near("omega^2 = 294.3", wP2, 294.3, 1e-9)
NP = math.sqrt(wP2) * 60 / (2 * math.pi)
near("Porter N = 163.819846 rpm", NP, 163.81984590197246, 1e-5)
# Porter at h2 = 0.19 -> N2, sensitiveness
wP2b = g * (m + M) / (m * 0.19)
NP2 = math.sqrt(wP2b) * 60 / (2 * math.pi)
sensP = (NP2 - NP) / NP
near("Porter sensitiveness", sensP, 0.025978352085154307, 1e-6)

print("== C4: the Hartnell register (m=2, a=0.15, b=0.10, s=16000) ==")
mb, a, b, r1 = 2.0, 0.15, 0.10, 0.10
w1 = 2 * math.pi * 300 / 60
Fc1 = mb * w1**2 * r1
near("Fc1 = 197.392088", Fc1, 197.39208802940664, 1e-6)
S1 = 2 * (a / b) * Fc1
near("S1 = 592.176264", S1, 592.1762640882199, 1e-6)
s_spring = 16000.0
y0 = S1 / s_spring
near("y0 preload", y0, 0.03701101650551374, 1e-9)
w2h = 2 * math.pi * 330 / 60
near("omega2 = 34.557519", w2h, 34.55751918948732, 1e-9)
# equilibrium: 2(a/b)*m*w2^2*r = s*(y0 + (b/a)*(r - r1))
# linear solve: (grad - s*(b/a))*r = s*y0 - s*(b/a)*r1
grad = 2 * (a / b) * mb * w2h**2
r2 = (s_spring * y0 - s_spring * (b / a) * r1) / (grad - s_spring * (b / a))
near("r2 = 0.135517", r2, 0.1355170400820159, 1e-6)
chk_true("equilibrium closes at r2", abs((2 * (a / b) * mb * w2h**2 * r2) - (s_spring * (y0 + (b / a) * (r2 - r1)))) < 1e-6)
dy = (b / a) * (r2 - r1)
near("sleeve lift dy", dy, 0.02367802672134393, 1e-9)
S2 = s_spring * (y0 + dy)
near("S2", S2, 971.0246916068643, 1e-4)
P_eff = (S2 - S1) / 2
near("governor effort", P_eff, 189.42421377075146, 1e-4)
Power = P_eff * dy
near("governor power", Power, 4.4851915953334185, 1e-4)
# stability: reflected radial stiffness per ball vs centrifugal gradient
k_refl = s_spring * b**2 / (2 * a**2)
near("reflected stiffness = 3555.556", k_refl, 3555.5555555555557, 1e-6)
grad_cent = mb * w2h**2
near("centrifugal gradient = 2388.444", grad_cent, 2388.4442650636242, 1e-6)
chk_true("STABLE: k_refl > centrifugal gradient", k_refl > grad_cent)
# the controlling-force line: F(r) = A*r - B with A = s*b^2/(2a^2)... per ball
A_cf = s_spring * b**2 / (2 * a**2)
B_cf = A_cf * (y0 / (b / a) - r1) * 0  # derive directly:
# F_spring(r) per ball = (b/(2a))*S(r) = (b/(2a))*s*(y0 + (b/a)*(r-r1))
Fsp = lambda r: (b / (2 * a)) * s_spring * (y0 + (b / a) * (r - r1))
A_line = (Fsp(0.2) - Fsp(0.1)) / 0.1
B_line = A_line * 0.1 - Fsp(0.1)
near("controlling-force slope A = 3555.556", A_line, 3555.5555555555557, 1e-6)
near("controlling-force intercept -B = -158.163", -B_line, -158.1634675337685, 1e-4)
chk_true("STABLE form F = A*r - B (intercept negative)", B_line > 0)
r_eq1 = B_line / (A_line - mb * w1**2)
near("line crosses N1 at r = 0.100000", r_eq1, 0.10, 1e-9)
r_eq2 = B_line / (A_line - mb * w2h**2)
near("line crosses N2 at r = r2", r_eq2, r2, 1e-9)
# isochronous comparator F = A*r: omega^2 = A/m fixed for all r
w_iso = math.sqrt(A_line / mb)
N_iso = w_iso * 60 / (2 * math.pi)
near("isochronous speed = 402.634 rpm", N_iso, 402.63369683589633, 1e-4)

print("== C5: the friction dead-band (Porter, F = 12 N on the sleeve) ==")
Ffr = 12.0
ratio_band = 2 * Ffr / ((m + M) * g)
near("(N2^2-N1^2)/N^2 = 0.101937", ratio_band, 0.10193679918450561, 1e-9)
approx_band = Ffr / ((m + M) * g)
near("(N2-N1)/N approx = 0.050968", approx_band, 0.05096839959225281, 1e-9)

print("== C6: the seated quiz keys (probed FREE vs the LIVE census) ==")
seated = json.load(open('docs/research/tm-ch07-wip/seated_keys.json'))
for sid in ['tom701', 'tom702', 'tom703']:
    k = seated['keys'][sid]
    chk_true(f"{sid} key shape 5 options", len(k) == 5 and all(0 <= v <= 4 for v in k))
census = json.load(open('docs/research/tm-ch06-wip/quiz_census.json'))
live = {json.dumps(r['key']) for r in census['rows']}
keys = [seated['keys'][s] for s in ['tom701', 'tom702', 'tom703']]
for sid, k in zip(['tom701', 'tom702', 'tom703'], keys):
    chk_true(f"{sid} free vs LIVE census", json.dumps(k) not in live)
def ham(a, b):
    return sum(1 for x, y in zip(a, b) if x != y)
for i in range(len(keys)):
    for j in range(i + 1, len(keys)):
        chk_true(f"tom70{i+1}/tom70{j+1} pairwise distinct (Hamming >= 3)", ham(keys[i], keys[j]) >= 3)
# disjoint from the book's already-seated keys (tm ch.6 + earlier chapters if banked)
prev = json.load(open('docs/research/tm-ch06-wip/seated_keys.json'))
prevkeys = [prev['keys'][x] for x in prev['keys']]
for i, k in enumerate(keys):
    for j, p in enumerate(prevkeys):
        chk_true(f"tom70{i+1} disjoint from seated tom6 key {j+1}", ham(k, p) >= 3)

print("== C7: the F4-curve law carried (re-verified for the ch.7 hand-off) ==")
# omega_P = -omega_S/(2r) for ring-fixed sun-driven planetary (the ch.6 law reused in prose)
for r in [0.75, 0.9, 1.0, 2.0, 3.5]:
    wS = 20.0
    TSv, TPv = 30.0, 30.0 * r
    TRv = TSv + 2 * TPv
    ratio = 1 + TRv / TSv
    wC = wS / ratio
    wP = wC - (TSv / TPv) * (wS - wC)
    chk_true(f"omega_P = -10/r at r={r}", abs(wP - (-10.0 / r)) < 1e-9)

print("== C8: seat 7.3 solution-figure sub-registers (spec-tom703 S1/S2) ==")
# S1: the controlling-force line re-read by a THIRD speed's parabola, N3 = 360 rpm
w3 = 2 * math.pi * 360 / 60
near("omega3 = 12pi", w3, 37.69911184307752, 1e-9)
grad3 = mb * w3**2
near("N3 parabola slope m*omega3^2 = 2842.446067", grad3, 2842.4460675137352, 1e-6)
r3x = B_line / (A_line - grad3)
near("N3 parabola crosses the line at r = 0.22179409", r3x, 0.22179408986821897, 1e-6)
chk_true("r3 ordering r1 < r2 < r3", r1 < r2 < r3x)
# S2: the dead-band re-priced at F = 20 N (m+M = 24 kg carried)
Ffr2 = 20.0
band2 = 2 * Ffr2 / ((m + M) * g)
near("F=20: (N2^2-N1^2)/N^2 = 0.16989467", band2, 0.1698946653075427, 1e-9)
approx2 = Ffr2 / ((m + M) * g)
near("F=20: (N2-N1)/N approx = 0.08494733", approx2, 0.08494733265377134, 1e-9)
chk_true("F=20 band doubles vs F=12", abs(band2 / ratio_band - Ffr2 / Ffr) < 1e-12)

print()
print(f"TOTAL {count[0]} checks, {len(fails)} FAILURES")
if fails:
    print("FAILED:", *fails, sep="\n  ")
    sys.exit(1)
print("ALL GREEN")
