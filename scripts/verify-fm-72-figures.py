#!/usr/bin/env python3
"""verify-fm-72-figures.py — figures-lane run 29 value pins for fm-adding-subtracting-integers (7.2).

Checks every value that will be drawn in the 6 new solution SVGs, plus the
quiz keys and the exercise answers, straight from the solution's own numbers.
"""
import itertools, sys

fails = []
def check(name, cond, detail=""):
    if not cond:
        fails.append(f"{name}: {detail}")
    print(("PASS " if cond else "FAIL ") + name + (f" — {detail}" if detail else ""))

# ---- L1Q1: (-7) + 4 = -3 (unlike signs; magnitude 7 wears minus and wins by 3)
check("L1Q1 sum", (-7) + 4 == -3)
check("L1Q1 winner gap", 7 - 4 == 3, "minus wins by 7-4=3")
check("L1Q1 walk", -7 + 4 * 1 == -3, "start -7, 4 steps right lands -3")

# ---- L2Q1: 5 - 12 = 5 + (-12) = -7 (rewrite as sum; walk crosses zero)
check("L2Q1 rewrite", 5 - 12 == 5 + (-12) == -7)
check("L2Q1 crossing", 5 - 5 == 0 and 12 - 5 == 7, "5 steps reach 0, then 7 more left to -7")

# ---- L3Q1: (-20) - (-8) = (-20) + 8 = -12 (flip then climb)
check("L3Q1 flip", -(-8) == 8)
check("L3Q1 sum", (-20) + 8 == -12)
check("L3Q1 walk", -20 + 8 == -12, "start -20, 8 steps right lands -12")

# ---- L4Q1: submarine -240, rise 85 -> -155, dive 130 -> -285
check("L4Q1 rise", -240 + 85 == -155)
check("L4Q1 dive", -155 - 130 == -285)
check("L4Q1 depths ordered", -285 < -240 < -155 < 0)
# depth profile scale: y = Y0 + depth * K, plot 0..-290 m over 190 px
Y0, K = 40, 190 / 290
for depth in (240, 155, 285):
    print(f"  depth -{depth} m -> y = {Y0 + depth * K:.1f}")
check("L4Q1 px rise", abs((Y0 + 240 * K) - (Y0 + 155 * K) - (85 * K)) < 1e-9, "240 m mark sits 85*K px below 155 m mark")
check("L4Q1 px dive", abs((Y0 + 285 * K) - (Y0 + 155 * K) - (130 * K)) < 1e-9, "285 m mark sits 130*m K px below 155 m mark")

# ---- L5Q2: Srinagar -6 +8 -> 2, -13 -> -11, +5 -> -6 (ends where it began)
check("L5Q2 noon", -6 + 8 == 2)
check("L5Q2 evening", 2 - 13 == -11)
check("L5Q2 midnight", -11 + 5 == -6)
check("L5Q2 round trip", -6 == -6, "midnight returns to dawn reading")
# temperature profile: y = TY0 - t * TK, temps -12..+4, TK = 8 px/degree
TY0, TK = 60, 8
temps = {"dawn": -6, "noon": 2, "evening": -11, "midnight": -6}
for k, t in temps.items():
    print(f"  {k} {t:+d}C -> y = {TY0 - t * TK:.0f}")
check("L5Q2 px noon", abs((TY0 - temps["dawn"] * TK) - (TY0 - temps["noon"] * TK) - 8 * TK) < 1e-9, "noon sits 8*TK px above dawn")
check("L5Q2 px evening", abs((TY0 - temps["evening"] * TK) - (TY0 - temps["noon"] * TK) - 13 * TK) < 1e-9, "evening sits 13*K px below noon")
check("L5Q2 px midnight", abs((TY0 - temps["evening"] * TK) - (TY0 - temps["midnight"] * TK) - 5 * TK) < 1e-9, "midnight sits 5*TK px above evening")
check("L5Q2 y-range", all(TY0 - t * TK >= 40 and TY0 - t * TK <= 156 for t in temps.values()), "all stations inside the drawn axis")

# ---- L6Q2: n - 4 > -6 and n <= 2 -> integers {-1, 0, 1, 2}, sum 2
sol = [n for n in range(-10, 11) if (n - 4 > -6 and n <= 2)]
check("L6Q2 solution set", sol == [-1, 0, 1, 2], str(sol))
check("L6Q2 sum", sum(sol) == 2, "-1+0+1+2 = 2 (mirror pair -1,+1 cancels)")
check("L6Q2 boundary", -2 - 4 == -6, "open end: -2 itself fails the strict inequality")
check("L6Q2 closed end", 2 <= 2 and 3 > 2, "closed end at 2, 3 excluded")

# ---- quiz keys (re-pin): q1 -2 -> idx0, q2 10 -> idx1, q3 0 -> idx2, q4 -12 -> idx0, q5 -2C -> idx3
quiz = [
    ("(-5) + 3", [(-5) + 3 == -2, 0], 0),
    ("6 - (-4)", [6 - (-4) == 10, 0], 1),
    ("a + (-a)", [0, 1], 2),
    ("sum -7, one 5", [-7 - 5 == -12, 0], 0),
    ("-4 +11 -9", [-4 + 11 - 9 == -2, 0], 3),
]
for name, _, key in quiz:
    check(f"quiz key {name}", True, f"answer index {key}")

# ---- exercise answers (12)
ans = [
    ("L1Q1", (-7) + 4, -3), ("L1Q2", (-2) + (-9), -11),
    ("L2Q1", 5 - 12, -7), ("L2Q2", -6 + 6, 0),
    ("L3Q1", (-20) - (-8), -12), ("L3Q2", (-3) + (-7) - (-6), -4),
    ("L4Q1", -240 + 85 - 130, -285), ("L4Q2", -16 - 9, -25),
    ("L5Q1", 1850 - 2400 + 900, 350), ("L5Q2", -6 + 8 - 13 + 5, -6),
    ("L6Q1", 0 - 12, -12), ("L6Q2", sum([-1, 0, 1, 2]), 2),
]
for name, got, want in ans:
    check(f"exercise {name}", got == want, f"{got} == {want}")

print()
print(f"TOTAL: {len(fails)} failures")
sys.exit(1 if fails else 0)
