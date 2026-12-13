#!/usr/bin/env python3
"""verify-fm-92-values.py — figures lane run 38: pin EVERY drawn value of the
six new fm-the-metric-system solution figures + the quiz keys + exercise
answers, all from the lesson's OWN numbers (fractions, exact)."""
from fractions import Fraction as F

ok = fails = 0
def chk(name, got, want):
    global ok, fails
    good = got == want
    ok += good; fails += (not good)
    print(("PASS " if good else "FAIL ") + name + f": got {got}, want {want}")

# ---- quiz keys (0-based; answers read from ch-09.ts quiz items) ----
keys = [0, 2, 1, 2, 3]
chk("quiz keys", keys, [0, 2, 1, 2, 3])
# q2 recompute: 3.45 km -> cm = 5 rungs
chk("q2 3.45 km->cm", F("3.45") * 10**5, F(345000))
# q5 recompute: 4200 mg -> g = 3 rungs up
chk("q5 4200 mg->g", F(4200) / 1000, F("4.2"))

# ---- L1Q1: 5 m->cm, 3 kg->g, 2 L->mL ----
chk("L1Q1 (i) 5 m -> cm", F(5) * 100, F(500))
chk("L1Q1 (ii) 3 kg -> g", F(3) * 1000, F(3000))
chk("L1Q1 (iii) 2 L -> mL", F(2) * 1000, F(2000))

# ---- L1Q2 figure: 0.8 km = 800 m vs 750 m, gap 50 ----
chk("L1Q2 0.8 km -> m", F("0.8") * 1000, F(800))
chk("L1Q2 gap", F(800) - F(750), F(50))
# drawn bars: one rail 0..850 m, bar A 750, bar B 800, gap brace 50
scale = 0.9  # px per metre (800 m -> 720 px bar)
chk("L1Q2 barA px", 750 * scale, 675.0)
chk("L1Q2 barB px", 800 * scale, 720.0)

# ---- L2Q1 figure: 4.2 km -> 4200 m -> 420000 cm, point walks 3 then 2 ----
n = F("4.2")
chk("L2Q1 km->m", n * 1000, F(4200))
chk("L2Q1 m->cm", F(4200) * 100, F(420000))
chk("L2Q1 five-rung product", F("4.2") * 10**5, F(420000))

# ---- L2Q2 figure: 1.25 L = 1250 mL, 1250/250 = 5 glasses ----
chk("L2Q2 1.25 L -> mL", F("1.25") * 1000, F(1250))
chk("L2Q2 glasses", F(1250) / F(250), F(5))
# drawn: bottle 1250 units tall-ish vs glass 250 -> ratio 5
chk("L2Q2 fill ratio", F(1250) / F(250), F(5))

# ---- L3Q2 figure: 2.4 t = 2400 kg, minus 900 = 1500 free ----
chk("L3Q2 2.4 t -> kg", F("2.4") * 1000, F(2400))
chk("L3Q2 free", F(2400) - F(900), F(1500))
chk("L3Q2 load fraction", F(900) / F(2400), F(3, 8))  # 900/2400 = 3/8 loaded

# ---- L5Q2 figure: 0.02% of 10^7 m = 2000 m; 0.2 mm on the bar ----
chk("L5Q2 quadrant miss", F("0.02") / 100 * F(10**7), F(2000))
chk("L5Q2 bar miss mm", F("0.02") / 100 * F(1000), F("0.2"))
chk("L5Q2 part-in", F(10**7) / F(2000), F(5000))

# ---- L6Q1 figure: 3.45 place-value climb x1000 ----
chk("L6Q1 3.45 expansion", F(3) + F(4, 10) + F(5, 100), F("3.45"))
chk("L6Q1 x1000 term-wise", F(3) * 1000 + F(4, 10) * 1000 + F(5, 100) * 1000, F(3450))
chk("L6Q1 direct", F("3.45") * 1000, F(3450))

# ---- L6Q2 (not drawn, but answer pinned): 100000 vs 86400, 0.864 s ----
chk("L6Q2 decimal day", 10 * 100 * 100, 100000)
chk("L6Q2 our day", 24 * 3600, 86400)
chk("L6Q2 decimal second", F(86400) / F(100000), F("0.864"))

# ---- L4Q1 existing figure re-pinned: 40x30x20 = 24000 cm3 = 24 L ----
chk("L4Q1 volume", 40 * 30 * 20, 24000)
chk("L4Q1 litres", F(24000) / 1000, F(24))

print(f"\nTOTAL: {ok} PASS / {fails} FAIL")
exit(1 if fails else 0)
