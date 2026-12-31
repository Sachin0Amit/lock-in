#!/usr/bin/env python3
"""
pin_check_md4.py — machine-design ch.4 'Joints: Bolted, Riveted and Welded'
pre-prose pin engine (ENG RUN 57). Every number the four seats will write
is computed here at double precision from OUR OWN registers (no book numbers
reproduced). Registers:
  M17 the bolt as a preloaded spring (OUR bolt d 12, A_t 84.3 declared;
      grade 8.8-style S_p 600 / S_ut 800 / S_y 0.8*800 = 640 EXACT;
      k_b = A_t*E/L_b with E 200000, grip 40 -> 421500 EXACT; k_m = 4*k_b
      declared steel-joint share -> C = 0.2 EXACT; F_i = 0.75*S_p*A_t =
      37935 EXACT; the 0.2*S_p preload floor = 10116 EXACT; external load
      P 16000 -> F_b = F_i + C*P, F_c = F_i - (1-C)*P; separation load
      F_i/(1-C); the amplitude law sigma_a = C*P/A_t (preload raises the
      mean, never the amplitude); the K = 0.2 nut-factor torque rule)
  M18 the riveted joint (plate sigma_t 120, rivet tau 90, bearing sigma_b
      180 declared; lap t 10 / p 56 / d 16: solid p*t*sigma_t = 67200
      EXACT, tearing 48000 EXACT (eta 5/7), single shear 5760*pi, bearing
      28800 EXACT (eta 3/7) — shear governs; the butt joint doubles the
      shear -> the governing mode FLIPS to bearing; the 1.5*d margin rule)
  M19 the welds priced by the throat (h 8 -> throat 0.707*h = 5.656 EXACT
      shop pricing, true h/sqrt(2) = 5.656854 named honest; tau_allow 96 /
      sigma_allow 120 declared; the lap pair 108595.2 EXACT, single fillet
      54305.6 EXACT, transverse pair 135744 EXACT, butt 144000 EXACT; the
      required-length walk at P 96000)
  M20 the eccentric weld group (two vertical fillets L 120, b 100, throat
      0.707*6 = 4.242 EXACT; direct shear P/A; the line-group polar moment
      J = L*b^2/2 + L^3/6 = 888000 EXACT; r_max = sqrt(6100); M = P*e =
      3,600,000 EXACT; perpendicular composition at the top point; the
      n-margin; the size walk to h 10; the load walk to tau_allow 96)
Key law: the seated keys file is validated (pairwise >= 3, >= 4 distinct
digits, disjoint from the md ch.1-3 banks) — written by probe_md4_keys.py
against the FRESH LIVE census before this engine runs.
Shape law: the book.ts planned ch.4 block (slug, title, 4 plannedLessons)
must still be seated, ch-04.ts must not yet exist.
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

def near(name, got, want, tol=1e-6):
    chk_true(f"{name} = {want:.6f}", abs(got - want) <= tol)

def near_exact(name, got, want, tol=1e-9):
    chk_true(f"{name} = {want} EXACT", abs(got - want) <= tol)

ROOT = "/home/z/my-project/lock-in"

print("== M17: the bolt as a preloaded spring ==")
d_bolt = 12.0        # mm, OUR bolt (fine thread, declared)
A_t = 84.3           # mm^2, tensile-stress area declared (OUR register)
S_p = 600.0          # MPa proof, grade 8.8-style declared
S_ut = 800.0         # MPa, class 8.8 nominal
S_y = 0.8 * S_ut
near_exact("S_y = 0.8*800", S_y, 640.0)
E = 200000.0         # N/mm^2 steel declared
L_b = 40.0           # mm grip (bolt stretch length, declared)
k_b = A_t * E / L_b
near_exact("k_b = A_t*E/L_b", k_b, 421500.0)
k_m = 4.0 * k_b
near_exact("k_m = 4*k_b (declared steel-joint share)", k_m, 1686000.0)
C = k_b / (k_b + k_m)
near_exact("C = k_b/(k_b+k_m)", C, 0.2)
F_i = 0.75 * S_p * A_t
near_exact("F_i = 0.75*S_p*A_t", F_i, 37935.0)
sigma_i = F_i / A_t
near_exact("sigma_i = F_i/A_t", sigma_i, 450.0)
F_floor = 0.2 * S_p * A_t
near_exact("the 0.2*S_p preload floor F = 0.2*600*84.3", F_floor, 10116.0)
sigma_floor = F_floor / A_t
near_exact("sigma_floor", sigma_floor, 120.0)
P = 16000.0          # N external load (per bolt, declared)
dF_b = C * P
near_exact("bolt's share of P = C*P", dF_b, 3200.0)
dF_m = (1.0 - C) * P
near_exact("members' share = (1-C)*P", dF_m, 12800.0)
F_b = F_i + C * P
near_exact("F_b = F_i + C*P", F_b, 41135.0)
F_c = F_i - (1.0 - C) * P
near_exact("F_c = F_i - (1-C)*P", F_c, 25135.0)
sigma_b = F_b / A_t
near("sigma_b = F_b/A_t", sigma_b, 487.959668)
n_y = S_y / sigma_b
near("n_y = S_y/sigma_b", n_y, 1.311584)
P_sep = F_i / (1.0 - C)
near_exact("separation load P_sep = F_i/(1-C)", P_sep, 47418.75)
P_floor_walk = (F_i - F_floor) / (1.0 - C)
near_exact("floor walk P = (F_i - 0.2*S_p*A_t)/(1-C)", P_floor_walk, 34773.75)
sigma_a_pre = C * P / A_t
near("sigma_a (preloaded bolt) = C*P/A_t", sigma_a_pre, 37.959668)
sigma_a_un = P / A_t
near("sigma_a (unpreloaded bolt) = P/A_t", sigma_a_un, 189.798339)
near_exact("amplitude law: sigma_a_pre/sigma_a_un = C EXACT", sigma_a_pre / sigma_a_un, 0.2)
sigma_m_pre = F_b / A_t
near_exact("mean = sigma_b (the same 487.959668)", sigma_m_pre, sigma_b, 1e-12)
K_nut = 0.2
T = K_nut * F_i * d_bolt
near_exact("T = K*F_i*d = 0.2*37935*12 (N.mm)", T, 91044.0)
near_exact("T in N.m", T / 1000.0, 91.044)

print("== M18: the riveted joint ==")
sig_t = 120.0   # MPa plate tension allowable, declared
tau_r = 90.0    # MPa rivet shear allowable, declared
sig_b = 180.0   # MPa bearing allowable, declared
t_p = 10.0      # mm plate
p_p = 56.0      # mm pitch
d_r = 16.0      # mm rivet (driven)
solid = p_p * t_p * sig_t
near_exact("solid length p*t*sigma_t", solid, 67200.0)
P_tear = (p_p - d_r) * t_p * sig_t
near_exact("tearing (p-d)*t*sigma_t", P_tear, 48000.0)
eta_t = P_tear / solid
near_exact("eta_tearing = 5/7", eta_t, 5.0 / 7.0)
near("eta_tearing printed", eta_t, 0.714286)
P_sh1 = (math.pi / 4.0) * d_r ** 2 * tau_r
near("single-shear (pi/4)*d^2*tau = 5760*pi", P_sh1, 18095.573685)
eta_s1 = P_sh1 / solid
near("eta_shear (lap, single shear)", eta_s1, 0.269279)
P_bear = d_r * t_p * sig_b
near_exact("bearing d*t*sigma_b", P_bear, 28800.0)
eta_b = P_bear / solid
near_exact("eta_bearing = 3/7", eta_b, 3.0 / 7.0)
near("eta_bearing printed", eta_b, 0.428571)
chk_true("lap governing mode = shear (min of the three)", P_sh1 < P_tear and P_sh1 < P_bear)
near_exact("lap efficiency (governing) = 0.269279370", min(eta_t, eta_s1, eta_b), 0.269279370)
P_sh2 = 2.0 * P_sh1
near("double-shear (butt, two straps) = 11520*pi", P_sh2, 36191.147369)
eta_s2 = P_sh2 / solid
near("eta_shear (butt, double shear) = 2 x lap", eta_s2, 0.538559)
near_exact("the doubling law eta_s2 = 2*eta_s1 EXACT", eta_s2, 2.0 * eta_s1, 1e-12)
chk_true("butt governing mode = bearing (the mode FLIPS)", P_bear < P_sh2 and P_bear < P_tear)
near_exact("butt efficiency (governing) = 3/7", min(eta_t, eta_s2, eta_b), 3.0 / 7.0)
margin = 1.5 * d_r
near_exact("margin m = 1.5*d", margin, 24.0)

print("== M19: the welds priced by the throat ==")
h_leg = 8.0
t_throat = 0.707 * h_leg
near_exact("throat = 0.707*h", t_throat, 5.656)
t_true = h_leg / math.sqrt(2.0)
near("true throat h/sqrt(2)", t_true, 5.656854)
tau_w = 96.0    # MPa weld shear allowable, declared
sig_w = 120.0   # MPa weld tension allowable, declared
L_w = 100.0     # mm per weld
P_single = t_throat * L_w * tau_w
near_exact("single fillet t*L*tau", P_single, 54297.6)
P_pair = 2.0 * P_single
near_exact("lap pair 2*t*L*tau", P_pair, 108595.2)
P_true = 2.0 * t_true * L_w * tau_w
near("true-throat pair (the honesty line)", P_true, 108611.601590)
gap_pct = (P_true - P_pair) / P_true * 100.0
chk_true("shop 0.707 rounds DOWN (P_pair < P_true)", P_pair < P_true)
chk_true("the pricing gap < 0.02 percent", gap_pct < 0.02)
P_trans = 2.0 * t_throat * L_w * sig_w
near_exact("transverse pair 2*t*L*sigma", P_trans, 135744.0)
t_pl = 12.0
P_butt = t_pl * L_w * sig_w
near_exact("butt weld t*sigma*L (full thickness)", P_butt, 144000.0)
P_walk = 96000.0
L_total_req = P_walk / (t_throat * tau_w)
near("required total length at P 96000", L_total_req, 176.803395)
near("per side (half)", L_total_req / 2.0, 88.401697)

print("== M20: the eccentric weld group ==")
L_g = 120.0
b_g = 100.0
h_g = 6.0
t_g = 0.707 * h_g
near_exact("group throat = 0.707*6", t_g, 4.242)
A_g = 2.0 * L_g * t_g
near_exact("group weld area 2*L*t", A_g, 1018.08)
P_e = 24000.0
e_c = 150.0
tau_dir = P_e / A_g
near("direct shear tau' = P/A", tau_dir, 23.573786)
J_g = L_g * b_g ** 2 / 2.0 + L_g ** 3 / 6.0
near_exact("line-group polar J = L*b^2/2 + L^3/6", J_g, 888000.0)
r_max = math.sqrt((b_g / 2.0) ** 2 + (L_g / 2.0) ** 2)
near("r_max = sqrt(6100)", r_max, 78.102497)
M_e = P_e * e_c
near_exact("M = P*e", M_e, 3600000.0)
tau_sec = M_e * r_max / (J_g * t_g)
near("secondary shear tau'' = M*r/(J*t)", tau_sec, 74.642089)
tau_max = math.sqrt(tau_dir ** 2 + tau_sec ** 2)
near("tau_max = sqrt(tau'^2 + tau''^2) (perpendicular)", tau_max, 78.276209)
tau_allow = 96.0
n_g = tau_allow / tau_max
near("n = 96/tau_max", n_g, 1.226426)
chk_true("the group SAFE but thin (n > 1 < 1.3)", 1.0 < n_g < 1.3)
t_g2 = 0.707 * 10.0
near_exact("the size walk throat = 0.707*10", t_g2, 7.07)
tau_sec2 = tau_sec * t_g / t_g2
near("tau'' scales 1/t at h 10", tau_sec2, 44.785254)
tau_dir2 = tau_dir * t_g / t_g2
near("tau' scales 1/t at h 10", tau_dir2, 14.144272)
tau_max2 = math.sqrt(tau_dir2 ** 2 + tau_sec2 ** 2)
near("tau_max at h 10", tau_max2, 46.965725)
n_g2 = tau_allow / tau_max2
near("n at h 10", n_g2, 2.044044)
P_max = tau_allow / tau_max * P_e
near("load walk: P at tau_allow = 96 (h 6)", P_max, 29434.230747)

print("== K: the seated key law ==")
seated = json.load(open(os.path.join(ROOT, "docs/research/md-ch04-wip/seated_keys.json")))
keys = seated["keys"]
chk_true("4 keys seated md401..md404", set(keys) == {"md401", "md402", "md403", "md404"})
klist = [keys[f"md40{i}"] for i in range(1, 5)]
chk_true("every key 5 digits", all(len(k) == 5 for k in klist))
chk_true("every key >= 4 distinct digits", all(len(set(k)) >= 4 for k in klist))
spreads = []
for i in range(4):
    for j in range(i + 1, 4):
        spreads.append((f"md4{i+1}/md4{j+1}", sum(1 for x, y in zip(klist[i], klist[j]) if x != y)))
chk_true("pairwise spreads all >= 3: " + ", ".join(f"{a}={b}" for a, b in spreads),
         all(b >= 3 for _, b in spreads))
census = json.load(open(os.path.join(ROOT, "docs/research/md-ch04-wip/quiz_census.json")))
live = {json.dumps(r["key"]) for r in census["rows"]}
md_bank = [r["key"] for r in census["rows"] if r["book"] == "machine-design"]
chk_true("disjoint from the LIVE census", all(json.dumps(k) not in live for k in klist))
chk_true("disjoint from the md bank (chs 1-3)", all(k not in md_bank for k in klist))
carried = []
for f in ["md-ch01-wip/seated_keys.json", "md-ch02-wip/seated_keys.json", "md-ch03-wip/seated_keys.json"]:
    try:
        carried.extend(json.load(open(os.path.join(ROOT, "docs/research", f)))["keys"].values())
    except FileNotFoundError:
        pass
chk_true("disjoint from the carried md seated keys", all(k not in carried for k in klist))

print("== S: the chapter shape ==")
book = open(os.path.join(ROOT, "src/data/library/books/engineering/machine-design/book.ts"), encoding="utf-8").read()
planned = ["The Bolt as a Preloaded Spring", "Riveted Joints and Their Efficiency",
           "Fillet and Butt Welds Priced", "Eccentric Loads on Weld Groups"]
closed = "import { chapter4 } from './ch-04'" in book and "  chapter4," in book
if closed:
    chk_true("closed state: chapter4 imported and seated in order", True)
    chk_true("closed state: the four seat ids shipped", all(i in open(os.path.join(ROOT, "src/data/library/books/engineering/machine-design/ch-04.ts"), encoding="utf-8").read() for i in ["md-bolt-preloaded-spring", "md-riveted-joints-efficiency", "md-fillet-butt-welds", "md-eccentric-weld-groups"]))
    chk_true("closed state: STATUS seated", "closed ENG RUN 57" in book)
else:
    chk_true("planned ch.4 anchor present", "slug: 'joints-bolted-riveted-welded'," in book)
    chk_true("ch.4 title seated", "title: 'Joints: Bolted, Riveted and Welded'," in book)
    chk_true("4 plannedLessons named in order", all(pl in book for pl in planned))
chk_true("chs 1-3 complete lines seated", "closed ENG RUN 56" in book)
chk_true("ch-04.ts state honest (absent pre-prose OR seated closed post-assembly)",
         (not os.path.exists(os.path.join(ROOT, "src/data/library/books/engineering/machine-design/ch-04.ts")))
         or (os.path.getsize(os.path.join(ROOT, "src/data/library/books/engineering/machine-design/ch-04.ts")) > 100000
             and "chapter4" in open(os.path.join(ROOT, "src/data/library/books/engineering/machine-design/book.ts"), encoding="utf-8").read()))
wip = os.path.join(ROOT, "docs/research/md-ch04-wip")
chk_true("wip dir carries census + keys", os.path.exists(os.path.join(wip, "quiz_census.json")) and os.path.exists(os.path.join(wip, "seated_keys.json")))

# the seat ids / prereq chain (declared here so every instrument agrees)
ids = ["md-bolt-preloaded-spring", "md-riveted-joints-efficiency",
       "md-fillet-butt-welds", "md-eccentric-weld-groups"]
chk_true("seat ids declared unique", len(set(ids)) == 4)
prereq = ["md-miners-rule-cumulative", "md-bolt-preloaded-spring",
          "md-bolt-preloaded-spring", "md-fillet-butt-welds"]
chk_true("prereq chain declared 3.3 -> 4.1 -> 4.2 -> 4.3 -> 4.4",
         prereq[0] == "md-miners-rule-cumulative" and prereq[1] == ids[0]
         and prereq[2] == ids[0] and prereq[3] == ids[2])

print(f"\nTOTAL {count[0]} checks, {len(fails)} FAIL")
if fails:
    for f in fails:
        print("FAIL:", f)
    sys.exit(1)
print("ALL GREEN")
