#!/usr/bin/env python3
"""pin_check_tm1.py — ENG RUN 36 pin engine for theory-of-machines ch.1
'Mechanisms and Inversion' (4 seats, tom101..tom104). Every witness number
the chapter will carry is computed HERE at double precision and printed at
the 7-decimal rounding; the lessons quote the engine, never hand arithmetic
(the bank-first law; the pin_check_sm9.py pattern). Census families:
C1 chain relations + Kutzbach/Grubler mobility, C2 the Grashof +
transmission-angle census on the carried workshop four-bar, C3 the
slider-crank engine + the quick-return timing engine on our register,
C4 the pair-failure + reliability register. Run: python3 scripts/pin_check_tm1.py
"""
import math

fails = []
n_checks = 0


def pin(name, got, want, tol=5e-7):
    """want carries the master-plan value (7-dec rounding); got is the
    engine's fresh double-precision read."""
    global n_checks
    n_checks += 1
    g = round(got, 7)
    ok = abs(got - want) <= tol
    if not ok:
        fails.append(f"{name}: engine {g} vs plan {round(want, 7)}")
    print(f"{'PASS' if ok else 'FAIL'} {name}: {g}")


def pin_exact(name, got, want):
    pin(name, got, want, tol=5e-7)


print("== C1 chain relations + mobility (seat 1.1) ==")
# the counting relations on the binary four-loop and the five-loop
for l, p, j in [(4, 4, 4), (5, 5, 5)]:
    lhs1, rhs1 = l, 2 * p - 4
    lhs2, rhs2 = j, (3 * l - 4) / 2
    print(f"  l={l} p={p} j={j}: l=2p-4 -> {lhs1} vs {rhs1} "
          f"{'HOLDS' if lhs1 == rhs1 else 'FAILS'}; "
          f"j=(3l-4)/2 -> {lhs2} vs {round(rhs2, 7)} "
          f"{'HOLDS' if lhs2 == rhs2 else 'FAILS'}")
pin_exact("C1 four-loop l=2p-4 holds", 4, 2 * 4 - 4)
pin_exact("C1 four-loop j=(3l-4)/2 holds", 4, (3 * 4 - 4) / 2)
pin_exact("C1 five-loop fails l=2p-4 (unconstrained)", 1 if (5 < 2 * 5 - 4) else 0, 1)

# Kutzbach census n = 3(l-1) - 2j - h
def kutz(l, j, h=0):
    return 3 * (l - 1) - 2 * j - h

pin_exact("C1 (l3,j3)->0 structure", kutz(3, 3), 0)
pin_exact("C1 (l4,j4)->1 single input", kutz(4, 4), 1)
pin_exact("C1 (l5,j5)->2 two inputs", kutz(5, 5), 2)
pin_exact("C1 (l5,j6)->0 structure", kutz(5, 6), 0)
pin_exact("C1 (l6,j8)->-1 redundant", kutz(6, 8), -1)
pin_exact("C1 (l3,j2,h1)->1", kutz(3, 2, 1), 1)
pin_exact("C1 (l4,j3,h1)->2", kutz(4, 3, 1), 2)
# Grubler identity: n=1, h=0  =>  3l - 2j - 4 = 0  =>  j = (3l-4)/2
pin_exact("C1 grubler l4 -> j4", (3 * 4 - 4) / 2, 4)
pin_exact("C1 grubler l6 -> j7", (3 * 6 - 4) / 2, 7)
pin_exact("C1 grubler eq holds (l4,j4)", (3 * 4 - 2 * 4 - 4) / 1, 0)
# the carried workshop four-bar mobility
pin_exact("C1 carried four-bar n=1", kutz(4, 4), 1)
# slider-crank: 3 turning + 1 sliding, all lower pairs
pin_exact("C1 slider-crank n=1", kutz(4, 4), 1)
# the DOF-invariance law: all four inversions keep n = 1
inv_names = ["fix frame (the engine)", "fix crank (Gnome rotary)",
             "fix rod (oscillating cylinder)", "fix cylinder (pendulum pump)"]
for nm in inv_names:
    pin_exact(f"C1 invariance: {nm} n=1", kutz(4, 4), 1)

print("== C2 Grashof + transmission angle (seat 1.2) ==")
d, a, b, c = 150.0, 60.0, 120.0, 100.0  # ground, crank, coupler, rocker (mm)
s_, l_ = min(a, b, c, d), max(a, b, c, d)
rest = sorted([a, b, c, d])
p_, q_ = rest[1], rest[2]
pin_exact("C2 s = crank 60", s_, 60)
pin_exact("C2 l = ground 150", l_, 150)
pin_exact("C2 p = rocker 100", p_, 100)
pin_exact("C2 q = coupler 120", q_, 120)
pin_exact("C2 s+l = 210", s_ + l_, 210)
pin_exact("C2 p+q = 220", p_ + q_, 220)
pin_exact("C2 Grashof margin = 10", (p_ + q_) - (s_ + l_), 10)
pin_exact("C2 Grashof test 210<=220", 1 if (s_ + l_) <= (p_ + q_) else 0, 1)


def grashof_class(links, ground_idx):
    """links = (a,b,c,d) as (crank, coupler, rocker, ground) labels loose —
    returns the inversion family for fixing links[ground_idx].
    RUN 37 CORRECTION: the family law reads ADJACENCY of the shortest link to
    the fixed one, not the longest: fix s -> double crank; s adjacent to the
    fixed link -> crank rocker; s opposite (the coupler role) -> double rocker.
    The classic s-opposite-l table (fix l -> double rocker) holds ONLY when s
    and l are opposite in the cycle; the carried register has s = crank ADJACENT
    to l = ground, where fixing l IS the carried crank-rocker itself. Cycle
    adjacency here: crank-coupler, coupler-rocker, rocker-ground, ground-crank."""
    s, l = min(links), max(links)
    mids = sorted(links)[1:3]
    grashof = (s + l) <= sum(mids)
    if not grashof:
        return "triple rocker"
    s_idx = links.index(s)
    adj = {(0, 1), (1, 0), (1, 2), (2, 1), (2, 3), (3, 2), (3, 0), (0, 3)}
    if links[ground_idx] == s:
        return "double crank"
    if (s_idx, ground_idx) in adj:
        return "crank rocker"
    return "double rocker"


links = (60, 120, 100, 150)
pin("C2 ground=crank(60) family", 1 if grashof_class(links, 0) == "double crank" else 0, 1)
pin("C2 ground=ground(150) family", 1 if grashof_class(links, 3) == "crank rocker" else 0, 1)
pin("C2 ground=coupler(120) family", 1 if grashof_class(links, 1) == "crank rocker" else 0, 1)
pin("C2 ground=rocker(100) family", 1 if grashof_class(links, 2) == "double rocker" else 0, 1)
ng = (60, 200, 100, 150)
for gi, gname in [(0, "crank"), (1, "long side"), (2, "short side"), (3, "ground")]:
    pin(f"C2 non-Grashof ground={gname} triple rocker",
        1 if grashof_class(ng, gi) == "triple rocker" else 0, 1)
pin_exact("C2 non-Grashof margin: s+l=260 > p+q=250", (60 + 200) - (100 + 150), 10)

# transmission-angle stations: crank collinear with ground
g1, g2 = d - a, d + a
pin_exact("C2 overlap station g1 = 90", g1, 90)
pin_exact("C2 extended station g2 = 210", g2, 210)


def mu_at(g):
    cosv = (b * b + c * c - g * g) / (2 * b * c)
    return math.degrees(math.acos(max(-1.0, min(1.0, cosv))))


mu1 = mu_at(g1)
mu2_line = mu_at(g2)
mu2 = 180.0 - mu2_line  # the acute transmission read
mu_min = min(mu1, mu2)
pin("C2 mu1 at g=90", mu1, 47.2214423)
pin("C2 mu2 line angle at g=210", mu2_line, 145.1683008)
pin("C2 mu2 acute transmission read", mu2, 34.8316992)
pin("C2 mu_min", mu_min, 34.8316992)
pin("C2 mu_min fails the 40-deg guideline", 1 if mu_min < 40 else 0, 1)

print("== C3 slider-crank engine (seat 1.3) ==")
r, L = 50.0, 200.0
lam = r / L
pin_exact("C3 lambda = 0.25", lam, 0.25)


def x_piston(theta_deg, exact=True):
    th = math.radians(theta_deg)
    if exact:
        return r * (1 - math.cos(th)) + L * (1 - math.sqrt(1 - lam ** 2 * math.sin(th) ** 2))
    return r * (1 - math.cos(th)) + (r * lam / 4) * (1 - math.cos(2 * th))


for deg in (0, 30, 45, 60, 90, 120, 180):
    pin(f"C3 x({deg} deg)", x_piston(deg),
        {0: 0.0, 30: 8.2673814, 45: 17.7944641, 60: 29.7437581,
         90: 56.3508327, 120: 79.7437581, 180: 100.0}[deg])
pin_exact("C3 stroke identity x(180)-x(0) = 2r", x_piston(180) - x_piston(0), 2 * r)
pin_exact("C3 stroke = 100 mm", 2 * r, 100)
pin("C3 approx x(90)", x_piston(90, exact=False), 56.25)
pin("C3 two-roads delta at 90 deg", x_piston(90) - x_piston(90, exact=False), 0.1008327)
pin("C3 delta as % of stroke", 100 * (x_piston(90) - x_piston(90, exact=False)) / (2 * r), 0.1008327)
pin("C3 rod-angle amplitude asin(lambda) deg", math.degrees(math.asin(lam)), 14.4775122)

print("== C3b quick-return timing engine (our register) ==")
AC, CB, AP = 240.0, 90.0, 600.0
sin_half = CB / AC
pin_exact("C3b sin(90-alpha/2) = 0.375", sin_half, 0.375)
half = math.degrees(math.asin(sin_half))
alpha = 2 * (90 - half)
pin("C3b 90-alpha/2 deg", half, 22.0243128)
pin("C3b alpha deg", alpha, 135.9513744)
ratio = (360 - alpha) / alpha
pin("C3b time ratio (360-alpha)/alpha", ratio, 1.6480056)
stroke = 2 * AP * (CB / AC)
pin_exact("C3b stroke = 2*AP*CB/AC = 450", stroke, 450.0)

print("== C4 pair-failure + reliability register (seat 1.4) ==")
lam_f = 2e-5  # failures per hour
MTBF = 1 / lam_f
pin("C4 MTBF = 50,000 h", MTBF, 50000.0)
for t, w in [(10000, 0.8187308), (20000, 0.6703200), (50000, 0.3678794)]:
    pin(f"C4 R({t} h) = e^-lambda t", math.exp(-lam_f * t), w)
pin("C4 series R^4 at t=10,000", math.exp(-lam_f * 10000) ** 4, 0.4493290)
pin("C4 series identity R^4 = e^(-4*lambda*t) (machine precision)",
    math.exp(-lam_f * 10000) ** 4 - math.exp(-4 * lam_f * 10000), 0.0, tol=1e-9)
MTTR = 40.0
A = MTBF / (MTBF + MTTR)
pin("C4 availability", A, 0.9992006)
pin("C4 unavailability = MTTR/(MTBF+MTTR)", 1 - A, 0.0007994)
pin_exact("C4 wear life: 0.15 mm at 0.002 mm per 1,000 h -> 75,000 h",
          0.15 / 0.002 * 1000, 75000.0)
pin("C4 wear as fraction of MTBF", 75000 / MTBF, 1.5)

print(f"\npin_check_tm1: {n_checks - len(fails)}/{n_checks} checks, {len(fails)} FAIL")
if fails:
    for f in fails:
        print("  FAIL", f)
    raise SystemExit(1)
print("ALL GREEN")
