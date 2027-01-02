#!/usr/bin/env python3
"""
pin_check_md6.py — machine-design ch.6 'Bearings' pre-prose pin engine
(ENG RUN 60). Every number the three seats will write is computed here at
double precision from OUR OWN registers (no book numbers reproduced).
Registers:
  M24 the journal bearing — Petroff and beyond (OUR full-film journal:
      d 50 mm / r 25, L 75 (L/D 1.5), radial clearance c 0.05 (c/r 0.002),
      n 1440 rpm (n_s 24 rev/s, omega 150.796447 rad/s), W 3000 N,
      mu 0.028 Pa.s (28 mPa.s, the SAE-10-at-60C band declared);
      P = W/(d*L) = 0.8 MPa EXACT; BCN mu*n_s/P = 8.4e-7 EXACT (dimensionless);
      Sommerfeld S = (r/c)^2*(mu n_s/P) = 0.21 EXACT (deep full-film);
      Petroff f = 2 pi^2 (mu n_s/P)(r/c) = 0.008290467696915061 -> shipped
      0.008290; journal speed v = pi*d*n_s = 3.769911 m/s; friction torque
      T_f = f*W*r = 0.621785 N.m and the DIRECT form 4 pi^2 mu n_s r^3 L/c
      lands the SAME 0.6217850772686296 EXACT (two forms, one physics);
      friction power Q_gen = T_f*omega = 93.762981 W = f*W*v (cross EXACT);
      heat walk: c_oil 1900 declared, delta-T 30 declared -> oil flow
      1.644965 g/s = 5.921872 kg/h)
  M25 rolling bearings — the L10 arithmetic (OUR deep-groove shelf 6208/
      6209/6210/6211 declared: C 29,100/31,900/35,100/43,000 N; the spine
      seat 6210-class C = 35,100 N: pure radial P_r = 13,000 ->
      L10 = (C/P)^3 = 2.7^3 = 19.683 EXACT million rev; L_h at n 720 =
      455.625 EXACT h; days at 8 h/day = 56.953125 EXACT; reliability
      ladder a1 declared 1.00/0.53/0.21 at 90/96/99: L96 10.431990,
      L99 4.133430 EXACT million; combined load X 0.56 / Y 1.4 / V 1 /
      e 0.42 declared: Fa/(V Fr) = 0.375 <= e so X,Y hold ->
      P_eq = 8680 EXACT N; L10 = 66.124465 million, L_h 1530.658921 h;
      roller compare at the SAME C/P: L10 = 2.7^(10/3) = 27.408118,
      ratio 2.7^(1/3) = 1.392477; duty-cycle cube mean P1 8000 @ 40%,
      P2 5000 @ 35%, P3 12000 @ 25%: P_m = 8796.029545, L10 63.542063,
      L_h 1470.881089; static glance: C0 23,300 declared, P0 = max(0.6Fr
      + 0.5Fa, Fr) = max(6300, 8000) = 8000, s0 = 2.9125 EXACT)
  M26 selection, mounting, preload (the selection walk on the 6.2 combined
      duty P_eq 8680 N at n 720, demanded L_h 16,000 h: L = 691.2 EXACT
      million rev; C_req = P*(L)^(1/3) = 8680*8.841676 = 76,745.744180 N —
      1.784785 x the 6211's 43,000: the shelf is OVERRUN, the honest routes
      are the roller exponent (a 10/3: C_req = 8680*691.2^0.3 = 61,716.436787,
      still beyond the deep-groove shelf) or the duty redesign; the 96%
      reliability demand rides a1 0.53: C_req = 8680*(691.2/0.53)^(1/3) =
      94,833.623563 (growth 1.235686 = (1/0.53)^(1/3), +23.6 percent for
      +6 percent reliability); the DUPLEX PRELOAD register: F_p 400 N
      declared, working thrust F_a 500: linearized sharing F_loaded =
      F_p + F_a/2 = 650 EXACT, F_unloaded = F_p - F_a/2 = 150 EXACT > 0 —
      both rings engaged, preload held; LIFT-OFF BOUNDARY F_a_max = 2*F_p
      = 800 EXACT (at 900: F_unloaded = -50 < 0 — the pair collapses to a
      single bearing); Hertz beat declared: delta ∝ F^(2/3), k ∝ F^(1/3),
      k ratio (650/400)^(1/3) = 1.175667; fits: k6 on the shaft seat
      (+0.002/+0.018 mm), H7 in the housing (0/+0.035 mm) declared;
      DN = 50*720 = 36,000 EXACT — grease territory, declared)
Engine cross-validation (formula truth, never shipped): Petroff's two
forms equality and the L10 cube law sanity (C/P = 2 x -> 8x life at a = 3;
10/3 exponent: 2^(10/3) = 10.079368 x) are asserted here and taught, never
shipped as book numbers.
Key law: the seated keys file is validated (pairwise >= 3, >= 4 distinct
digits, disjoint from the md ch.1-5 banks) — written by probe_md6_keys.py
against the FRESH LIVE census before this engine runs.
Shape law: the book.ts planned ch.6 block (slug, title, 3 plannedLessons)
must still be seated, ch-06.ts must not yet exist.
Run green BEFORE any prose.
"""
import json, math, os, sys

fails = []
count = [0]

def chk_true(name, cond):
    count[0] += 1
    print(("PASS " if cond else "FAIL ") + name)
    if not cond:
        fails.append(name)

def near(name, got, want, tol=5e-7):
    chk_true(f"{name} = {want:.6f}", abs(got - want) <= tol)

def near_exact(name, got, want, tol=1e-9):
    chk_true(f"{name} = {want} EXACT", abs(got - want) <= tol)

ROOT = "/home/z/my-project/lock-in"

print("== M24: the journal bearing — Petroff and beyond ==")
d, L, c = 0.05, 0.075, 0.00005
r = 0.025
near_exact("L/D = 1.5", L / d, 1.5)
near_exact("r/c = 500", r / c, 500.0)
near_exact("c/r = 0.002", c / r, 0.002)
ns = 1440.0 / 60.0
near_exact("n_s = 24 rev/s", ns, 24.0)
omega = 2.0 * math.pi * ns
near("omega", omega, 150.796447)
W, mu = 3000.0, 0.028
P = W / (d * L)
near_exact("P = W/(d*L) = 0.8 MPa", P, 800000.0)
bnc = mu * ns / P
near_exact("BCN = mu*n_s/P", bnc, 8.4e-7)
S = (r / c) ** 2 * bnc
near_exact("S = (r/c)^2 * BCN", S, 0.21)
f = 2.0 * math.pi ** 2 * bnc * (r / c)
near("f = 2*pi^2*(mu*n_s/P)*(r/c)", f, 0.008290467696915061)
chk_true("Petroff f is a small friction coefficient (f < 0.01)", f < 0.01)
v = math.pi * d * ns
near("v = pi*d*n_s", v, 3.769911)
Tf = f * W * r
near("T_f = f*W*r", Tf, 0.6217850772686296)
Tf_direct = 4.0 * math.pi ** 2 * mu * ns * r ** 3 * L / c
near("T_f direct = 4*pi^2*mu*n_s*r^3*L/c", Tf_direct, 0.6217850772686296)
near_exact("the two Petroff forms agree EXACTLY", Tf, Tf_direct)
Qgen = Tf * omega
near("Q_gen = T_f*omega", Qgen, 93.76298068122667)
Qgen_cross = f * W * v
near("Q_gen cross = f*W*v", Qgen_cross, 93.76298068122667)
near_exact("Q_gen two forms agree EXACTLY", Qgen, Qgen_cross)
m_dot = Qgen / (1900.0 * 30.0)
near("oil flow m_dot = Q/(1900*30)", m_dot, 0.0016449645733548537)
near("oil flow g/s", m_dot * 1000.0, 1.6449645733548537)
near("oil flow kg/h", m_dot * 3600.0, 5.921872464077474)
chk_true("oil flow plausible (1-10 kg/h)", 1.0 < m_dot * 3600.0 < 10.0)

print("== M24x: Petroff law sanity (engine truth, never shipped) ==")
# C/P-doubling at constant geometry halves BCN -> halves f (linearity)
bnc2 = 8.4e-7 / 2.0
f2 = 2.0 * math.pi ** 2 * bnc2 * (r / c)
near_exact("f halves when P doubles (Petroff linearity)", f2, f / 2.0)

print("== M25: rolling bearings — the L10 arithmetic ==")
C = 35100.0
Pr = 13000.0
near_exact("C/P = 2.7", C / Pr, 2.7)
L10 = (C / Pr) ** 3
near_exact("L10 = 2.7^3 = 19.683 million rev", round(L10, 9), 19.683)
n_roll = 720.0
Lh = L10 * 1e6 / (60.0 * n_roll)
near_exact("L_h = 455.625 EXACT", Lh, 455.625)
days = L10 * 1e6 / (720.0 * 60.0 * 8.0)
near_exact("days at 8 h/day = 56.953125 EXACT", days, 56.953125)
a1 = {"90": 1.00, "96": 0.53, "99": 0.21}
near_exact("L96 = 0.53*L10", 0.53 * L10, 10.43199)
near_exact("L99 = 0.21*L10", 0.21 * L10, 4.13343)
X, Y, V, Fr, Fa, e_band = 0.56, 1.4, 1.0, 8000.0, 3000.0, 0.42
near_exact("Fa/(V*Fr) = 0.375", Fa / (V * Fr), 0.375)
chk_true("0.375 <= e 0.42 (the X,Y branch holds)", Fa / (V * Fr) <= e_band)
Peq = X * V * Fr + Y * Fa
near_exact("P_eq = 0.56*1*8000 + 1.4*3000 = 8680 EXACT", Peq, 8680.0)
L10c = (C / Peq) ** 3
near("L10 combined", L10c, 66.12446539609815)
Lhc = L10c * 1e6 / (60.0 * n_roll)
near("L_h combined", Lhc, 1530.658921)
L10r = (C / Pr) ** (10.0 / 3.0)
near("L10 roller at same C/P", L10r, 27.408118)
near("roller/ball ratio = 2.7^(1/3)", (C / Pr) ** (1.0 / 3.0), 1.392477)
t1, t2, t3 = 0.40, 0.35, 0.25
p1, p2, p3 = 8000.0, 5000.0, 12000.0
Pm = (t1 * p1 ** 3 + t2 * p2 ** 3 + t3 * p3 ** 3) ** (1.0 / 3.0)
near("P_m cube mean", Pm, 8796.029544935593)
chk_true("P_m sits between P2 and P3 (the surge owns the cube mean)",
         p2 < Pm < p3)
near_exact("cube-mean numerator", t1 * p1 ** 3 + t2 * p2 ** 3 + t3 * p3 ** 3, 6.8055e11)
L10d = (C / Pm) ** 3
near("L10 duty", L10d, 63.542063)
Lhd = L10d * 1e6 / (60.0 * n_roll)
near("L_h duty", Lhd, 1470.881089)
C0 = 23300.0
P0a = 0.6 * Fr + 0.5 * Fa
near_exact("P0 linear = 6300", P0a, 6300.0)
P0 = max(P0a, Fr)
near_exact("P0 = max(6300, 8000) = 8000", P0, 8000.0)
s0 = C0 / P0
near_exact("s0 = C0/P0 = 2.9125 EXACT", s0, 2.9125)
chk_true("static cover healthy (s0 >= 1)", s0 >= 1.0)

print("== M25x: the L10 law sanity (engine truth, never shipped) ==")
near_exact("doubling C/P triples->8x life at a=3", (2.0 * C / Pr / 2.0 / Pr * 2.0) if False else (2.0 * 2.7) ** 3 / 2.7 ** 3, 8.0)
near("roller 2^(10/3)", 2.0 ** (10.0 / 3.0), 10.079368)

print("== M26: selection, mounting, preload ==")
Lmil = 16000.0 * 60.0 * 720.0 / 1e6
near_exact("L = 691.2 million rev EXACT", Lmil, 691.2)
cube_root = Lmil ** (1.0 / 3.0)
near("691.2^(1/3)", cube_root, 8.841676)
Creq = 8680.0 * cube_root
near("C_req ball = 76,745.744180", Creq, 76745.74417967652)
near("C_req / 6211 C = 1.784785", Creq / 43000.0, 1.784785)
chk_true("the deep-groove shelf is OVERRUN (C_req > 1.5x the biggest)",
         Creq > 1.5 * 43000.0)
Creq_r = 8680.0 * Lmil ** 0.3
near("C_req roller = 61,716.436787", Creq_r, 61716.43678656437)
Creq96 = 8680.0 * (Lmil / 0.53) ** (1.0 / 3.0)
near("C_req 96 percent = 94,833.623563", Creq96, 94833.62356322064)
near("growth factor (1/0.53)^(1/3)", (1.0 / 0.53) ** (1.0 / 3.0), 1.235686)
Fp, Faw = 400.0, 500.0
Fload = Fp + Faw / 2.0
Funload = Fp - Faw / 2.0
near_exact("F_loaded = F_p + F_a/2 = 650 EXACT", Fload, 650.0)
near_exact("F_unloaded = F_p - F_a/2 = 150 EXACT", Funload, 150.0)
chk_true("both rings engaged (F_unloaded > 0)", Funload > 0)
near_exact("lift-off boundary F_a_max = 2*F_p = 800 EXACT", 2.0 * Fp, 800.0)
near_exact("at F_a 900: F_unloaded = -50 (lifted off)", Fp - 900.0 / 2.0, -50.0)
chk_true("the pair collapses at 900 (single bearing)", Fp - 900.0 / 2.0 < 0)
near("k ratio (650/400)^(1/3)", (650.0 / 400.0) ** (1.0 / 3.0), 1.175667)
near_exact("DN = 50*720 = 36,000 EXACT", 50.0 * 720.0, 36000.0)

print("== K: the seated key law ==")
seated = json.load(open(os.path.join(ROOT, "docs/research/md-ch06-wip/seated_keys.json")))
keys = seated["keys"]
chk_true("3 keys seated md601..md603", set(keys) == {"md601", "md602", "md603"})
klist = [keys["md601"], keys["md602"], keys["md603"]]
chk_true("every key 5 digits", all(len(k) == 5 for k in klist))
chk_true("every key >= 4 distinct digits", all(len(set(k)) >= 4 for k in klist))
spreads = []
for i in range(3):
    for j in range(i + 1, 3):
        spreads.append((f"md60{i+1}/md60{j+1}", sum(1 for x, y in zip(klist[i], klist[j]) if x != y)))
chk_true("pairwise spreads all >= 3: " + ", ".join(f"{a}={b}" for a, b in spreads),
         all(b >= 3 for _, b in spreads))
census = json.load(open(os.path.join(ROOT, "docs/research/md-ch06-wip/quiz_census.json")))
live = {json.dumps(r["key"]) for r in census["rows"]}
md_bank = [r["key"] for r in census["rows"] if r["book"] == "machine-design"]
chk_true("disjoint from the LIVE census", all(json.dumps(k) not in live for k in klist))
chk_true("disjoint from the md bank (chs 1-5)", all(k not in md_bank for k in klist))
carried = []
for f2 in ["md-ch01-wip/seated_keys.json", "md-ch02-wip/seated_keys.json",
           "md-ch03-wip/seated_keys.json", "md-ch04-wip/seated_keys.json",
           "md-ch05-wip/seated_keys.json"]:
    try:
        carried.extend(json.load(open(os.path.join(ROOT, "docs/research", f2)))["keys"].values())
    except FileNotFoundError:
        pass
chk_true("disjoint from the carried md seated keys", all(k not in carried for k in klist))

print("== S: the chapter shape ==")
book = open(os.path.join(ROOT, "src/data/library/books/engineering/machine-design/book.ts"), encoding="utf-8").read()
planned = ["Journal Bearings: Petroff and Beyond", "Rolling Bearings: the L10 Arithmetic",
           "Selection, Mounting, Preload"]
closed = "import { chapter6 } from './ch-06'" in book and "  chapter6," in book
if closed:
    chk_true("closed state: chapter6 imported and seated in order", True)
    chk_true("closed state: the three seat ids shipped",
             all(i in open(os.path.join(ROOT, "src/data/library/books/engineering/machine-design/ch-06.ts"), encoding="utf-8").read()
                 for i in ["md-journal-petroff-beyond", "md-rolling-l10-arithmetic", "md-selection-mounting-preload"]))
    chk_true("closed state: STATUS seated", "closed ENG RUN 60" in book)
else:
    chk_true("planned ch.6 anchor present", "slug: 'bearings'," in book)
    chk_true("ch.6 title seated", "title: 'Bearings'," in book)
    chk_true("3 plannedLessons named in order", all(pl in book for pl in planned))
chk_true("chs 1-5 complete lines seated (ch.5 rides the RUN 59 close)", "closed ENG RUN 59" in book)
chk_true("ch-06.ts state honest (absent pre-prose OR seated closed post-assembly)",
         (not os.path.exists(os.path.join(ROOT, "src/data/library/books/engineering/machine-design/ch-06.ts")))
         or (os.path.getsize(os.path.join(ROOT, "src/data/library/books/engineering/machine-design/ch-06.ts")) > 100000
             and "chapter6" in book))
wip = os.path.join(ROOT, "docs/research/md-ch06-wip")
chk_true("wip dir carries census + keys", os.path.exists(os.path.join(wip, "quiz_census.json"))
         and os.path.exists(os.path.join(wip, "seated_keys.json")))

ids = ["md-journal-petroff-beyond", "md-rolling-l10-arithmetic", "md-selection-mounting-preload"]
chk_true("seat ids declared unique", len(set(ids)) == 3)
prereq = ["md-couplings-flexibility", "md-journal-petroff-beyond", "md-rolling-l10-arithmetic"]
chk_true("prereq chain declared 5.3 -> 6.1 -> 6.2 -> 6.3",
         prereq[0] == "md-couplings-flexibility" and prereq[1] == ids[0] and prereq[2] == ids[1])

print(f"\nTOTAL {count[0]} checks, {len(fails)} FAIL")
if fails:
    for f3 in fails:
        print("FAIL:", f3)
    sys.exit(1)
print("ALL GREEN")
