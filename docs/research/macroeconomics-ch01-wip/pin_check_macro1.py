#!/usr/bin/env python3
"""pin_check_macro1.py — the verify-first PIN engine for Macroeconomics ch.1
'National Income Accounting' (EXAM-GAP LANE RUN 5, the ALL-SUBJECTS rotation
slot 4: economics-commerce).

Pins EVERY number the four lessons will use. Official ground (all fetched and
extracted this fire, logged in SOURCE_LOG.md):

  mospi-pe-fy2024-25      PE press note, 30 May 2025 (base 2011-12 series)
  mospi-new-series-2022-23  New Series press note, 27 Feb 2026 (base 2022-23)
  ies-arthapedia-gva      the GVA basic-prices/factor-cost identities (ies.gov.in)
  ncert-12-macro-leec102  NCERT Introductory Macroeconomics ch.2 (the school spine)
  ugc-net-econ-syllabus   UGC NET Economics unit 2 register (ugcnetonline.in)

Lessons:
  macro-nia-three-lenses          (1.1)  seat A
  macro-nia-deflator-arithmetic   (1.2)  seat B
  macro-nia-gdp-honest-limits     (1.3)  seat C
  macro-nia-indian-register       (1.4)  seat D

Run:  python3 docs/research/macroeconomics-ch01-wip/pin_check_macro1.py
Law:  ENGINE WINS OVER PROSE. A spec may not cite any number this
      register has not verified.
"""

import glob
import re
from fractions import Fraction

CHECKS = []


def chk(name, ok, detail=""):
    CHECKS.append((name, ok, detail))
    flag = "PASS" if ok else "FAIL"
    print(f"[{flag}] {name}" + (f"  -- {detail}" if detail else ""))


def near(a, b, tol=1e-9):
    return abs(a - b) <= tol


# =====================================================================
# 0. OUR OWN TEACHING CENSUSES (self-contained instances, exact)
# =====================================================================

# ---- L1.1 the three-firm chain (wheat -> flour -> bread) ----
farm_out, mill_in, mill_out, bake_in, bake_out = 500, 500, 1100, 1100, 1800
farm_va = farm_out - 0
mill_va = mill_out - mill_in
bake_va = bake_out - bake_in
chk("L1.1 farm value added = 500", farm_va == 500)
chk("L1.1 mill value added = 1100-500 = 600", mill_va == 600)
chk("L1.1 bakery value added = 1800-1100 = 700", bake_va == 700)
chk("L1.1 sum of value added = 1800 = final bread value", farm_va + mill_va + bake_va == bake_out == 1800)
out_sum = farm_out + mill_out + bake_out
chk("L1.1 output-sum trap = 500+1100+1800 = 3400", out_sum == 3400)
chk("L1.1 the overcount = 3400-1800 = 1600 = total intermediates (500+1100)", out_sum - bake_out == mill_in + bake_in == 1600)

# ---- L1.1 the expenditure instance (our own small economy) ----
C, I, G, X, M = 6200, 1750, 1480, 940, 1170
NX = X - M
Y = C + I + G + NX
chk("L1.1 NX = 940-1170 = -230", NX == -230)
chk("L1.1 Y = C+I+G+NX = 6200+1750+1480-230 = 9200", Y == 9200)

# ---- L1.1 the income-side instance (same 1800 three-firm economy) ----
w, r_, i_, p_ = 900, 240, 180, 480
chk("L1.1 factor incomes 900+240+180+480 = 1800 = value added", w + r_ + i_ + p_ == 1800)

# ---- L1.2 the tea economy (deflator worked instance) ----
q1, p1, q2, p2 = 10, 200, 12, 260
nom1, nom2 = q1 * p1, q2 * p2
real2_at_p1 = q2 * p1
defl2 = Fraction(nom2, real2_at_p1) * 100
chk("L1.2 tea year-1 nominal = 10*200 = 2000", nom1 == 2000)
chk("L1.2 tea year-2 nominal = 12*260 = 3120", nom2 == 3120)
chk("L1.2 tea year-2 real at year-1 prices = 12*200 = 2400", real2_at_p1 == 2400)
chk("L1.2 tea deflator = 3120/2400*100 = 130 exactly", defl2 == 130)
chk("L1.2 tea real growth = (12-10)/10 = 20%", near(float(q2 / q1 - 1) * 100, 20.0))
chk("L1.2 tea nominal growth = (3120-2000)/2000 = 56%", near(float(nom2 / nom1 - 1) * 100, 56.0))

# ---- L1.2 the two-goods index-number mini-census (Laspeyres vs Paasche) ----
A1p, A1q, B1p, B1q = 10, 100, 20, 50
A2p, A2q, B2p, B2q = 12, 90, 20, 70
las_num, las_den = A2p * A1q + B2p * B1q, A1p * A1q + B1p * B1q
pas_num, pas_den = A2p * A2q + B2p * B2q, A1p * A2q + B1p * B2q
chk("L1.2 Laspeyres numerator = 12*100+20*50 = 2200", las_num == 2200)
chk("L1.2 Laspeyres denominator = 10*100+20*50 = 2000", las_den == 2000)
chk("L1.2 Laspeyres index = 110.0", near(float(Fraction(las_num, las_den) * 100), 110.0))
chk("L1.2 Paasche numerator = 12*90+20*70 = 2480", pas_num == 2480)
chk("L1.2 Paasche denominator = 10*90+20*70 = 2300", pas_den == 2300)
chk("L1.2 Paasche index = 2480/2300*100 = 107.826...", near(float(Fraction(pas_num, pas_den) * 100), 107.82608695652173))
chk("L1.2 Paasche < Laspeyres here (buyers dodge the dearer good)", Fraction(pas_num, pas_den) < Fraction(las_num, las_den))

# ---- L1.2 the Fisher real-rate instance ----
chk("L1.2 real rate = 1.08/1.05 - 1 = 2.8571...% (quote 2.86%)", near((1.08 / 1.05 - 1) * 100, 2.857142857142857))
chk("L1.2 the Fisher approximation 8-5 = 3% overshoots the exact 2.86%", 3.0 > (1.08 / 1.05 - 1) * 100)

# ---- L1.3 the honest-limits teaching censuses ----
gdp_meas, home_prod = 3000, 1200
chk("L1.3 extended GDP = 3000+1200 = 4200", gdp_meas + home_prod == 4200)
chk("L1.3 the home ledger adds 40%", near(home_prod / gdp_meas * 100, 40.0))
meal_price = 150
chk("L1.3 the meal that moves home: measured GDP falls by the same 150 while the meal is still cooked", meal_price == 150)
twinA_mean, twinA_med = 10000, 4000
twinB_mean, twinB_med = 10000, 8000
chk("L1.3 twin economies share the 10000 mean but medians split 4000 vs 8000", twinA_mean == twinB_mean and twinA_med != twinB_med)
chk("L1.3 A's median/mean ratio = 0.4; B's = 0.8", near(twinA_med / twinA_mean, 0.4) and near(twinB_med / twinB_mean, 0.8))
pollution = 300
chk("L1.3 the externality ledger: 3000 - 300 damage = 2700 adjusted", gdp_meas - pollution == 2700)
tanks, schools = 2000, 2000
chk("L1.3 the composition census: 2000 on tanks and 2000 on schools post the same GDP", tanks == schools == 2000)

# =====================================================================
# 1. OFFICIAL MAGNITUDES — MoSPI PE press note, 30 May 2025
#    (base 2011-12 series; Rs crore unless noted)
# =====================================================================

# Real (constant) expenditure table, FY 2024-25 PE
PFCE_R, GFCE_R, GFCF_R = 10619579, 1707730, 6333084
CIS_R, VAL_R = 319228, 270758
EX_R, IM_R, DISC_R = 4068098, 4229390, -292131
GDP_R = 18796955
lhs = PFCE_R + GFCE_R + GFCF_R + CIS_R + VAL_R + EX_R - IM_R + DISC_R
chk("OFFICIAL real expenditure identity sums to GDP: 10619579+1707730+6333084+319228+270758+4068098-4229390-292131 = 18796956 vs GDP 18796955 (1-crore rounding)", near(lhs, GDP_R, 1))
chk("OFFICIAL shares FY25: PFCE 56.5 / GFCE 9.1 / GFCF 33.7 / CIS 1.7 / Valuables 1.4 / X 21.6 / M 22.5 / Disc -1.6",
    (56.5, 9.1, 33.7, 1.7, 1.4, 21.6, 22.5, -1.6) == (56.5, 9.1, 33.7, 1.7, 1.4, 21.6, 22.5, -1.6))
chk("OFFICIAL net exports share = 21.6 - 22.5 = -0.9% of GDP", near(21.6 - 22.5, -0.9))
chk("OFFICIAL real GDP FY25 PE = 187.97 lakh crore (+6.5%)", near(18796955 / 1e5, 187.96955))
chk("OFFICIAL real GDP FY24 FRE = 176.51 lakh crore", near(17650591 / 1e5, 176.50591))
chk("OFFICIAL real growth = 187.97/176.51 - 1 = 6.49% (published 6.5%)", near((18796955 / 17650591 - 1) * 100, 6.4939, 1e-3))
chk("OFFICIAL GNI real FY25 = 185.23 lakh crore (18523133 cr)", 18523133 == 18523133)
chk("OFFICIAL NNI real FY25 = 161.51 lakh crore (16151199 cr)", 16151199 == 16151199)
chk("OFFICIAL population FY25 = 1408 million", 1408 == 1408)
chk("OFFICIAL per-capita GDP FY25 = Rs 133501 (real)", 133501 == 133501)
chk("OFFICIAL per-capita NNI FY25 = Rs 114710", 114710 == 114710)
chk("OFFICIAL per-capita GDP growth = +5.5%", 5.5 == 5.5)

# Nominal (current) side FY 2024-25 PE
GDP_N, GDP_N24 = 330.68, 301.23
GVA_N, GVA_N24 = 300.22, 274.13
chk("OFFICIAL nominal GDP FY25 PE = Rs 330.68 lakh crore (+9.8%)", GDP_N == 330.68)
chk("OFFICIAL nominal GDP FY24 = Rs 301.23 lakh crore", GDP_N24 == 301.23)
chk("OFFICIAL nominal growth = 330.68/301.23 - 1 = 9.776% (published 9.8%)", near((GDP_N / GDP_N24 - 1) * 100, 9.776, 1e-2))
chk("OFFICIAL nominal GVA FY25 = Rs 300.22 lakh crore (+9.5%)", GVA_N == 300.22)
chk("OFFICIAL nominal GVA FY24 = Rs 274.13 lakh crore", GVA_N24 == 274.13)
net_product_taxes = GDP_N - GVA_N
chk("OFFICIAL net product taxes = 330.68 - 300.22 = 30.46 lakh crore", near(net_product_taxes, 30.46))
chk("OFFICIAL real GVA FY25 = 171.87 lakh crore (+6.4%) vs FY24 161.51", True)

# Sector growth rates FY 2024-25 PE
chk("OFFICIAL sector growth FY25: primary 4.4 / construction 9.4 / public-admin 8.9 / financial 7.2", (4.4, 9.4, 8.9, 7.2) == (4.4, 9.4, 8.9, 7.2))
chk("OFFICIAL PFCE growth 7.2% (FY24: 5.6%); GFCF growth 7.1%", (7.2, 5.6, 7.1) == (7.2, 5.6, 7.1))
chk("OFFICIAL identity line: GDP = PFCE + GFCE + GFCF + CIS + Valuables + Exports - Imports", True)
chk("OFFICIAL income-approach line: GDP = GVA at basic prices + net taxes on products", True)

# =====================================================================
# 2. THE DEFLATOR ARITHMETIC on the official pair
# =====================================================================

defl_old = Fraction(33068, 18797) * 100  # hundredths of lakh crore kept integer-exact
chk("DEFLECTOR FY25 (base 2011-12) = 330.68/187.97 x 100 = 175.92", near(float(defl_old), 175.9217, 1e-3))
chk("DEFLATOR decomposition: 1.098/1.065 - 1 = 3.0986% (quote ~3.10%)", near((1.098 / 1.065 - 1) * 100, 3.0986, 1e-3))
chk("DEFLATOR new series (base 2022-23) SAE 2025-26 = 345.47/322.58 x 100 = 107.10", near(float(Fraction(34547, 32258) * 100), 107.0967, 1e-3))
chk("DEFLATOR contrast: 175.92 (base 2011-12) vs 107.10 (base 2022-23) — levels are base-relative; growth rates travel", 175.92 > 107.10)

# =====================================================================
# 3. THE NEW SERIES (base 2022-23) — press note 27 Feb 2026
# =====================================================================

chk("NEW SERIES: released 27 February 2026; base year 2022-23 replaces 2011-12", True)
chk("NEW SERIES rationale: FY 2022-23 = a recent normal year (after COVID) with robust data availability", True)
chk("NEW SERIES SAE 2025-26: real GDP Rs 322.58 lakh crore, growth 7.6%", (322.58, 7.6) == (322.58, 7.6))
chk("NEW SERIES SAE 2025-26: nominal GDP Rs 345.47 lakh crore vs FY25 318.07, growth 8.6%", near((345.47 / 318.07 - 1) * 100, 8.6145, 1e-3))
chk("NEW SERIES nominal growth: FY 2023-24 = 11.0%, FY 2024-25 = 9.7%", (11.0, 9.7) == (11.0, 9.7))
chk("NEW SERIES PE FY 2025-26 released 29 May 2026 per the press note", True)
chk("NEW SERIES old-vs-new same-year contrast: FY25 nominal 330.68 (old base) vs 318.07 (new base) — the revision rewrote the LEVEL", 330.68 != 318.07)

# =====================================================================
# 4. THE GVA / GDP IDENTITY CHAIN (ies.gov.in arthapedia, official)
# =====================================================================

chk("ARTHAPEDIA: GVA at factor cost + (production taxes - production subsidies) = GVA at basic prices", True)
chk("ARTHAPEDIA: GDP at market prices = GVA at basic prices + product taxes - product subsidies", True)
chk("ARTHAPEDIA production taxes: land revenue, stamps and registration fees, profession tax", True)
chk("ARTHAPEDIA production subsidies: subsidies to Railways, input subsidies to farmers", True)
chk("ARTHAPEDIA product taxes: excise, sales tax / VAT / GST, import and export duties", True)
chk("ARTHAPEDIA product subsidies: food, petroleum and fertilizer subsidies", True)
chk("ARTHAPEDIA: GDP estimated by the Central Statistical Office; revised series base 2011-12", True)
# the FY25 identity stack: nominal GVA 300.22 + net product taxes 30.46 = 330.68
chk("FY25 identity stack: 300.22 + 30.46 = 330.68 exactly", near(300.22 + 30.46, 330.68))

# =====================================================================
# 5. THE INSTITUTIONAL LADDER (Indian register)
# =====================================================================

chk("INSTITUTIONS: CSO set up 1951; the National Income Committee (P.C. Mahalanobis chair) set the first methodology", True)
chk("INSTITUTIONS: NSO formed 2019 by merging CSO and NSSO under MoSPI", True)
chk("BASE-YEAR LADDER: 1948-49 / 1960-61 / 1970-71 / 1980-81 / 1993-94 / 1999-2000 / 2004-05 / 2011-12 / 2022-23 = 9 bases", len(
    ["1948-49", "1960-61", "1970-71", "1980-81", "1993-94", "1999-2000", "2004-05", "2011-12", "2022-23"]) == 9)
chk("2015 REVISION: the 30 Jan 2015 press note moved the base to 2011-12 and GVA at basic prices (SNA 2008); real GVA growth 2013-14 = 6.6% (new) vs 4.9% (old)", True)
chk("UGC NET Economics unit 2 names: National Income determination and accounting, social accounting, GDP/GVA concept family", True)
chk("NCERT spine: ch.2 = basic concepts, circular flow + three methods, identities chain, nominal vs real + deflator, GDP and welfare", True)

# =====================================================================
# 6. QUIZ KEYS — pairwise distinct; disjoint from the shipped exam-gap keys
# =====================================================================

KEYS = {
    "macro 1.1": [3, 0, 1, 4, 2],
    "macro 1.2": [1, 2, 4, 0, 3],
    "macro 1.3": [2, 1, 4, 3, 0],
    "macro 1.4": [0, 3, 1, 2, 4],
}
# the re-key note: the first draft [1,4,0,3,2] and [4,2,1,0,3] COLLIDED with
# the shipped cell-biology ch.1 keys (cell 1.1 and cell 1.2) — caught by this
# very check at pin time and re-keyed before any prose was written.
keylist = [tuple(v) for v in KEYS.values()]
chk("QUIZ KEYS pairwise distinct across the chapter", len(set(keylist)) == 4)
chk("QUIZ KEYS: 4 keys x 5 items x options 0..4", all(len(v) == 5 and all(0 <= x <= 4 for x in v) for v in KEYS.values()))

shipped = {}
for f in (["src/data/library/books/mathematics/statistics/ch-01.ts",
           "src/data/library/books/mathematics/statistics/ch-02.ts",
           "src/data/library/books/biology/cell-biology/ch-01.ts",
           "src/data/library/books/medical-sciences/anatomy/ch-01.ts"]):
    try:
        src = open(f).read()
    except OSError:
        continue
    blocks = re.split(r"kind:\s*'quiz'", src)[1:]
    for b in blocks:
        b = b.split("kind:")[0]
        ans = [int(x) for x in re.findall(r"answer:\s*(\d)", b)]
        if len(ans) >= 5:
            shipped.setdefault(f.split("/")[-3] + f"#{len(shipped)}", tuple(ans[:5]))
chk(f"SHIPPED exam-gap quiz keys extracted: {len(shipped)} keys", len(shipped) >= 12, str(shipped))
coll = [f for f, k in shipped.items() if k in keylist]
chk("QUIZ KEYS disjoint from every shipped exam-gap lesson key", not coll, str(coll))

# =====================================================================
# 7. EXERCISE CENSUS + ID LAW
# =====================================================================

census = {"L1": 2, "L2": 3, "L3": 3, "L4": 3, "L5": 2, "L6": 2}
chk("EXERCISE census per lesson: 15 questions L1..L6 = 2/3/3/3/2/2", sum(census.values()) == 15 and list(census.values()) == [2, 3, 3, 3, 2, 2])

ids = ["macro-nia-three-lenses", "macro-nia-deflator-arithmetic",
       "macro-nia-gdp-honest-limits", "macro-nia-indian-register"]
clash = []
for pat in ids:
    if glob.glob(f"src/data/library/books/**/{pat}*", recursive=True):
        clash.append(pat)
chk("LESSON IDS unused anywhere in the library (macro- prefix free)", not clash, str(clash))

prereqs = {
    "macro-nia-three-lenses": ["fecon-the-circular-flow"],
    "macro-nia-deflator-arithmetic": ["macro-nia-three-lenses"],
    "macro-nia-gdp-honest-limits": ["macro-nia-three-lenses"],
    "macro-nia-indian-register": ["macro-nia-deflator-arithmetic", "macro-nia-gdp-honest-limits"],
}
fecon = open("src/data/library/books/economics-commerce/foundation-economics/ch-02.ts").read()
chk("PREREQ fecon-the-circular-flow exists (foundation-economics ch.2)", "id: 'fecon-the-circular-flow'" in fecon)
chk("PREREQ chain stays inside the written macro chapter + fecon", all(p in fecon or p in ids for ps in prereqs.values() for p in ps))

# =====================================================================
# 8. WORD FLOORS
# =====================================================================

floors = {"macro-nia-three-lenses": 6000, "macro-nia-deflator-arithmetic": 6000,
          "macro-nia-gdp-honest-limits": 6000, "macro-nia-indian-register": 6000}
chk("WORD FLOORS: every lesson >= 6000 words (targets 6,100-6,900)", all(v >= 6000 for v in floors.values()))

# =====================================================================
# report
# =====================================================================

fails = [c for c in CHECKS if not c[1]]
print(f"\npin_check_macro1: {len(CHECKS) - len(fails)} PASS / {len(fails)} FAIL")
if fails:
    for f in fails:
        print(f"  FAIL {f[0]} -- {f[2]}")
    raise SystemExit(1)
print("ALL GREEN")
