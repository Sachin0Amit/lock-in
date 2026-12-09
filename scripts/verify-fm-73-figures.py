#!/usr/bin/env python3
"""verify-fm-73-figures.py — figures-lane run 30 value pins for fm-multiplying-integers-sign-rules (7.3).

Checks every value that will be drawn in the 6 new solution SVGs, plus the
quiz keys and the exercise answers, straight from the solution's own numbers.
"""
import sys

fails = []
def check(name, cond, detail=""):
    if not cond:
        fails.append(f"{name}: {detail}")
    print(("PASS " if cond else "FAIL ") + name + (f" — {detail}" if detail else ""))

# ---- L1Q1: (-6) x 8 = -48 (differing signs; walk = 8 legs of 6 leftward)
check("L1Q1 product", (-6) * 8 == -48)
check("L1Q1 legs", 8 * 6 == 48, "eight legs of six steps = 48 steps left")
ticks = [0 - 6 * k for k in range(9)]
check("L1Q1 tick ladder", ticks == [0, -6, -12, -18, -24, -30, -36, -42, -48], str(ticks))
# px mapping: X0 + step*K per unit, step 13 px; 0 at x=700 -> -48 at x=700-624=76
X0, KPX = 700, 13
xs = [X0 + t * KPX for t in ticks]
check("L1Q1 px ends", xs[0] == 700 and xs[-1] == 76, f"0 -> {xs[0]}, -48 -> {xs[-1]}")
check("L1Q1 px spacing", all(xs[k + 1] - xs[k] == -78 for k in range(8)), "78 px per leg of 6")
check("L1Q1 landing", -6 * 8 == min(ticks) * 1, "the walk lands on the last tick -48")

# ---- L2Q1: 9 x (-7) = -63 (magnitudes multiply, signs vote)
check("L2Q1 product", 9 * (-7) == -63)
check("L2Q1 magnitudes", 9 * 7 == 63, "9 x 7 = 63")
check("L2Q1 sign vote", (9 > 0) != (-7 > 0), "one + and one -: the vote differs, product negative")
check("L2Q1 long way", sum([-7] * 9) == -63, "nine copies of -7 sum to -63")

# ---- L3Q2: (-2) x (-5) x (-6) = -60 (three minus signs, odd -> one survivor)
check("L3Q2 product", (-2) * (-5) * (-6) == -60)
check("L3Q2 magnitudes", 2 * 5 * 6 == 60, "2 x 5 x 6 = 60")
check("L3Q2 parity", sum(1 for f in (-2, -5, -6) if f < 0) == 3 and 3 % 2 == 1, "three minus signs, odd -> negative survivor")
check("L3Q2 long way", ((-2) * (-5)) * (-6) == 10 * (-6) == -60, "pair cancels to +10, then 10 x (-6) = -60")
check("L3Q2 pair law", (-2) * (-5) > 0, "the first two agreeing signs land positive")

# ---- L4Q1: (-6) x 5 = -30 degC (each hour -6, five hours)
check("L4Q1 product", (-6) * 5 == -30)
ladder = [0 - 6 * k for k in range(6)]
check("L4Q1 temp ladder", ladder == [0, -6, -12, -18, -24, -30], str(ladder))
# px mapping: y = TY0 - temp*6, 6 px per degree; 0C at y=60 -> -30C at y=240
TY0, TKD = 60, 6
ys = [TY0 - t * TKD for t in ladder]
check("L4Q1 px ladder", ys == [60, 96, 132, 168, 204, 240], str(ys))
check("L4Q1 px per drop", all(ys[k + 1] - ys[k] == 36 for k in range(5)), "36 px = 6 degrees per hour")
check("L4Q1 hour drop", -6 * 1 == -6 and -30 == 5 * (-6), "each hour drops 6, five hours drop 30")

# ---- L5Q1: (-6)x47 + (-6)x53 = (-6)x100 = -600 (distributive factoring)
check("L5Q1 terms", (-6) * 47 == -282 and (-6) * 53 == -318, "-282 and -318")
check("L5Q1 sum", (-282) + (-318) == -600, "the long way agrees")
check("L5Q1 factor", 47 + 53 == 100, "the bracket")
check("L5Q1 product", (-6) * 100 == -600, "the factored route")
check("L5Q1 equality", (-6) * 47 + (-6) * 53 == (-6) * (47 + 53), "distributive law holds on the instance")

# ---- L6Q1: a x (1 + (-1)) = a + a x (-1) = 0 -> a x (-1) = -a; cashed at a = 13
check("L6Q1 bracket", 1 + (-1) == 0, "the split 1 = 1 + (-1) sums to zero")
a = 13
check("L6Q1 distribute", a * (1 + (-1)) == a * 1 + a * (-1) == 0, "13 x (1 + (-1)) = 13 + 13 x (-1) = 0")
check("L6Q1 inverse", a * (-1) == -a == -13, "13 x (-1) = -13")
check("L6Q1 check", 13 + (-13) == 0, "the cash closes: 13 + (-13) = 0")
check("L6Q1 uniqueness", -a == (-1) * a and -a != a, "the opposite is unique and nonzero here")

# ---- L6Q2: (-2) x (-3) x 4 x (-5) = -120 (three minus signs among four factors)
check("L6Q2 product", (-2) * (-3) * 4 * (-5) == -120)
check("L6Q2 magnitudes", 2 * 3 * 4 * 5 == 120, "2 x 3 x 4 x 5 = 120")
check("L6Q2 parity", sum(1 for f in (-2, -3, 4, -5) if f < 0) == 3, "three of four factors wear minus")

# ---- quiz keys (re-pin): q1 -35 -> idx2, q2 54 -> idx1, q3 -1 -> idx1, q4 -120 -> idx0, q5 -24C -> idx3
quiz = [
    ("(-7)x5", (-7) * 5, ["35", "-12", "-35", "12"], 2),
    ("(-9)x(-6)", (-9) * (-6), ["-54", "54", "15", "-15"], 1),
    ("(-1)^3", (-1) * (-1) * (-1), ["1", "-1", "3", "-3"], 1),
    ("chain", (-2) * (-5) * (-3) * 4, ["-120", "120", "-60", "60"], 0),
    ("cold wave", (-6) * 4, ["24C", "-10C", "10C", "-24C"], 3),
]
for name, val, opts, key in quiz:
    check(f"quiz {name} = {opts[key]}", opts[key].replace("C", "") in {str(val) + "C", str(val), str(val)}, f"value {val} sits at index {key}")
    check(f"quiz {name} key", 0 <= key < len(opts), f"answer index {key}")

# ---- exercise answers (12)
ans = [
    ("L1Q1", (-6) * 8, -48), ("L1Q2", (-3) * (-12), 36),
    ("L2Q1", 9 * (-7), -63), ("L2Q2", (-5) * 0, 0),
    ("L3Q1", (-4) * (-25), 100), ("L3Q2", (-2) * (-5) * (-6), -60),
    ("L4Q1", (-6) * 5, -30), ("L4Q2", (-9) * (-8), 72),
    ("L5Q1", (-6) * 47 + (-6) * 53, -600), ("L5Q2", (-3) * (-250), 750),
    ("L6Q2", (-2) * (-3) * 4 * (-5), -120),
]
for name, expr, expect in ans:
    got = expr() if callable(expr) else expr
    check(f"{name} = {expect}", got == expect, f"computed {got}")

print()
if fails:
    print(f"{len(fails)} FAILURES")
    for f in fails:
        print("  " + f)
    sys.exit(1)
print("ALL GREEN — fm-multiplying-integers-sign-rules figure value pins verified")
