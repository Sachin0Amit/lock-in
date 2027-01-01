#!/usr/bin/env python3
"""
pin_check_md5.py — machine-design ch.5 'Shafts, Keys and Couplings'
pre-prose pin engine (ENG RUN 59). Every number the three seats will write
is computed here at double precision from OUR OWN registers (no book numbers
reproduced). Registers:
  M21 the shaft design equation (OUR countershaft: alternating bending
      M_a 300000 N.mm (fully reversed on a rotating shaft), steady torque
      T_m 200000 N.mm; steel S_ut 700 / S_y 0.8*700 = 560 EXACT;
      Se' = 0.5*700 = 350 EXACT; ka = 4.51*700^-0.265 machined (the ch.3
      register); kb iterated (the honest loop), ke 0.897 at 90 percent;
      Kf 1.5 / Kfs 1.4 declared (the keyway/shoulder concentration priced,
      the Kt band 2.0-2.14 end-milled named in 5.2); n_f 2 declared;
      A = 2*Kf*Ma (Ta = 0) and B = sqrt(3)*Kfs*Tm; the four DE loci in
      shaft diameter form — Goodman linear sum vs ASME-elliptic quadrature,
      Gerber the permissive parabola, Soderberg the conservative yield
      floor; the kb iteration walk to convergence; the ladder round-UP;
      the shipped-margin walk; the quick-conservative yield check)
  M22 the keys and splines priced (OUR square key 12x12 on the 40-mm shaft
      of 5.1 at T 200000 N.mm: F = 2T/d = 10000 EXACT; shear w*L = 840,
      bearing (t/2)*L = 420; tau 11.904762 / sigma_b 23.809524; allowables
      declared 60/100: n 5.04 EXACT / 4.2 EXACT — bearing governs; the
      capacity ladder 1008/840 N.m; the required-length walk at n=2;
      the flat 12x8 pays exactly 2/3; the 8-spline register: capacity
      604.8 N.m, per-face 1190.476 N at tau 4.960317, n 3.024 EXACT)
  M23 the couplings (OUR protected flange coupling on the 40-mm pair at
      T 200000: 4 bolts M12 on PCD 120 — F = 2T/(n*D1) = 833.333 N,
      tau 7.368284, n 5.428672; the flange shear at the hub junction
      0.994718 (cast-iron chunky, n 25.13); the muff body 0.142103; the
      bushed-pin register: M_pin = F*30 = 25000 EXACT, sigma 62.169900,
      n 1.286796, d_req 14.710137 -> the M16 shipped pin; the rubber bush
      pressure 1.860119 vs declared 2.0: n 1.0752 — THE BUSH IS THE
      GOVERNING ELEMENT, flexibility is paid in rubber)
Engine cross-validation (formula truth, never shipped): the four DE loci
reproduce the corroborated university Ch7 walk (rounded inputs Kf 1.58,
Kfs 1.39, d 1.100 in, M_a 1260 lbf.in, T_m 1100 lbf.in, S_ut 105 kpsi,
S_y 82 kpsi, Se 29.3 kpsi) within its own printed rounding — Goodman 1.62,
Gerber 1.86, elliptic 1.87, Soderberg 1.55 (notes print 1.62/1.87/1.88/1.56;
the +/-0.02 band is the notes' own input rounding).
Key law: the seated keys file is validated (pairwise >= 3, >= 4 distinct
digits, disjoint from the md ch.1-4 banks) — written by probe_md5_keys.py
against the FRESH LIVE census before this engine runs.
Shape law: the book.ts planned ch.5 block (slug, title, 3 plannedLessons)
must still be seated, ch-05.ts must not yet exist.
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

print("== M21: the shaft design equation ==")
S_ut = 700.0
S_y = 0.8 * S_ut
near_exact("S_y = 0.8*700", S_y, 560.0)
Sep = 0.5 * S_ut
near_exact("Se' = 0.5*700", Sep, 350.0)
ka = 4.51 * S_ut ** -0.265
near("ka = 4.51*700^-0.265", ka, 0.794741)
ke = 0.897
Kf = 1.5
Kfs = 1.4
Ma = 300000.0
Tm = 200000.0
Ta = 0.0
Mm = 0.0
nf = 2.0
A = 2.0 * Kf * Ma
near_exact("A = 2*Kf*Ma (Ta = 0)", A, 900000.0)
B = math.sqrt(3.0) * Kfs * Tm
near("B = sqrt(3)*Kfs*Tm", B, 484974.226119)

def d_goodman(Se):
    return ((16.0 * nf / math.pi) * (A / Se + B / S_ut)) ** (1.0 / 3.0)

def d_asme(Se):
    return ((16.0 * nf / math.pi) * math.sqrt((A / Se) ** 2 + (B / S_y) ** 2)) ** (1.0 / 3.0)

kb0 = 0.85
Se1 = Sep * ka * kb0 * ke
near("Se1 at kb 0.85", Se1, 212.082568)
d1g = d_goodman(Se1)
d1a = d_asme(Se1)
near("iter1 d DE-Goodman", d1g, 36.909512)
near("iter1 d DE-ASME-elliptic", d1a, 35.334530)
chk_true("Goodman governs iter1 (bigger d)", d1g > d1a)
kb1 = 1.24 * d1g ** -0.107
near("kb1 at d1", kb1, 0.842826)
Se2 = Sep * ka * kb1 * ke
near("Se2", Se2, 210.292574)
d2g = d_goodman(Se2)
near("iter2 d DE-Goodman", d2g, 36.999319)
kb2 = 1.24 * d2g ** -0.107
near("kb2 at d2", kb2, 0.842607)
Se3 = Sep * ka * kb2 * ke
near("Se3", Se3, 210.237898)
d3g = d_goodman(Se3)
near("iter3 d DE-Goodman (converged)", d3g, 37.002079)
drift = abs(d_goodman(Sep * ka * (1.24 * d3g ** -0.107) * ke) - d3g) / d3g * 100.0
chk_true("drift < 0.001 percent (converged)", drift < 0.001)
d_asme_conv = d_asme(Se3)
near("converged d ASME-elliptic", d_asme_conv, 35.433483)
chk_true("Goodman governs the design (37.00 > 35.43)", d3g > d_asme_conv)
d_ladder = 40.0
kbL = 1.24 * d_ladder ** -0.107
near("kb at 40", kbL, 0.835605)
SeL = Sep * ka * kbL * ke
near("Se at 40", SeL, 208.491001)
n_ship = math.pi * d_ladder ** 3 / (16.0 * (A / SeL + B / S_ut))
near("n shipped at 40 mm (Goodman)", n_ship, 2.508481)
chk_true("shipped margin >= design nf", n_ship >= nf)
sig_a = 32.0 * Kf * Ma / (math.pi * d_ladder ** 3)
near("sigma_a at 40", sig_a, 71.619724)
tau_m = 16.0 * Kfs * Tm / (math.pi * d_ladder ** 3)
near("tau_m at 40", tau_m, 22.281692)
sig_m = math.sqrt(3.0) * tau_m
near("sigma_m (vm of tau)", sig_m, 38.593023)
sigp_max = math.sqrt(sig_a ** 2 + sig_m ** 2 + sig_a * sig_m)
near("sigma' max", sigp_max, 96.864999)
n_y = S_y / sigp_max
near("n_y at 40", n_y, 5.781242)
quick = sig_a + sig_m
near("quick conservative sigma_a+sigma_m", quick, 110.212747)
chk_true("quick >= honest sigma'max", quick > sigp_max)
near("n_y quick", S_y / quick, 5.081082)

print("== M21x: the four loci cross-validated (engine truth, never shipped) ==")
Kf_r, Kfs_r = 1.58, 1.39
Ma_r, Tm_r = 1260.0, 1100.0
Sut_r, Sy_r, Se_r, d_r = 105000.0, 82000.0, 29300.0, 1.100
spa = 32.0 * Kf_r * Ma_r / (math.pi * d_r ** 3)
spm = math.sqrt(3.0) * 16.0 * Kfs_r * Tm_r / (math.pi * d_r ** 3)
near("REF sigma_a", spa, 15235.253407)
near("REF sigma_m", spm, 10133.516227)
n_good = 1.0 / (spa / Se_r + spm / Sut_r)
n_sod = 1.0 / (spa / Se_r + spm / Sy_r)
n_ell = 1.0 / math.sqrt((spa / Se_r) ** 2 + (spm / Sy_r) ** 2)
a_ = spa / Se_r
b_ = (spm / Sut_r) ** 2
n_ger = (-a_ + math.sqrt(a_ ** 2 + 4.0 * b_)) / (2.0 * b_)
chk_true("REF Goodman = 1.62", abs(n_good - 1.62) < 0.02)
chk_true("REF Gerber = 1.86 (notes print 1.87)", abs(n_ger - 1.86) < 0.02)
chk_true("REF elliptic = 1.87 (notes print 1.88)", abs(n_ell - 1.87) < 0.02)
chk_true("REF Soderberg = 1.55 (notes print 1.56)", abs(n_sod - 1.55) < 0.02)
chk_true("locus ordering Soderberg < Goodman < Gerber < elliptic",
         n_sod < n_good < n_ger < n_ell)

print("== M22: the keys and splines priced ==")
d_k = 40.0
T_k = 200000.0
F_k = 2.0 * T_k / d_k
near_exact("F = 2T/d", F_k, 10000.0)
w_k, t_k, L_k = 12.0, 12.0, 70.0
As = w_k * L_k
near_exact("A_shear = w*L", As, 840.0)
Ab = (t_k / 2.0) * L_k
near_exact("A_bearing = (t/2)*L", Ab, 420.0)
tau_k = F_k / As
near("tau = F/(w*L)", tau_k, 11.904762)
sig_b = F_k / Ab
near("sigma_b = F/((t/2)*L)", sig_b, 23.809524)
tau_al, sig_al = 60.0, 100.0
n_sh = tau_al / tau_k
near_exact("n_shear = 60/11.904762", n_sh, 5.04)
n_be = sig_al / sig_b
near_exact("n_bearing = 100/23.809524", n_be, 4.2)
chk_true("bearing governs (4.2 < 5.04)", n_be < n_sh)
Tcap_s = tau_al * w_k * L_k * d_k / 2.0
near_exact("T cap shear", Tcap_s, 1008000.0)
near_exact("T cap shear N.m", Tcap_s / 1000.0, 1008.0)
Tcap_b = sig_al * (t_k / 2.0) * L_k * d_k / 2.0
near_exact("T cap bearing", Tcap_b, 840000.0)
near_exact("T cap bearing N.m", Tcap_b / 1000.0, 840.0)
near_exact("governing n vs T", min(Tcap_s, Tcap_b) / T_k, 4.2)
Lreq_s = 2.0 * T_k / (tau_al * w_k * d_k)
near("L req shear at T", Lreq_s, 13.888889)
Lreq_b = 2.0 * T_k / (sig_al * (t_k / 2.0) * d_k)
near("L req bearing at T", Lreq_b, 16.666667)
chk_true("bearing length governs", Lreq_b > Lreq_s)
chk_true("the 70-mm key clears both walks", L_k > Lreq_b and L_k > Lreq_s)
t_flat = 8.0
Tcap_flat = sig_al * (t_flat / 2.0) * L_k * d_k / 2.0
near_exact("flat 12x8 T cap", Tcap_flat, 560000.0)
near_exact("flat/square ratio = 2/3", Tcap_flat / Tcap_b, 2.0 / 3.0)
Ns, h_s, Ls, rm = 8.0, 4.0, 60.0, 21.0
Tcap_sp = 15.0 * Ns * h_s * Ls * rm
near_exact("spline capacity", Tcap_sp, 604800.0)
near("spline capacity N.m", Tcap_sp / 1000.0, 604.8)
near("spline/key ratio", Tcap_sp / Tcap_b, 0.72)
F_face = T_k / (Ns * rm)
near("per-face force", F_face, 1190.476190)
tau_face = F_face / (h_s * Ls)
near("tau per face", tau_face, 4.960317)
near_exact("n per face", 15.0 / tau_face, 3.024)

print("== M23: the couplings ==")
d_c, T_c = 40.0, 200000.0
n_bolts, D1, db = 4.0, 120.0, 12.0
F_bolt = 2.0 * T_c / (n_bolts * D1)
near("F per bolt = 2T/(n*D1)", F_bolt, 833.333333)
Abolt = math.pi / 4.0 * db ** 2
tau_bolt = F_bolt / Abolt
near("tau bolt", tau_bolt, 7.368284)
n_bolt = 40.0 / tau_bolt
near("n bolt vs 40", n_bolt, 5.428672)
th, tf = 80.0, 20.0
tau_f = 2.0 * T_c / (math.pi * th ** 2 * tf)
near("flange shear at hub junction", tau_f, 0.994718)
n_fl = 25.0 / tau_f
near("n flange vs 25 (cast iron)", n_fl, 25.132741)
chk_true("cast-iron flange chunky (n > 20)", n_fl > 20.0)
Lm, Dm = 140.0, 80.0
tau_muff = 2.0 * T_c / (math.pi * Dm ** 2 * Lm)
near("muff body shear", tau_muff, 0.142103)
dp, arm = 16.0, 30.0
M_pin = F_bolt * arm
near_exact("M pin = F*arm", M_pin, 25000.0)
sig_pin = 32.0 * M_pin / (math.pi * dp ** 3)
near("sigma pin", sig_pin, 62.169900)
n_pin = 80.0 / sig_pin
near("n pin vs 80", n_pin, 1.286796)
dp_req = (32.0 * M_pin / (math.pi * 80.0)) ** (1.0 / 3.0)
near("d pin required", dp_req, 14.710137)
chk_true("M16 clears the requirement", dp > dp_req)
lbush = 28.0
p_bush = F_bolt / (dp * lbush)
near("bush bearing pressure", p_bush, 1.860119)
n_bush = 2.0 / p_bush
near("n bush vs 2.0", n_bush, 1.0752)
chk_true("the bush governs the flexible coupling (n_bush < n_pin)", n_bush < n_pin)

print("== K: the seated key law ==")
seated = json.load(open(os.path.join(ROOT, "docs/research/md-ch05-wip/seated_keys.json")))
keys = seated["keys"]
chk_true("3 keys seated md501..md503", set(keys) == {"md501", "md502", "md503"})
klist = [keys["md501"], keys["md502"], keys["md503"]]
chk_true("every key 5 digits", all(len(k) == 5 for k in klist))
chk_true("every key >= 4 distinct digits", all(len(set(k)) >= 4 for k in klist))
spreads = []
for i in range(3):
    for j in range(i + 1, 3):
        spreads.append((f"md50{i+1}/md50{j+1}", sum(1 for x, y in zip(klist[i], klist[j]) if x != y)))
chk_true("pairwise spreads all >= 3: " + ", ".join(f"{a}={b}" for a, b in spreads),
         all(b >= 3 for _, b in spreads))
census = json.load(open(os.path.join(ROOT, "docs/research/md-ch05-wip/quiz_census.json")))
live = {json.dumps(r["key"]) for r in census["rows"]}
md_bank = [r["key"] for r in census["rows"] if r["book"] == "machine-design"]
chk_true("disjoint from the LIVE census", all(json.dumps(k) not in live for k in klist))
chk_true("disjoint from the md bank (chs 1-4)", all(k not in md_bank for k in klist))
carried = []
for f in ["md-ch01-wip/seated_keys.json", "md-ch02-wip/seated_keys.json",
          "md-ch03-wip/seated_keys.json", "md-ch04-wip/seated_keys.json"]:
    try:
        carried.extend(json.load(open(os.path.join(ROOT, "docs/research", f)))["keys"].values())
    except FileNotFoundError:
        pass
chk_true("disjoint from the carried md seated keys", all(k not in carried for k in klist))

print("== S: the chapter shape ==")
book = open(os.path.join(ROOT, "src/data/library/books/engineering/machine-design/book.ts"), encoding="utf-8").read()
planned = ["The Shaft Design Equation", "Keys and Splines Priced",
           "Couplings and Their Honest Flexibility"]
closed = "import { chapter5 } from './ch-05'" in book and "  chapter5," in book
if closed:
    chk_true("closed state: chapter5 imported and seated in order", True)
    chk_true("closed state: the three seat ids shipped",
             all(i in open(os.path.join(ROOT, "src/data/library/books/engineering/machine-design/ch-05.ts"), encoding="utf-8").read()
                 for i in ["md-shaft-design-equation", "md-keys-splines-priced", "md-couplings-flexibility"]))
    chk_true("closed state: STATUS seated", "closed ENG RUN 59" in book)
else:
    chk_true("planned ch.5 anchor present", "slug: 'shafts-keys-couplings'," in book)
    chk_true("ch.5 title seated", "title: 'Shafts, Keys and Couplings'," in book)
    chk_true("3 plannedLessons named in order", all(pl in book for pl in planned))
chk_true("chs 1-4 complete lines seated (ch.4 rides the RUN 57 close label — the RUN 58 repair kept it)", "closed ENG RUN 57" in book)
chk_true("ch-05.ts state honest (absent pre-prose OR seated closed post-assembly)",
         (not os.path.exists(os.path.join(ROOT, "src/data/library/books/engineering/machine-design/ch-05.ts")))
         or (os.path.getsize(os.path.join(ROOT, "src/data/library/books/engineering/machine-design/ch-05.ts")) > 100000
             and "chapter5" in book))
wip = os.path.join(ROOT, "docs/research/md-ch05-wip")
chk_true("wip dir carries census + keys", os.path.exists(os.path.join(wip, "quiz_census.json"))
         and os.path.exists(os.path.join(wip, "seated_keys.json")))

# the seat ids / prereq chain (declared here so every instrument agrees)
ids = ["md-shaft-design-equation", "md-keys-splines-priced", "md-couplings-flexibility"]
chk_true("seat ids declared unique", len(set(ids)) == 3)
prereq = ["md-eccentric-weld-groups", "md-shaft-design-equation", "md-keys-splines-priced"]
chk_true("prereq chain declared 4.4 -> 5.1 -> 5.2 -> 5.3",
         prereq[0] == "md-eccentric-weld-groups" and prereq[1] == ids[0] and prereq[2] == ids[1])

print(f"\nTOTAL {count[0]} checks, {len(fails)} FAIL")
if fails:
    for f in fails:
        print("FAIL:", f)
    sys.exit(1)
print("ALL GREEN")
